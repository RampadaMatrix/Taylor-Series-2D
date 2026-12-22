"use strict";






var v7t={mul:[!0,"return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);"],div:[!0,"return vec2(a.x * b.x + a.y * b.y, a.y * b.x - a.x * b.y) / dot(b, b);"],pow:[!0,"if (b.y == 0.0 && b.x == floor(b.x) && b.x >= 1.0 && b.x <= 16.0) {","  vec2 r = a;","  for (int i = 1; i < int(b.x); i++) r = vec2(r.x * a.x - r.y * a.y, r.x * a.y + r.y * a.x);","  return r;","}","vec2 l = vec2(log(length(a)), _gpu_ir_carg(a));","vec2 w = vec2(b.x * l.x - b.y * l.y, b.x * l.y + b.y * l.x);","return exp(w.x) * vec2(cos(w.y), sin(w.y));"],sign:[!1,"float s = max(abs(a.x), abs(a.y));","if (s == 0.0) return vec2(0.0);","vec2 u = a / s;","return u / length(u);"],exp:[!1,"return exp(a.x) * vec2(cos(a.y), sin(a.y));"],sin:[!1,"return vec2(sin(a.x) * cosh(a.y), cos(a.x) * sinh(a.y));"],cos:[!1,"return vec2(cos(a.x) * cosh(a.y), -sin(a.x) * sinh(a.y));"],tan:[!1,"if (abs(a.y) > 20.0) return vec2(4.0 * sin(a.x) * cos(a.x) * exp(-2.0 * abs(a.y)), sign(a.y));","vec2 a2 = vec2(a.x * a.x - a.y * a.y, 2.0 * a.x * a.y);","if (abs(a.x) + abs(a.y) < 0.01) return a + vec2(a2.x * a.x - a2.y * a.y, a2.x * a.y + a2.y * a.x) / 3.0;","float s = sin(a.x), c = cos(a.x), sh = sinh(a.y), ch = cosh(a.y);","return vec2(s * c, sh * ch) / (c * c + sh * sh);"],sec:[!1,"if (abs(a.y) > 20.0) return 2.0 * exp(-abs(a.y)) * vec2(cos(a.x), sign(a.y) * sin(a.x));","float s = sin(a.x), c = cos(a.x), sh = sinh(a.y), ch = cosh(a.y);","return vec2(c * ch, s * sh) / (c * c + sh * sh);"],sinh:[!1,"return vec2(sinh(a.x) * cos(a.y), cosh(a.x) * sin(a.y));"],cosh:[!1,"return vec2(cosh(a.x) * cos(a.y), sinh(a.x) * sin(a.y));"],tanh:[!1,"if (abs(a.x) > 20.0) return vec2(sign(a.x), 4.0 * sin(a.y) * cos(a.y) * exp(-2.0 * abs(a.x)));","vec2 a2 = vec2(a.x * a.x - a.y * a.y, 2.0 * a.x * a.y);","if (abs(a.x) + abs(a.y) < 0.01) return a - vec2(a2.x * a.x - a2.y * a.y, a2.x * a.y + a2.y * a.x) / 3.0;","float sh = sinh(a.x), ch = cosh(a.x), s = sin(a.y), c = cos(a.y);","return vec2(sh * ch, s * c) / (sh * sh + c * c);"],sech:[!1,"if (abs(a.x) > 20.0) return 2.0 * exp(-abs(a.x)) * vec2(cos(a.y), -sign(a.x) * sin(a.y));","float sh = sinh(a.x), ch = cosh(a.x), s = sin(a.y), c = cos(a.y);","return vec2(ch * c, -sh * s) / (sh * sh + c * c);"]},JAe=t=>["_gpu_ir_lab","_gpu_ir_lab_srgb","_gpu_ir_srgb_lab","_gpu_ir_srgb_lin","_gpu_ir_lin_srgb","_gpu_ir_p3","_gpu_ir_p3_srgb","_gpu_ir_gamut_map",t],lAr=["_gpu_ir_lab","_gpu_ir_lab_srgb","_gpu_ir_apca_y","_gpu_ir_apca"];
var gAr={...Object.fromEntries(Sv.map(t=>[`color.${t}`,"vec4($0, $1, $2, $3)"])),"color.c0":"($0).x","color.c1":"($0).y","color.c2":"($0).z","color.alpha":"($0).w",select:"($0 ? $1 : $2)",cbrt:"(sign($0) * pow(abs($0), 1.0 / 3.0))",rem:"(($0) - ($1) * trunc(($0) / ($1)))",...Object.fromEntries(Sv.map(t=>[`color.oklch.${t}`,{text:`vec4(${qA(t).text}, 1.0)`,helpers:qA(t).helpers}])),"color.to.rgb.hsv":{text:"vec4(_gpu_ir_hsv(vec3($0, $1, $2)), 1.0)",helpers:["_gpu_ir_hsv"]},"color.to.rgb.hsl":{text:"vec4(_gpu_ir_hsl(vec3($0, $1, $2)), 1.0)",helpers:["_gpu_ir_hsl"]},...Object.fromEntries(["hsv","hsl"].flatMap(t=>[[`color.via.${t}`,{text:`vec4(_gpu_ir_${t}_of(${qA(t).text}), 1.0)`,helpers:[...qA(t).helpers,...JAe(`_gpu_ir_${t}_of`)]}],...Sv.map(e=>[`color.to.${t}.${e}`,e===t?"vec4(mod($0, 360.0), clamp($1, 0.0, 1.0), clamp($2, 0.0, 1.0), 1.0)":{text:`vec4(_gpu_ir_${t}_of(${qA(e).text}), 1.0)`,helpers:[...qA(e).helpers,...JAe(`_gpu_ir_${t}_of`)]}])])),...Object.fromEntries([...Sv,"tuple"].flatMap(t=>[[`color.gamut.srgb.${t}`,{text:`vec4(_gpu_ir_gamut_map(${qA(t).text}, false), 1.0)`,helpers:[...qA(t).helpers,...JAe("_gpu_ir_lch")]}],[`color.gamut.p3.${t}`,{text:`vec4(_gpu_ir_p3_srgb(_gpu_ir_gamut_map(${qA(t).text}, true)), 1.0)`,helpers:[...qA(t).helpers,...JAe("_gpu_ir_lch")]}]])),...Object.fromEntries(Sv.flatMap(t=>Sv.map(e=>[`color.contrast.${t}.${e}`,{text:`_gpu_ir_apca(_gpu_ir_apca_y(${qA(t).text}), _gpu_ir_apca_y(${qA(e,3).text}))`,helpers:[...qA(t).helpers,...qA(e).helpers,...lAr]}])))},XHi={_gpu_ir_chypot:`float _gpu_ir_chypot(float x, float y) {
  float ax = abs(x);
  float ay = abs(y);
  float m = max(ax, ay);
  if (m == 0.0) return 0.0;
  float n = min(ax, ay) / m;
  return m * sqrt(1.0 + n * n);
}`,_gpu_ir_clog1p:`float _gpu_ir_clog1p(float x) {
  if (x >= 0.5) return log(1.0 + x);
  float s = x / (2.0 + x);
  float t = s * s;
  return 2.0 * s * (1.0 + t * (0.3333333333333333 + t * (0.2 + t * (0.14285714285714285 + t * (0.1111111111111111 + t * 0.09090909090909091)))));
}`,_gpu_ir_casinhr:`float _gpu_ir_casinhr(float v) {
  float a = abs(v);
  float r = a > 1.0e9 ? log(a) + 0.6931471805599453 : _gpu_ir_clog1p(a + a * a / (1.0 + sqrt(1.0 + a * a)));
  return v < 0.0 ? -r : r;
}`,_gpu_ir_czsign:`float _gpu_ir_czsign(float y, float s) {
  return (y < 0.0 || (y == 0.0 && s < 0.0)) ? -1.0 : 1.0;
}`,_gpu_ir_csqrts:`vec2 _gpu_ir_csqrts(float x, float y, float s) {
  if (x == 0.0 && y == 0.0) return vec2(0.0);
  float h = _gpu_ir_chypot(x, y);
  if (x >= 0.0) {
    float t = sqrt(0.5 * x + 0.5 * h);
    return vec2(t, y / (2.0 * t));
  }
  float t = sqrt(0.5 * h - 0.5 * x);
  return vec2(abs(y) / (2.0 * t), _gpu_ir_czsign(y, s) * t);
}`,_gpu_ir_casin_core:`vec2 _gpu_ir_casin_core(float x0, float y0, float s) {
  float x = x0;
  float y = y0;
  float k = 0.0;
  if (max(abs(x), abs(y)) > 1.0e37) {
    x = x * 0.0625;
    y = y * 0.0625;
    k = 2.772588722239781;
  }
  vec2 a = _gpu_ir_csqrts(1.0 - x, -y, -s);
  vec2 b = _gpu_ir_csqrts(1.0 + x, y, s);
  float im = _gpu_ir_casinhr(a.x * b.y - a.y * b.x);
  return vec2(_gpu_ir_carg(vec2(a.x * b.x - a.y * b.y, x)), im < 0.0 ? im - k : im + k);
}`,_gpu_ir_casin:`vec2 _gpu_ir_casin(vec2 z) {
  return _gpu_ir_casin_core(z.x, z.y, z.x > 0.0 ? -1.0 : 1.0);
}`,_gpu_ir_cacos:`vec2 _gpu_ir_cacos(vec2 z) {
  float x = z.x;
  float y = z.y;
  float k = 0.0;
  if (max(abs(x), abs(y)) > 1.0e37) {
    x = x * 0.0625;
    y = y * 0.0625;
    k = 2.772588722239781;
  }
  float s = z.x > 0.0 ? -1.0 : 1.0;
  vec2 a = _gpu_ir_csqrts(1.0 - x, -y, -s);
  vec2 b = _gpu_ir_csqrts(1.0 + x, y, s);
  float im = _gpu_ir_casinhr(b.x * a.y - b.y * a.x);
  return vec2(2.0 * _gpu_ir_carg(vec2(b.x, a.x)), im < 0.0 ? im - k : im + k);
}`,_gpu_ir_catanh_core:`vec2 _gpu_ir_catanh_core(float x, float y, float s) {
  if (_gpu_ir_chypot(x, y) > 1.0e18) {
    float h4 = _gpu_ir_chypot(0.25 * x, 0.25 * y);
    float q = y / 8.0 / h4 / h4;
    return vec2(x / 16.0 / h4 / h4, q == 0.0 ? _gpu_ir_czsign(y, s) * 1.5707963267948966 : 0.5 * _gpu_ir_carg(vec2(-1.0, q)));
  }
  float ax = abs(x);
  float u = 1.0 - ax;
  float d = u * u + y * y;
  float re = d < 1.0e-30 ? 0.5 * (log(_gpu_ir_chypot(1.0 + ax, y)) - log(_gpu_ir_chypot(u, y))) : 0.25 * _gpu_ir_clog1p(4.0 * ax / d);
  float m = u * (1.0 + ax) - y * y;
  float im = 2.0 * y == 0.0 ? (m < 0.0 ? _gpu_ir_czsign(y, s) * 1.5707963267948966 : 0.0) : 0.5 * _gpu_ir_carg(vec2(m, 2.0 * y));
  return vec2(x < 0.0 ? -re : re, im);
}`,_gpu_ir_catanh:`vec2 _gpu_ir_catanh(vec2 z) {
  return _gpu_ir_catanh_core(z.x, z.y, z.x > 0.0 ? -1.0 : 1.0);
}`,_gpu_ir_catan:`vec2 _gpu_ir_catan(vec2 z) {
  if (z.x == 0.0 && abs(z.y) == 1.0) return vec2(uintBitsToFloat(0x7f800000u));
  vec2 r = _gpu_ir_catanh_core(-z.y, z.x, z.y < 0.0 ? -1.0 : 1.0);
  return vec2(r.y, -r.x);
}`,_gpu_ir_casinh:`vec2 _gpu_ir_casinh(vec2 z) {
  vec2 r = _gpu_ir_casin_core(-z.y, z.x, z.y < 0.0 ? -1.0 : 1.0);
  return vec2(r.y, -r.x);
}`,_gpu_ir_cacosh:`vec2 _gpu_ir_cacosh(vec2 z) {
  float x = z.x;
  float y = z.y;
  float k = 0.0;
  if (max(abs(x), abs(y)) > 1.0e37) {
    x = x * 0.0625;
    y = y * 0.0625;
    k = 2.772588722239781;
  }
  vec2 a = _gpu_ir_csqrts(x - 1.0, y, 1.0);
  vec2 b = _gpu_ir_csqrts(x + 1.0, y, 1.0);
  return vec2(_gpu_ir_casinhr(a.x * b.x + a.y * b.y) + k, 2.0 * _gpu_ir_carg(vec2(b.x, a.y)));
}`,_gpu_ir_cinv:`vec2 _gpu_ir_cinv(vec2 z) {
  if (abs(z.x) >= abs(z.y)) {
    float r = z.y / z.x;
    float d = z.x + z.y * r;
    return vec2(1.0 / d, -r / d);
  }
  float r = z.x / z.y;
  float d = z.x * r + z.y;
  return vec2(r / d, -1.0 / d);
}`,_gpu_ir_cln2z:`float _gpu_ir_cln2z(vec2 z) {
  return 45.054566736396445 - log(_gpu_ir_chypot(z.x * 18446744073709551616.0, z.y * 18446744073709551616.0));
}`,_gpu_ir_cinvpm:`vec2 _gpu_ir_cinvpm(vec2 z, float t) {
  vec2 w = _gpu_ir_cinv(z);
  if (_gpu_ir_chypot(z.x, z.y) > 2.0) return vec2(1.0 + t * w.x, t * w.y);
  float nx = z.x + t;
  return vec2(nx * w.x - z.y * w.y, nx * w.y + z.y * w.x);
}`,_gpu_ir_cacsc:`vec2 _gpu_ir_cacsc(vec2 z) {
  float s = z.y == 0.0 ? (z.x > 0.0 ? -1.0 : 1.0) : (z.y > 0.0 ? -1.0 : 1.0);
  if (_gpu_ir_chypot(z.x, z.y) < 1.0e-18 && (z.x != 0.0 || z.y != 0.0)) return vec2(_gpu_ir_carg(vec2(abs(z.y), z.x)), s * _gpu_ir_cln2z(z));
  vec2 w = _gpu_ir_cinv(z);
  vec2 p = _gpu_ir_cinvpm(z, -1.0);
  vec2 q = _gpu_ir_cinvpm(z, 1.0);
  vec2 a = _gpu_ir_csqrts(p.x, p.y, -s);
  vec2 b = _gpu_ir_csqrts(q.x, q.y, s);
  return vec2(_gpu_ir_carg(vec2(a.x * b.x - a.y * b.y, w.x)), _gpu_ir_casinhr(a.x * b.y - a.y * b.x));
}`,_gpu_ir_casec:`vec2 _gpu_ir_casec(vec2 z) {
  float s = z.y == 0.0 ? (z.x > 0.0 ? -1.0 : 1.0) : (z.y > 0.0 ? -1.0 : 1.0);
  if (_gpu_ir_chypot(z.x, z.y) < 1.0e-18 && (z.x != 0.0 || z.y != 0.0)) return vec2(_gpu_ir_carg(vec2(z.x, abs(z.y))), -s * _gpu_ir_cln2z(z));
  vec2 p = _gpu_ir_cinvpm(z, -1.0);
  vec2 q = _gpu_ir_cinvpm(z, 1.0);
  vec2 a = _gpu_ir_csqrts(p.x, p.y, -s);
  vec2 b = _gpu_ir_csqrts(q.x, q.y, s);
  return vec2(2.0 * _gpu_ir_carg(vec2(b.x, a.x)), _gpu_ir_casinhr(b.x * a.y - b.y * a.x));
}`,_gpu_ir_casech:`vec2 _gpu_ir_casech(vec2 z) {
  if (z.x == 0.0 && z.y == 0.0) return vec2(uintBitsToFloat(0x7f800000u), 0.0);
  if (_gpu_ir_chypot(z.x, z.y) < 1.0e-18) return vec2(_gpu_ir_cln2z(z), z.y == 0.0 && z.x < 0.0 ? 3.141592653589793 : -_gpu_ir_carg(z));
  float s = z.y > 0.0 ? -1.0 : 1.0;
  vec2 p = _gpu_ir_cinvpm(z, -1.0);
  vec2 q = _gpu_ir_cinvpm(z, 1.0);
  vec2 a = _gpu_ir_csqrts(-p.x, -p.y, s);
  vec2 b = _gpu_ir_csqrts(q.x, q.y, s);
  return vec2(_gpu_ir_casinhr(a.x * b.x + a.y * b.y), 2.0 * _gpu_ir_carg(vec2(b.x, a.y)));
}`,_gpu_ir_cacoth:`vec2 _gpu_ir_cacoth(vec2 z) {
  float x = z.x;
  float y = z.y;
  if (_gpu_ir_chypot(x, y) > 1.0e18) {
    float h4 = _gpu_ir_chypot(0.25 * x, 0.25 * y);
    return vec2(x / 16.0 / h4 / h4, -y / 16.0 / h4 / h4);
  }
  float ax = abs(x);
  float u = 1.0 - ax;
  float d = u * u + y * y;
  float re = d < 1.0e-30 ? 0.5 * (log(_gpu_ir_chypot(1.0 + ax, y)) - log(_gpu_ir_chypot(u, y))) : 0.25 * _gpu_ir_clog1p(4.0 * ax / d);
  float m = (ax - 1.0) * (ax + 1.0) + y * y;
  float im = 2.0 * y == 0.0 ? (m < 0.0 ? (x > 0.0 ? -1.5707963267948966 : 1.5707963267948966) : 0.0) : 0.5 * _gpu_ir_carg(vec2(m, -2.0 * y));
  return vec2(x < 0.0 ? -re : re, im);
}`,_gpu_ir_cln:`vec2 _gpu_ir_cln(vec2 a) {
  return vec2(log(_gpu_ir_chypot(a.x, a.y)), _gpu_ir_carg(a));
}`,_gpu_ir_csqrt:`vec2 _gpu_ir_csqrt(vec2 a) {
  float t = sqrt(0.5 * _gpu_ir_chypot(a.x, a.y) + 0.5 * abs(a.x));
  if (a.x >= 0.0) return vec2(t, 0.5 * a.y / t);
  return vec2(0.5 * abs(a.y) / t, a.y < 0.0 ? -t : t);
}`,_gpu_ir_ccot:`vec2 _gpu_ir_ccot(vec2 a) {
  if (abs(a.y) > 20.0) return vec2(4.0 * sin(a.x) * cos(a.x) * exp(-2.0 * abs(a.y)), -sign(a.y));
  if (abs(a.x) + abs(a.y) < 0.01) return _gpu_ir_cinv(a) - a / 3.0;
  float s = sin(a.x), c = cos(a.x), sh = sinh(a.y), ch = cosh(a.y);
  return vec2(s * c, -sh * ch) / (s * s + sh * sh);
}`,_gpu_ir_ccsc:`vec2 _gpu_ir_ccsc(vec2 a) {
  if (abs(a.y) > 20.0) return 2.0 * exp(-abs(a.y)) * vec2(sin(a.x), -sign(a.y) * cos(a.x));
  if (abs(a.x) + abs(a.y) < 0.01) return _gpu_ir_cinv(a) + a / 6.0;
  float s = sin(a.x), c = cos(a.x), sh = sinh(a.y), ch = cosh(a.y);
  return vec2(s * ch, -c * sh) / (s * s + sh * sh);
}`,_gpu_ir_ccsch:`vec2 _gpu_ir_ccsch(vec2 a) {
  if (abs(a.x) > 20.0) return 2.0 * exp(-abs(a.x)) * vec2(sign(a.x) * cos(a.y), -sin(a.y));
  if (abs(a.x) + abs(a.y) < 0.01) return _gpu_ir_cinv(a) - a / 6.0;
  float sh = sinh(a.x), ch = cosh(a.x), s = sin(a.y), c = cos(a.y);
  return vec2(sh * c, -ch * s) / (sh * sh + s * s);
}`,_gpu_ir_ccoth:`vec2 _gpu_ir_ccoth(vec2 a) {
  if (abs(a.x) > 20.0) return vec2(sign(a.x), -4.0 * sin(a.y) * cos(a.y) * exp(-2.0 * abs(a.x)));
  if (abs(a.x) + abs(a.y) < 0.01) return _gpu_ir_cinv(a) + a / 3.0;
  float sh = sinh(a.x), ch = cosh(a.x), s = sin(a.y), c = cos(a.y);
  return vec2(sh * ch, -s * c) / (sh * sh + s * s);
}`,_gpu_ir_clog10:`vec2 _gpu_ir_clog10(vec2 a) {
  return vec2(log(_gpu_ir_chypot(a.x, a.y)), _gpu_ir_carg(a)) * 0.4342944819032518;
}`,_gpu_ir_croot:`vec2 _gpu_ir_croot(vec2 a, vec2 b) {
  if (a.y == 0.0 && b.y == 0.0 && b.x == floor(b.x) && mod(b.x, 2.0) == 1.0) return vec2(_gpu_ir_root(a.x, b.x), 0.0);
  vec2 e = _gpu_ir_cinv(b);
  if (a.x == 0.0 && a.y == 0.0) return e.x > 0.0 ? vec2(0.0) : vec2(${ts});
  vec2 l = vec2(log(_gpu_ir_chypot(a.x, a.y)), _gpu_ir_carg(a));
  vec2 w = vec2(e.x * l.x - e.y * l.y, e.x * l.y + e.y * l.x);
  return exp(w.x) * vec2(cos(w.y), sin(w.y));
}`},uAr={_gpu_ir_carg:["_gpu_ir_carg"],_gpu_ir_root:["_gpu_ir_root"],_gpu_ir_sincospi:["_gpu_ir_sincospi"],_gpu_ir_gamma:["_gpu_ir_sincospi","_gpu_ir_gamma"],_gpu_ir_gammaln:["_gpu_ir_sincospi","_gpu_ir_gammaln"],_gpu_ir_digamma:["_gpu_ir_sincospi","_gpu_ir_digamma"],_gpu_ir_trigamma:["_gpu_ir_sincospi","_gpu_ir_trigamma"],_gpu_ir_zeta:["_gpu_ir_sincospi","_gpu_ir_gamma","_gpu_ir_gammaln","_gpu_ir_zeta"]};
var Jd=(t,e)=>({text:`${t}(${Array.from({length:e},(i,n)=>`$${n}`).join(", ")})`,helpers:Pyt(t)}),Z7t=t=>`($1 == floor($1) && $1 != 0.0 && abs($1) <= float($#0) ? ${t("$1 > 0.0 ? int($1) - 1 : $#0 + int($1)")} : ${ts})`,A7=(t,e=ts)=>({text:`($1 == floor($1) && $1 != 0.0 && abs($1) <= float($0_count) ? ${t}($0, $1 > 0.0 ? int($1) - 1 : $0_count + int($1)) : ${e})`,helpers:[t]}),_Ae=(t,e)=>({[t]:A7(e),[t.replace(/^arr\.get(\.int)?/,i=>`${i}.r`)]:A7(e)}),cAr=CN({nativeVectors:!0,ops:{...$se,"div.q":{text:"_gpu_ir_quot($0, $1)",helpers:["_gpu_ir_quot"]},pow:{text:"_gpu_ir_pow($0, $1)",helpers:["_gpu_ir_pow"]},"pow.nonnegative":{text:"_gpu_ir_pow_nonnegative($0, $1)",helpers:["_gpu_ir_pow_nonnegative"]},...G1("",["sqrt","abs","exp"]),ln:`($0 > 0.0 ? log($0) : ${ts})`,log10:`($0 > 0.0 ? log($0) * 0.4342944819032518 : ${ts})`,log2:`($0 > 0.0 ? log2($0) : ${ts})`,"ln.positive":"log($0)","log10.positive":"(log($0) * 0.4342944819032518)","log2.positive":"log2($0)",...G1("",["sin","cos","tan"]),cot:"(1.0 / tan($0))",sec:"(1.0 / cos($0))",csc:"(1.0 / sin($0))",...G1("",["sinh","cosh"]),tanh:"(abs($0) > 20.0 ? sign($0) : tanh($0))",coth:"(1.0 / (abs($0) > 20.0 ? sign($0) : tanh($0)))",sech:"(1.0 / cosh($0))",csch:"(1.0 / sinh($0))",asin:`(abs($0) <= 1.0 ? asin($0) : ${ts})`,acos:`(abs($0) <= 1.0 ? acos($0) : ${ts})`,acosh:`($0 >= 1.0 ? acosh($0) : ${ts})`,atanh:`(abs($0) < 1.0 ? atanh($0) : ${ts})`,acot:"($0 > 0.0 ? atan(1.0 / $0) : 1.5707964 - atan($0))",asec:{text:`(abs($0) >= 1.0 ? _gpu_ir_acos(1.0 / $0) : ${ts})`,helpers:["_gpu_ir_acos"]},acsc:`(abs($0) >= 1.0 ? asin(1.0 / $0) : ${ts})`,acoth:{text:"_gpu_ir_acoth($0)",helpers:["_gpu_ir_acoth"]},asech:{text:"_gpu_ir_asech($0)",helpers:["_gpu_ir_log1p","_gpu_ir_asech"]},acsch:{text:"_gpu_ir_acsch($0)",helpers:["_gpu_ir_log1p","_gpu_ir_acsch"]},hav:{text:"_gpu_ir_hav($0)",helpers:["_gpu_ir_sincospi","_gpu_ir_hav"]},atan2:"($0 == 0.0 && $1 == 0.0 ? 0.0 : atan($0, $1))",hypot:"length(vec2($0, $1))",chop:"(abs($0) <= $1 ? 0.0 : $0)",root:{text:"_gpu_ir_root($0, $1)",helpers:["_gpu_ir_root"]},"factorial.int":{text:"_gpu_ir_factorial($0)",helpers:["_gpu_ir_factorial"]},gcd:{text:"_gpu_ir_gcd($0, $1)",helpers:["_gpu_ir_gcd"]},lcm:{text:"_gpu_ir_lcm($0, $1)",helpers:["_gpu_ir_gcd","_gpu_ir_lcm"]},rgcd:{text:"_gpu_ir_rgcd($0, $1)",helpers:["_gpu_ir_rgcd"]},rlcm:{text:"_gpu_ir_rlcm($0, $1)",helpers:["_gpu_ir_rgcd","_gpu_ir_rlcm"]},binomial:{text:"_gpu_ir_binomial($0, $1)",helpers:["_gpu_ir_binomial"]},factorial:{text:"(($0) == floor($0) ? _gpu_ir_factorial($0) : _gpu_ir_gamma(($0) + 1.0))",helpers:["_gpu_ir_factorial","_gpu_ir_sincospi","_gpu_ir_gamma"]},factorial2:{text:"_gpu_ir_factorial2($0)",helpers:["_gpu_ir_factorial2"]},gamma:{text:"_gpu_ir_gamma($0)",helpers:["_gpu_ir_sincospi","_gpu_ir_gamma"]},gammaln:{text:"_gpu_ir_gammaln($0)",helpers:["_gpu_ir_sincospi","_gpu_ir_gammaln"]},erf:{text:"_gpu_ir_erf($0)",helpers:["_gpu_ir_erfc_pos","_gpu_ir_erf"]},erfc:{text:"_gpu_ir_erfc($0)",helpers:["_gpu_ir_erfc_pos","_gpu_ir_erf","_gpu_ir_erfc"]},zeta:{text:"_gpu_ir_zeta($0)",helpers:["_gpu_ir_sincospi","_gpu_ir_gamma","_gpu_ir_gammaln","_gpu_ir_zeta"]},heaviside:{text:"_gpu_ir_heaviside($0)",helpers:["_gpu_ir_heaviside"]},"remainder.int":{text:"_gpu_ir_iremainder($0, $1)",helpers:["_gpu_ir_iremainder"]},remainder:{text:"_gpu_ir_remainder($0, $1)",helpers:["_gpu_ir_fmod","_gpu_ir_remainder"]},smoothstep:{text:"_gpu_ir_smoothstep($0, $1, $2)",helpers:["_gpu_ir_smoothstep"]},invhav:`($0 >= 0.0 && $0 <= 1.0 ? 2.0 * asin(sqrt($0)) : ${ts})`,erfinv:{text:"_gpu_ir_erfinv($0)",helpers:["_gpu_ir_erfinv"]},lambertw:{text:"_gpu_ir_lambertw($0)",helpers:["_gpu_ir_lambertw"]},beta:{text:"_gpu_ir_beta($0, $1)",helpers:["_gpu_ir_sincospi","_gpu_ir_gamma","_gpu_ir_gammaln","_gpu_ir_beta"]},besselj:{text:"_gpu_ir_besselj($0, $1)",helpers:["_gpu_ir_sincospi","_gpu_ir_besselj"]},chebyshevt:{text:"_gpu_ir_orthopoly(0, $0, $1)",helpers:["_gpu_ir_orthopoly"]},chebyshevu:{text:"_gpu_ir_orthopoly(1, $0, $1)",helpers:["_gpu_ir_orthopoly"]},legendrep:{text:"_gpu_ir_orthopoly(2, $0, $1)",helpers:["_gpu_ir_orthopoly"]},hermiteh:{text:"_gpu_ir_orthopoly(3, $0, $1)",helpers:["_gpu_ir_orthopoly"]},laguerrel:{text:"_gpu_ir_orthopoly(4, $0, $1)",helpers:["_gpu_ir_orthopoly"]},alegendrep:{text:"_gpu_ir_alegendre($0, $1, $2)",helpers:["_gpu_ir_alegendre"]},sphharmy:{text:"_gpu_ir_sphharm($0, $1, $2, $3)",helpers:["_gpu_ir_sincospi","_gpu_ir_sphharm"]},digamma:{text:"_gpu_ir_digamma($0)",helpers:["_gpu_ir_sincospi","_gpu_ir_digamma"]},trigamma:{text:"_gpu_ir_trigamma($0)",helpers:["_gpu_ir_sincospi","_gpu_ir_trigamma"]},sinc:"(abs($0) < 0.5 ? 1.0 - $0 * $0 * (0.16666666666666666 - $0 * $0 * (0.008333333333333333 - $0 * $0 * (0.0001984126984126984 - $0 * $0 * 2.7557319223985893e-6))) : sin($0) / $0)",fresnelc:{text:"_gpu_ir_fresnelc($0)",helpers:["_gpu_ir_polevl","_gpu_ir_fresnel_fg","_gpu_ir_fresnelc"]},fresnels:{text:"_gpu_ir_fresnels($0)",helpers:["_gpu_ir_polevl","_gpu_ir_fresnel_fg","_gpu_ir_fresnels"]},deg:"radians($0)",...G1("",["floor","ceil"]),round:{text:"_gpu_ir_round($0)",helpers:["_gpu_ir_round"]},mod:{text:"_gpu_ir_fmod($0, $1)",helpers:["_gpu_ir_fmod"]},"mod.int":{text:"_gpu_ir_imod($0, $1)",helpers:["_gpu_ir_imod"]},max:"max($0, $1)",min:"min($0, $1)",emax:"max($0, $1)",emin:"min($0, $1)",...Tyt,eq:"($0 == $1)",ne:"($0 != $1)",...zyt,boole:"($0 ? 1.0 : 0.0)",elem:"$0[int($1)]",field:"$0[int($1)]",isnan:"isnan($0)",at:Z7t(t=>`$0[clamp(${t}, 0, $#0 - 1)]`),"elem.sampler2D":{text:"_gpu_ir_texel($0, int($1))",helpers:["_gpu_ir_texel"]},"at.sampler2D":{text:Z7t(t=>`_gpu_ir_texel($0, ${t})`),helpers:["_gpu_ir_texel"]},..._Ae("arr.get","_gpu_ir_cell_f"),..._Ae("arr.get.int","_gpu_ir_cell_u"),..._Ae("arr.get.int.isampler2D","_gpu_ir_cell_i"),..._Ae("arr.get.int.sampler2D","_gpu_ir_cell_n"),"arr.get4":A7("_gpu_ir_cell4_u",`vec4(${ts})`),"arr.get4.sampler2D":A7("_gpu_ir_cell4_n",`vec4(${ts})`),"arr.getcolor":A7("_gpu_ir_cellc_u",`vec4(${ts}, ${ts}, ${ts}, 1.0)`),"arr.getcolor.sampler2D":A7("_gpu_ir_cellc_n",`vec4(${ts}, ${ts}, ${ts}, 1.0)`),"arr.len":"float($0_count)","arr.len.isampler2D":"float($0_count)","arr.len.sampler2D":"float($0_count)",rangestep:"($1 >= $0 ? 1.0 : -1.0)",...G1("",["trunc","sign","fract","atan"]),asinh:"(sign($0) * asinh(abs($0)))",...gAr,cplx:"vec2($0, 0.0)",cadd:"($0 + $1)",csub:"($0 - $1)",cneg:"(-$0)",cre:"$0.x",cim:"$0.y",cconj:"($0 * vec2(1.0, -1.0))",cabs:"length($0)",carg:{text:"_gpu_ir_carg($0)",helpers:["_gpu_ir_carg"]},mandelbrot:{text:"_gpu_ir_julia(vec2(0.0), $0, $1)",helpers:["_gpu_ir_fractal_smooth","_gpu_ir_julia"]},julia:{text:"_gpu_ir_julia($0, $1, $2)",helpers:["_gpu_ir_fractal_smooth","_gpu_ir_julia"]},ceq:"($0 == $1)",cne:"($0 != $1)",...Object.fromEntries(Object.entries(v7t).map(([t,[e,...i]])=>[`c${t}`,{text:`_gpu_ir_c${t}($0${e?", $1":""})`,helpers:[...i.some(n=>n.includes("_gpu_ir_carg("))?["_gpu_ir_carg"]:[],`_gpu_ir_c${t}`]}])),...Object.fromEntries(["asin","acos","atan","asinh","acosh","atanh","acsc","asec","asech","acoth"].map(t=>[`c${t}`,Jd(`_gpu_ir_c${t}`,1)])),cln:Jd("_gpu_ir_cln",1),csqrt:Jd("_gpu_ir_csqrt",1),ccot:Jd("_gpu_ir_ccot",1),ccsc:Jd("_gpu_ir_ccsc",1),ccsch:Jd("_gpu_ir_ccsch",1),ccoth:Jd("_gpu_ir_ccoth",1),clog10:Jd("_gpu_ir_clog10",1),croot:Jd("_gpu_ir_croot",2),polygamma:Jd("_gpu_ir_polygamma",2),hurwitzzeta:Jd("_gpu_ir_hurwitz_zeta",2),zetagen:Jd("_gpu_ir_zeta_generalized",2),lerchphi:Jd("_gpu_ir_lerch_phi",3),polylog:Jd("_gpu_ir_poly_log",2),harmonic:Jd("_gpu_ir_harmonic",1),harmonic2:Jd("_gpu_ir_harmonic2",2),cgamma:Jd("_gpu_ir_cgamma",1),czeta:Jd("_gpu_ir_czeta",1),churwitzzeta:Jd("_gpu_ir_churwitz_zeta",2),cpolygamma:Jd("_gpu_ir_cpolygamma",2),czetagen:Jd("_gpu_ir_czeta_generalized",2),cdigamma:{text:"_gpu_ir_cpolygamma(0.0, $0)",helpers:Pyt("_gpu_ir_cpolygamma")},clerchphi:Jd("_gpu_ir_clerch_phi",3),cpolylog:Jd("_gpu_ir_cpolylog",2)},helpers:{_gpu_ir_pow:`float _gpu_ir_pow(float a, float b) {
  int n = int(clamp(b, 0.0, 16.0));
  float a2 = a * a, a4 = a2 * a2, a8 = a4 * a4;
  float q = mix(1.0, a, (n & 1) != 0) * mix(1.0, a2, (n & 2) != 0) * mix(1.0, a4, (n & 4) != 0) * mix(1.0, a8, n >= 8) * mix(1.0, a8, n == 16);
  bool k = b == floor(b);
  float r = pow(abs(a), b);
  r = mix(r, mix(${ts}, mix(-r, r, mod(b, 2.0) == 0.0), k), a < 0.0);
  r = mix(r, 1.0, b == 0.0);
  r = mix(r, uintBitsToFloat(0x7f800000u), a == 0.0 && b < 0.0);
  r = mix(r, ${ts}, isnan(a) || isnan(b) || (b == 0.0 && (a == 0.0 || isinf(a))));
  return mix(r, q, k && b >= 1.0 && b <= 16.0);
}`,_gpu_ir_pow_nonnegative:`float _gpu_ir_pow_nonnegative(float a, float b) {
  return mix(pow(a, b), ${ts}, !(a >= 0.0) || isnan(b) || (a == 0.0 && b <= 0.0));
}`,_gpu_ir_round:`float _gpu_ir_round(float x) {
  float a = abs(x);
  float r = floor(a);
  if (a - r >= 0.5) r += 1.0;
  return x < 0.0 ? -r : r;
}`,_gpu_ir_fmod:`float _gpu_ir_fmod(float x, float y) {
  float r = mod(mod(x, y), y);
  r = r + y * (1.0 - step(0.0, r * sign(y)));
  return r - y * step(abs(y), r * sign(y));
}`,_gpu_ir_imod:`float _gpu_ir_imod(float a, float b) {
  if (b == 0.0) return ${ts};
  int ia = int(a), ib = int(b);
  int r = ia - ib * (ia / ib);
  if (r != 0 && (r < 0) != (ib < 0)) r += ib;
  return float(r);
}`,_gpu_ir_root:`float _gpu_ir_root(float x, float n) {
  if (x == 0.0 && n > 0.0) return 0.0;
  if (n == 0.0) return ${ts};
  if (x >= 0.0) return pow(x, 1.0 / n);
  return n == floor(n) && mod(n, 2.0) == 1.0 ? -pow(-x, 1.0 / n) : ${ts};
}`,_gpu_ir_quot:`float _gpu_ir_quot(float a, float q) {
  float r = a / q;
  float m = floor(2.0 * r + 0.5);
  return abs(a) < 8388608.0 && m * q == 2.0 * a ? 0.5 * m : r;
}`,_gpu_ir_factorial:`float _gpu_ir_factorial(float n) {
  if (n < 0.0 || n > 34.0) return uintBitsToFloat(0x7f800000u);
  float r = 1.0;
  for (int i = 2; i <= 34; i++) if (float(i) <= n) r *= float(i);
  return r;
}`,_gpu_ir_gcd:`float _gpu_ir_gcd(float a, float b) {
  int x = abs(int(a)), y = abs(int(b));
  for (int i = 0; i < 64 && y != 0; i++) { int t = x % y; x = y; y = t; }
  return float(x);
}`,_gpu_ir_lcm:`float _gpu_ir_lcm(float a, float b) {
  if (a == 0.0 || b == 0.0) return 0.0;
  return abs(a) / _gpu_ir_gcd(a, b) * abs(b);
}`,_gpu_ir_rgcd:`float _gpu_ir_rgcd(float a, float b) {
  a = abs(a); b = abs(b);
  if ((floatBitsToUint(a) & 0x7FFFFFFFu) >= 0x7F800000u || (floatBitsToUint(b) & 0x7FFFFFFFu) >= 0x7F800000u) return ${ts};
  if (a == 0.0) return b;
  if (b == 0.0) return a;
  if (a == floor(a) && b == floor(b)) {
    if (max(a, b) >= 2147483648.0) return ${ts};
    int x = int(a), y = int(b);
    for (int i = 0; i < 64 && y != 0; i++) { int t = x % y; x = y; y = t; }
    return float(x);
  }
  float mn = min(a, b), tol = 1e-6 * max(a, b);
  for (int i = 0; i < 64 && b > tol; i++) { float t = mod(a, b); a = b; b = t; }
  return min(a, mn);
}`,_gpu_ir_rlcm:`float _gpu_ir_rlcm(float a, float b) {
  if (a == 0.0 || b == 0.0) return 0.0;
  float q = abs(a) / _gpu_ir_rgcd(a, b);
  if (a == floor(a) && b == floor(b) && q < 8388608.0) q = floor(q + 0.5);
  return q * abs(b);
}`,_gpu_ir_binomial:`float _gpu_ir_binomial(float n, float k) {
  float s = 1.0;
  if (k < 0.0) {
    if (n >= 0.0 || n < k) return 0.0;
    s = mod(n - k, 2.0) == 0.0 ? 1.0 : -1.0;
    float m = -k - 1.0;
    k = min(-n - 1.0, n - k);
    n = m;
  } else if (n < 0.0) {
    s = mod(k, 2.0) == 0.0 ? 1.0 : -1.0;
    float m = k - n - 1.0;
    k = min(k, -n - 1.0);
    n = m;
  }
  if (k > n) return 0.0;
  float j = min(k, n - k);
  if (j > 130.0) return s * uintBitsToFloat(0x7f800000u);
  float r = 1.0;
  for (int i = 1; i <= 130; i++) {
    if (float(i) > j) break;
    float p = r * (n - j + float(i));
    r = p < 16777216.0
      ? floor(p / float(i) + 0.5)
      : r * ((n - j + float(i)) / float(i));
  }
  return s * r;
}`,_gpu_ir_factorial2:`float _gpu_ir_factorial2(float n) {
  if (n != floor(n)) return ${ts};
  if (n < 0.0) {
    if (mod(n, 2.0) == 0.0) return uintBitsToFloat(0x7f800000u);
    float m = -n;
    float r = mod((m - 1.0) * 0.5, 2.0) == 0.0 ? 1.0 : -1.0;
    for (int k = 3; k < 200; k += 2) {
      if (float(k) > m - 2.0 || r == 0.0) break;
      r /= float(k);
    }
    return r;
  }
  if (n > 128.0) return uintBitsToFloat(0x7f800000u);
  float r = 1.0;
  for (int k = 0; k < 64; k++) {
    float v = n - 2.0 * float(k);
    if (v <= 1.0) break;
    r *= v;
  }
  return r;
}`,_gpu_ir_gamma:`float _gpu_ir_gamma(float z) {
  if (z <= 0.0 && z == floor(z)) return uintBitsToFloat(0x7f800000u);
  if (z > 35.5) return uintBitsToFloat(0x7f800000u);
  float x = z < 0.5 ? 1.0 - z : z;
  float g;
  if (x == floor(x)) {
    g = 1.0;
    for (int i = 2; i < 36; i++) if (float(i) < x) g *= float(i);
  } else {
    float w = fract(x);
    float q = 1.0;
    for (int i = 1; i < 36; i++) if (float(i) + w < x) q *= float(i) + w;
    float a = 0.99999999999980993 + 676.5203681218851 / (w + 1.0) - 1259.1392167224028 / (w + 2.0) + 771.32342877765313 / (w + 3.0) - 176.61502916214059 / (w + 4.0) + 12.507343278686905 / (w + 5.0) - 0.13857109526572012 / (w + 6.0) + 9.9843695780195716e-6 / (w + 7.0) + 1.5056327351493116e-7 / (w + 8.0);
    float t = w + 7.5;
    g = 2.5066282746310002 * pow(t, w + 0.5) * exp(-t) * a * q;
    // The sum is Γ(w + 1): below 1, x is w.
    if (x < 1.0) g /= x;
  }
  if (z >= 0.5) return g;
  return 3.14159265 / (_gpu_ir_sincospi(z).x * g);
}`,_gpu_ir_gammaln:`float _gpu_ir_gammaln(float z) {
  if (z <= 0.0 && z == floor(z)) return uintBitsToFloat(0x7f800000u);
  float x = z < 0.0 ? 1.0 - z : z;
  float p = 1.0;
  for (int i = 0; i < 8; i++) {
    if (x >= 8.0) break;
    p *= x;
    x += 1.0;
  }
  float x2 = 1.0 / (x * x);
  float r = (x - 0.5) * log(x) - x + 0.91893853320467274 + (1.0 / 12.0 - x2 * (1.0 / 360.0 - x2 * (1.0 / 1260.0 - x2 / 1680.0))) / x - log(p);
  if (z > 0.0) return r;
  return 1.1447298858494002 - log(abs(_gpu_ir_sincospi(z).x)) - r;
}`,_gpu_ir_erfc_pos:`float _gpu_ir_erfc_pos(float y) {
  if (y >= 10.0) return 0.0;
  float t = 1.0 / (1.0 + 0.5 * y);
  float p = -1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))));
  float h = floor(y * 16.0) / 16.0;
  return t * exp(-h * h) * exp(p - (y - h) * (y + h));
}`,_gpu_ir_erf:`float _gpu_ir_erf(float x) {
  float y = abs(x);
  if (y < 0.5) {
    float s = x * x;
    return 1.1283791670955126 * x * (1.0 - s * (1.0 / 3.0 - s * (0.1 - s * (1.0 / 42.0 - s * (1.0 / 216.0 - s / 1320.0)))));
  }
  float r = 1.0 - _gpu_ir_erfc_pos(y);
  return x < 0.0 ? -r : r;
}`,_gpu_ir_erfc:`float _gpu_ir_erfc(float x) {
  if (abs(x) < 0.5) return 1.0 - _gpu_ir_erf(x);
  return x > 0.0 ? _gpu_ir_erfc_pos(x) : 2.0 - _gpu_ir_erfc_pos(-x);
}`,_gpu_ir_zeta:`float _gpu_ir_zeta(float s) {
  if (s == 1.0) return uintBitsToFloat(0x7f800000u);
  if (s == 0.0) return -0.5;
  if (s < 0.0 && mod(s, 2.0) == 0.0) return 0.0;
  float t = s < 0.5 ? 1.0 - s : s;
  float sum = 0.0;
  for (int k = 1; k < 10; k++) sum += pow(float(k), -t);
  float nt = pow(10.0, -t);
  // t - 1 exactly: 1 - s rounds next to s = 0, where the pole term is
  // about 1/s (ζ(-1e-6) was -0.5243).
  sum += 10.0 * nt / (s < 0.5 ? -s : t - 1.0) + 0.5 * nt;
  float b[6] = float[6](1.0 / 12.0, -1.0 / 720.0, 1.0 / 30240.0, -1.0 / 1209600.0, 1.0 / 47900160.0, -691.0 / 1307674368000.0);
  float c = t * nt * 0.1;
  for (int k = 0; k < 6; k++) {
    sum += b[k] * c;
    float m = t + float(2 * k);
    c *= (m + 1.0) * (m + 2.0) * 0.01;
  }
  if (s >= 0.5) return sum;
  float sn = _gpu_ir_sincospi(0.5 * s).x;
  // (2π)^(s-1) Γ(1 - s), in log form where Γ(1 - s) overflows.
  float m = t > 34.0 ? exp(_gpu_ir_gammaln(t) + (s - 1.0) * 1.8378771) : pow(6.2831853, s - 1.0) * _gpu_ir_gamma(t);
  return 2.0 * sn * m * sum;
}`,_gpu_ir_acoth:`float _gpu_ir_acoth(float x) {
  float a = abs(x);
  if (!(a >= 1.0)) return ${ts};
  float r;
  if (a == 1.0) r = uintBitsToFloat(0x7f800000u);
  else {
    float u = 1.0 / a;
    if (u < 0.1) {
      float u2 = u * u;
      r = u * (1.0 + u2 * (1.0 / 3.0 + u2 * (0.2 + u2 * (1.0 / 7.0 + u2 * (1.0 / 9.0 + u2 * (1.0 / 11.0 + u2 / 13.0))))));
    } else r = 0.5 * log((a + 1.0) / (a - 1.0));
  }
  return x < 0.0 ? -r : r;
}`,_gpu_ir_asech:`float _gpu_ir_asech(float x) {
  if (!(x >= 0.0 && x <= 1.0)) return ${ts};
  if (x == 0.0) return uintBitsToFloat(0x7f800000u);
  return _gpu_ir_log1p(sqrt((1.0 - x) * (1.0 + x))) - log(x);
}`,_gpu_ir_acsch:`float _gpu_ir_acsch(float x) {
  if (x == 0.0) return uintBitsToFloat(0x7f800000u);
  float a = abs(x);
  float r;
  if (a < 1e-10) r = 0.69314718 - log(a);
  else {
    float u = 1.0 / a;
    r = _gpu_ir_log1p(u + u * u / (1.0 + sqrt(1.0 + u * u)));
  }
  return x < 0.0 ? -r : r;
}`,_gpu_ir_heaviside:`float _gpu_ir_heaviside(float x) {
  if ((floatBitsToUint(x) & 0x7FFFFFFFu) > 0x7F800000u) return x;
  if (x < 0.0) return 0.0;
  if (x > 0.0) return 1.0;
  return 0.5;
}`,_gpu_ir_iremainder:`float _gpu_ir_iremainder(float a, float b) {
  if (b == 0.0) return ${ts};
  int ia = int(a), ib = abs(int(b));
  int r = abs(ia) % ib;
  if (ia < 0) r = -r;
  int h = 2 * abs(r);
  if (h > ib || (h == ib && (r > 0) == (b > 0.0))) r -= r > 0 ? ib : -ib;
  return float(r);
}`,_gpu_ir_remainder:`float _gpu_ir_remainder(float a, float b) {
  if (b == 0.0) return ${ts};
  float ib = abs(b);
  float r = _gpu_ir_fmod(abs(a), ib);
  if (a < 0.0) r = -r;
  float h = 2.0 * abs(r);
  if (h > ib || (h == ib && (r > 0.0) == (b > 0.0))) r -= r > 0.0 ? ib : -ib;
  return r;
}`,_gpu_ir_smoothstep:`float _gpu_ir_smoothstep(float e0, float e1, float x) {
  if ((floatBitsToUint(e0) & 0x7FFFFFFFu) > 0x7F800000u || (floatBitsToUint(e1) & 0x7FFFFFFFu) > 0x7F800000u || (floatBitsToUint(x) & 0x7FFFFFFFu) > 0x7F800000u) return ${ts};
  if (e0 == e1) return x < e0 ? 0.0 : 1.0;
  float t = clamp((x - e0) / (e1 - e0), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}`,_gpu_ir_erfinv:`float _gpu_ir_erfinv(float x) {
  if (abs(x) == 1.0) return x * uintBitsToFloat(0x7f800000u);
  if (!(abs(x) < 1.0)) return ${ts};
  float w = -log((1.0 - x) * (1.0 + x));
  float p;
  if (w < 5.0) {
    w = w - 2.5;
    p = 2.81022636e-08;
    p = 3.43273939e-07 + p * w;
    p = -3.5233877e-06 + p * w;
    p = -4.39150654e-06 + p * w;
    p = 0.00021858087 + p * w;
    p = -0.00125372503 + p * w;
    p = -0.00417768164 + p * w;
    p = 0.246640727 + p * w;
    p = 1.50140941 + p * w;
  } else {
    w = sqrt(w) - 3.0;
    p = -0.000200214257;
    p = 0.000100950558 + p * w;
    p = 0.00134934322 + p * w;
    p = -0.00367342844 + p * w;
    p = 0.00573950773 + p * w;
    p = -0.0076224613 + p * w;
    p = 0.00943887047 + p * w;
    p = 1.00167406 + p * w;
    p = 2.83297682 + p * w;
  }
  return p * x;
}`,_gpu_ir_lambertw:`float _gpu_ir_lambertw(float x) {
  if (!(x > -0.36787945)) return ${ts};
  if (x >= uintBitsToFloat(0x7f800000u)) return x;
  float d = (x + 0.36787945) + x * 2.4871612e-8;
  if (x == 0.0) return 0.0;
  if (d < 0.01) {
    float p = sqrt(5.4365637 * d);
    return -1.0 + p * (1.0 + p * (-0.33333333 + p * (0.15277778 + p * (-0.07962963 + p * (0.044502314 + p * (-0.025984716 + p * (0.015635632 + p * (-0.0096168919 + p * 0.0060145431))))))));
  }
  float w;
  if (x > 2.7182818) {
    float l = log(x);
    float ll = log(l);
    w = x < 100.0 ? l - ll : l - ll + ll / l;
    for (int i = 0; i < 8; i++) {
      float next = w / (1.0 + w) * (1.0 + l - log(w));
      bool done = abs(next - w) <= 1e-7 * w;
      w = next;
      if (done) break;
    }
    return w;
  }
  if (x < -0.25) {
    float p = sqrt(5.4365637 * d);
    w = -1.0 + p * (1.0 + p * (-0.33333333 + p * 0.15277778));
  } else {
    float l = log(1.0 + x);
    w = l * (1.0 - log(1.0 + l) / (2.0 + l));
  }
  for (int i = 0; i < 8; i++) {
    float ew = exp(w);
    float f = w * ew - x;
    float delta = f / (ew * (w + 1.0) - f * (w + 2.0) / (2.0 * (w + 1.0)));
    w -= delta;
    if (abs(delta) <= 1e-7 * abs(w)) break;
  }
  return w;
}`,_gpu_ir_beta:`float _gpu_ir_beta(float a, float b) {
  if (a == floor(a) && b == floor(b) && (a <= 0.0) != (b <= 0.0)) {
    float n = -min(a, b), m = max(a, b);
    if (n < m) return ${ts};
    if (m <= 100.0) {
      float r = -1.0 / n;
      for (int k = 1; k < 100; k++) {
        if (float(k) >= m) break;
        r *= float(k) / (float(k) - n);
      }
      return r;
    }
  }
  if (a > 0.0 && b > 0.0 && a + b > 30.0)
    return exp(_gpu_ir_gammaln(a) + _gpu_ir_gammaln(b) - _gpu_ir_gammaln(a + b));
  return _gpu_ir_gamma(a) * _gpu_ir_gamma(b) / _gpu_ir_gamma(a + b);
}`,_gpu_ir_digamma:`float _gpu_ir_digamma(float x) {
  const float PI = 3.14159265358979;
  if (x <= 0.0 && x == floor(x))
    return x >= -3.4028234663852886e38 ? uintBitsToFloat(0x7f800000u) : ${ts};
  float result = 0.0;
  float z = x;
  if (x < 0.0) {
    float r = x - floor(x + 0.5);
    vec2 sc = _gpu_ir_sincospi(x);
    result = -PI * sc.y / sc.x;
    z = 1.0 - x;
  }
  for (int k = 0; k < 6; k++) {
    if (z >= 6.0) break;
    result -= 1.0 / z;
    z += 1.0;
  }
  float z2 = 1.0 / (z * z);
  return result + (log(z) - 0.5 / z -
    z2 * (1.0 / 12.0 - z2 * (1.0 / 120.0 - z2 * (1.0 / 252.0 - z2 / 240.0))));
}`,_gpu_ir_trigamma:`float _gpu_ir_trigamma(float x) {
  const float PI = 3.14159265358979;
  if (x <= 0.0 && x == floor(x))
    return x >= -3.4028234663852886e38 ? uintBitsToFloat(0x7f800000u) : ${ts};
  float result = 0.0;
  float sgn = 1.0;
  float z = x;
  if (x < 0.0) {
    float sr = _gpu_ir_sincospi(x).x;
    result = PI * PI / (sr * sr);
    sgn = -1.0;
    z = 1.0 - x;
  }
  float t = 0.0;
  for (int k = 0; k < 6; k++) {
    if (z >= 6.0) break;
    t += 1.0 / (z * z);
    z += 1.0;
  }
  float z2 = 1.0 / (z * z);
  t += 1.0 / z + 0.5 * z2 +
    z2 / z * (1.0 / 6.0 - z2 * (1.0 / 30.0 - z2 * (1.0 / 42.0 - z2 / 30.0)));
  return result + sgn * t;
}`,_gpu_ir_besselj:`float _gpu_ir_besselj(float order, float x) {
  int n = int(order);
  if (x == 0.0) return n == 0 ? 1.0 : 0.0;
  float sgn = 1.0;
  if (n < 0) {
    n = -n;
    if (n % 2 != 0) sgn = -1.0;
  }
  if (x < 0.0) {
    x = -x;
    if (n % 2 != 0) sgn = -sgn;
  }
  int M = max(n + 20, int(ceil(x)) + 30);
  if (M % 2 != 0) M += 1;
  if (x > 25.0 + float(n * n) / 2.0 || M > 400) {
    float mu = 4.0 * float(n) * float(n);
    float P = 1.0, Q = 0.0, ak = 1.0, kf = 1.0;
    for (int k = 1; k <= 12; k++) {
      float c = float(2 * k - 1);
      ak *= mu - c * c;
      kf *= float(k);
      float contrib = ak / (kf * pow(8.0 * x, float(k)));
      if (k % 2 == 1) {
        if (((k - 1) / 2) % 2 == 0) Q += contrib;
        else Q -= contrib;
      } else {
        if ((k / 2) % 2 == 1) P -= contrib;
        else P += contrib;
      }
      if (abs(contrib) < 1e-7) break;
    }
    vec2 sc = _gpu_ir_sincospi(x * 0.31830988618379067 - (float(n) / 2.0 + 0.25));
    return sgn * sqrt(2.0 / (3.14159265358979 * x)) * (P * sc.y - Q * sc.x);
  }
  if (x * x < 4.0 * float(n + 1)) {
    float negQ = -(x * x) / 4.0;
    float term = 1.0;
    for (int i = 1; i <= n; i++) term *= (x / 2.0) / float(i);
    float s = term;
    for (int k = 1; k <= 60; k++) {
      term *= negQ / (float(k) * float(n + k));
      s += term;
      if (abs(term) < abs(s) * 1e-7) break;
    }
    return sgn * s;
  }
  float jp1 = 0.0;
  float jk = 1.0;
  float jn = M == n ? 1.0 : 0.0;
  float norm = 2.0;
  for (int i = 0; i < 400; i++) {
    int k = M - i;
    if (k < 1) break;
    float jm1 = (2.0 * float(k) / x) * jk - jp1;
    jp1 = jk;
    jk = jm1;
    if (k - 1 == n) jn = jk;
    if (k - 1 == 0) norm += jk;
    else if ((k - 1) % 2 == 0) norm += 2.0 * jk;
    if (abs(jk) > 1e15) {
      jk *= 1e-15; jp1 *= 1e-15; jn *= 1e-15; norm *= 1e-15;
    }
  }
  return sgn * jn / norm;
}`,_gpu_ir_orthopoly:`float _gpu_ir_orthopoly(int kind, float order, float x) {
  // A float outside the range of an int has no defined conversion, and a
  // degree that is not an integer has no value.
  if (abs(order) > ${Ob+2}.0 || order != floor(order)) return ${ts};
  int n = int(order);
  float sgn = 1.0;
  if (n < 0) {
    if (kind == 0) n = -n;
    else if (kind == 1) {
      if (n == -1) return 0.0;
      n = -n - 2;
      sgn = -1.0;
    } else if (kind == 2) n = -n - 1;
    else return ${ts};
  }
  if (n > ${Ob}) return ${ts};
  float p0 = 1.0;
  if (n == 0) return sgn;
  float p1 = kind == 1 || kind == 3 ? 2.0 * x : kind == 4 ? 1.0 - x : x;
  for (int k = 1; k < n; k++) {
    float fk = float(k);
    float p2;
    if (kind <= 1) p2 = 2.0 * x * p1 - p0;
    else if (kind == 2) p2 = ((2.0 * fk + 1.0) * x * p1 - fk * p0) / (fk + 1.0);
    else if (kind == 3) p2 = 2.0 * x * p1 - 2.0 * fk * p0;
    else p2 = ((2.0 * fk + 1.0 - x) * p1 - fk * p0) / (fk + 1.0);
    p0 = p1;
    p1 = p2;
  }
  return sgn * p1;
}`,_gpu_ir_alegendre:`float _gpu_ir_alegendre(float n, float m, float x) {
  // A degree or an order that is not an integer has no value, and a float
  // outside the range of an int has no defined conversion.
  if (n != floor(n) || m != floor(m)) return ${ts};
  float d = n < 0.0 ? -n - 1.0 : n;
  if (m > d) return 0.0;
  if (m < -d || d > ${Ob}.0) return ${ts};
  int l = int(d);
  int mm = int(m);
  int k = abs(mm);
  // The value is p1 · 2^(60e), p1 rescaled when it leaves [2^-60, 2^60]: a
  // start past the floats does not become 0 or inf before the recurrence
  // brings the value back.
  const float B = 1152921504606846976.0;
  const float S = 8.673617379884035e-19;
  int e = 0;
  float w = (1.0 - x) * (1.0 + x);
  float p1 = 1.0;
  if (w >= 0.0) {
    float s = sqrt(w);
    for (int i = 1; i <= k; i++) {
      p1 *= -float(2 * i - 1) * s;
      if (abs(p1) > B) { p1 *= S; e++; } else if (p1 != 0.0 && abs(p1) < S) { p1 *= B; e--; }
    }
  } else {
    if (k % 2 == 1) return ${ts};
    for (int i = 1; 2 * i <= k; i++) {
      p1 *= float(4 * i - 3) * float(4 * i - 1) * w;
      if (abs(p1) > B) { p1 *= S; e++; } else if (p1 != 0.0 && abs(p1) < S) { p1 *= B; e--; }
    }
  }
  if (l > k) {
    float p0 = p1;
    p1 = float(2 * k + 1) * x * p0;
    for (int j = k + 1; j < l; j++) {
      float p2 = (float(2 * j + 1) * x * p1 - float(j + k) * p0) / float(j - k + 1);
      p0 = p1;
      p1 = p2;
      if (abs(p1) > B) { p0 *= S; p1 *= S; e++; }
      else if (p1 != 0.0 && abs(p1) < S && abs(p0) < S) { p0 *= B; p1 *= B; e--; }
    }
  }
  if (mm < 0) {
    if (k % 2 == 1) p1 = -p1;
    for (int j = l - k + 1; j <= l + k; j++) {
      p1 /= float(j);
      if (p1 != 0.0 && abs(p1) < S) { p1 *= B; e--; }
    }
  }
  while (e > 0 && !isinf(p1)) { p1 *= B; e--; }
  while (e < 0 && p1 != 0.0) { p1 *= S; e++; }
  return isinf(p1) ? ${ts} : p1;
}`,_gpu_ir_sphharm:`vec2 _gpu_ir_sphharm(float l, float m, float theta, float phi) {
  // A float outside the range of an int has no defined conversion.
  if (l < 0.0 || l != floor(l) || m != floor(m)) return vec2(${ts});
  if (abs(m) > l) return vec2(0.0);
  if (l > ${Ob}.0) return vec2(${ts});
  int n = int(l);
  int mm = int(m);
  int k = abs(mm);
  vec2 sc = _gpu_ir_sincospi(theta * 0.3183098861837907);
  float fk = float(k);
  // Yₖᵏ(θ, 0) = (-1)ᵏ √((2k+1)/(4π) Πᵢ (2i-1)/(2i)) sinᵏθ, as y · 2^(-60 ex):
  // y is rescaled when sinᵏθ leaves the floats, and back as the recurrence
  // grows.
  const float B = 1152921504606846976.0;
  const float S = 8.673617379884035e-19;
  int ex = 0;
  float y = 0.07957747154594767;
  for (int i = 1; i <= k; i++) y *= float(2 * i - 1) / float(2 * i);
  y = sqrt((2.0 * fk + 1.0) * y);
  for (int i = 1; i <= k; i++) {
    y *= -sc.x;
    if (y != 0.0 && abs(y) < S) { y *= B; ex++; }
  }
  if (n > k) {
    float y0 = y;
    y = sqrt(2.0 * fk + 3.0) * sc.y * y0;
    for (int j = k + 2; j <= n; j++) {
      float fj = float(j);
      float a = sqrt((4.0 * fj * fj - 1.0) / (fj * fj - fk * fk));
      float b = sqrt(((fj - 1.0) * (fj - 1.0) - fk * fk) / (4.0 * (fj - 1.0) * (fj - 1.0) - 1.0));
      float y2 = a * (sc.y * y - b * y0);
      y0 = y;
      y = y2;
      if (ex > 0 && abs(y) > B) { y0 *= S; y *= S; ex--; }
    }
  }
  while (ex > 0 && y != 0.0) { y *= S; ex--; }
  if (mm < 0 && k % 2 == 1) y = -y;
  vec2 e = _gpu_ir_sincospi(m * phi * 0.3183098861837907);
  return y * vec2(e.y, e.x);
}`,_gpu_ir_hav:`float _gpu_ir_hav(float x) {
  float s = _gpu_ir_sincospi(x * 0.15915494309189535).x;
  return s * s;
}`,_gpu_ir_sincospi:`vec2 _gpu_ir_sincospi(float u) {
  float k = floor(u + 0.5);
  float t = 3.14159265358979 * (u - k);
  float t2 = t * t;
  float s = t * (1.0 - t2 / 6.0 * (1.0 - t2 / 20.0 * (1.0 - t2 / 42.0 * (1.0 - t2 / 72.0 * (1.0 - t2 / 110.0 * (1.0 - t2 / 156.0))))));
  float c = 1.0 - t2 / 2.0 * (1.0 - t2 / 12.0 * (1.0 - t2 / 30.0 * (1.0 - t2 / 56.0 * (1.0 - t2 / 90.0 * (1.0 - t2 / 132.0 * (1.0 - t2 / 182.0))))));
  return mod(k, 2.0) == 0.0 ? vec2(s, c) : -vec2(s, c);
}`,_gpu_ir_log1p:`float _gpu_ir_log1p(float v) {
  if (v >= 0.1) return log(1.0 + v);
  return v * (1.0 - v * (0.5 - v * (1.0 / 3.0 - v * (0.25 - v * (0.2 - v * (1.0 / 6.0 - v * (1.0 / 7.0 - v * 0.125)))))));
}`,_gpu_ir_acos:`float _gpu_ir_acos(float y) {
  return atan(sqrt((1.0 - y) * (1.0 + y)), y);
}`,_gpu_ir_polevl:`float _gpu_ir_polevl(float x, float c[12], int n) {
  float r = c[0];
  for (int i = 1; i < n; i++) r = r * x + c[i];
  return r;
}`,_gpu_ir_fresnel_fg:`vec2 _gpu_ir_fresnel_fg(float x) {
  float fn[12] = float[12](4.21543555043677546506e-1, 1.43407919780758885261e-1, 1.15220955073585758835e-2, 3.450179397825740279e-4, 4.63613749287867322088e-6, 3.05568983790257605827e-8, 1.02304514164907233465e-10, 1.72010743268161828879e-13, 1.34283276233062758925e-16, 3.76329711269987889006e-20, 0.0, 0.0);
  float fd[12] = float[12](1.0, 7.51586398353378947175e-1, 1.16888925859191382142e-1, 6.44051526508858611005e-3, 1.55934409164153020873e-4, 1.8462756734893054587e-6, 1.12699224763999035261e-8, 3.60140029589371370404e-11, 5.8875453362157841001e-14, 4.52001434074129701496e-17, 1.25443237090011264384e-20, 0.0);
  float gn[12] = float[12](5.04442073643383265887e-1, 1.97102833525523411709e-1, 1.87648584092575249293e-2, 6.84079380915393090172e-4, 1.15138826111884280931e-5, 9.82852443688422223854e-8, 4.45344415861750144738e-10, 1.08268041139020870318e-12, 1.37555460633261799868e-15, 8.36354435630677421531e-19, 1.86958710162783235106e-22, 0.0);
  float gd[12] = float[12](1.0, 1.47495759925128324529, 3.37748989120019970451e-1, 2.53603741420338795122e-2, 8.14679107184306179049e-4, 1.27545075667729118702e-5, 1.04314589657571990585e-7, 4.60680728146520428211e-10, 1.10273215066240270757e-12, 1.38796531259578871258e-15, 8.39158816283118707363e-19, 1.86958710162783236342e-22);
  float t = 3.14159265 * x * x;
  float u = 1.0 / (t * t);
  float f = 1.0 - u * _gpu_ir_polevl(u, fn, 10) / _gpu_ir_polevl(u, fd, 11);
  float g = _gpu_ir_polevl(u, gn, 11) / (t * _gpu_ir_polevl(u, gd, 12));
  float n = floor(x);
  float r = x - n;
  int k = int(mod(n, 4.0));
  float m = mod(float((k * k) % 4) + 2.0 * mod(n * r, 2.0) + r * r, 4.0);
  float q = floor(m + 0.5);
  float w = 1.57079633 * (m - q);
  float w2 = w * w;
  float s0 = w * (1.0 - w2 / 6.0 * (1.0 - w2 / 20.0 * (1.0 - w2 / 42.0 * (1.0 - w2 / 72.0))));
  float c0 = 1.0 - w2 / 2.0 * (1.0 - w2 / 12.0 * (1.0 - w2 / 30.0 * (1.0 - w2 / 56.0 * (1.0 - w2 / 90.0))));
  int j = int(q) % 4;
  float s = j == 0 ? s0 : j == 1 ? c0 : j == 2 ? -s0 : -c0;
  float c = j == 0 ? c0 : j == 1 ? -s0 : j == 2 ? -c0 : s0;
  return vec2(f * s - g * c, f * c + g * s);
}`,_gpu_ir_fresnelc:`float _gpu_ir_fresnelc(float x_in) {
  float x = abs(x_in);
  float v;
  if (x < 1.6) {
    float cn[12] = float[12](-4.98843114573573548651e-8, 9.50428062829859605134e-6, -6.45191435683965050962e-4, 1.88843319396703850064e-2, -2.05525900955013891793e-1, 9.99999999999999998822e-1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
    float cd[12] = float[12](3.99982968972495980367e-12, 9.15439215774657478799e-10, 1.25001862479598821474e-7, 1.22262789024179030997e-5, 8.68029542941784300606e-4, 4.12142090722199792936e-2, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0);
    float t = x * x * x * x;
    v = x * _gpu_ir_polevl(t, cn, 6) / _gpu_ir_polevl(t, cd, 7);
  } else if (x < 1e7) {
    v = 0.5 + _gpu_ir_fresnel_fg(x).x / (3.14159265 * x);
  } else v = 0.5;
  return x_in < 0.0 ? -v : v;
}`,_gpu_ir_fresnels:`float _gpu_ir_fresnels(float x_in) {
  float x = abs(x_in);
  float v;
  if (x < 1.6) {
    float sn[12] = float[12](-2.99181919401019853726e3, 7.08840045257738576863e5, -6.29741486205862506537e7, 2.54890880573376359104e9, -4.42979518059697779103e10, 3.18016297876567817986e11, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
    float sd[12] = float[12](1.0, 2.81376268889994315696e2, 4.55847810806532581675e4, 5.1734388877009640073e6, 4.19320245898111231129e8, 2.2441179564534092094e10, 6.07366389490084914091e11, 0.0, 0.0, 0.0, 0.0, 0.0);
    float t = x * x * x * x;
    v = x * x * x * _gpu_ir_polevl(t, sn, 6) / _gpu_ir_polevl(t, sd, 7);
  } else if (x < 1e7) {
    v = 0.5 - _gpu_ir_fresnel_fg(x).y / (3.14159265 * x);
  } else v = 0.5;
  return x_in < 0.0 ? -v : v;
}`,_gpu_ir_srgb_lin:`vec3 _gpu_ir_srgb_lin(vec3 c) {
  vec3 a = abs(c);
  return sign(c) * mix(pow((a + 0.055) / 1.055, vec3(2.4)), a / 12.92, lessThanEqual(a, vec3(0.04045)));
}`,_gpu_ir_lin_srgb:`vec3 _gpu_ir_lin_srgb(vec3 l) {
  vec3 a = abs(l);
  return sign(l) * mix(1.055 * pow(a, vec3(1.0 / 2.4)) - 0.055, 12.92 * a, lessThanEqual(a, vec3(0.0031308)));
}`,_gpu_ir_p3:`vec3 _gpu_ir_p3(vec3 c) {
  return _gpu_ir_lin_srgb(mat3(0.8224619687, 0.03319419885, 0.01708263072, 0.1775380313, 0.9668058011, 0.07239744066, 0.0, 0.0, 0.9105199286) * _gpu_ir_srgb_lin(c));
}`,_gpu_ir_p3_srgb:`vec3 _gpu_ir_p3_srgb(vec3 c) {
  return _gpu_ir_lin_srgb(mat3(1.224940176, -0.04205695471, -0.01963755459, -0.2249401763, 1.042056955, -0.07863604555, 0.0, 0.0, 1.0982736) * _gpu_ir_srgb_lin(c));
}`,_gpu_ir_gamut_map:`vec3 _gpu_ir_gamut_map(vec3 c, bool p3) {
  if (any(isnan(c)) || any(isinf(c))) return vec3(${ts});
  float L = c.x, C = c.y, H = c.z;
  if (L >= 1.0) return vec3(1.0);
  if (L <= 0.0) return vec3(0.0);
  if (C < 0.0) {
    C = -C;
    H += 180.0;
  }
  vec3 s = _gpu_ir_lab_srgb(_gpu_ir_lab(vec3(L, C, H)));
  vec3 g = p3 ? _gpu_ir_p3(s) : s;
  vec3 clipped = clamp(g, 0.0, 1.0);
  if (all(greaterThanEqual(g, vec3(-1e-6))) && all(lessThanEqual(g, vec3(1.000001)))) return clipped;
  if (distance(_gpu_ir_srgb_lab(p3 ? _gpu_ir_p3_srgb(clipped) : clipped), _gpu_ir_lab(vec3(L, C, H))) < 0.02) return clipped;
  float lo = 0.0, hi = C;
  bool inside = true;
  for (int i = 0; i < 64 && hi - lo > 0.0001; i++) {
    float m = (lo + hi) / 2.0;
    s = _gpu_ir_lab_srgb(_gpu_ir_lab(vec3(L, m, H)));
    g = p3 ? _gpu_ir_p3(s) : s;
    if (inside && all(greaterThanEqual(g, vec3(-1e-6))) && all(lessThanEqual(g, vec3(1.000001)))) {
      lo = m;
      continue;
    }
    clipped = clamp(g, 0.0, 1.0);
    float e = distance(_gpu_ir_srgb_lab(p3 ? _gpu_ir_p3_srgb(clipped) : clipped), _gpu_ir_lab(vec3(L, m, H)));
    if (e < 0.02) {
      if (0.02 - e < 0.0001) return clipped;
      inside = false;
      lo = m;
    } else hi = m;
  }
  return clipped;
}`,_gpu_ir_hsv_of:`vec3 _gpu_ir_hsv_of(vec3 c) {
  vec3 s = _gpu_ir_gamut_map(c, false);
  float mx = max(max(s.x, s.y), s.z), d = mx - min(min(s.x, s.y), s.z);
  if (!(d > 1e-6)) return vec3(0.0, 0.0, mx);
  float h = 60.0 * (mx == s.x ? mod((s.y - s.z) / d, 6.0) : mx == s.y ? (s.z - s.x) / d + 2.0 : (s.x - s.y) / d + 4.0);
  return vec3(h >= 360.0 ? 0.0 : h, mx == 0.0 ? 0.0 : d / mx, mx);
}`,_gpu_ir_hsl_of:`vec3 _gpu_ir_hsl_of(vec3 c) {
  vec3 s = _gpu_ir_gamut_map(c, false);
  float mx = max(max(s.x, s.y), s.z), mn = min(min(s.x, s.y), s.z), d = mx - mn, l = (mx + mn) / 2.0;
  if (!(d > 1e-6)) return vec3(0.0, 0.0, l);
  float h = 60.0 * (mx == s.x ? mod((s.y - s.z) / d, 6.0) : mx == s.y ? (s.z - s.x) / d + 2.0 : (s.x - s.y) / d + 4.0);
  return vec3(h >= 360.0 ? 0.0 : h, l > 0.5 ? d / (2.0 - mx - mn) : d / (mx + mn), l);
}`,_gpu_ir_apca_y:`float _gpu_ir_apca_y(vec3 c) {
  vec3 s = _gpu_ir_lab_srgb(_gpu_ir_lab(c));
  float y = dot(sign(s) * pow(abs(s), vec3(2.4)), vec3(0.2126729, 0.7151522, 0.072175));
  return y >= 0.022 ? y : y + pow(0.022 - y, 1.414);
}`,_gpu_ir_apca:`float _gpu_ir_apca(float bg, float fg) {
  if (isnan(bg) || isnan(fg)) return ${ts};
  float c = 0.0;
  if (!(abs(bg - fg) < 0.0005))
    c = bg > fg ? (pow(bg, 0.56) - pow(fg, 0.57)) * 1.14 : (pow(bg, 0.65) - pow(fg, 0.62)) * 1.14;
  if (abs(c) < 0.1) return 0.0;
  return c > 0.0 ? c - 0.027 : c + 0.027;
}`,_gpu_ir_lch:`vec3 _gpu_ir_lch(vec3 c) {
  float h = c.y == 0.0 && c.z == 0.0 ? 0.0 : degrees(atan(c.z, c.y));
  return vec3(c.x, length(c.yz), h < 0.0 ? h + 360.0 : h);
}`,_gpu_ir_lab:`vec3 _gpu_ir_lab(vec3 c) {
  float h = radians(c.z);
  return vec3(c.x, c.y * cos(h), c.y * sin(h));
}`,_gpu_ir_srgb_lab:`vec3 _gpu_ir_srgb_lab(vec3 c) {
  vec3 a = abs(c);
  vec3 l = sign(c) * mix(pow((a + 0.055) / 1.055, vec3(2.4)), a / 12.92, lessThanEqual(a, vec3(0.04045)));
  vec3 m = mat3(0.4122214708, 0.2119034982, 0.0883024619, 0.5363325363, 0.6806995451, 0.2817188376, 0.0514459929, 0.1073969566, 0.6299787005) * l;
  m = sign(m) * pow(abs(m), vec3(1.0 / 3.0));
  return mat3(0.2104542553, 1.9779984951, 0.0259040371, 0.793617785, -2.428592205, 0.7827717662, -0.0040720468, 0.4505937099, -0.808675766) * m;
}`,_gpu_ir_hsv:`vec3 _gpu_ir_hsv(vec3 c) {
  vec3 k = clamp(abs(mod(c.x / 60.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  return clamp(c.z, 0.0, 1.0) * mix(vec3(1.0), k, clamp(c.y, 0.0, 1.0));
}`,_gpu_ir_hsl:`vec3 _gpu_ir_hsl(vec3 c) {
  vec3 k = clamp(abs(mod(c.x / 60.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  float l = clamp(c.z, 0.0, 1.0);
  return l + clamp(c.y, 0.0, 1.0) * (k - 0.5) * (1.0 - abs(2.0 * l - 1.0));
}`,_gpu_ir_lab_srgb:`vec3 _gpu_ir_lab_srgb(vec3 c) {
  vec3 m = mat3(1.0, 1.0, 1.0, 0.3963377774, -0.1055613458, -0.0894841775, 0.2158037573, -0.0638541728, -1.291485548) * c;
  vec3 l = mat3(4.0767416621, -1.2684380046, -0.0041960863, -3.3077115913, 2.6097574011, -0.7034186147, 0.2309699292, -0.3413193965, 1.707614701) * (m * m * m);
  vec3 a = abs(l);
  return sign(l) * mix(1.055 * pow(a, vec3(1.0 / 2.4)) - 0.055, 12.92 * a, lessThanEqual(a, vec3(0.0031308)));
}`,_gpu_ir_fractal_smooth:`float _gpu_ir_fractal_smooth(vec2 z, vec2 c, int i, int n) {
  vec2 w = z;
  int k = i;
  for (int extra = 0; extra < 16 && dot(w, w) <= 65536.0; extra++) {
    w = vec2(w.x * w.x - w.y * w.y + c.x, 2.0 * w.x * w.y + c.y);
    k++;
  }
  if (!(dot(w, w) > 65536.0)) {
    w = z;
    k = i;
  }
  return clamp((float(k) - log2(log2(dot(w, w))) + 4.0) / float(n), 0.0, 1.0);
}`,_gpu_ir_julia:`float _gpu_ir_julia(vec2 z, vec2 c, float count) {
  if (any(isinf(vec4(z, c))) || any(isnan(vec4(z, c))) || !(count > 0.0) || isinf(count)) return ${ts};
  int n = int(round(count));
  for (int i = 0; i < n; i++) {
    z = vec2(z.x * z.x - z.y * z.y + c.x, 2.0 * z.x * z.y + c.y);
    if (dot(z, z) > 4.0) return _gpu_ir_fractal_smooth(z, c, i, n);
  }
  return 1.0;
}`,_gpu_ir_carg:`float _gpu_ir_carg(vec2 a) {
  if (a.y == 0.0) {
    if (a.x < 0.0) return 3.1415927;
    return 0.0;
  }
  if (a.x == 0.0) {
    if (a.y < 0.0) return -1.5707964;
    return 1.5707964;
  }
  return atan(a.y, a.x);
}`,...Object.fromEntries(Object.entries(v7t).map(([t,[e,...i]])=>[`_gpu_ir_c${t}`,[`vec2 _gpu_ir_c${t}(vec2 a${e?", vec2 b":""}) {`,...i.map(n=>`  ${n}`),"}"].join(`
`)])),...XHi,...Object.fromEntries(Object.entries({...VHi,...FHi}).map(([t,e])=>[t,e.replace(/\s*\/\/[^\n]*/g,"")])),_gpu_ir_texel:`float _gpu_ir_texel(sampler2D v, int k) {
  int w = textureSize(v, 0).x;
  return texelFetch(v, ivec2(k % w, k / w), 0).r;
}`,...Object.fromEntries([["_gpu_ir_cell_f","float","sampler2D","$.r"],["_gpu_ir_cell_u","float","usampler2D","float($.r)"],["_gpu_ir_cell_i","float","isampler2D","float($.r)"],["_gpu_ir_cell_n","float","sampler2D","floor(255.0 * $.r + 0.5)"],["_gpu_ir_cell4_u","vec4","usampler2D","vec4($)"],["_gpu_ir_cell4_n","vec4","sampler2D","floor(255.0 * $ + 0.5)"],["_gpu_ir_cellc_u","vec4","usampler2D","vec4($) / 255.0"],["_gpu_ir_cellc_n","vec4","sampler2D","$"]].map(([t,e,i,n])=>[t,`${e} ${t}(highp ${i} v, int k) {
  int w = textureSize(v, 0).x;
  return ${n.replace("$","texelFetch(v, ivec2(k % w, k / w), 0)")};
}`]))},regions:{},constant:({value:t})=>typeof t=="number"?H_e(t):typeof t=="object"?`vec2(${H_e(t.re)}, ${H_e(t.im)})`:String(t),input:y7t,positional:y7t,length:()=>{throw new Error("slice GLSL printer: a run-time length")},list:(t,e)=>`${JM(e)}(${t.join(", ")})`,declare:(t,e,i)=>`${Jst(t,e)}${i===void 0?"":` = ${i}`};`,loopOpen:(t,e,i,n,r)=>[`int ${t}_hi = ${b7t(i)};`,`for (int ${t}_i = ${b7t(e)}; ${t}_i <= ${t}_hi${r===void 0?"":` && !${r}`}; ${t}_i++) {`,`  float ${t} = float(${t}_i);`],call:(t,e,i)=>`_fn_ir_${t}(${e.map((n,r)=>i?.[r]?.lane==="array"?`${n}, ${n}_count`:n).join(", ")})`,fn:(t,e,i,n)=>[`${JM(i)} _fn_ir_${t}(${e.map(r=>Jst(r.type,r.name)).join(", ")}) {`,...n,"}"].join(`
`)});
var T_e=2**53,uH=2**32,w7t={"add.int":"add.num","sub.int":"sub.num","neg.int":"neg.num","mul.int":"mul.num"},Uyt={lt:"<",le:"<=",gt:">",ge:">=",eq:"===",ne:"!=="},Fc="integer",d3=(t,e,i="pure")=>CN({arity:t,signatures:e,threads:!1,effect:i}),IAr=Object.freeze([d3(2,[[[Fc,Fc],Fc,"add.num"]]),d3(2,[[[Fc,Fc],Fc,"sub.num"]]),d3(1,[[[Fc],Fc,"neg.num"]]),d3(2,[[[Fc,Fc],Fc,"mul.num"]]),...Object.keys(Uyt).map(t=>d3(2,[[[Fc,Fc],"boolean",`${t}.num`]])),d3(1,[[[Fc],Fc,"point"]]),d3(1,[[[Fc],Fc,"number"]],"may-fail"),d3(2,[[["real",Fc],"real","pow.num"],[[Fc,Fc],Fc,"pow.int.num"]])]),hAr=Object.freeze({"add.num":"($0 + $1)","sub.num":"($0 - $1)","neg.num":"(-$0)","mul.num":"($0 * $1)",...Object.fromEntries(Object.entries(Uyt).map(([t,e])=>[`${t}.num`,`($0 ${e} $1 ? 'true' : 'false')`])),point:"{ lo: $0, hi: $0 }",number:"_IA.number($0)","pow.num":"_IA.pow($0, $1)","pow.int.num":"_IA.pow($0, $1)"});
var G7t=(t,e=1)=>`_IA.${t}(${e===2?"$0, $1":"$0"})`,pAr=["sqrt","square","abs","exp","ln","log10","log2","sin","cos","tan","cot","sec","csc","sinh","cosh","tanh","sech","csch","asin","acos","atan","acot","asec","acsc","asinh","acosh","atanh","coth","acoth","asech","acsch","floor","ceil","round","trunc","fract","sign","erf","erfc","gamma","gammaln","factorial","factorial2","not","sinc","heaviside","lambertw"],fAr={add:"add",sub:"sub",mul:"mul",div:"div",mod:"mod",max:"max",min:"min",emax:"max",emin:"min",hypot:"hypot",atan2:"atan2",binomial:"binomial",rbinomial:"binomial","remainder.int":"remainder",remainder:"remainder",gcd:"gcd",lcm:"lcm",lt:"less",le:"lessEqual",gt:"greater",ge:"greaterEqual",eq:"equal",ne:"notEqual",and:"and",or:"or"},x7t=t=>Object.is(t,-0)?"-0":String(t),CAr=/^\{ lo: (-?[\d.e+-]+|-0), hi: \1 \}$/,N7t=(t,e)=>{let[i,n]=[t,t];for(let r=0;r<e;r++)[i,n]=[Ml(i),Gu(n)];return`{ lo: ${x7t(i)}, hi: ${x7t(n)} }`},_st=t=>(e,i,n,r,o)=>[`const ${e}_lo = ${i}, ${e}_hi = ${n};`,`if (!(${e}_hi - ${e}_lo < ${t})) _IA.undecided('A loop of more than ${t} passes');`,`for (let ${e} = ${e}_lo; ${e} <= ${e}_hi${o===void 0?"":` && !_IA.decided(${o})`}; ${e}++) {`],B7t=t=>({outs:e,args:[i],params:[n]})=>{let r=e[e.length-1];return{open:[`const ${r} = [], ${r}_n = ${i};`,`if (!(${r}_n < 4294967296)) _IA.undecided('A list of 2^32 elements or more');`,`for (let ${n} = 0; ${n} < ${r}_n; ${n}++) {`],close:([o,s])=>t==="build"?[`  ${r}.push(${o});`,"}"]:[`  const ${r}_k = ${o};`,`  if (${r}_k === 'true') ${r}.push(${s});`,`  else if (${r}_k !== 'false') _IA.undecided('A Filter whose condition is undecided');`,"}",`const ${e[0]} = ${r}.length;`]}},jst=Object.freeze({returnEntryCall:!0,...X1,updateList:void 0,shortLoop:void 0,list:(t,e)=>{let i=t.map(n=>CAr.exec(n)?.[1]);return t.length>1&&i.every(n=>n!==void 0)?`_IA.points([${i.join(", ")}])`:X1.list(t,e)},ops:{...Object.fromEntries(pAr.map(t=>[t,G7t(t)])),...Object.fromEntries(Object.entries(fAr).map(([t,e])=>[t,G7t(e,2)])),neg:"_IA.negate($0)",fresnels:"_IA.fresnelS($0)",fresnelc:"_IA.fresnelC($0)",negdiv:"_IA.negDiv($0, $1)",pow:"_IA.powReal($0, $1)","pow.branch":"_IA.powRealBranch($0, $1.lo, true)","pow.branch.even":"_IA.powRealBranch($0, $1.lo, false)","pow.principal":"_IA.pow($0, $1.lo)",chop:"_IA.chop($0, $1.lo)","pow.interval":"_IA.powInterval($0, $1)",root:"_IA.nthRootInterval($0, $1)",deg:`_IA.div(_IA.mul($0, ${N7t(Math.PI,1)}), { lo: 180, hi: 180 })`,draw:"{ lo: 0, hi: 1 }",atleast:"_IA.atLeast($0, $1)",atmost:"_IA.atMost($0, $1)",elem:"$0[$1]",at:"_IA.at($0, $1)",rangecount:"_IA.rangeCount($0, $1, $2)",rangestep:"($1 >= $0 ? 1 : -1)",isnan:"_IA.isAbsent($0)","isnan.weak":{text:"_absentWeak($0)",helpers:["_absentWeak"]},unpole:{text:"_unpole($0)",helpers:["_unpole"]},present:{text:"_present($0, $1)",helpers:["_present"]},"present.int":{text:"_present($0, $1)",helpers:["_present"]},...hAr,...qXi},helpers:{...X1.helpers,_absentWeak:"const _absentWeak = (x) => x !== null && typeof x === 'object' && x.kind === 'empty' ? 'maybe' : _IA.isAbsent(x);",_unpole:"const _unpole = (x) => Array.isArray(x) ? x.map(_unpole) : x !== null && typeof x === 'object' && x.kind === 'empty' ? { kind: 'entire' } : x;",_present:"const _present = (m, x) => { if (m === 'true') throw new Error('expected-present: AssertPresent of an absent value'); return x; };"},map:(t,e)=>{let i=t.map((n,r)=>`i${r}`);return t.reduceRight((n,r,o)=>`((_n) => { const _r = []; for (let ${i[o]} = 0; ${i[o]} < _n; ${i[o]}++) _r.push(${n}); return _r; })(${r})`,e(i))},regions:{build:B7t("build"),filter:B7t("filter"),integrate:({outs:[t],args:[e,i],params:[n],pieces:r,closed:o})=>o===!0?{open:[`const ${t}_f = (${n}) => {`],between:([s])=>[`  return ${s};`,"};",`const ${t} = _IA.integrateClosed(() => {`],close:([s])=>[`  return ${s};`,`}, ${t}_f, ${e}, ${i}, ${r});`]}:{open:[`const ${t} = _IA.integrate((${n}) => {`],close:([s])=>[`  return ${s};`,`}, ${e}, ${i}, ${r});`]},seeded:({outs:t})=>({open:[...t.map(e=>`let ${e};`),"{"],close:e=>[...e.map((i,n)=>`  ${t[n]} = ${i};`),"}"]})},verdictIf:{first:t=>`if (${t} !== 'false') {`,second:t=>`if (${t} !== 'true') {`,join:(t,e,i)=>`${t} === 'true' ? ${e} : ${t} === 'false' ? ${i} : _IA.hull(${e}, ${i})`,decided:t=>`_IA.decided(${t})`,lazy:(t,e,i)=>[[`let ${e} = '${i}', ${e}_y;`,`if (${t} !== '${i}') {`],[`  ${e} = _IA.${i?"or":"and"}(${t}, ${e}_y);`,"}"]]},loopOpen:_st(2**32),constant:t=>t.lane==="boolean"?`'${t.value}'`:t.lane==="integer"&&t.plain===!0?X1.constant(t):Number.isNaN(Number(t.value))?"{ kind: 'empty' }":N7t(Number(t.value),t.lane==="real"?t.inexact??0:0)});[jst.ops,jst.regions].forEach(t=>Object.freeze(t));var AAr=CN([...NE,Zt(void 0,1,uZ("square",1),{}),...["pow.branch","pow.branch.even","pow.principal","pow.interval"].map(t=>Zt(void 0,2,[[[gt,gt],gt,t]],{})),Zt(void 0,2,[[[gt,gt],gt,"negdiv"]],{}),...["atleast","atmost"].map(t=>Zt(void 0,2,uZ(t,2),Cn)),...IAr,...i0r,Zt(void 0,1,[[[gt],"boolean","isnan.weak"]],{}),Zt(void 0,1,[[[gt],gt,"unpole"]],{})]),bAr=new Set(["add","sub","mul","neg","abs","square","sin","cos","exp","sinh","cosh","tanh","atan","asinh","sign","floor","ceil","round","trunc","erf","erfc","sinc","max","min","emax","emin","hypot","atan2","atleast","atmost","at","elem","point","number","lt","le","gt","ge","eq","ne","and","or","not","isnan","isnan.weak"]);


var wAr=new Set(["rangecount"]);

var S7t={lt:!1,le:!1,gt:!0,ge:!0};

var BAr=/^host\d+\./,W7t=t=>t?.k==="op"&&(t.op==="add"||t.op==="add.int");
var HHi=CN({javascript:{lanes:["real","integer","boolean","complex","color","string","rows","record","nothing","array"],rank:1/0,runtimeLengths:!0,draws:!0,frames:!0,recursion:!0,elementwise:!0,scalarLanes:["rows","nothing","array"],resultOnly:Object.fromEntries(["rows.chunk","rows.partition","rows.pair"].map(t=>[t,"Chunk or Partition with rows of different lengths, other than as the result of the program"])),syntax:X1},glsl:{lanes:["real","integer","boolean","complex","color","array","record"],rank:1,runtimeLengths:!1,draws:!1,frames:!1,recursion:!1,elementwise:!1,scalarLanes:["color","complex","array","record"],vectorArrays:!0,vectorRecords:!0,syntax:cAr}});



var kAr=100,k7t=16;







var THi="Could not compile",$yt={to:"mapped",profile:"mapped",fallback:"mapped",entryChecks:"mapped",iterationBudget:"mapped",symbolDeps:"mapped",varsObjectRefs:"mapped",cse:"mapped",constantFold:"mapped",mode:"mapped",storage:"no-op",quadrature:"mapped",vars:"mapped",symbolic:"mapped",inputs:"mapped",references:"mapped"},HAr,qyt=t=>({passes:{...sSi,cse:t?.cse!==!1,fold:t?.constantFold!==!1},constantFold:t?.constantFold!==!1,extend:HAr});















var JAr=new Set(["attribute","const","uniform","varying","buffer","shared","coherent","volatile","restrict","readonly","writeonly","layout","centroid","flat","smooth","noperspective","patch","sample","in","out","inout","precision","invariant","precise","subroutine","lowp","mediump","highp","struct","break","continue","do","for","while","switch","case","default","if","else","discard","return","void","bool","int","uint","float","double","vec2","vec3","vec4","dvec2","dvec3","dvec4","bvec2","bvec3","bvec4","ivec2","ivec3","ivec4","uvec2","uvec3","uvec4","mat2","mat3","mat4","mat2x2","mat2x3","mat2x4","mat3x2","mat3x3","mat3x4","mat4x2","mat4x3","mat4x4","dmat2","dmat3","dmat4","sampler2D","sampler3D","samplerCube","sampler2DArray","sampler2DShadow","samplerCubeShadow","isampler2D","usampler2D","atomic_uint","image2D","true","false","filter","texture","asm","class","union","enum","typedef","template","this","packed","goto","inline","noinline","public","static","extern","external","interface","long","short","half","fixed","unsigned","superp","input","output","hvec2","hvec3","hvec4","fvec2","fvec3","fvec4","sizeof","cast","namespace","using","sampler2DArrayShadow","isampler3D","isamplerCube","isampler2DArray","usampler3D","usamplerCube","usampler2DArray","resource","common","partition","active","sampler3DRect","image1D","image3D","imageCube","iimage1D","iimage2D","iimage3D","iimageCube","uimage1D","uimage2D","uimage3D","uimageCube","image1DArray","image2DArray","iimage1DArray","iimage2DArray","uimage1DArray","uimage2DArray","imageBuffer","iimageBuffer","uimageBuffer","sampler1D","sampler1DShadow","sampler1DArray","sampler1DArrayShadow","isampler1D","isampler1DArray","usampler1D","usampler1DArray","sampler2DRect","sampler2DRectShadow","isampler2DRect","usampler2DRect","samplerBuffer","isamplerBuffer","usamplerBuffer","sampler2DMS","isampler2DMS","usampler2DMS","sampler2DMSArray","isampler2DMSArray","usampler2DMSArray"]);

var jAr=new Set(["Add","Subtract","Negate","Multiply","Divide","Rational","Power","Sqrt","Root"]);

var PAr={...$yt,entryChecks:"no-op",varsObjectRefs:"no-op",storage:"mapped",quadrature:"no-op"},UAr=new Set(["Sin","Cos","Tan","Cot","Sec","Csc"]);




var ibr={...$yt,entryChecks:"no-op",mode:"declined",quadrature:"no-op"};




var m5e=["javascript","glsl","interval-js"];










var T7t=new Set(["Sin","Cos","Tan","Cot","Sec","Csc"]),cbr=new Set(["Sin","Tan","Cot","Csc"]),dbr=new Set(["Cos","Sec"]),Ibr=new Set(["Arcsin","Arctan","Arccsc"]),hbr=new Set(["Arccos","Arcsec","Arccot"]);
var z7t={Sin:"Cos",Cos:"Sin",Tan:"Cot",Cot:"Tan",Sec:"Csc",Csc:"Sec"},mbr={Sin:-1,Cos:-1,Tan:1,Cot:1,Sec:-1,Csc:-1},pbr={Sin:1,Cos:-1,Tan:-1,Cot:-1,Sec:-1,Csc:1},fbr={Sin:{fn:"Cos",sign:1},Cos:{fn:"Sin",sign:-1},Tan:{fn:"Cot",sign:-1},Cot:{fn:"Tan",sign:-1},Sec:{fn:"Csc",sign:-1},Csc:{fn:"Sec",sign:1}};

var bbr=new Set(["Arcsin","Arccos","Arctan","Arccot","Arcsec","Arccsc"]);

var UHi={},z_e=null,Pst=null;














var Bbr=IS,tTi;





















var b7=!1,L_e=0,$st,f5e,X_=!1;








c2n(la);l1n(la);a1n(p5e);Sbr(dp);Avn(t=>n0(t.engine,t)??{});g1n(Sn);u1n(Tn);c1n(bI);xwn(mA);Nwn(ACt);ovn(qn);gZn(T0i);
var zbr=new Set(["Arctan"]),Kbr=new Set(["Sinh","Tanh","Coth","Csch","Arsinh","Arcsch"]),Lbr=new Set(["Cos","Sec","Cosh","Sech"]);








var Ubr=new Set(["e^(ln(x) + y) -> x * e^y","e^(log_c(x) + y) -> x^{1/ln(c)} * e^y"]);


















var Uce=(t,e)=>c6(t[0]*e[1]+e[0]*t[1],t[1]*e[1]),hS=(t,e)=>c6(t[0]*e[0],t[1]*e[1]),C5e=t=>[-t[0],t[1]];








var ayr=new Set(["Sinh","Cosh","Tanh","Coth","Sech","Csch"]),lyr=new Set(["Sinh","Tanh","Coth","Csch"]),gyr=new Set(["Cosh","Sech"]),uyr=new Set(["Arsinh","Artanh","Arcoth","Arcsch"]),cyr=new Set(["Arsinh","Arcosh","Artanh","Arcoth","Arsech","Arcsch"]);
















var Gyr=4,xyr=40;
var Nyr=new Set(["SinIntegral","SinhIntegral","Erf","Erfi","FresnelS","FresnelC"]);

var Syr=[{match:{sym:"GoldenRatio"},replace:["Divide",["Add",1,["Sqrt",5]],2]},Myr,Wyr,t=>{if(!y(t,"Divide")||t.ops.some(Ul))return;let e=t.unknowns;if(e.length===0)return;let i=e[0],n=xhe(t,i);if(!n.isSame(t))return{value:n,because:"cancel common polynomial factors"}},t=>{if(!y(t,"Divide"))return;let e=t.op2.operator;if(e!=="Multiply"&&e!=="Power")return;let i=t.unknowns;if(i.length!==1)return;let n=i[0],r=KBe(t,n);if(r.isSame(t))return;let o=t.engine;if(!(o.costFunction(r)>=o.costFunction(t)))return{value:r,because:"partial fraction decomposition"}},t=>{if(!y(t,"Divide"))return;let e=t.op1,i=t.op2;if(!(!e||!i)&&e.isSame(i)&&e.isSame(0)===!1&&!hA(e)&&e.isInfinity!==!0&&!Ul(e)&&kr(e))return{value:t.engine.One,because:"a/a -> 1"}},t=>{if(!y(t,"Add"))return;let e=t.ops;if(e.length<2)return;let i;for(let o of e){if(!y(o,"Divide"))return;if(i===void 0)i=o.op2;else if(!o.op2.isSame(i))return}let n=P5(t);if(n.isSame(t))return;let r=t.engine;if(!(r.costFunction(n)>=r.costFunction(t)))return{value:n,because:"combine same-denominator fractions"}},t=>{if(!y(t,"Add"))return;let e=t.ops;if(e.length<2||e.length>Gyr||e.some(Ul))return;let i=0,n=0;for(let s of e){let a=y(s,"Negate")?s.op1:s;if(y(a,"Divide")?(a.op2.unknowns.length>0&&(i+=1),n+=tae(a.op1)+tae(a.op2)):n+=tae(a),!Number.isFinite(n)||n>xyr)return}if(i<2)return;let r=ZVe(t);if(r.isSame(t))return;let o=t.engine;if(!(o.costFunction(r)>=o.costFunction(t)))return{value:r,because:"put quotients over one denominator"}},t=>{if(y(t,"Multiply")&&t.ops.some(i=>i.operator==="Factorial"))return;if(y(t,"Divide")&&y(t.op2,"Add")){let i=t.op1;if(!y(i,"Add")||i.ops.some(Ul))return;let n=qn(...i.ops.map(r=>r.canonical));return y(n,"Add")&&n.nops>=i.nops?void 0:{value:t.engine.function("Divide",[n,t.op2]),because:"addition"}}if(y(t,"Negate")&&y(t.op1,"Add")||y(t)&&t.ops.some(Ul))return;if(y(t,"Multiply")){let i=new Map;for(let n of t.ops){let r=null;y(n,"Power")?r=JSON.stringify(n.op1.json):U(n)&&(r=JSON.stringify(n.json)),r&&i.set(r,(i.get(r)||0)+1)}for(let n of i.values())if(n>1)return}let e=la(t);return e?{value:e,because:"expand"}:void 0},Zyr,t=>{if(y(t,"Add"))return t.ops.some(Ul)?tPt(t,"addition"):{value:qn(...Byr(t.ops.map(e=>e.canonical))),because:"addition"}},t=>{if(y(t,"Negate"))return y(t.op1,"Add")?{value:t.op1.neg(),because:"negation",purpose:"transform"}:{value:t.op1.neg(),because:"negation"}},t=>{if(!y(t,"Multiply"))return;let e=t.ops,i=new Map;for(let n of e){let r=null,o=null;if(y(n,"Power")?(r=JSON.stringify(n.op1.json),o=n):U(n)&&(r=JSON.stringify(n.json),o=n),r&&o){let s=i.get(r)||[];s.push(o),i.set(r,s)}}for(let n of i.values())if(n.length>1)return;if(e.length===2){let[n,r]=e,o=y(n,"Power")&&n.op2.isSame(2)&&["Sin","Cos"].includes(n.op1.operator||"")||y(r,"Power")&&r.op2.isSame(2)&&["Sin","Cos"].includes(r.op1.operator||""),s=E(n)||E(r);if(o&&s)return;let a=n.operator==="Sin"||r.operator==="Sin",l=n.operator==="Cos"||r.operator==="Cos";if(a&&l)return;let g=n.operator==="Tan"||r.operator==="Tan",u=n.operator==="Cot"||r.operator==="Cot";if(g&&u)return}if(!(e.some(n=>n.operator==="Factorial")&&e.some(n=>n.operator==="Add")))return{value:so(...e.map(n=>n.canonical)),because:"multiplication"}},t=>{if(y(t,"Divide")){let e=t.op1,i=t.op2;return Ul(e)||Ul(i)?tPt(t,"division"):!E(i)&&i.symbols.length===0&&(e.isSame(0)||e.isSame(i))||(e.operator==="Ln"||e.operator==="Log")&&(i.operator==="Ln"||i.operator==="Log")||e.operator==="Power"&&i.operator==="Power"&&y(e)&&y(i)&&e.op1.isSame(i.op1)||y(e,"Power")&&e.op1.isSame(i)||y(i,"Power")&&i.op1.isSame(e)||y(i,"Power")&&i.op1.operator==="Divide"||e.operator==="Factorial"&&i.operator==="Factorial"||e.operator==="Factorial"&&i.operator==="Multiply"&&y(i)&&i.ops.some(n=>n.operator==="Factorial")?void 0:{value:e.div(i),because:"division"}}if(y(t,"Rational")&&t.nops===2)return{value:t.op1.div(t.op2),because:"rational"}},t=>{if(!y(t)||!E(t.op1))return;if(t.operator==="Sqrt"){if(t.op1.isNegative)return{value:t.engine.expr(["Multiply",["Sqrt",t.op1.neg()],"ImaginaryUnit"]),because:"sqrt"};let n=t.op1.sqrt();return O_e(cI(n))?{value:n,because:"sqrt"}:O_e(t.op1.numericValue)?void 0:{value:n,because:"sqrt"}}let e=t.op1,i=t.op2;if(E(i)&&e.isInteger&&i.isInteger&&e.re<Ks&&i.re<Ks){if(t.operator==="Power")return{value:t.op1.pow(t.op2),because:"power"};if(t.operator==="Root"){let n=t.op1.root(t.op2);if(O_e(cI(n)))return{value:t.op1.root(t.op2),because:"root"}}}},t=>{if(t.operator!=="Sign")return;let e=t.sgn,i=t.engine;if(e!==void 0){if(e==="positive")return{value:i.One,because:"sign positive"};if(e==="negative")return{value:i.NegativeOne,because:"sign negative"};if(e==="zero")return{value:i.Zero,because:"sign zero"};if(e==="unsigned")return{value:i.NaN,because:"sign unsinged"}}},t=>{if(y(t)){if(t.operator==="Ln")return t.op1.operator==="Rational"&&t.op1.isInteger===!1?void 0:{value:t.op1.ln(t.ops[1]),because:"ln",purpose:"transform"};if(t.operator==="Log"){let e=t.ops[1]??10,i=typeof e=="number"?t.engine.number(e):e;if(i.isSame(0)||i.isSame(1)||i.isInfinity===!0||t.op1.isSame(0)||t.op1.isInfinity===!0||y(t.op1,"Power")&&t.op1.op1?.isSame(i))return;if(y(t.op1,"Power")&&t.op1.op2){let n=t.op1.op2;if(n.isRational===!1||n.isRational===!0&&n.isInteger===!1||n.isEven===!0)return}if(i.operator==="Rational"){let n=i.json;if(Array.isArray(n)&&n[0]==="Rational"&&n[1]===1)return}if(y(t.op1,"Multiply")){for(let n of t.op1.ops)if(y(n,"Power")&&n.op1?.isSame(i))return}if(y(t.op1,"Divide")){let n=t.op1.op1,r=t.op1.op2;if(n?.operator==="Power"&&y(n)&&n.op1?.isSame(i)||r?.operator==="Power"&&y(r)&&r.op1?.isSame(i))return}return{value:t.op1.ln(e),because:"log",purpose:"transform"}}}},t=>{if(!y(t))return;let e;switch(t.operator){case"Max":e="max";break;case"Min":e="min";break;case"Supremum":e="sup";break;case"Infimum":e="inf";break;default:return}if(t.nops===0)return{value:t.engine.NaN,because:e};if(t.nops!==1)return;let i=t.op1;if(i.isCollection!==!0&&i.type.matches("number"))return{value:i,because:e}},t=>{if(!y(t,"Derivative")||t.nops<1||t.nops>2)return;let e=t.engine,[i,n]=t.ops,r=i.simplify();if(!r.isSame(i))return{value:n?e._fn("Derivative",[r,n]):e._fn("Derivative",[r]),because:"derivative"}},t=>!y(t,"Hypot")||t.ops.some(e=>E(e)&&e.isNaN===!0)?void 0:{value:t.engine.expr(["Sqrt",["Add",["Square",t.op1],["Square",t.op2]]]),because:"hypot(x,y) -> sqrt(x^2+y^2)"},t=>{if(!y(t,"Congruent")||t.nops<3||t.ops.some(i=>i.isInteger===!1))return;let e=t.engine;return{value:e._fn("Equal",[e.function("Mod",[t.ops[0],t.ops[2]]).simplify(),e.function("Mod",[t.ops[1],t.ops[2]]).simplify()]).simplify(),because:"congruent"}},OPn,UPn,t=>{if(!y(t))return;let e=Rbi(t)?kBe(t.operator,t.op1):kbi(t.operator,t.op1);if(e)return{value:e,because:"constructible value"}},t=>{if(!y(t,"InverseFunction"))return;let e=iqe(t.engine,t.ops);if(e)return{value:e,because:"inverse function"}},t=>{if(!y(t,"Arctan2"))return;let[e,i]=t.ops,n=t.engine;if(e.isNaN===!0||i.isNaN===!0)return[e,i].some(o=>o.isPure!==!0||o.type.matches("error"))?void 0:{value:n.NaN,because:"arctan2"};if(E(e)&&e.isComplex||E(i)&&i.isComplex)return;let r=Tl(n);if(e.isFinite===!1||i.isFinite===!1){let o=Vbi(e,i,r,n);return o===void 0?void 0:{value:o,because:"arctan2"}}if(e.isSame(0)&&i.isSame(0))return{value:n.Zero,because:"arctan2"};if(e.isSame(0))return i.isPositive===!0?{value:n.Zero,because:"arctan2"}:i.isNegative===!0?{value:r,because:"arctan2"}:void 0;if(i.isSame(0))return e.isPositive===!0?{value:r.div(2),because:"arctan2"}:e.isNegative===!0?{value:r.div(-2),because:"arctan2"}:void 0;if(i.isPositive===!0)return{value:n.function("Arctan",[e.div(i)]).evaluate(),because:"arctan2"};if(i.isNegative===!0){let o=n.function("Arctan",[e.div(i)]).evaluate();if(e.isNonNegative===!0)return{value:o.add(r),because:"arctan2"};if(e.isNegative===!0)return{value:o.sub(r),because:"arctan2"}}},Tbr,Ebr,_br,Obr,Pbr,$br,cTi,vbr,dyr,Iyr,t=>{if(!Nyr.has(t.operator)||!y(t)||t.nops!==1)return;let e=CK(t.op1);if(e)return zK(t.operator,e,!0,t.engine)},wyr,byr,yyr,t=>{if(!y(t,"Multiply")||t.ops.length<2)return;let e=t.engine,i=new Map,n=[],r=[],o,s=t.ops.some(u=>ly(u)||bk(u)||y(u,"Power")&&bk(u.op1)),a=u=>s&&!ly(u)&&VM(u);for(let u of t.ops){let c,d;if(y(u,"Power"))c=u.op1,d=u.op2;else if(U(u)||a(u))c=u,d=e.One;else{Ul(u)?(r.push({base:u,terms:[{term:u,exp:e.One}]}),o=void 0):n.push(u);continue}if(a(u)||a(c)){let f=j_e(d),C=`${JSON.stringify(c.json)}${f}`;f!==""&&o?.key===C?o.group.terms.push({term:u,exp:d}):f!==""?(o={key:C,group:{base:c,terms:[{term:u,exp:d}]}},r.push(o.group)):(r.push({base:c,terms:[{term:u,exp:d}]}),o=void 0);continue}let I=!s&&j_e(d)!==""&&(j_e(d)==="+"||!hA(c))&&!ly(c)&&VM(c),h=Ul(u)||Ul(c)||Ul(d);if(!I&&!dV(c,[d],[u],"product")){h?(r.push({base:c,terms:[{term:u,exp:d}]}),o=void 0):n.push(u);continue}let m=JSON.stringify(c.json);if(h&&!I){o?.key===m?o.group.terms.push({term:u,exp:d}):(o={key:m,group:{base:c,terms:[{term:u,exp:d}]}},r.push(o.group));continue}let p=i.get(m);p||(p={base:c,terms:[]},i.set(m,p)),p.terms.push({term:u,exp:d})}let l=!1;for(let u=n.length-1;u>=0;u--){let c=n[u];if(E(c)){let m=c.numericValue;if(m instanceof Xn&&m.radical>1&&pte(Number(m.rational[0]))&&pte(Number(m.rational[1]))){let p=m.rational,f=Number(p[0]),C=Number(p[1]),A=new Map,b=m1(m.radical);for(let[G,w]of Object.entries(b)){if(G==="1")continue;let x=Number(G),[N,S]=A.get(x)??[0,1];A.set(x,[N*2+w*S,S*2])}let v=Math.abs(f);if(v>1){let G=m1(v);for(let[w,x]of Object.entries(G)){if(w==="1")continue;let N=Number(w),[S,M]=A.get(N)??[0,1];A.set(N,[S+x*M,M])}}if(C>1){let G=m1(C);for(let[w,x]of Object.entries(G)){if(w==="1")continue;let N=Number(w),[S,M]=A.get(N)??[0,1];A.set(N,[S-x*M,M])}}if(A.size>0&&[...A.keys()].every(G=>i.has(JSON.stringify(e.number(G).json)))){for(let[G,[w,x]]of A){let N=JSON.stringify(e.number(G).json),S=i.get(N),M=a2(Math.abs(w),x),R=w/M,Y=x/M;S.terms.push({term:c,exp:Y===1?e.number(R):e.number([R,Y])})}n.splice(u,1),f<0&&n.push(e.NegativeOne),l=!0;continue}}}if(!E(c))continue;let d=c.re;if(c.isInteger===!0&&pte(d)&&Math.abs(d)>1){let m=Math.abs(d),p=m1(m),f=Object.keys(p).filter(C=>C!=="1");if(f.length>0&&f.every(C=>i.has(JSON.stringify(e.number(Number(C)).json)))){for(let C of f){let A=p[Number(C)],b=JSON.stringify(e.number(Number(C)).json);i.get(b).terms.push({term:c,exp:e.number(A)})}n.splice(u,1),d<0&&n.push(e.NegativeOne),l=!0;continue}}let I=c.numerator?.re,h=c.denominator?.re;if(I!==void 0&&h!==void 0&&pte(I)&&pte(h)&&h>1){let m=Math.abs(I),p=m>1?m1(m):{},f=m1(h),C=new Set([...Object.keys(p).filter(A=>A!=="1"),...Object.keys(f).filter(A=>A!=="1")]);if(C.size>0&&[...C].every(A=>i.has(JSON.stringify(e.number(Number(A)).json)))){for(let A of C){let b=Number(A),v=p[b]??0,G=f[b]??0,w=JSON.stringify(e.number(b).json);i.get(w).terms.push({term:c,exp:e.number(v-G)})}n.splice(u,1),I<0&&n.push(e.NegativeOne),l=!0}}}for(let u of i.values())u.terms.length>1&&(l=!0);for(let u of r)u.terms.length>1&&(l=!0);if(!l)return;let g=[...n];for(let u of[...i.values(),...r])if(u.terms.length===1)g.push(u.terms[0].term);else{let c=u.terms.map(I=>I.exp),d=e.function("Add",c);d.isSame(0)?g.push(e.One):d.isSame(1)?g.push(u.base):Ul(u.base)?g.push(e.function("Power",[u.base,d])):g.push(e._fn("Power",[u.base,d]))}return g.length===0?{value:e.One,because:"combined powers",purpose:"transform"}:g.length===1?{value:g[0],because:"combined powers",purpose:"transform"}:{value:e._fn("Multiply",g),because:"combined powers with same base",purpose:"transform"}}];











var Bz;






var Hyr=new Set(["Equal","Less","LessEqual","Greater","GreaterEqual"]);


var Tyr=new Set(["Or","Not","Implies","Equivalent","Xor","Nand","Nor","ForAll","Exists","ExistsUnique","ForElement"]);




















var lPt=new WeakMap;













var ivr=[0,1,-1,2,-2,[1,2],[-1,2],3,-3,[3,2],[-3,2],[1,3],[-1,3],5,-5,10,-10,[1,10],[-1,10],100,-100],nvr=64,rvr=2e5,ovr=2e3,svr="verify:search";




var gPt={Numbers:()=>!0,ComplexNumbers:()=>!0,ExtendedComplexNumbers:()=>!0,RealNumbers:()=>!0,ExtendedRealNumbers:()=>!0,RationalNumbers:()=>!0,Integers:t=>Ate(t),PositiveIntegers:t=>Ate(t)&&e5(t)>0,NegativeIntegers:t=>Ate(t)&&e5(t)<0,NonNegativeIntegers:t=>Ate(t)&&e5(t)>=0,NonPositiveIntegers:t=>Ate(t)&&e5(t)<=0,PositiveNumbers:t=>e5(t)>0,NegativeNumbers:t=>e5(t)<0,NonNegativeNumbers:t=>e5(t)>=0,NonPositiveNumbers:t=>e5(t)<=0};
var cvr=new Set(["Equal","NotEqual","Less","LessEqual","Greater","GreaterEqual"]);





var qne=new WeakMap,rat=0;




var cPt=(()=>{if(typeof process>"u")return!1;let t=UHi?.CE_TYPE_PARANOID;return t!==void 0&&t!=="0"})(),bte,U_e=0,dPt=new WeakMap;
var ere=new WeakMap;cN(ere);

var FC=class tre extends Ss{_kind="symbol";_hash;_digest;_id;#e;get _def(){return this.#e}_structuralForm;_canonicalOfStructural;#t;get _env(){return this.#t}set _env(e){this.#t=e}#i;get _homeScope(){return this.#i}set _homeScope(e){this.#i=e}_keptName;#n;get _defHome(){return this.#n}set _defHome(e){this.#n=e}#r;get _resolution(){return this.#r}set _resolution(e){this.#r=e}_cachedResolution(e){let i=this._resolution;if(!(i===void 0||i.version!==e)&&!(i.scope!==void 0&&i.scope.bindings.get(this._id)!==i.def))return i}constructor(e,i,n){if(super(e,n?.metadata),qf(i)||`${i}${ZF(i)}`,this._id=i,this.#e=n?.def,n?.def!==void 0&&(this._defHome=n.defHome??e.context?.lexicalScope),n!==void 0&&"env"in n)this._env=n.env;else{let r=e._boxingState.unitEnvironment();r!==void 0?this._env=r:(n?.def!==void 0||n?.homeScope!==void 0)&&(this._env=new QZ)}if(n?.def===void 0&&n?.homeScope!==void 0){Qvi(e,i);let r=e._boxingState.currentOperation();this._homeScope=r!==void 0?r.homeScopeOf(i,n.homeScope):n.homeScope}}get _isFreeName(){return this._def===void 0&&this._homeScope!==void 0}get json(){let e=gN(this._id)?this._id:{sym:this._id};return kQ(this.engine,this._id,this._def)?["Module",e]:e}get hash(){return this._hash??=OZ(this._id),this._hash}get digest(){return this._digest??=$D(`S${this._id}`),this._digest}_unshared(){let e=new tre(this.engine,this._id,{metadata:{latex:this.verbatimLatex,sourceOffsets:this.sourceOffsets},def:this._def,defHome:this._defHome,env:this._env});return this._homeScope!==void 0&&(e._homeScope=this._homeScope),e._parseScope=this._parseScope,this._structuralForm&&(e._structuralForm=!0),e}_asStructural(e){let i=this._def;if(i===void 0||this._structuralForm)return this;if(this.engine.contextStack[0]?.lexicalScope.bindings.get(this._id)===i)return this;let n=e?this:this._unshared();return n._structuralForm=!0,n}get structural(){return this._asStructural(!1)}get isPure(){return!0}get isConstant(){let e=this._def;return(oi(e)&&e?.value.isConstant)??!1}_bind(){}_reset(){}get isCanonical(){return this._def!==void 0||this._isFreeName}set isCanonical(e){throw new Error("Setting the isCanonical property is not allowed. Use the canonical() method instead.")}get canonical(){if(this._structuralForm){if(this._canonicalOfStructural===void 0){let e=this._unshared();e._structuralForm=void 0,this._canonicalOfStructural=e}return this._canonicalOfStructural}return this._def||this._isFreeName?this:this._withParseScope(()=>{let e=this.engine.symbol(this._id,this.sourceOffsets!==void 0?{metadata:{sourceOffsets:this.sourceOffsets}}:void 0),i=U(e)?e.valueDefinition:void 0;return i?.macro===void 0||this._keptName===!0||!xE(this.engine)?e:O1i(this.engine,i,this._id,this.sourceOffsets,n=>this.engine.box(n))})}is(e,i){if(i===void 0&&this.isSame(e))return!0;if(e instanceof Ss&&$I(e))return e.is(this,i);let n=this.value;if(!n||n===this)return!1;if(E(n))return n.is(e,i);let r=this._cycleKey(),o=Ou(r,ju.Is);if(o===eu)return!1;try{return n.is(e,i)}finally{Pu(r,o)}}isSame(e){return this===e?!0:e===!0?this.symbol==="True":e===!1?this.symbol==="False":e instanceof Ss&&U(e)?this.symbol===e.symbol&&GCi(this,e):!1}toNumericValue(){this.isCanonical||this.isStructural;let e=this.engine;return this.symbol==="ImaginaryUnit"?[e._numericValue({re:0,im:1}),e.One]:this.symbol==="PositiveInfinity"||this.isInfinity&&this.isPositive?[e._numericValue(1/0),e.One]:this.symbol==="NegativeInfinity"||this.isInfinity&&this.isNegative?[e._numericValue(-1/0),e.One]:this.symbol==="NaN"?[e._numericValue(NaN),e.One]:[e._numericValue(1),this]}neg(){return $ge(this)}inv(){return Yl(this.engine,"Divide",[this.engine.One,this])}abs(){return this.isNonNegative?this:this.isNonPositive?this.neg():this.engine._fn("Abs",[this])}add(e){return typeof e=="number"&&Pn(this)?this.engine.Missing:e===0?this:qn(this,this.engine.expr(e))}mul(e){if((typeof e=="number"||e instanceof Xu)&&Pn(this))return this.engine.Missing;if(e===1)return this;if(e===-1)return this.neg();if(e===0||e instanceof Xu&&e.isZero)return bE(this)||ahe(this)?this.engine.function("Multiply",[this.engine.Zero,this]):this.isNaN||this.isInfinity===!0?this.engine.NaN:this.engine.Zero;if(e instanceof Xu){if(e.isOne)return this;if(e.isNegativeOne)return this.neg()}return so(this,this.engine.expr(e))}div(e){return _pt(this,e)}pow(e){return lg(this,e,{numericApproximation:!1})}root(e){let i=typeof e=="number"?e:E(e)?e.isExact?_L(e):void 0:e.im===0?e.re:void 0,n=this.engine;return this.symbol==="ComplexInfinity"||i===0?n.NaN:i===1?this:i===2?this.sqrt():i===-1?this.inv():i!==void 0&&i<0&&Number.isInteger(i)?Yl(n,"Divide",[n.One,this.root(-i)]):n._fn("Root",[this,n.expr(e)])}sqrt(){let e=this.engine;return this.symbol==="ComplexInfinity"?e.NaN:e._fn("Sqrt",[this])}ln(e){let i=e?this.engine.expr(e):void 0;return this.symbol==="ExponentialE"?!i||U(i,"ExponentialE")?this.engine.One:this.engine.One.div(i.ln()):i?E(i)&&i.isExact&&i.isSame(10)?this.engine._fn("Log",[this]):this.engine._fn("Log",[this,i]):this.engine._fn("Ln",[this])}solve(e){let i=t8(e);return i.length!==1?null:i.includes(this.symbol)?[this.engine.Zero]:null}get complexity(){return 7}get operator(){return"Symbol"}get symbol(){return this._id}get baseDefinition(){return this.valueDefinition??this.operatorDefinition}get valueDefinition(){if(oi(this._def))return this._def.value}get operatorDefinition(){if(Ti(this._def))return this._def.operator}_infer(e,i="narrow"){if(!this._def){if(!this._isFreeName||this.engine._resolveOnlyDepth>0)return!1;let n=this._homeScope;return this.engine._withoutFacts(()=>this._inferInEnvironment(n,e(),i))}return this.engine._resolveOnlyDepth>0&&!W9(this.engine,this._def)||this.isShadowedByBinder()?!1:this.engine._withoutFacts(()=>this._inferWithoutFacts(e(),i))}_inferInEnvironment(e,i,n,r){let o=this.engine,s=o._boxingState,a=s.trialEnvironment(),l=a??r?.env??s.currentOperation()??(this._env??=new QZ);a===void 0&&s.noteUnitWrite(l);let g=this._id,u=this._unitEntry(e,r?.env??this._env,r?.collectorDepth),c=u?.type??"unknown",d=o.type(n==="replace"?i:n==="widen"?sn(c,i):IPt(c,i,l.scalarUsesMap(e,g)===!0));if(n==="narrow"&&(ie(i,"number")?l.setScalarUsesMap(e,g,(l.scalarUsesMap(e,g)??!0)&&Q_e(o)):ie(d.type,"number")||l.setScalarUsesMap(e,g,void 0)),d.isUnknown&&n!=="replace"||n==="narrow"&&d.type==="never"&&r===void 0)return!1;if(u!==void 0&&d.type===u.type)return!0;let I=this._def;return a===void 0&&l===s.currentOperation()&&u===void 0&&n==="narrow"&&I!==void 0&&oi(I)&&I.value===e&&I.value.inferredType&&I.value.declaredType.type!=="never"&&ie(I.value.declaredType.type,d.type)||l.set(e,g,d,o._inferenceCause??void 0),!0}get _unitTypeProvenance(){if(!this._isFreeName)return;let e=this.engine,i=this._homeScope,n=e._boxingState,r=n.trialEnvironment()?.writes(i,this._id)??n.currentOperation()?.writes(i,this._id)??this._env?.writes(i,this._id);if(r!==void 0)return r.map(({type:o,cause:s})=>{let a=s;return a.expr??=e._fn(a.operator,a.ops.map(l=>e.expr(l,{form:"raw"})),{canonical:!1}),{type:o,kind:"inferred",axis:"type",cause:a.expr}})}get _isMappedNumberFreeName(){if(!this._isFreeName||this._def!==void 0||this._freeNameBinding()!==void 0)return!1;let e=this.type.type;if(e==="never"||!ie(e,"number"))return!1;let i=this._homeScope,n=this.engine._boxingState;return(n.trialEnvironment()?.scalarUsesMap(i,this._id)??n.currentOperation()?.scalarUsesMap(i,this._id)??this._env?.scalarUsesMap(i,this._id))===!0}_unitEntry(e,i=this._env,n=0){return _Wn(this.engine._boxingState,i,e,this._id,n)}_readsAsVariable(e){return jWn(this.engine._boxingState,this._env,e,this._id)}_scopeOfDefinition(e){for(let i=this.engine.context?.lexicalScope;i;i=i.parent)if(i.bindings.get(this._id)===e)return i}_unitWriteScope(e){if(!oi(e))return;let i=this.engine._boxingState;if(!i.isRootActive)return;let n;if(!(i.isDefinitionMade(e.value)&&(n=this._scopeOfDefinition(e),!(n!==void 0?i.isPersistentScope(n)===!0:i.persistentScopeOf(this._id,e)!==void 0))))return Pvi(e.value)===void 0&&(n??=this._scopeOfDefinition(e)??i.persistentScopeOf(this._id,e),n!==void 0&&QWn(e.value,n)),e.value}_unitType(){let e=this._def;if(e===void 0){if(!this._isFreeName)return;let s=this._unitEntry(this._homeScope),a=this._freeNameBinding();return a===void 0?s??ye.unknown:Ti(a)?a.operator.signature:this._typeOfDefinitionInUnit(a.value,s)}if(!oi(e))return;let i=e.value,n=this._env,r=0;if(of(i)){if(i._fixedInitializationType)return i.type;let s=this.engine._parameterRecord(i);s!==void 0&&(n=s.env,r=s.collectorDepth)}if(!cz(e)){let s=this._homeBinding(e);if(s!==void 0&&s!==e)return Ti(s)?s.operator.signature:this._typeOfDefinitionInUnit(s.value,this._unitEntry(i,n,r))}if(!i.inferredType&&!i.declaredType.isUnknown)return;let o=this._unitEntry(i,n,r);if(o!==void 0)return this._typeOfDefinitionInUnit(i,o)}_typeOfDefinitionInUnit(e,i){if(i===void 0)return e.type;let n=e.declaredType;if(!e.inferredType&&!n.isUnknown)return e.type;let r=dA(n.type,i.type);return r==="never"?n:this.engine.type(r)}_resolvedFreeSymbol(){let e=this._freeNameBinding();if(!(e===void 0||!oi(e)))return new tre(this.engine,this._id,{def:e,defHome:this._homeScope})}_orFreeName(e,i){return i===e?this:i}_asFreeVariable(e){let i=this.engine,n=new tre(i,this._id,{homeScope:e}),r=n._env??=new QZ;return i._boxingState.noteUnitWrite(r),r.setReadsAsVariable(e,this._id),n}_freeNameBinding(){let e=this._homeScope,i=this.engine._typeVersion,n=this._cachedResolution(i);if(n===void 0){let r=ene(this.engine,this._id,e);n=this._resolution={version:i,def:r?.def,scope:r?.scope}}else if(cPt){let r=ene(this.engine,this._id,e);if((r?.def!==n.def||r?.scope!==n.scope)&&!NRt(this.engine,this._id))throw new Error(`CE_TYPE_PARANOID: outdated resolution served for free name "${this._id}"`)}if(!(n.scope!==void 0&&!n.scope.parent&&n.def!==void 0&&"operator"in n.def&&this._readsAsVariable(e)))return n.def}_homeBinding(e){let i=this._defHome;if(i===void 0)return e;let n=this.engine._typeVersion,r=this._cachedResolution(n);if(r!==void 0){if(cPt&&Ckt(this._id,e,i).def!==r.def&&!NRt(this.engine,this._id))throw new Error(`CE_TYPE_PARANOID: outdated resolution served for name "${this._id}"`);return r.def}let o=Ckt(this._id,e,i);return this._resolution={version:n,...o},o.def}_resolutionScope(){let e=this._def;return e!==void 0?cz(e)?void 0:this._defHome:this._homeScope}_freeNameBindingFrom(e){let i=this._readsAsVariable(this._homeScope??e);return ene(this.engine,this._id,e,i)?.def}_readDefinition(){let e=this._def;if(e!==void 0)return cz(e)?void 0:this._homeBinding(e);if(this._isFreeName)return this._freeNameBinding()}_resolvedDefinition(){if(this._def!==void 0)return this._def;if(this._isFreeName)return this._freeNameBinding()}_cycleKey(){let e=this._resolvedDefinition();return e===void 0?this:this._activationKey(e)}_activationKey(e){let i=e.value;return i===void 0||!zI(i)?e:oy(i,this.engine.context?.lexicalScope)??e}_hostWrite(e){let i=this.engine,n=this._homeScope,r=!1;for(let a=i.context?.lexicalScope;a;a=a.parent)if(a===n){r=!0;break}if(!r)throw new Error(`Unknown symbol "${this._id}"`);let o=ene(i,this._id,n,this._readsAsVariable(n));o===void 0&&(o={def:i._declareSymbolValue(this._id,{type:"unknown",inferred:!0},n),scope:n});let s=new tre(i,this._id,{def:o.def});i._inScope(o.scope,()=>e(s))}isShadowedByBinder(){let e=this._id;for(let i=this.engine.context?.lexicalScope;i;i=i.parent){let n=i.bindings.get(e);if(n!==void 0)return n!==this._def&&i.binderNames?.has(e)===!0}return!1}_inferOnParameter(e,i,n,r){let o=this.engine,s=o._parameterRecord(i);if(s===void 0){let d=this._unitWriteScope(e);return d===void 0?!1:this._inferInEnvironment(d,n,r)}let{requirements:a,env:l}=s,g=o._boxingState.trialEnvironment()!==void 0,u=this._inferInEnvironment(i,n,r,s);if(u&&!g){let d=this._unitEntry(i,l,s.collectorDepth),I=i.type.type,h=d===void 0||I==="unknown"||r==="replace"?d:o.type(dA(I,d.type)),m=a.get(i),p=h===void 0||h.type==="never"?d:h;p!==void 0&&m?.type.type!==p.type&&a.set(i,{type:p,cause:o._inferenceCause??void 0,numeric:m?.numeric??(p.type!=="never"&&ie(p.type,"number")?!0:void 0)})}let c=a.get(i);return c!==void 0&&!g&&n!=="never"&&ie(n,"number")&&!Q_e(o)&&a.set(i,{...c,numeric:!1}),u}_inferWithoutFacts(e,i){let n=this._def;if(oi(n)){if(n.value.isConstant||n.value._fixedInitializationType||pge(n.value)||i==="narrow"&&n.value.type.type==="any"&&pge(n.value))return!1;if(n.value.inferredType||n.value.type.isUnknown){if(of(n.value))return this._inferOnParameter(n,n.value,e,i);let r=this._unitWriteScope(n);if(r!==void 0)return this._inferInEnvironment(r,e,i);if(this.engine._boxingState.trialEnvironment()!==void 0)return this._inferInEnvironment(n.value,e,i);UI(n.value);let o=n.value.type,s=this.engine.type(i==="replace"?e:i==="widen"?sn(n.value.type.type,e):IPt(n.value.type.type,e,ere.get(n.value)===!0));if(i==="narrow"&&(ie(e,"number")?ere.set(n.value,(ere.get(n.value)??!0)&&Q_e(this.engine)):ie(s.type,"number")||ere.delete(n.value)),s.isUnknown&&!(i==="replace"&&n.value.storedValue===void 0))return!1;if(s.type===n.value.type.type)return!0;let a=typeof s.type=="object"&&typeof n.value.type.type=="object"&&s.toString()===n.value.type.toString()&&ie(s.type,n.value.type.type)&&ie(n.value.type.type,s.type);if(n.value._setType(()=>s),n.value.inferredType=!0,!a){let l=i!=="narrow"||!ie(s.type,o.type);this.engine._noteStateEvent({kind:"inference",valueType:!0,widening:l,...W9(this.engine,n)?{scratch:!0}:{}})}return this.engine._noteInferenceWrite({name:this._id,binding:n,target:n.value,from:o,to:s,kind:"inferred"}),!0}return!1}if(Ti(n)){let r=n.operator.signature,o=this.engine.type(i==="widen"?sn(n.operator.signature.type,e):dA(n.operator.signature.type,e));return o.matches("never")?!1:o.type===n.operator.signature.type?!0:o.matches("function")?(n.operator._setSignature(()=>o),this.engine._noteStateEvent({kind:"inference",...W9(this.engine,n)?{scratch:!0}:{}}),this.engine._noteInferenceWrite({name:this._id,binding:n,target:n.operator,from:r,to:o,kind:"inferred"}),!0):(Cm(this.engine,this._id,n,{type:o.type}),this.engine._noteStateEvent({kind:"type-write",callableBefore:!0,callableAfter:jI(o.type)}),this.engine._noteInferenceWrite({name:this._id,binding:n,target:oi(n)?n.value:n.operator,from:r,to:o,kind:"inferred"}),!0)}return!1}get _value(){return this._readValue()}get _valueWithoutProvider(){return this._isFreeName?this._resolvedFreeSymbol()?._valueWithoutProvider:this._readValue(!0)}_readValue(e=!1){if(!(!this._def||Ti(this._def))){if(this._def.value.isConstant)return yte(this._def,e);if(!this._def.value.isSelfReferential)return this._guardedValueOf(this._contextBinding(),e)}}_guardedValueOf(e,i=!1){let n=yte(e,i);if(!(n!==void 0&&"symbol"in n&&n.symbol===this._id))return n}_contextValue(){return yte(this._contextBinding())}_contextBinding(){let e=this._def;return e!==void 0&&!cz(e)?this._homeBinding(e):e!==void 0&&"value"in e&&zI(e.value)?e:p$(this.engine,this._id,e!==void 0&&"value"in e?e.value:void 0)}_assertLiveRead(e){Xfi(this.engine,e,this._id)}get value(){return Ti(this._def)?this.engine._fn("Operator",[this.engine.string(this._id)]):this._isFreeName?this._resolvedFreeSymbol()?.value:this._value}set value(e){if(this._isFreeName){this._hostWrite(i=>{i.value=e});return}if(!this._def)throw new Error(`Cannot set value of non-canonical ${this._id}`);uw(this._id,this._def),Uhe(this._id,this._defHome??this.engine.context.lexicalScope),this.engine.forget(this._id),this.engine._withoutFacts(()=>this._writeValue(e))}_writeValue(e){let i=this.engine,n=this._def,r;if(typeof e=="boolean"&&(e=e?i.True:i.False),typeof e=="string"&&(e=i.string(e)),typeof e=="object"&&e!==null&&(e instanceof Ss||(Array.isArray(e)&&e.every(o=>typeof o=="number")?e=i._fn("List",e.map(o=>i.expr(o))):Array.isArray(e)||("re"in e&&"im"in e?e=i.number({re:e.re??0,im:e.im??0}):"num"in e&&"denom"in e&&(e=i.number([e.num,e.denom]))))),e!==void 0&&(r=i.expr(e).evaluate()),oi(n)&&n.value.isConstant)throw new Error(`The value of the constant "${this._id}" cannot be changed`);if(r?.type.matches("function")){W1i(n);let o=_p(n);Cm(i,this._id,n,{evaluate:r}),i._noteStateEvent({kind:"redefine",callableBefore:o,callableAfter:!0});return}if(r!==void 0&&oi(n)){let o=i.context.lexicalScope;for(;o&&o.bindings.get(this._id)!==n;)o=o.parent;if(o){i._inScope(o,()=>i.assign(this._id,r));return}}i._setSymbolValue(this._id,r)}get type(){let e=this._unitType();if(e!==void 0)return e;let i=this._def;return oi(i)?i.value.type:Ti(i)?i.operator.signature:ye.unknown}set type(e){if(this._isFreeName){if(this._id[0]==="_")throw new Error(`The type of the wildcard "${this._id}" cannot be changed`);this._hostWrite(n=>{n.type=e});return}if(!this._def)throw new Error(`Cannot set type of non-canonical symbol "${this._id}"`);if(uw(this._id,this._def,"definition"),this._id[0]==="_")throw new Error(`The type of the wildcard "${this._id}" cannot be changed`);let i=this.engine.type(e).type;YIt(this.engine,i==="function"||Ixe(i)?`Operator Definition "${this._id}"`:`Symbol "${this._id}"`,i),fVe(this.engine,i),this.engine.forget(this._id),this.engine._withoutFacts(()=>this._writeType(e))}_writeType(e){let i=this._def;if(typeof e=="string"?e=Si(e):e instanceof ye&&(e=e.type),e==="function"||Ixe(e))if(Ti(i)){this.engine._noteStateEvent({kind:"type-write",callableBefore:!0,callableAfter:!0});let n=this.engine.type(e);VQ(this.engine,i.operator,`Operator Definition "${this._id}"`,n.type),i.operator._setSignature(()=>n),i.operator._signatureSkeleton=void 0}else{if(i.value.isConstant)throw new Error(`The type of the constant "${this._id}" cannot be changed`);let n=_p(i);Cm(this.engine,this._id,i,{signature:e}),this.engine._noteStateEvent({kind:"type-write",callableBefore:n,callableAfter:!0})}else if(Ti(i))Cm(this.engine,this._id,i,{type:e}),this.engine._noteStateEvent({kind:"type-write",callableBefore:!0,callableAfter:jI(e)});else{VQ(this.engine,i.value,`Symbol "${this._id}"`,e);let n=jI(i.value.type?.type);this.engine._noteStateEvent({kind:"type-write",callableBefore:n,callableAfter:jI(e)});let r=this.engine.type(e);i.value._setType(()=>r),i.value.inferredType=!1}}has(e){return typeof e=="string"?this._id===e:e.includes(this._id)}match(e,i){return this.engine._opensOperation(!1)?this.engine._withOperation(fue(this,e),()=>this.match(e,i)):dCt(this,e,i)}get shape(){let e=this.type.type;return typeof e=="object"&&e.kind==="list"&&e.dimensions?e.dimensions:[]}get rank(){return this.shape.length}get sgn(){let e=this.value;if(e!==void 0){if(E(e))return e.sgn;let n=this._cycleKey(),r=Ou(n,ju.Sgn);if(r===eu)return;try{return e.sgn}finally{Pu(n,r)}}let i=WM(this)?Pyr(this.engine,this.symbol):void 0;return HNn(i,PS(Ec(this).type))}get isOdd(){let e=this.value;if(e===void 0)return;if(E(e))return e.isOdd;let i=this._cycleKey(),n=Ou(i,ju.IsOdd);if(n!==eu)try{return e.isOdd}finally{Pu(i,n)}}get isEven(){let e=this.value;if(e===void 0)return;if(E(e))return e.isEven;let i=this._cycleKey(),n=Ou(i,ju.IsEven);if(n!==eu)try{return e.isEven}finally{Pu(i,n)}}get isFinite(){let e=this._valueIsFinite();if(e!==void 0)return e;let i=Ec(this);if(!i.isUnknown)return i.facts.finite}_valueIsFinite(){let e=this.value;if(e===void 0)return;if(E(e))return e.isFinite;let i=this._cycleKey(),n=Ou(i,ju.IsFinite);if(n!==eu)try{return e.isFinite}finally{Pu(i,n)}}get isInfinity(){let e=this._valueIsInfinity();if(e!==void 0)return e;let i=Ec(this);if(!i.isUnknown)return i.facts.infinityMembership}_valueIsInfinity(){let e=this.value;if(e===void 0)return;if(E(e))return e.isInfinity;let i=this._cycleKey(),n=Ou(i,ju.IsInfinity);if(n!==eu)try{return e.isInfinity}finally{Pu(i,n)}}get isNaN(){let e=this._valueIsNaN();if(e!==void 0)return e;let i=Ec(this);if(!i.isUnknown){if(i.matches("nan"))return!0;if(i.matches("infinity"))return!1}}_valueIsNaN(){let e=this.value;if(e===void 0)return;if(E(e))return e.isNaN;let i=this._cycleKey(),n=Ou(i,ju.IsNaN);if(n!==eu)try{return e.isNaN}finally{Pu(i,n)}}get isPositive(){return yg(this.sgn)}get isNonPositive(){return KF(this.sgn)}get isNegative(){return cm(this.sgn)}get isNonNegative(){return Ad(this.sgn)}get isNumber(){let e=Ec(this);if(!e.isUnknown)return e.facts.numberMembership}get isInteger(){let e=Ec(this);if(!e.isUnknown)return U7(e.type,"integer")}get isRational(){let e=Ec(this);if(!e.isUnknown)return U7(e.type,"rational")}get isExtendedReal(){let e=Ec(this);if(!e.isUnknown)return ie(e.type,wg)?!0:aY(this.engine)&&WM(this)&&sY(this.engine).membership.get(this._id)?.notIn.some(i=>U(i,"RealNumbers"))?!1:U7(e.type,wg)}get re(){let e=this.value;if(e===void 0)return NaN;if(E(e))return e.re;let i=this._cycleKey(),n=Ou(i,ju.Re);if(n===eu)return NaN;try{return e.re}finally{Pu(i,n)}}get im(){let e=this.value;if(e===void 0)return NaN;if(E(e))return e.im;let i=this._cycleKey(),n=Ou(i,ju.Im);if(n===eu)return NaN;try{return e.im}finally{Pu(i,n)}}get bignumRe(){let e=this.value;if(e===void 0)return;if(E(e))return e.bignumRe;let i=this._cycleKey(),n=Ou(i,ju.BignumRe);if(n!==eu)try{return e.bignumRe}finally{Pu(i,n)}}get bignumIm(){let e=this.value;if(e===void 0)return;if(E(e))return e.bignumIm;let i=this._cycleKey(),n=Ou(i,ju.BignumIm);if(n!==eu)try{return e.bignumIm}finally{Pu(i,n)}}simplify(e){return this.engine._opensOperation(!1)?this.engine._withOperation(this,()=>this.simplify(e)):Zwi(this,e).at(-1)?.value??this}explain(e,i){return cCt(this,e,i)}_uninitializedRead(){let e=this.valueDefinition;if(!e?._requiresInitialization)return;let i=this._contextBinding();if(!(!i||!("value"in i)||i.value!==e||i.value.storedValue!==void 0))return this.engine.error(["read-before-initialization",this._id])}evaluate(e){if(this.engine._opensOperation(!0))return this.engine._withOperation(this,()=>this.evaluate(e));if(this._isFreeName){let s=this._resolvedFreeSymbol();return s===void 0?this:this._orFreeName(s,s.evaluate(e))}let i=this._canonicalToEvaluate();if(i)return i.evaluate(e);let n=this.valueDefinition;if(!n)return this;let r=this._uninitializedRead();if(r)return r;this.engine._debugBindings&&this._assertLiveRead(n);let o=n.holdUntil;if(n.isConstant){if(e?.numericApproximation){if(o==="never"||o==="evaluate"||o==="N")return this._testedRead(n.value,this._dereference(n.value,{numericApproximation:!0}),()=>this._dereference(n.value))}else if(o==="never"||o==="evaluate")return this._testedRead(n.value,this._dereference(n.value,e))}else if(o==="never"||o==="evaluate"||o==="N"&&e?.numericApproximation){let s=this._contextBinding(),a=yte(s);if(a===void 0)return this;let l=e?.numericApproximation?{...e,numericApproximation:!1}:void 0;if(a.operator==="Unevaluated")return this._testedRead(a,a.evaluate(e)??this,l&&(()=>a.evaluate(l)??this));let g=oi(s)&&s.value._fixedInitializationType?hvr(this.engine,s.value,a,e,u=>this._dereference(u,e)):void 0;return this._testedRead(a,g??this._dereferenceMemoized(a,e),l&&(()=>this._dereferenceMemoized(a,l)))}return this}_testedRead(e,i,n){let r=this._overlapReadError(e,i);return r===void 0?i:n===void 0?r:this._overlapReadError(e,n())??i}_overlapReadError(e,i){if(e===void 0||!l0i(e))return;let n=this.valueDefinition;if(n===void 0||!g0i(n,e))return;let r=this.engine,o=n._placeholderSkeleton!==void 0?r.type(n._placeholderSkeleton):n.type;return jZn(r,i,o)}evaluateAsync(e){return e=this._inAsyncEvaluation(e),this.engine.withEvaluationContext(e,()=>this._evaluateAsyncValue(e))}_NAsync(e){let i={...this._inAsyncEvaluation(e),numericApproximation:!0};return this.engine.withEvaluationContext(i,()=>this._evaluateAsyncValue(i,!0))}_inAsyncEvaluation(e){if(e!==void 0&&jIe(e._contextStack)!==void 0)return e;let{stack:i,evaluation:n}=EIt(this.engine,e?._contextStack);return this.engine._captureAsyncOperation(n,this),{...e,_contextStack:i}}async _evaluateAsyncValue(e,i=!1){if(this._isFreeName){let f=this._resolvedFreeSymbol();return f===void 0?this:this._orFreeName(f,await f._evaluateAsyncValue(e,i))}let n=this._canonicalToEvaluate();if(n)return n.evaluateAsync(e);let r=this.valueDefinition;if(!r)return this;let o=this._uninitializedRead();if(o)return o;this.engine._debugBindings&&this._assertLiveRead(r);let s=e?.numericApproximation===!0;if(!i&&r.holdUntil!=="never"&&r.holdUntil!=="evaluate"&&!(s&&r.holdUntil==="N"))return this;let a=r.isConstant||i&&r.isSelfReferential?void 0:this._contextBinding(),l=r.isConstant?r.value:i?this._guardedValueOf(a):yte(a);if(l===void 0)return this;if(E(l))return s?this._testedRead(l,l.N(),()=>l.evaluate()):this._testedRead(l,l.evaluate(e));if(i&&!r.isConstant&&l.symbols.includes(this._id))return l;let g=e?._contextStack??this.engine._evalContextStack,u;for(let f=g.length-1;f>=0&&(u=hPt.get(g[f]),u===void 0);f--);for(let f=u;f!==void 0;f=f.parent)if(f.definition===this._def){for(let C=u;C!==f;C=C.parent)C.abandoned=!0;return f.cyclic=!0,this}let c={definition:this._def,parent:u},d={...g[g.length-1]};hPt.set(d,c);let I={...e,_contextStack:dk(g,d)},h=await bkt(this.engine,l,I);if(c.cyclic)return u===void 0?l:this;if(c.abandoned)return this;let m=this._overlapReadError(l,h);if(m===void 0)return h;if(!s)return m;let p=await bkt(this.engine,l,{...I,numericApproximation:!1});return this._overlapReadError(l,p)??h}_dereferenceMemoized(e,i){let n=i?.numericApproximation===!0;return i!==void 0&&Object.keys(i).some(r=>r!=="numericApproximation"&&r!=="signal"&&r!=="_effects")?this._dereference(e,i):this._memoizedStoredValue(e,n?1:0,()=>this._dereference(e,i))}_memoizedStoredValue(e,i,n){if(!y(e)||e.isPure!==!0||Zu("storedvalue")||this.engine._atTransientConfiguration||(e.operator==="List"||e.operator==="Tuple")&&e._isLiteralData())return n();let r=this.engine,o=dPt.get(e),s=o?.[i];if(s!==void 0&&s.worldVersion===r._worldVersion&&s.factsHidden===r._factsHidden()&&Tx(e,s.deps)&&vS(s.objectDeps))return EZ(s.objectDeps),No&&Uo("storedValue","hit"),c$e(s.result);No&&Uo("storedValue",s===void 0?"missCold":"missDependency");let a=ku(),l=JNe();gx();let g,u;try{u=n()}finally{g=gw()}if(u===this||!a.allowsStore())return No&&Uo("storedValue","declineCycle"),u;if(JNe()!==l||!ur(e)||_w(u))return No&&Uo("storedValue","declineStore"),u;let c=QD(e,{dictionaryValues:!0});if(c===void 0)return No&&Uo("storedValue","declineStore"),u;let d={worldVersion:r._worldVersion,factsHidden:r._factsHidden(),deps:c,objectDeps:g,result:i===0?u:u$e(u)},I=o??[void 0,void 0,void 0];return I[i]=d,dPt.set(e,I),u}_canonicalToEvaluate(){if(this._def!==void 0||this._isFreeName)return;let e=this.canonical;return e.isCanonical?e:void 0}_dereference(e,i){if(e===void 0)return this;let n=this._def;if(n===void 0)return e;let r=this._activationKey(n),o=Ou(r,ju.Dereference);if(o===eu)return bte=n,this;let s=U_e===0;U_e+=1;try{let a=mP(this.engine,e,i);return bte===n?(bte=void 0,s?e:this):bte===void 0?a:this}finally{U_e-=1,Pu(r,o),s&&(bte=void 0)}}N(){if(this.engine._opensOperation(!0))return this.engine._withOperation(this,()=>this.N());if(this._isFreeName){let n=this._resolvedFreeSymbol();return n===void 0?this:this._orFreeName(n,n.N())}let e=this._canonicalToEvaluate();if(e)return e.N();let i=this._def;if(i!==void 0){let n=Ou(i,ju.N);if(n===eu)return this;try{return this._N()}finally{Pu(i,n)}}return this._N()}_N(){let e=this._uninitializedRead();if(e)return e;let i=this.valueDefinition;if(i&&this.engine._debugBindings&&this._assertLiveRead(i),i&&!i.isConstant){let r=i.isSelfReferential?void 0:this._contextBinding(),o=this._guardedValueOf(r);return o?E(o)?o.N():o.symbols.includes(this._id)?o:this._testedRead(o,this._memoizedStoredValue(o,2,()=>mP(this.engine,o,{numericApproximation:!0})),()=>mP(this.engine,o)):this}let n=i?.value;return n===void 0?this:this._testedRead(n,n.N(),()=>n.evaluate())}replace(e,i){return this.engine._opensOperation(!1)?this.engine._withOperation(fue(this,e),()=>this.replace(e,i)):Fhe(this,e,i).at(-1)?.value??null}subs(e,i){if(this.engine._opensOperation(!1))return this.engine._withOperation(Ovi(this,e),()=>this.subs(e,i));if(i?.canonical===void 0&&this._structuralForm)return!Object.hasOwn(e,this._id)||e[this._id]===void 0?this:this.engine.expr(e[this._id],{form:"structural"});let n=i?.canonical??this.isCanonical;if(!Object.hasOwn(e,this._id)||e[this._id]===void 0)return n?this.canonical:this;let r=n===!0?"canonical":n===!1?"raw":n;return this.engine.expr(e[this._id],{form:r})}get _asCollection(){if(oi(this._def))return this._def.value.collection}get isCollection(){if(this._isFreeName)return this._resolvedFreeSymbol()?.isCollection??!1;if(this._asCollection?.iterator!==void 0)return!0;let e=this._def;if(e===void 0)return!1;let i=this._activationKey(e),n=Ou(i,ju.IsCollection);if(n===eu)return!1;try{return this._value?.isCollection??!1}finally{Pu(i,n)}}get isIndexedCollection(){if(this._isFreeName)return this._resolvedFreeSymbol()?.isIndexedCollection??!1;if(this._asCollection?.at!==void 0)return!0;let e=this._def;if(e===void 0)return!1;let i=this._activationKey(e),n=Ou(i,ju.IsIndexedCollection);if(n===eu)return!1;try{return this._value?.isIndexedCollection??!1}finally{Pu(i,n)}}get isLazyCollection(){if(this._isFreeName)return this._resolvedFreeSymbol()?.isLazyCollection??!1;let e=this._def;if(e===void 0)return!1;let i=this._activationKey(e),n=Ou(i,ju.IsLazyCollection);if(n===eu)return!1;try{return this._asCollection?.isLazy?.(this._value??this)??this._value?.isLazyCollection??!1}finally{Pu(i,n)}}contains(e){if(this._isFreeName)return this._resolvedFreeSymbol()?.contains(e);let i=this._def;if(i===void 0)return;let n=this._activationKey(i),r=Ou(n,ju.Contains);if(r!==eu)try{return this._asCollection?.contains?.(this._value??this,e)??this._value?.contains?.(e)}finally{Pu(n,r)}}get count(){let e=mgi(this.type.type);if(this._isFreeName)return this._resolvedFreeSymbol()?.count??e;let i=this._def;if(i===void 0)return e;let n=this._activationKey(i),r=Ou(n,ju.Count);if(r!==eu)try{return Tf(this._asCollection?.count(this._value??this))??this._value?.count??e}finally{Pu(n,r)}}get staticShape(){if(this.isCollection)return super.staticShape;if(ou(this))return;let e=doe(this.type.type);return e===void 0?void 0:Bmi(e)}get isEmptyCollection(){if(this._isFreeName)return this._resolvedFreeSymbol()?.isEmptyCollection;let e=this._def;if(e===void 0)return;let i=this._activationKey(e),n=Ou(i,ju.IsEmptyCollection);if(n!==eu)try{return this._asCollection?.isEmpty?.(this._value??this)??this._value?.isEmptyCollection}finally{Pu(i,n)}}get isFiniteCollection(){if(this._isFreeName)return this._resolvedFreeSymbol()?.isFiniteCollection;let e=this._def;if(e===void 0)return;let i=this._activationKey(e),n=Ou(i,ju.IsFiniteCollection);if(n!==eu)try{return this._asCollection?.isFinite?.(this._value??this)??this._value?.isFiniteCollection}finally{Pu(i,n)}}get isEnumerableCollection(){if(this._isFreeName){let r=this._resolvedFreeSymbol();return r===void 0?!1:r.isEnumerableCollection}let e=this._def;if(e===void 0)return!1;let i=this._activationKey(e),n=Ou(i,ju.IsEnumerableCollection);if(n===eu)return!1;try{let r=this._asCollection;if(r!==void 0)return r.isEnumerable===void 0?!0:r.isEnumerable(this._value??this);let o=this._value;return o===void 0?!1:o.isEnumerableCollection}finally{Pu(i,n)}}each(){if(this._isFreeName)return this._resolvedFreeSymbol()?.each()??(function*(){})();let e=this._def;if(e===void 0)return(function*(){})();let i=this._activationKey(e),n=Ou(i,ju.Each);if(n===eu)return(function*(){})();try{return this._each()}finally{Pu(i,n)}}_each(){let e=this._asCollection?.iterator?.(this._value??this);if(e){let i=this.engine;return(function*(){let n=e.next(),r=0;for(;!n.done;)(++r&255)===0&&Ht(i._deadlineFrame),yield n.value,n=e.next()})()}return this._value?.each()??(function*(){})()}at(e){if(this._isFreeName)return this._resolvedFreeSymbol()?.at(e);let i=this._def;if(i===void 0)return;let n=OGn(i,OYt.At);if(n!==eu)try{return this._at(e)}finally{PGn(i,OYt.At,n)}}_at(e){let i=this._asCollection?.at;if(i){let n=this._value??this;if(e<0){if(this.isFiniteCollection!==!0)return this._value?.at?.(e);let o=fa(this);if(o!==void 0&&Number.isFinite(o)){let s=o+1+e;if(s>=1){let a=i(n,s);if(a!==void 0)return a}return this._value?.at?.(e)}return this._value?.at?.(e)}let r=i(n,e);if(r!==void 0)return r}return this._value?.at?.(e)}get(e){if(this._isFreeName)return this._resolvedFreeSymbol()?.get(e);let i=this._def;if(i===void 0)return;let n=this._activationKey(i),r=Ou(n,ju.Get);if(r!==eu)try{return this._value?.get?.(e)}finally{Pu(n,r)}}indexWhere(e){if(this._isFreeName)return this._resolvedFreeSymbol()?.indexWhere(e);let i=this._def;if(i===void 0)return;let n=this._activationKey(i),r=Ou(n,ju.IndexWhere);if(r!==eu)try{return this._asCollection?.indexWhere?this._asCollection.indexWhere(this._value??this,e):this._value?.indexWhere(e)}finally{Pu(n,r)}}subsetOf(e,i){if(this._isFreeName)return this._resolvedFreeSymbol()?.subsetOf(e,i);let n=this._def;if(n===void 0)return;let r=this._activationKey(n),o=Ou(r,ju.SubsetOf);if(o!==eu)try{return this._asCollection?.subsetOf?.(this._value??this,e,i)??this._value?.subsetOf?.(e,i)}finally{Pu(r,o)}}},hPt=new WeakMap;


var NTi="https://oeis.org";




















var Tvr=4,zvr=[0,1,-1,2,-2,3,4];








var Qvr=class{_entries={};getOrBuild(e,i,n){if(this._entries[e]===void 0)try{this._entries[e]={build:i,purge:n,value:i()}}catch(r){if(r instanceof Bn)throw r;console.error(`Fatal error building cache "${e}":
	 ${r}`)}return this._entries[e]?.value}invalidate(e){delete this._entries[e]}purgeValues(){for(let e of Object.keys(this._entries)){let i=this._entries[e];i.value&&(i.purge?i.value=i.purge(i.value):delete this._entries[e])}}};


var t2r=class{_listeners=[];_registered=new WeakSet;_pending=!1;_version=0;listen(e){return this._registered.has(e)||(this._registered.add(e),this._listeners.push(e)),()=>this._unsubscribe(e)}_unsubscribe(e){this._registered.has(e)&&(this._registered.delete(e),this._listeners=this._listeners.filter(i=>i!==e))}notify(){if(this._pending)return;this._pending=!0;let e=this._version+1;queueMicrotask(()=>{if(e!==this._version+1){this._pending=!1;return}this.notifyNow()})}notifyNow(){this._version++;for(let e of this._listeners)try{e?.onConfigurationChange?.()}catch(i){console.error("Listener error:",i)}this._pending=!1}};
var i2r=(()=>{if(typeof process>"u")return!1;let t=UHi?.CE_OBJECT_STORE_BUMPS_ANY;return t!==void 0&&t!=="0"})();
var r2r=class{_anyVersion=0;_typeVersion=0;_semanticVersion=0;_worldVersion=0;_callableVersion=0;_definitionVersion=0;_evaluationVersion=0;_persistentEvaluationVersion=0;_ephemeralWriteDepth=0;_factSuppressionDepth=0;_scratchDeclarationScopes=[];_scratchAnyAdvances=0;_scratchCallableAdvances=0;_inferencePending=!1;_startsAtInference=0;_tracker=new t2r;get anyVersion(){return this._anyVersion}get typeVersion(){return this._typeVersion}get semanticVersion(){return this._semanticVersion}get worldVersion(){return this._worldVersion}get callableVersion(){return this._callableVersion}get evaluationVersion(){return this._evaluationVersion}get persistentEvaluationVersion(){return this._persistentEvaluationVersion}get definitionVersion(){return this._definitionVersion}get ephemeralWriteDepth(){return this._ephemeralWriteDepth}set ephemeralWriteDepth(e){this._ephemeralWriteDepth=e}get factSuppressionDepth(){return this._factSuppressionDepth}set factSuppressionDepth(e){this._factSuppressionDepth=e}get scratchDeclarationScopes(){return this._scratchDeclarationScopes}get scratchAnyAdvances(){return this._scratchAnyAdvances}get scratchCallableAdvances(){return this._scratchCallableAdvances}noteStateEvent(e){e.kind==="inference"&&e.valueType&&!this._inferencePending&&(this._inferencePending=!0,this._startsAtInference=zNe(),p5n(()=>{this._inferencePending=!1,this.noteStateEvent({kind:"inference-settled"})}));let i=n2r(e),n=(e.kind==="declare"||e.kind==="inference"||e.kind==="binding-repair")&&e.scratch===!0,r=n&&!(e.kind==="binding-repair"&&e.shadowing===!0);(e.kind==="declare"?(e.shadowsCallable||e.changesFrameBinding===!0)&&e.scratch!==!0:e.kind==="scope-pop"?e.assumptionsDirty:e.kind==="inference"?e.parameter!==!0||e.widening===!0:e.kind==="inference-settled"?zNe()!==this._startsAtInference:e.kind!=="binding-repair"||i.any)&&(this._evaluationVersion+=1,(e.kind!=="value-write"||!e.ephemeral)&&(this._persistentEvaluationVersion+=1)),i.any&&(this._anyVersion+=1,r&&(this._scratchAnyAdvances+=1)),i.any&&!(e.kind==="declare"&&e.activation)&&!(e.kind==="value-write"&&!e.typeRead)&&e.kind!=="assumption"&&e.kind!=="scope-pop"&&(this._typeVersion+=1),i.semantic&&(this._semanticVersion+=1),i.world&&(this._worldVersion+=1),mPt(e)&&(this._callableVersion+=1,r&&(this._scratchCallableAdvances+=1)),!n&&(e.kind==="type-write"||(e.kind==="declare"?e.shadowsCallable:!(e.kind==="binding-repair"&&e.fresh===!0||e.kind==="inference"&&e.valueType===!0&&!e.widening)&&mPt(e)))&&(this._definitionVersion+=1),No&&(i.any&&W2e("generation"),i.semantic&&W2e("mutationGeneration"),i.world&&W2e("semanticEpoch"))}reset(e){this._scratchDeclarationScopes.length=0,this.noteStateEvent({kind:"config"}),e.refreshNumericConstants(),e.resetCommonSymbols(),e.purgeCaches(),this._tracker.notifyNow()}listen(e){return this._tracker.listen(e)}};
var OAe=2,pPt=1e-6,WGe=22250738585072014e-324,s2r=Object.freeze({kind:"value",value:Yli});
var l2r=4096,g2r={integer:{positive:new Map,negative:new Map},rational:{positive:new Map,negative:new Map},real:{positive:new Map,negative:new Map}};
var IZ=class BTi extends Ss{_kind="number";_value;_hash;_digest;_literalTypeMemo=void 0;_publicTypeMemo=void 0;constructor(e,i,n){super(e,n?.metadata),i instanceof Xn&&i.factory!==e._inexactNumericValue?this._value=e._numericValue(i):i instanceof Xu||typeof i=="number"?this._value=i:this._value=e._numericValue(i)}get hash(){return this._hash??=OZ(`${this.re}:${this.im}`),this._hash}get digest(){let e=this._value;return this._digest??=$D(`N${JSON.stringify(typeof e=="number"?this.json:e.toJSON())}`),this._digest}_unshared(){return new BTi(this.engine,this._value,{metadata:{latex:this.verbatimLatex,sourceOffsets:this.sourceOffsets}})}get json(){let e=this._value;return typeof e=="number"?Number.isNaN(e)?"NaN":Number.isFinite(e)?e:e>0?"PositiveInfinity":"NegativeInfinity":ege(this.engine,e.toJSON(),aI,(i,n)=>["Apply",["Module",i],...n.slice(1)])}get operator(){if(typeof this._value=="number")return Number.isNaN(this._value)?"NaN":Number.isFinite(this._value)?Number.isInteger(this._value)?"Integer":"Real":this._value>0?"PositiveInfinity":"NegativeInfinity";if(this._value.isNaN)return"NaN";if(this._value.isPositiveInfinity)return"PositiveInfinity";if(this._value.isNegativeInfinity)return"NegativeInfinity";if(this._value.isComplex)return"Complex";let e=this._value.type;return e==="integer"?"Integer":e==="rational"?"Rational":e==="real"||e==="imaginary"||e==="complex"?"Real":e==="infinity"?"Infinity":"Number"}get isPure(){return!0}get isCanonical(){return!0}set isCanonical(e){}get complexity(){return 1}valueOf(){if(typeof this._value=="number")return this._value;let e=this.engine.precision;return this._value.N(e).valueOf(e)}get numericValue(){return this._value}get isNumberLiteral(){return!0}get re(){return typeof this._value=="number"?this._value:this._value.re}get im(){return typeof this._value=="number"?0:this._value.im}get isComplex(){return typeof this._value=="number"?!1:this._value.isComplex}get bignumRe(){if(typeof this._value!="number")return this._value.bignumReAt(this.engine.precision)}get bignumIm(){return typeof this._value=="number"?ne.ZERO:this._value.bignumImAt(this.engine.precision)??this.engine.bignum(this._value.im)}neg(){let e=this._value;return e===0?this:typeof e=="number"?this.engine.number(-e):this.engine.number(e.neg())}inv(){return typeof this._value=="number"?Math.abs(this._value)===1?this:Number.isInteger(this._value)?this.engine.number(this.engine._numericValue({rational:[1,this._value]})):this.engine.number(1/this._value):Math.abs(this.re)===1&&!this.isComplex?this:this.engine.number(this._value.inv(this.engine.precision))}abs(){return this.isPositive?this:typeof this._value=="number"?this.engine.number(-this._value):this.engine.number(this._value.abs(this.engine.precision))}add(e){let i=this.engine;if(this.isInfinity===!0&&!this.isComplex){let o=typeof e=="number"?i.number(e):e;if(E(o)&&o.isInfinity===!0&&!o.isComplex&&o.isPositive!==this.isPositive)return i.NaN}let n=o=>E(o)&&o.isComplex&&o.isFinite===!0&&Number.isFinite(o.re),r=o=>E(o)&&o.isInfinity===!0&&!o.isComplex;if(typeof e=="number"){if((e===1/0||e===-1/0)&&n(this))return i.number(e)}else if(E(e)){if(r(this)&&n(e))return this;if(r(e)&&n(this))return e}if(this.isSame(0)&&typeof e!="number"){if(Pn(e))return i.Missing;if(ux(e))return qn(this,e.canonical)}return this.isSame(0)&&this.isExact?i.expr(e):typeof e=="number"?e===0?this:typeof this._value=="number"?i.number(this._value+e):i.number(this._value.add(e,i.precision)):E(e)?typeof this._value=="number"?typeof e.numericValue=="number"?i.number(this._value+e.numericValue):i.number(e.numericValue.add(this._value,i.precision)):i.number(this._value.add(e.numericValue,i.precision)):qn(this,e.canonical)}mul(e){if((this.isSame(1)||this.isSame(-1))&&typeof e!="number"&&!(e instanceof Xu)){if(Pn(e))return this.engine.Missing;if(ux(e))return so(this,e)}if(this.isExact){if(this.isSame(1))return this.engine.expr(e);if(this.isSame(-1))return this.engine.expr(e).neg()}let i=this.engine;if(typeof e=="number")return e===1?this:e===0?this.isFinite===!1?i.NaN:this.engine.Zero:this.isSame(0)?Number.isFinite(e)?this.isExact?this.engine.Zero:this:i.NaN:e===-1?this.neg():i.number(typeof this._value=="number"?this._value*e:this._value.mul(e,i.precision));if(typeof this._value=="number"&&typeof e=="number")return i.number(this._value*e);if(e instanceof Xu){if(this.isExact&&this.isSame(1))return i.number(e);if(this.isExact&&this.isSame(-1))return i.number(e.neg());if(this.isSame(0)&&!e.isZero){if(e.isNaN)return this.engine.NaN;if(e.isPositiveInfinity||e.isNegativeInfinity||e.isComplexInfinity)return i.NaN}else if(e.isZero&&this.isFinite===!1)return i.NaN;return i.number(e.mul(this._value,i.precision))}return E(e)?this.isSame(0)&&e.isFinite===!1||e.isSame(0)&&this.isFinite===!1?i.NaN:this.isExact&&this.isSame(0)||e.isExact&&e.isSame(0)?i.Zero:i.number(i._numericValue(this._value).mul(e.numericValue,i.precision)):so(this,e)}div(e){return _pt(this,e)}pow(e){return lg(this,e,{numericApproximation:typeof e!="number"&&E(e)&&!e.isExact})}root(e){if(typeof e=="number"){if(e===0)return this.engine.NaN;if(e===1)return this;if(e===-1)return this.inv();if(e===2)return this.sqrt();if(this.isNegative){if(Math.abs(e)%2===1)return this.neg().root(e).neg();if(e%2===0)return pK(this,this.engine.number(e),{numericApproximation:!1})}}else{if(e=e.canonical,E(e)&&!e.isExact)return pK(this,e,{numericApproximation:!0});if(e.isSame(0))return this.engine.NaN;if(e.isSame(1))return this;if(e.isSame(-1))return this.inv();if(e.isSame(2))return this.sqrt();if(this.isNegative){if(e.isOdd)return this.neg().root(e).neg();if(e.isEven)return pK(this,e,{numericApproximation:!1})}}let i=typeof e=="number"?e:e.re;if(typeof i=="number"&&i<0&&Number.isInteger(i))return Yl(this.engine,"Divide",[this.engine.One,this.root(-i)]);if(Number.isInteger(i))if(typeof this._value=="number"){let n=this._value**(1/i);if(Number.isInteger(n))return this.engine.number(n)}else{let n=this._value.root(i,this.engine.precision);if(ie(n.type,"integer"))return this.engine.number(n)}return this.engine._fn("Root",[this,this.engine.expr(e)])}sqrt(){let e=this.engine;if(this.isNaN)return this;if(this.isInfinity===!0)return this.isPositive===!0?this:e.ComplexInfinity;if(typeof this._value=="number"){let n=this._value;if(n===0||n===1)return this;if(n===-1)return e.I;if(Number.isInteger(n)){let r=Math.abs(n);if(r<Ks){let s=e.number(e._numericValue({radical:r}));return n>=0?s:s.isInteger===!0?e.number(e._numericValue({rational:[0,1],imRational:[s.re,1]})):e._fn("Sqrt",[this])}let o=Math.sqrt(r);return Number.isInteger(o)?n<0?e.number(e._numericValue({rational:[0,1],imRational:[o,1]})):e.number(o):e._fn("Sqrt",[this])}return e.number(e._numericValue(n).sqrt(e.precision))}if(this.isSame(0)||this.isSame(1))return this;let i=this._value.sqrt(e.precision);return this.isExact&&!(i instanceof Xn)?e._fn("Sqrt",[this]):e.number(i)}ln(e){let i=this.engine,n=e?i.expr(e):void 0,r=Oue(i,this,n);if(r!==void 0)return r;if(n!==void 0&&bMe(n))return i._fn("Log",[this,n]);if(Yd([this,n]))return qa(this._lnOfFloat(n));if(n&&this.isSame(n)||(!n||U(n,"ExponentialE"))&&this.symbol==="ExponentialE")return i.One;if(n!==void 0&&E(n)&&n.isInteger&&this.im===0){let a=this.re,l=n.re;if(Number.isInteger(a)&&a>1&&a<Number.MAX_SAFE_INTEGER&&Number.isInteger(l)&&l>1&&l<Number.MAX_SAFE_INTEGER){let g=CPt(a,l);if(g!==null){let[u,c]=g;return c===1?i.number(u):i.number(i._numericValue({rational:[u,c]}))}}else if(this.isInteger&&Number.isInteger(l)&&l>1){let g=this._value,u=g instanceof Xn&&g.radical===1&&!g.isComplex?u2r(g.rational,l):null;if(u!==null){let[c,d]=u;return d===1?i.number(c):i.number(i._numericValue({rational:[c,d]}))}}}if(n!==void 0&&E(n)&&n.isInteger){let a=this._value,l=n.re;if(a instanceof Xn&&a.radical===1&&!a.isComplex&&a.rational[0]===1&&Number.isInteger(l)&&l>1&&l<Number.MAX_SAFE_INTEGER){let g=Number(a.rational[1]),u=g>1&&g<Number.MAX_SAFE_INTEGER?CPt(g,l):null;if(u!==null){let[c,d]=u;return d===1?i.number(-c):i.number(i._numericValue({rational:[-c,d]}))}}}let o=this.re;if(this.im===0&&Number.isInteger(o)&&o>0){let[a,l]=qR(o,3);if(a!==1)return i.number(a).ln(n).mul(3).add(i.number(l).ln(n));if([a,l]=qR(o,2),a!==1)return i.number(a).ln(n).mul(2).add(i.number(l).ln(n))}let s=n===void 0||U(n,"ExponentialE")||!(E(n)&&n.isExact===!1);return this.isExact&&s?n===void 0||U(n,"ExponentialE")?i._fn("Ln",[this]):i._fn("Log",[this,n]):this._lnOfFloat(n)}_lnOfFloat(e){let i=this.engine;if(typeof this._value=="number"){let n=e!==void 0?Math.log(e.re):1;if(this._value<0){let o=i.complex(this._value).log().div(n);return i.number(i._inexactNumericValue({re:o.re,im:o.im}))}if(e!==void 0&&e.im===0&&e.re===10)return i.number(Math.log10(this._value));if(e!==void 0&&e.im===0&&e.re===2)return i.number(Math.log2(this._value));let r=Math.log(this._value);return i.number(e!==void 0?r/n:r)}return i.number(e!==void 0?this._value.ln(e.re,i.precision):this._value.ln(void 0,i.precision))}get value(){return this}get type(){if(!cWi(this.engine)){let e=this._literalType;if(e!==void 0)return this._publicTypeMemo??=ye.from(e,this.engine._typeResolver),this._publicTypeMemo}return typeof this._value=="number"?Number.isNaN(this._value)?ye.nan:Number.isFinite(this._value)?Number.isInteger(this._value)?ye.integer:ye.real:ye.signed_infinity:this._value.isPositiveInfinity?ye.from(LX(1/0)):this._value.isNegativeInfinity?ye.from(LX(-1/0)):ye.from(this._value.type,this.engine._typeResolver)}get _literalType(){return this._literalTypeMemo===void 0&&(this._literalTypeMemo=this._computeLiteralType()??null),this._literalTypeMemo??void 0}_computeLiteralType(){let e=this._value;if(typeof e=="number")return LX(e);if(e.isNaN)return LX(NaN);if(e.isPositiveInfinity)return LX(1/0);if(e.isNegativeInfinity)return LX(-1/0);if(e.isComplexInfinity)return s2r;if(e.isComplex)return;let i=e.type;if(i!=="integer"&&i!=="rational"&&i!=="real")return;let n=e.re,r=!1;if(Number.isFinite(n)){let a=e.asExact;if(a!==void 0){let l=a;r=l.radical===1&&(Math.abs(n)<2**53?o2r(l.rational,n):!(e instanceof Xn)&&e.bignumRe===void 0)}else{let l=e.bignumRe;l===void 0?r=!0:r=Math.abs(n)<2**53&&l.eq(n)}}if(r)return i==="rational"&&!Number.isInteger(n)?vYe(i,n,n):LX(n);let o=this.sgn;if(o!=="positive"&&o!=="negative")return;let s=a2r(e,i,o,this.engine.precision);return s!==void 0?s:o==="positive"?cgi(i):Con(i)}get sgn(){if(this._value===0)return"zero";let e;return typeof this._value=="number"?e=Math.sign(this._value):e=this._value.sgn(),e===void 0||Number.isNaN(e)?"unsigned":e===0?"zero":e>0?"positive":"negative"}get numerator(){return typeof this._value=="number"?this:this.engine.number(this._value.numerator)}get denominator(){return typeof this._value=="number"?this.engine.One:this.engine.number(this._value.denominator)}get numeratorDenominator(){if(typeof this._value=="number")return[this,this.engine.One];let e=this.engine;return[e.number(this._value.numerator),e.number(this._value.denominator)]}toRational(){if(typeof this._value=="number")return Number.isFinite(this._value)&&Number.isInteger(this._value)?[this._value,1]:null;if(this._value.isComplex)return null;let e=this._value.asExact;if(!e)return null;let i=e;if(i.radical!==1)return null;let n=i.rational,r=Number(n[0]),o=Number(n[1]);return!Number.isFinite(r)||!Number.isFinite(o)?null:[r,o]}replace(e,i){let n=Fhe(this.structural,e,i).at(-1)?.value??null;return E(n)&&n.isCanonical===this.isCanonical&&n.isSame(this)?null:n}match(e,i){return dCt(this.structural,e,i)}get isPositive(){return typeof this._value=="number"?!Number.isNaN(this._value)&&this._value>0:yg(this.sgn)}get isNonNegative(){return typeof this._value=="number"?!Number.isNaN(this._value)&&this._value>=0:Ad(this.sgn)}get isNegative(){return typeof this._value=="number"?!Number.isNaN(this._value)&&this._value<0:cm(this.sgn)}get isNonPositive(){return typeof this._value=="number"?!Number.isNaN(this._value)&&this._value<=0:KF(this.sgn)}get isOdd(){if(this.isSame(1)||this.isSame(-1))return!0;if(this.isSame(0))return!1;if(!this.isFinite||!this.isInteger)return;if(typeof this._value=="number")return this._value%2!==0;let e=this._value;if(e instanceof Xn){let n=e.rational[0];return typeof n=="bigint"?n%2n!==0n:n%2!==0}let i=e.bignumRe;if(i!==void 0){if(i.exponent>0)return!1;if(i.exponent===0)return i.significand%2n!==0n;let n=hI(i);if(n!==null)return n%2n!==0n}return e.re%2!==0}get isEven(){let e=this.isOdd;return e!==void 0?!e:void 0}get isInfinity(){return typeof this._value=="number"?!Number.isFinite(this._value)&&!Number.isNaN(this._value):this._value.isComplexInfinity?!0:this._value.isPositiveInfinity||this._value.isNegativeInfinity}get isNaN(){return typeof this._value=="number"?Number.isNaN(this._value):this._value.isNaN}get isFinite(){return this.isInfinity===!1&&this.isNaN===!1}get isNumber(){return!0}get isInteger(){return typeof this._value=="number"?Number.isInteger(this._value):ie(this._value.type,"integer")}get isRational(){return typeof this._value=="number"?Number.isInteger(this._value):ie(this._value.type,"rational")}get isExtendedReal(){return typeof this._value=="number"?!Number.isNaN(this._value):ie(this._value.type,"real")||this._value.isPositiveInfinity||this._value.isNegativeInfinity}get isMachineNumeric(){let e=jD(this);return e===void 0||g$(this,e)?!1:this.isExact||!Number.isSafeInteger(e)}get isExact(){let e=this._value;return typeof e=="number"?Number.isNaN(e)?!1:!Number.isFinite(e)||Number.isInteger(e):e.isExact}is(e,i){if(this.isSame(e))return!0;if(e instanceof Ss&&$I(e))return e.is(this,i);if(this._value instanceof Xn){let o;if(typeof e=="number"||typeof e=="bigint"){if(typeof e=="number"&&!Number.isFinite(e))return!1;o=this.engine._numericValue(typeof e=="number"&&Number.isInteger(e)?BigInt(e):e)}else e instanceof Ss&&E(e)&&e.numericValue instanceof Xn&&(o=e.numericValue);if(o!==void 0){let s=i??this.engine.tolerance,a=this._value.sub(o,this.engine.precision),l=a.re;if(!(Number.isFinite(l)?Math.abs(l)<=s:a.bignumReAt(this.engine.precision)?.abs().lte(s)))return!1;if(!a.isComplex)return!0;let g=a.bignumImAt(this.engine.precision);return g!==void 0?g.abs().lte(s):Math.abs(a.im)<=s}}if(i!==void 0){if(typeof e=="number")return Math.abs(this.re-e)<=i&&APt(this,i);if(typeof e=="bigint")return Math.abs(this.re-Number(e))<=i&&APt(this,i)}if(!(e instanceof Ss)||e.freeVariables.length>0)return!1;let n=e.N();if(!E(n))return!1;let r=i??this.engine.tolerance;return Math.abs(this.re-n.re)<=r&&c2r(this,n,r,this.engine.precision)}isSame(e){if(typeof e=="number"){let i=this._value;return typeof i=="number"?i===e?!0:Number.isNaN(i)&&Number.isNaN(e):i.isNaN?Object.is(e,NaN):i.eq(e,this.engine.precision)?!0:i instanceof Xn&&i.type!=="integer"?!i.isComplex&&i.radical===1&&zQe(i,e)===0:!1}return typeof e=="bigint"?typeof this._value=="number"?hI(this._value)===e:this._value.eq(this.engine._numericValue(e),this.engine.precision):typeof e=="boolean"||typeof e=="string"?!1:xw(this,e)}get canonical(){return this}get isStructural(){return typeof this._value=="number"||this.type.matches("rational")?!0:!(this._value instanceof Xn)}get structural(){if(this.isStructural)return this;let e=this._value.toJSON();return ege(this.engine,e,aI,()=>null)!==e?this:this.engine.expr(e,{form:"structural"})}toNumericValue(){let e=this._value;return typeof e=="number"?[this.engine._numericValue(e),this.engine.One]:[e,this.engine.One]}simplify(e){let i=this.structural,n=Gwi(i,e).at(-1)?.value;return n===void 0?this:n.operator==="Complex"&&this.engine.expr(n.json).isSame(this)?this:n}explain(e,i){return cCt(this.structural,e,i)}evaluate(e){return e?.numericApproximation?this.N():this}N(){let e=this._value;if(typeof e=="number")return this;let i=e.N(this.engine.precision);return e===i?this:this.engine.number(i)}};













var q_e=class{_rules;_cachedLength=-1;constructor(e){this._rules=e}get rules(){return this._rules}set rules(e){this._rules=e,this._cachedLength=-1}hasMutatedSinceLastCache(){return this._cachedLength>=0&&this._rules.length!==this._cachedLength}markCached(){this._cachedLength=this._rules.length}},yPt=["away-from-zero","to-even","toward-zero","toward-positive-infinity","toward-negative-infinity"],A2r=class{_precision;_angularUnit;_roundingTies="away-from-zero";_tolerance;_toleranceMode="explicit";_bignumTolerance;_negBignumTolerance;_transientPrecisionDepth=0;_transientAngularUnitDepth=0;constructor(e){let i=e?.precision??MBt;i==="machine"&&(i=Math.floor(Oa)),this._precision=i,this._angularUnit=e?.angularUnit??"rad",this._tolerance=FO,this._bignumTolerance=new ne(FO),this._negBignumTolerance=new ne(-FO),this.setTolerance(e?.tolerance??FO)}get precision(){return this._precision}setPrecision(e){let i=e;if(i==="machine"&&(i=Oa),i==="auto"&&(i=MBt),i===this._precision)return!1;if(typeof i!="number"||i<=0)throw Error('Expected "machine" or a positive number');return this._precision=Math.max(i,Oa),this._toleranceMode==="auto"&&this.setTolerance("auto"),!0}withTransientPrecision(e,i){let n=this._precision;this._precision=e,this._transientPrecisionDepth+=1;try{return i()}finally{this._transientPrecisionDepth-=1,this._precision=n}}get isTransientPrecision(){return this._transientPrecisionDepth>0}withTransientAngularUnit(e,i){let n=this._angularUnit;if(n===e)return i();this._angularUnit=e,this._transientAngularUnitDepth+=1;try{return i()}finally{this._transientAngularUnitDepth-=1,this._angularUnit=n}}get isTransientAngularUnit(){return this._transientAngularUnitDepth>0}get angularUnit(){return this._angularUnit}setAngularUnit(e){if(e===this._angularUnit)return!1;if(typeof e!="string")throw Error("Expected a string");return this._angularUnit=e,!0}get roundingTies(){return this._roundingTies}setRoundingTies(e){if(!yPt.includes(e))throw Error(`Expected one of ${yPt.map(i=>`"${i}"`).join(", ")}`);return e===this._roundingTies?!1:(this._roundingTies=e,!0)}get tolerance(){return this._tolerance}setTolerance(e){let i=e==="auto"||!Number.isFinite(e)||e<0,n=i?new ne(`1e-${Math.max(this._precision-2,1)}`):new ne(e),r=i?Math.max(n.toNumber(),Number.MIN_VALUE):e,o=this._toleranceMode!==(i?"auto":"explicit");return this._toleranceMode=i?"auto":"explicit",r===this._tolerance&&n.eq(this._bignumTolerance)?o:(this._tolerance=r,this._bignumTolerance=n,this._negBignumTolerance=n.neg(),!0)}get bignumTolerance(){return this._bignumTolerance}get negBignumTolerance(){return this._negBignumTolerance}get bignumNaN(){return ne.NAN}get bignumZero(){return ne.ZERO}get bignumOne(){return ne.ONE}get bignumTwo(){return ne.TWO}get bignumHalf(){return ne.HALF}get bignumPi(){return ne.pi(this._precision)}get bignumNegativeOne(){return ne.NEGATIVE_ONE}bignum(e){if(e instanceof ne)return e;try{return new ne(e)}catch(i){i instanceof Error?console.error(i.message):console.error(String(i))}return ne.NAN}},b2r=class{_rootActive=!1;_operations=[];_trials=[];trialEnvironment(){let e=this._trials;return e.length===0?void 0:e[e.length-1]}withTrial(e){let i=this.trialEnvironment(),n=i===void 0?new QZ:QZ.forNested(i);this._trials.push(n);try{return e()}finally{this._trials.pop(),n.discard()}}currentOperation(){let e=this._operations;return e.length===0?void 0:e[e.length-1].env}withOperation(e,i){this._operations.push({env:e,programStatement:!1});try{return i()}finally{this._operations.pop()}}get inProgramStatement(){let e=this._operations;return e.length!==0&&e[e.length-1].programStatement}asProgramStatement(e){let i=this._operations;if(i.length===0)return e();let n=i[i.length-1],r=n.programStatement;n.programStatement=!0;try{return e()}finally{n.programStatement=r}}_isPersistentScope=null;_unitEnvironment=null;_journaled=[];_madeDefinitions=null;_persistentScopeOf=null;noteDefinitionMade(e){this._rootActive&&(this._madeDefinitions??=new Set).add(e)}isDefinitionMade(e){return this._madeDefinitions?.has(e)===!0}unitEnvironment(){if(!this._rootActive)return this.currentOperation();if(this._unitEnvironment===null){let e=this.currentOperation();this._unitEnvironment=e??new QZ}return this._unitEnvironment}setUnitEnvironment(e){!this._rootActive||this.currentOperation()!==void 0||(this._unitEnvironment=e)}noteUnitWrite(e){!this._rootActive||this._journaled.includes(e)||(e.beginJournal(),this._journaled.push(e))}journalMarks(){return new Map(this._journaled.map(e=>[e,e.journalLength()]))}undoJournalsTo(e){for(let i of this._journaled)i.undoJournal(e.get(i)??0)}persistentScopeOf(e,i){if(this._rootActive)return this._persistentScopeOf?.(e,i)}withRootRepair(e,i,n){if(this._rootActive)return e();this._rootActive=!0,this._isPersistentScope=i??null,this._persistentScopeOf=n??null;let r=!1;try{let o=e();return r=!0,o}finally{r||this._discardUnitWrites();for(let o of this._journaled)o.endJournal();this._journaled=[],this._rootActive=!1,this._isPersistentScope=null,this._persistentScopeOf=null,this._unitEnvironment=null,this._madeDefinitions=null}}get isRootActive(){return this._rootActive}isPersistentScope(e){if(!(!this._rootActive||!this._isPersistentScope))return this._isPersistentScope(e)}_discardUnitWrites(){if(this._journaled.length!==0){for(let e of this._journaled)e.undoJournal(0);for(let e of this._journaled)e.endJournal();this._journaled=[]}}};









var S2r=class{constructor(e){this.engine=e}engine;initializeCommonNumbers(){return{Zero:new IZ(this.engine,0),One:new IZ(this.engine,1),Half:new IZ(this.engine,{rational:[1,2]}),NegativeOne:new IZ(this.engine,-1),Two:new IZ(this.engine,2),NaN:new IZ(this.engine,Number.NaN),PositiveInfinity:new IZ(this.engine,Number.POSITIVE_INFINITY),NegativeInfinity:new IZ(this.engine,Number.NEGATIVE_INFINITY),I:new IZ(this.engine,{rational:[0,1],imRational:[1,1]}),ComplexInfinity:new IZ(this.engine,{re:1/0,im:1/0})}}bootstrapLibraries(e){let i=v2r(e);Z2r(this.engine,i)}initializeCommonSymbolBindings(e){return qvr(this.engine,e),{True:H_(e,"True"),False:H_(e,"False"),Pi:H_(e,"Pi"),E:H_(e,"ExponentialE"),Nothing:H_(e,"Nothing"),Missing:H_(e,"Missing")}}};
var W2r=/^(Sin|Cos|Tan|Cot|Sec|Csc)$/;






































var sZr=[{value:0,angle:[0,1]},{value:1/Math.sqrt(3),angle:[1,6]},{value:1,angle:[1,4]},{value:Math.sqrt(3),angle:[1,3]},{value:2-Math.sqrt(3),angle:[1,12]},{value:2+Math.sqrt(3),angle:[5,12]}];































var WZr=new ye("any");
var eDe=class ire{static _latexSyntaxFactory=null;True;False;Pi;E;Nothing;Missing;Zero;One;Half;NegativeOne;Two;I;NaN;PositiveInfinity;NegativeInfinity;ComplexInfinity;_numericConfiguration;_inexactNumericValue=e=>this._numericConfiguration.precision>Oa?new FIe(e):new nk(e);_cacheStore=new Qvr;_runtimeState=new eyn;_boxingState=new b2r;_configurationLifecycle=new r2r;_cost;_integrationProvider;_simplificationRules=new q_e([...Syr]);_solveRules=new q_e([...zft]);_harmonizationRules=new q_e([...$kn]);_fuAlgorithm=BZr;_customLibraryOperators=new Set;_libraryProvenance=new Map;_loadedLibraries=new Map;_commonSymbols={Pi:null,True:null,False:null,All:null,Nothing:null,Missing:null,None:null,ExponentialE:null};_commonNumbers={"-5":null,"-4":null,"-3":null,"-2":null,2:null,3:null,4:null,5:null,6:null,7:null,8:null,9:null,10:null,11:null,12:null,36:null};_commonTypes=new Map;_evalContextStack=[];get context(){return this._evalContextStack[this._evalContextStack.length-1]}get contextStack(){return[...this._evalContextStack]}set contextStack(e){let i=new Set(e);for(let n of e)L1i(n);for(let n of this._evalContextStack)i.has(n)||_Xn(this,n);this._evalContextStack=[...e]}_typeRegistry=Object.create(null);_protocolRegistry=Object.create(null);_protocolExtendsConflicts=new Set;_kindRegistry=ffn();_conformanceVersionCounter=0;get _conformanceVersion(){return this._conformanceVersionCounter}_noteConformanceRegistryChange(){this._conformanceVersionCounter+=1}_staticTypeCheckDepth=0;_epsilBatchId=void 0;_epsilLibraryName=void 0;_epsilDeclarationRoute=!1;_epsilStatementTimeLimitMs=void 0;_epsilDebugHooks=void 0;_epsilDebugRun=void 0;_epsilStatementSources=new WeakMap;_epsilStatementResultHook=void 0;_epsilUndecidedPredicateHook=void 0;_epsilStatementRunner=void 0;_typeRegistryRollbackPoint(){let e=this._typeRegistry,i=new Set(Object.keys(e)),n=[...i].map(r=>{let o=e[r];return{r:o,def:o.def,alias:o.alias,description:o._description,typeParams:o.typeParams,varianceState:o._varianceState,varianceBlockedOn:o._varianceBlockedOn,declaredByStatement:o._declaredByStatement,forwardArity:o._forwardArity===void 0?void 0:new Set(o._forwardArity),sumOf:o._sumOf,sumVariants:o._sumVariants,declOrigin:o._declOrigin,minted:o._minted}});return()=>{let r=!1;for(let o of Object.keys(e))i.has(o)||(delete e[o],r=!0);for(let o of n){let s=o.r;s.def!==o.def&&(r=!0),s.def=o.def,s.alias!==o.alias&&(r=!0),s.alias=o.alias,o.description===void 0?delete s._description:s._description=o.description,s.typeParams!==o.typeParams&&(r=!0),o.typeParams===void 0?delete s.typeParams:s.typeParams=o.typeParams,s._varianceState!==o.varianceState&&(r=!0),o.varianceState===void 0?delete s._varianceState:s._varianceState=o.varianceState,s._varianceBlockedOn!==o.varianceBlockedOn&&(r=!0),o.varianceBlockedOn===void 0?delete s._varianceBlockedOn:s._varianceBlockedOn=o.varianceBlockedOn;let a=s;a._declaredByStatement!==o.declaredByStatement&&(r=!0),o.declaredByStatement===void 0?delete a._declaredByStatement:a._declaredByStatement=o.declaredByStatement;let l=s,g=l._forwardArity,u=o.forwardArity;(g===void 0!=(u===void 0)||g!==void 0&&u!==void 0&&(g.size!==u.size||[...u].some(c=>!g.has(c))))&&(r=!0),u===void 0?delete l._forwardArity:l._forwardArity=u,s._sumOf!==o.sumOf&&(r=!0),o.sumOf===void 0?delete s._sumOf:s._sumOf=o.sumOf,s._sumVariants!==o.sumVariants&&(r=!0),o.sumVariants===void 0?delete s._sumVariants:s._sumVariants=o.sumVariants,o.declOrigin===void 0?delete s._declOrigin:s._declOrigin=o.declOrigin,s._minted!==o.minted&&(r=!0),o.minted===void 0?delete s._minted:s._minted=o.minted,s.name in e||(e[s.name]=s,r=!0)}r&&this._noteStateEvent({kind:"config"})}}_protocolRegistryRollbackPoint(){let e=this._protocolRegistry,i=new Set(Object.keys(e)),n=[...i].map(r=>{let o=e[r];return{r:o,members:o.members,extends:o.extends,conformances:[...o.conformances],edges:o.conformances.map(s=>({c:s,impl:s.impl,authored:s._authored,origin:s._implOrigin,pending:s.pending,pendingReason:s._pendingReason,via:s._via,derived:s._derived})),declaredByStatement:o.declaredByStatement,sumConformances:o._sumConformances===void 0?void 0:[...o._sumConformances],declOrigin:o._declOrigin,description:o.description}});return()=>{let r=!1;for(let o of Object.keys(e))i.has(o)||(delete e[o],r=!0);for(let o of n){let s=o.r;s.members!==o.members&&(r=!0),s.members=o.members,s.extends!==o.extends&&(r=!0),s.extends=o.extends,s.declaredByStatement!==o.declaredByStatement&&(r=!0),s.declaredByStatement=o.declaredByStatement,o.declOrigin===void 0?delete s._declOrigin:s._declOrigin=o.declOrigin,o.description===void 0?delete s.description:s.description=o.description,(s.conformances.length!==o.conformances.length||o.conformances.some((a,l)=>s.conformances[l]!==a))&&(r=!0),s.conformances=o.conformances;for(let a of o.edges)a.c.impl!==a.impl&&(r=!0),a.impl===void 0?delete a.c.impl:a.c.impl=a.impl,a.authored===void 0?delete a.c._authored:a.c._authored=a.authored,a.origin===void 0?delete a.c._implOrigin:a.c._implOrigin=a.origin,a.c.pending!==a.pending&&(r=!0),a.c.pending=a.pending,a.pendingReason===void 0?delete a.c._pendingReason:a.c._pendingReason=a.pendingReason,a.via===void 0?delete a.c._via:a.c._via=a.via,a.derived===void 0?delete a.c._derived:a.c._derived=a.derived;o.sumConformances===void 0?delete s._sumConformances:s._sumConformances=o.sumConformances,s.name in e||(e[s.name]=s,r=!0)}r&&(n6e(e),this._noteStateEvent({kind:"config"}),this._noteConformanceRegistryChange())}}_resultMayBeDiscarded(){return this._staticTypeCheckDepth>0||this._boxingState.trialEnvironment()!==void 0}declareProtocol(e,i,n){qGi(this,e,i,{...n?.extends===void 0?{}:{extends:n.extends},...n?.description===void 0?{}:{description:n.description},...n?.memberDescriptions===void 0?{}:{memberDescriptions:n.memberDescriptions}})}declareProtocolImplementation(e,i,n,r){mDn(this,e,i,n,r)}conformsTo(e,i){return this._typeResolver.conformsTo?.(this.type(e).type,i)??!1}__typeResolver;get _typeResolver(){return this.__typeResolver??=M2r(this),this.__typeResolver}declareType(e,i,n){YSe(this,e,i,n)}get trace(){return this._evalContextStack.map(e=>e.name).filter(e=>e!==void 0).reverse()}get _anyVersion(){return this._configurationLifecycle.anyVersion}get _typeVersion(){return this._configurationLifecycle.typeVersion}get _semanticVersion(){return this._configurationLifecycle.semanticVersion}get _worldVersion(){return this._configurationLifecycle.worldVersion}get _definitionVersion(){return this._configurationLifecycle.definitionVersion}get _evaluationVersion(){return this._configurationLifecycle.evaluationVersion}get _persistentEvaluationVersion(){return this._configurationLifecycle.persistentEvaluationVersion}get _callableVersion(){return this._configurationLifecycle.callableVersion}get _ephemeralWriteDepth(){return this._configurationLifecycle.ephemeralWriteDepth}set _ephemeralWriteDepth(e){this._configurationLifecycle.ephemeralWriteDepth=e}get _factSuppressionDepth(){return this._configurationLifecycle.factSuppressionDepth}set _factSuppressionDepth(e){this._configurationLifecycle.factSuppressionDepth=e}_withoutFacts(e){if(e.constructor.name==="AsyncFunction")throw new Error("A fact-blind bracket must be synchronous: an async thunk is refused before it runs, because everything after its first await would see the assumptions again");let i=this._configurationLifecycle;i.factSuppressionDepth+=1;let n;try{n=e()}finally{i.factSuppressionDepth-=1}if(typeof n?.then=="function")throw Promise.resolve(n).then(void 0,()=>{}),new Error("A fact-blind bracket must be synchronous: its thunk returned a promise, whose work would run after the bracket closed and would see the assumptions again");return n}_factsHidden(){if(this._factSuppressionDepth===0)return!1;let e=this.context;return e===void 0?!1:(e.assumptions?.size??0)!==0||(e.assumedValues?.size??0)!==0}_recursionKnots=new Map;_cacheGeneration(){return this._viewKeyedGeneration(tA(this))}_viewKeyedGeneration(e){let i=this._baseCacheGeneration();if(!e)return i;let n=Math.floor(i/2),r=this._staticViewKeys.get(n);return r===void 0&&(this._staticViewKeys.size>=64&&this._staticViewKeys.clear(),r=this._nextValueShieldKey(),this._staticViewKeys.set(n,r)),r*2+(i&1)}_staticViewKeys=new Map;_baseCacheGeneration(e=this._factsHidden()?1:0){let i=this._valueShieldKeys;if(i.length===0)return this._anyVersion*2+e;let n=i[i.length-1];return n.any!==this._anyVersion&&(n.key=this._nextValueShieldKey(),n.any=this._anyVersion),n.key*2+e}_typeCacheGeneration(){return this._valueShieldKeys.length>0?this._baseCacheGeneration(0):this._configurationLifecycle.typeVersion*4}_typeCacheFallbackGeneration(){return this._valueShieldKeys.length>0?this._baseCacheGeneration(0):this._anyVersion*4+2}_valueShieldKeys=[];_valueShieldCount=0;_nextValueShieldKey(){return this._valueShieldCount+=1,-(this._valueShieldCount+1)}_withValueShieldKey(e){this._valueShieldKeys.push({key:this._nextValueShieldKey(),any:this._anyVersion});try{return e()}finally{this._valueShieldKeys.pop()}}_nextFactId(){return this._factIdCounter+=1,this._factIdCounter}_factIdCounter=0;get _scratchDeclarationScopes(){return this._configurationLifecycle.scratchDeclarationScopes}get _scratchAnyAdvances(){return this._configurationLifecycle.scratchAnyAdvances}get _scratchCallableAdvances(){return this._configurationLifecycle.scratchCallableAdvances}_inFlightAsyncEvaluations=0;_evaluationDepth=0;_delegatedEvaluations=0;_evaluationEffects=void 0;_requestedPrecision=void 0;_numericRequest=!1;_baseEffects=tLe;_effectOverrides=[];_effects=tLe;_objectStoreEpoch=0;_applicationMemo=void 0;_noteStateEvent(e){this._configurationLifecycle.noteStateEvent(e)}_hasAsyncOnlyOperator=!1;_debugBindings=u0n();_opensOperation(e){let i=this._boxingState,n=i.currentOperation();return n===void 0?!0:n.isProgram?!(e&&i.inProgramStatement):!1}_withOperation(e,i){let n=this._boxingState,r=n.currentOperation();return r!==void 0&&!r.isProgram?i():n.withOperation(QZ.forOperation(e,this.context?.lexicalScope),i)}_captureAsyncOperation(e,i){if(e.operation!==void 0)return;let n=this._boxingState;if(this._opensOperation(!0)){e.operation=QZ.forOperation(i,this.context?.lexicalScope);return}e.operation=n.currentOperation(),e.operation?.isProgram&&n.inProgramStatement&&(e.programStatement=!0)}_withProgramEnvironment(e){return this._boxingState.withOperation(QZ.forOperation(void 0,this.context?.lexicalScope),e)}_inferenceCause=null;_qualifiedHead=void 0;_macroCount=0;get macroNames(){return this._macroNames}_macroNames=new Set;_macroSuspects=0;_noteInferenceWrite(e){let i=this._inferenceCause;i&&i.expr===void 0&&(i.expr=this._fn(i.operator,i.ops.map(n=>this.expr(n,{form:"raw"})),{canonical:!1})),GL(e.target,{type:e.to,kind:e.kind,axis:"type",cause:i?.expr}),this._narrowingSink?._recordNarrowing(e.name,e.binding,e.from,e.to)}strict;get jit(){return this._jit}set jit(e){e!==this._jit&&(this._jit=e,this._noteStateEvent({kind:"config"}))}_jit="auto";workers=void 0;arrayAllocation=void 0;arrayCreated=void 0;static getStandardLibrary(e){return FXi(e)}constructor(e){if(e!==void 0&&typeof e!="object")throw Error("Unexpected argument");this.strict=!0,this.jit="auto",this.workers=e?.workers,this._numericConfiguration=new A2r({precision:e?.precision,tolerance:e?.tolerance,angularUnit:"rad"});let i=new S2r(this),n=i.initializeCommonNumbers();this.Zero=n.Zero,this.One=n.One,this.Half=n.Half,this.NegativeOne=n.NegativeOne,this.Two=n.Two,this.NaN=n.NaN,this.PositiveInfinity=n.PositiveInfinity,this.NegativeInfinity=n.NegativeInfinity,this.I=n.I,this.ComplexInfinity=n.ComplexInfinity,this._reset(),this.pushScope(void 0,"system"),R3e(()=>{this.declareType("limits","expression<Limits>"),this.declareType("distribution","expression<NormalDistribution> | expression<BinomialDistribution> | expression<PoissonDistribution> | expression<UniformDistribution> | expression<ExponentialDistribution> | expression<StudentTDistribution> | expression<ChiSquareDistribution> | expression<FRatioDistribution> | expression<GammaDistribution> | expression<BetaDistribution> | expression<GeometricDistribution> | expression<NegativeBinomialDistribution> | expression<HypergeometricDistribution>",{alias:!0})}),i.bootstrapLibraries(e?.libraries);let r=i.initializeCommonSymbolBindings(this._commonSymbols);this.True=r.True,this.False=r.False,this.Pi=r.Pi,this.E=r.E,this.Nothing=r.Nothing,this.Missing=r.Missing,this.pushScope(void 0,"global"),e?.latexSyntax&&(this._latexSyntax=e.latexSyntax),e?.latexOptions&&(X8e(e.latexOptions),bF(e.latexOptions.digits),this._latexOptions={...e.latexOptions}),zVn(this)}toJSON(){return"[ComputeEngine]"}[Symbol.toStringTag]="ComputeEngine";_reset(){this._configurationLifecycle.reset({refreshNumericConstants:()=>{},resetCommonSymbols:()=>e2r(this._commonSymbols),purgeCaches:()=>this._cacheStore.purgeValues()})}_listenToConfigurationChange(e){return this._configurationLifecycle.listen(e)}_compile(e,i){return $Fe(e,i)}_listCompilationTargets(){return[...m5e]}get precision(){return this._numericConfiguration.precision}set precision(e){this._numericConfiguration.setPrecision(e)&&this._reset()}_withTransientPrecision(e,i){return this._numericConfiguration.withTransientPrecision(e,i)}get _atTransientPrecision(){return this._numericConfiguration.isTransientPrecision}_withTransientAngularUnit(e,i){return this._numericConfiguration.withTransientAngularUnit(e,i)}get _atTransientConfiguration(){return this._numericConfiguration.isTransientPrecision||this._numericConfiguration.isTransientAngularUnit}get angularUnit(){return this._numericConfiguration.angularUnit}set angularUnit(e){this._numericConfiguration.setAngularUnit(e)&&this._reset()}get roundingTies(){return this._numericConfiguration.roundingTies}set roundingTies(e){this._numericConfiguration.setRoundingTies(e)&&this._reset()}withTimeLimit(e,i){let n=typeof e=="number"?e:e.ms,r=typeof e=="number"?void 0:e.label;return this._withBudget({ms:n,label:r},i)}withStepBudget(e,i){let{steps:n,label:r}=e;if(!Number.isSafeInteger(n)||n<0)throw new Error(`withStepBudget: \`steps\` must be a non-negative integer no larger than Number.MAX_SAFE_INTEGER, got ${String(n)}`);return this._withBudget({steps:n,label:r,host:!0},i)}get timeRemaining(){let e=this._runtimeState.deadlineFrame;return e===void 0?Number.POSITIVE_INFINITY:e.at-dIe(e)}get stepBudgetSpent(){return this._runtimeState.deadlineFrame?.budgets?.some(e=>e.left<0)??!1}get stepsLeft(){let e=this._runtimeState.deadlineFrame?.budgets??[];for(let i=e.length-1;i>=0;i--)if(e[i].host)return e[i].left}_withBudget(e,i){let{ms:n,steps:r,label:o,ruleSteps:s,host:a}=e,l=this._runtimeState.deadlineFrame,g=e.clock??l?.paused,u=n===void 0?1/0:Date.now()-cle(g)+n,c=[...l?.spans??[],...o!==void 0?[o]:[]],d=r===void 0?l?.budgets:[...l?.budgets??[],{left:r,owner:o,spans:c,...s===!0?{ruleSteps:s}:{},...a===!0?{host:a}:{}}],I=l!==void 0&&B5(l)<=u+cle(g),h=I?{at:l.at,owner:l.owner,spans:c}:{at:u,owner:o,spans:c},m=I?l.paused:g;m!==void 0&&(h.paused=m),d!==void 0&&(h.budgets=d),this._runtimeState.deadlineFrame=h;try{return i()}finally{this._runtimeState.deadlineFrame=l}}get effects(){return this._effects}set effects(e){this._baseEffects=iLe(tLe,e),this._recomputeEffects()}_recomputeEffects(){let e=this._baseEffects;for(let i of this._effectOverrides)e=iLe(e,i);this._effects=e}withEffects(e,i){iLe(this._effects,e);let n={...e};this._effectOverrides.push(n),this._recomputeEffects();let r=()=>{let l=this._effectOverrides.indexOf(n);l>=0&&this._effectOverrides.splice(l,1),this._recomputeEffects()},o=this._evaluationEffects;o!==void 0&&(this._evaluationEffects=this._effects);let s,a;try{s=i(),s!==null&&(typeof s=="object"||typeof s=="function")&&typeof s.then=="function"&&(a=Promise.resolve(s).finally(r))}catch(l){throw r(),l}finally{this._evaluationEffects=o}return a!==void 0?a:(r(),s)}withEvaluationContext(e,i){return ds(this,e?._effects??this._evaluationEffects??this._effects,i,e?._contextStack,e?._precisionWindow)}get _deadline(){return this._runtimeState.deadline}set _deadline(e){this._runtimeState.deadline=e}get _deadlineFrame(){return this._runtimeState.deadlineFrame}set _deadlineFrame(e){this._runtimeState.deadlineFrame=e}get _timeRemaining(){return this._runtimeState.timeRemaining}get _mapAutoCompileStats(){return _m}get _cacheStats(){return Enn}get iterationLimit(){return this._runtimeState.iterationLimit}set iterationLimit(e){this._runtimeState.iterationLimitIsExplicit=!0,this._setIterationLimit(e)}_setIterationLimit(e){let i=e<=0?Number.POSITIVE_INFINITY:e;i!==this._runtimeState.iterationLimit&&(this._runtimeState.iterationLimit=i,this._noteStateEvent({kind:"config"}))}_liftDefaultIterationLimit(){this._runtimeState.iterationLimitIsExplicit||this._setIterationLimit(0)}get recursionLimit(){return this._runtimeState.recursionLimit}set recursionLimit(e){this._runtimeState.recursionLimit=e}_enterRecursion(){return this._runtimeState.enterRecursion()}_exitRecursion(e){this._runtimeState.exitRecursion(e)}get maxCollectionSize(){return this._runtimeState.maxCollectionSize}set maxCollectionSize(e){let i=this._runtimeState.maxCollectionSize;this._runtimeState.maxCollectionSize=e,this._runtimeState.maxCollectionSize!==i&&this._noteStateEvent({kind:"config"})}get _isVerifying(){return this._runtimeState.isVerifying}set _isVerifying(e){this._runtimeState.isVerifying=e}get isVerifying(){return this._runtimeState.isVerifying}get tolerance(){return this._numericConfiguration.tolerance}get _bignumTolerance(){return this._numericConfiguration.bignumTolerance}set tolerance(e){this._numericConfiguration.setTolerance(e)&&this._noteStateEvent({kind:"config"})}get _randomFrame(){return this._runtimeState.randomFrame}set _randomFrame(e){this._runtimeState.randomFrame=e}_random(){let e=this._runtimeState.randomFrame;return e!==void 0?Rhi(e):this._liveRandom()}_liveRandom(){let e=(this._evaluationEffects??this._effects).entropy;if(e===null)throw new Mhi("entropy");return e.random()}_substream(e){let i=this._runtimeState.randomFrame;return i===void 0?()=>this._random():LCn(i,e)}chop(e){let i=this._numericConfiguration.tolerance;return typeof e=="number"?Math.abs(e)<=i?0:e:e instanceof ne?e.isPositive()&&e.lte(this._numericConfiguration.bignumTolerance)||e.isNegative()&&e.gte(this._numericConfiguration.negBignumTolerance)||e.isZero()?0:e:e instanceof Ze&&Math.abs(e.re)<=i&&Math.abs(e.im)<=i?0:e}bignum(e){return this._numericConfiguration.bignum(e)}complex(e,i){return e instanceof ne&&(e=e.toNumber()),i instanceof ne&&(i=i.toNumber()),new Ze(e,i)}_numericValue(e){if(e instanceof Xu){let n=e.asExact;return n===void 0?e:n instanceof Xn&&n.factory!==this._inexactNumericValue&&!n.isNaN&&!n.isPositiveInfinity&&!n.isNegativeInfinity&&!n.isComplexInfinity?new Xn(n.isComplex?{rational:n.rational,radical:n.radical,imRational:n.imRational,imRadical:n.imRadical}:{rational:n.rational,radical:n.radical},this._inexactNumericValue):n}let i=this._inexactNumericValue;if(typeof e=="number")return Number.isSafeInteger(e)?new Xn(e,i):i(e);if(typeof e=="bigint")return new Xn(e,i);if(sL(e))return new Xn({rational:e},i);if(e instanceof ne)return i(e);if(e instanceof Ze)return e.im===0?i(e.re):i({re:e.re,im:e.im});if("im"in e||"re"in e)return MZr(e.im)?typeof e.re=="number"&&Number.isSafeInteger(e.re)?new Xn({rational:[e.re,1]},i):i(e.im===void 0||typeof e.im=="number"?e:{...e,im:0}):i(e);if("radical"in e||"rational"in e){let n=e;if(n.radical!==void 0&&n.radical!==1){if(Number.isInteger(n.radical)&&n.radical<0&&n.imRational===void 0&&n.imRadical===void 0)return this._numericValue({rational:[0,1],imRational:n.rational??[1,1],imRadical:-n.radical});if(!Number.isInteger(n.radical)||n.radical<1)return i({re:kre(n.rational??[1,1])*Math.sqrt(n.radical)});if(n.radical>=Ks){let[r,o]=qR(n.radical,2);if(o>=Ks)return i({re:kre(n.rational??[1,1])*Math.sqrt(n.radical)});n={...n,radical:o,rational:wl(n.rational??[1,1],[r,1])}}}if(n.imRadical!==void 0&&n.imRadical>=Ks){let[r,o]=qR(n.imRadical,2);if(o>=Ks)return i({re:0,im:kre(n.imRational??[1,1])*Math.sqrt(n.imRadical)});n={...n,imRadical:o,imRational:wl(n.imRational??[1,1],[r,1])}}return n.rational&&eA(n.rational)&&(!Number.isInteger(n.rational[0])||!Number.isInteger(n.rational[1]))?i(n):new Xn(n,i)}throw Error(`Unexpected value: ${typeof e=="object"?JSON.stringify(e):String(e)}`)}get costFunction(){return this._cost??Bbr}set costFunction(e){this._cost=typeof e=="function"?e:void 0}get simplificationRules(){return this._simplificationRules.rules}set simplificationRules(e){this._simplificationRules.rules=e,this._cacheStore.invalidate("standard-simplification-rules")}get solveRules(){return this._solveRules.rules}set solveRules(e){this._solveRules.rules=e,this._cacheStore.invalidate("univariate-roots-rules")}get harmonizationRules(){return this._harmonizationRules.rules}set harmonizationRules(e){this._harmonizationRules.rules=e,this._cacheStore.invalidate("harmonization-rules")}lookupDefinition(e){return gHn(this,e)}normalizeIdentifier(e){if(!e)return"";if(qf(e))return e;this.pushScope();try{let i=this.parse(e);if(U(i))return i.symbol}finally{this.popScope()}return""}operatorInfo(e){let i=this.lookupDefinition(e);if(!i||!Ti(i))return;let n=i.operator,r=!!(n.evaluate||n.collection);return{kind:r?"function":"opaque",signature:n.signature,canEvaluate:r}}symbolInfo(e){let i=this.lookupDefinition(e);if(!i||!oi(i))return;let n=i.value;return{kind:n.isConstant?"constant":"variable",type:n.type}}searchDefinitions(e,i){return IHn(this,e,i)}suggestOperatorName(e){return pHn(this,e)}temporaryName(e,...i){return Ryr(this,e,i)}functionProperties(e){return hVe(this,e)}contourIntegrate(e,i,n){return err(this,e,i,n)}_declareSymbolValue(e,i,n){return i.value===void 0?hXt(this,e,i,n):e6e(this,e,()=>hXt(this,e,i,n))}_declareSymbolOperator(e,i,n){return e6e(this,e,()=>AHn(this,e,i,n))}pushScope(e,i){FXn(this,e,i)}popScope(){DXn(this)}createScope(e,i){return UXn(this,e,i)}importResolver=void 0;bindImport(e,i,n){QXn(this,e,i,n)}unbindImport(e,i){return $Xn(this,e,i)}_narrowingSink=void 0;_pushEvalContext(e,i){z1i(this,e,i)}_popEvalContext(){XXn(this)}_removeEvalContext(e){TXn(this,e)}_inScope(e,i){return zXn(this,e,i)}_pipeStageAsCall(e,i){return myt(this,e,i)}_resolveOnlyDepth=0;_resolveOnly(e){this._resolveOnlyDepth+=1;try{return e()}finally{this._resolveOnlyDepth-=1}}_printStack(e){KXn(this,e)}_bindingSymbol(e,i){return f2r(this,e,i)}_librarySymbol(e){return C2r(this,this._commonSymbols,e)}_libraryCall(e,i,n){let r=this._evalContextStack[0]?.lexicalScope.bindings.get(e);if(r===void 0||!("operator"in r))return;let o=KR(this,e,i,{metadata:n?.metadata,scope:n?.scope,libraryHead:r});return o.operatorDefinition===r.operator&&oZe(o),o}_callBoundTo(e,i,n){return KR(this,e,i,{libraryHead:n})}_activeSymbolOracle=void 0;_shadowedParameterStack=[];_pushShadowedParameters(e,i,n,r,o=!1,s=!1,a){this._shadowedParameterStack.push({declaredTypes:a,names:new Set(e),types:i,inferredTypes:n,defs:new Map,boundary:r??this.context.lexicalScope,functionLiteral:o,liftedBody:s,record:o?{requirements:new Map,env:new QZ,collectorDepth:hfn(),memoStarts:zNe(),created:new Set}:void 0})}_shadowFrame(e){let i=this._shadowedParameterStack;for(let n=i.length-1;n>=0;n--){let r=i[n];if(r.names.has(e)){for(let o=this.context?.lexicalScope;o;o=o.parent)if(o===r.boundary)return r}}}_shadowedParameterInferredType(e){return this._shadowFrame(e)?.inferredTypes?.get(e)}_popShadowedParameters(){this._shadowedParameterStack.pop()}_withoutShadowedParameters(e){let i=this._shadowedParameterStack;this._shadowedParameterStack=[];try{return e()}finally{this._shadowedParameterStack=i}}_canonicalFunctionLiteralOperands(e,i){return Omt(this,e,i)}_isShadowedParameter(e){return this._shadowFrame(e)!==void 0}_isFunctionLiteralParameter(e){return this._shadowFrame(e)?.functionLiteral===!0}_isLiftedBodyParameter(e){return this._shadowFrame(e)?.liftedBody===!0}_hasShadowedParameterFrame(){return this._shadowedParameterStack.length>0}_shadowedParameterType(e){return this._shadowFrame(e)?.types?.get(e)}_isEnclosingParameter(e){let i=this._shadowedParameterStack;for(let n=i.length-1;n>=0;n--){let r=i[n];if(r.functionLiteral){for(let o of r.defs.values())if("value"in o&&o.value===e)return!0}}return!1}_shadowedParameterBoundary(e){return this._shadowFrame(e)?.boundary}_shadowedParameterDef(e){return this._shadowFrame(e)?.defs.get(e)}_enclosingParameterDef(e,i){let n=this._shadowedParameterStack;for(let r=n.length-1;r>=0;r--){let o=n[r];if(!o.functionLiteral||!o.names.has(e))continue;let s;for(let d=i;d;d=d.parent)if(d.parent===o.boundary){s=d;break}if(s===void 0)return;let a=s,l=o.defs.get(e);if(l!==void 0)return{def:l,body:a};for(;s.noAutoDeclare&&s.parent;)s=s.parent;let g=s.bindings.get(e),u=o.types?.get(e),c=g??this._declareSymbolValue(e,u!==void 0?{type:u,inferred:!1}:{type:o.inferredTypes?.get(e)??"unknown",inferred:!0},s);return o.defs.set(e,c),g===void 0&&"value"in c&&o.record?.created.add(c.value),"value"in c&&(INe(this,c.value),MPt(o,e,c.value)),{def:c,body:a}}}_setShadowedParameterDef(e,i,n=!1){let r=this._shadowFrame(e);r!==void 0&&(r.defs.set(e,i),n&&"value"in i&&r.record?.created.add(i.value),r.functionLiteral&&"value"in i&&(INe(this,i.value),MPt(r,e,i.value)))}_currentShadowedParameterDefs(){let e=this._shadowedParameterStack;return e.length>0?e[e.length-1].defs:new Map}_closingLiterals=[];_parameterRecord(e){let i=this._shadowedParameterStack;for(let r=i.length-1;r>=0;r--){let o=i[r];if(o.record!==void 0){for(let s of o.defs.values())if("value"in s&&s.value===e)return o.record}}let n=this._closingLiterals;for(let r=n.length-1;r>=0;r--)if(n[r].params.has(e))return n[r].record}_saveParameterRequirements(){let e=this._shadowedParameterStack.flatMap(i=>i.record===void 0?[]:[[i.record.requirements,new Map(i.record.requirements)]]);return()=>{for(let[i,n]of e){i.clear();for(let[r,o]of n)i.set(r,o)}}}_currentParameterRecord(){let e=this._shadowedParameterStack;return e[e.length-1]?.record}_withClosingLiteral(e,i,n){this._closingLiterals.push({params:e,record:i});try{return n()}finally{this._closingLiterals.pop()}}_getSymbolValue(e){return bHn(this,e)}_setSymbolValue(e,i){$1i(this,e,i)}declare(e,i,n){return SHn(this,e,i,n)}loadLibrary(e){return x2r(this,e),this}libraryOf(e){let i=e.normalize(),n=this._libraryProvenance.get(i);if(n!==void 0)return this.lookupDefinition(i)===n.binding?n.library:void 0}declareSequence(e,i){return Mvr(this,e,i)}getSequenceStatus(e){return Wvr(this,e)}getSequence(e){return Rvr(this,e)}listSequences(){return kvr(this)}isSequence(e){return Yvr(this,e)}clearSequenceCache(e){Vvr(this,e)}getSequenceCache(e){return Fvr(this,e)}getSequenceTerms(e,i,n,r){return Dvr(this,e,i,n,r)}lookupOEIS(e,i){return Xvr(this,e,i)}checkSequenceOEIS(e,i,n){return Hvr(this,e,i,n)}interpret(e,i){return Kvr(this,e,i)}assign(e,i){return VSe(this,e,i)}withValues(e,i){return FHn(this,e,i)}_shouldContinueExecution(){return this._runtimeState.shouldContinueExecution()}_checkContinueExecution(){if(!this._shouldContinueExecution())throw new Error("timeout")}_cache(e,i,n){return this._cacheStore.getOrBuild(e,()=>{let r=this._runtimeState.deadlineFrame;if(r===void 0)return i();this._runtimeState.deadlineFrame=void 0;try{return i()}finally{this._runtimeState.deadlineFrame=r}},n)}expr(e,i){let{canonical:n,structural:r}=uGe(i);return X4e(this,i?.scope,()=>vd(this,e,{canonical:n,structural:r,scope:i?.scope}))}box(e,i){return this.expr(e,i)}rebind(e,i){return X4e(this,i?.scope,()=>Xur(this,e,i))}_latexSyntax;get latexSyntax(){return!this._latexSyntax&&ire._latexSyntaxFactory&&(this._latexSyntax=ire._latexSyntaxFactory()),this._latexSyntax}_requireLatexSyntax(){if(!this._latexSyntax&&ire._latexSyntaxFactory&&(this._latexSyntax=ire._latexSyntaxFactory()),!this._latexSyntax)throw new Error("LatexSyntax not available. Pass a LatexSyntax instance to the ComputeEngine constructor.");return this._latexSyntax}_latexOptions={};get latexOptions(){return this._latexOptions}set latexOptions(e){X8e(e),bF(e.digits),this._latexOptions={...e}}parse(e,i){if(e==null)return null;if(typeof e!="string")throw Error("ce.parse(): expected a LaTeX string");if(i?.speculative){if(i.scope!==void 0)throw Error("ce.parse(): the `speculative` and `scope` options are mutually exclusive — `speculative` discards the parse's writes, `scope` harvests them");let{speculative:w,...x}=i,N=this.parse(e,{...x,form:"raw"});this.pushScope(void 0,"speculative-parse");try{let S=this.context.lexicalScope;if(N!==null)for(let M of new Set(N.symbols)){let R=this.lookupDefinition(M);R!==void 0&&"value"in R&&!R.value.isConstant&&(R.value.inferredType||R.value.type.isUnknown)&&this.declare(M,{inferred:R.value.inferredType,type:R.value.type.type,...R.value.subscriptEvaluate?{subscriptEvaluate:R.value.subscriptEvaluate}:{}},S)}return this.parse(e,x)}finally{this.popScope()}}if(i?.scope)return X4e(this,i.scope,()=>this.parse(e,{...i,scope:void 0}));let n=this._requireLatexSyntax(),{form:r,canonical:o,structural:s,scope:a,speculative:l,...g}=i??{},u=g.diagnostics??this._latexOptions?.diagnostics??!1,c,d,I,h=new Set;if(u){c=[],I=x=>h.add(x);let w=new Set;d=x=>{let N=`${x.code} ${x.start} ${x.end} ${x.detail?JSON.stringify(x.detail):""}`;w.has(N)||(w.add(N),c.push(x))}}let m=g.resolveSymbol??this._latexOptions?.resolveSymbol,p=new Map,f=new Set,C=m?w=>{let x=this.lookupDefinition(w),N=this._scopeResolution(x);if(N!==void 0&&!loe(x))return N;let S=p.get(w);return S===void 0&&!f.has(w)&&(S=m(w)??void 0,S!==void 0?p.set(w,S):f.add(w)),S??N}:w=>this._resolveSymbolFromScope(w),A=g.resolveApplication??this._latexOptions?.resolveApplication,b=new Set,v=A?w=>{let x=A(w);return x!==void 0&&!p.has(w.head)&&loe(this.lookupDefinition(w.head))&&b.add(w.head),x}:void 0,G=this._activeSymbolOracle;this._activeSymbolOracle=m;try{let w=n.parse(e,{tolerance:this.tolerance,...this._latexOptions,...g,resolveSymbol:C,resolveApplication:v,diagnostics:u,onDiagnostic:d,onBoundVariable:I,isLibraryFunction:S=>this._isLibraryFunction(S)});if(w===null)return null;let x=p.size||b.size?{parent:this.context.lexicalScope,bindings:new Map,noAutoDeclare:!0}:void 0,N=this._inScope(x,()=>{for(let M of b)p.has(M)||this.declare(M,{type:"unknown",inferred:!0});for(let[M,R]of p)this.declare(M,{type:R.type,inferred:!1,...R.subscriptEvaluate?{subscriptEvaluate:Kht(Y=>this._inScope(x,()=>this._fn("Subscript",[this.symbol(M),Y])))}:{}});for(let M of p.keys()){let R=x.bindings.get(M);R!==void 0&&s0n(R,x)}let S=uGe({form:r,canonical:o,structural:s});return vd(this,S.structural?wbr(w):w,S)});if(x&&N._retainParseScope(x),c!==void 0){if(N=N._unshared(),N.isCanonical)try{let S=new Set(N.symbols),M=new Set(N.freeVariables),R=SZr(N);for(let Y of c){if(Y.code!=="undeclared-symbol")continue;let k=Y.detail?.name;typeof k=="string"&&(h.has(k)||R.has(k)||S.has(k)&&!M.has(k)&&`${k}`)}}catch{}for(let S of c)S.detail&&Object.freeze(S.detail),Object.freeze(S);N.parseDiagnostics=Object.freeze(c)}return N}finally{this._activeSymbolOracle=G}}_resolveSymbolFromScope(e){return this._scopeResolution(this.lookupDefinition(e))}_scopeResolution(e){if(e)return Ti(e)?{type:e.operator.signature}:M$(e)?{type:WZr}:oi(e)?{type:e.value.type,subscriptEvaluate:!!e.value.subscriptEvaluate,inferred:loe(e)}:{type:ye.unknown}}_isLibraryFunction(e){let i=this.lookupDefinition(e);if(i===void 0)return!1;if(Ti(i))return _D(this,e,i);let n=this.contextStack[0]?.lexicalScope.bindings.get(e);if(n===void 0||!Ti(n))return!1;if(!oi(i))return!0;let{value:r}=i;return r.type.matches("function")?!1:!(r.value===void 0&&!r.inferredType)}appliedNonFunctions(e){let i=this.latexSyntax;if(!i)return[];let n=a=>{let l=this.lookupDefinition(a);if(!(l!==void 0&&oi(l)&&l.value.inferredType&&l.value.storedValue===void 0&&l.value.type.matches("function")))return this._resolveSymbolFromScope(a)},r=this._latexOptions?.resolveSymbol,o=i.parse(e,{...this._latexOptions,resolveSymbol:r?a=>{let l=n(a);return l!==void 0&&!l.inferred?l:r(a)??l}:n}),s=new Set;return o!==null&&gat(o,s),Array.from(s).sort()}function(e,i,n){let{canonical:r,structural:o}=uGe(n);return KR(this,e,i,{metadata:n?.metadata,canonical:r,structural:o,scope:n?.scope})}error(e,i){return QMe(this,e,i)}typeError(e,i,n){return g8n(this,e,i,n)}hold(e){return this._fn("Hold",[this.expr(e,{form:"raw"})])}tuple(...e){return new Us(this,"Tuple",e.map(i=>typeof i=="number"?this.number(i):i.canonical),{canonical:!0})}list(e){return this._list(e,!1)}_list(e,i){let n=e.length;if(typeof n!="number"||!Number.isSafeInteger(n)||n<0)throw new TypeError(`list(): the length must be a non-negative safe integer, not ${String(n)}`);if(n===0)return this.function("List",[]);let r=new Array(n);for(let o=0;o<n;o++){let s=e[o];if(typeof s!="number")throw new TypeError(`list(): element ${o} is ${s===void 0?"undefined":typeof s}, not a number`);r[o]=s===0?0:s}return new Us(this,"List",void 0,{canonical:!0,numericStore:Object.freeze(r),numericStoreFloats:i})}type(e){if(e instanceof ye)return e;if(typeof e=="string"&&$z(e)){let i=this._commonTypes.get(e);return i===void 0&&(i=new ye(e,this._typeResolver),this._commonTypes.set(e,i)),i}return new ye(e,this._typeResolver)}string(e,i){return new LBe(this,e,i)}character(e,i){if(!EBe(e))throw new Error(`ce.character(): "${e}" is not exactly one grapheme cluster. A character is exactly one user-perceived character (one UAX #29 extended grapheme cluster); use ce.string() for arbitrary text, or CharacterFrom() to get a diagnostic instead of a throw.`);return new SSn(this,e,i)}symbol(e,i){return m2r(this,this._commonSymbols,e,i)}number(e,i){if(typeof e=="object"&&e!==null&&!Array.isArray(e)&&!(e instanceof Xu)&&!(e instanceof Ze)&&!(e instanceof ne)&&"re"in e&&"im"in e){let n=SPt(e.re),r=SPt(e.im);return n!==void 0&&r!==void 0?$_e(this,this._commonNumbers,r===0n?n:new Xn({rational:[n,1n],imRational:[r,1n]},this._inexactNumericValue),i):$_e(this,this._commonNumbers,this._numericValue({re:e.re,im:e.im}),i)}return $_e(this,this._commonNumbers,e,i)}rules(e,i){return HCe(this,e,i)}getRuleSet(e){if(e??="standard-simplification",e==="standard-simplification"){this._simplificationRules.hasMutatedSinceLastCache()&&this._cacheStore.invalidate("standard-simplification-rules");let i=this._cache("standard-simplification-rules",()=>{let n=HCe(this,this._simplificationRules.rules,{canonical:!0}).rules.filter(r=>r.purpose!=="expand");return{rules:HRn(n)}});return this._simplificationRules.markCached(),i}if(e==="solve-univariate"){this._solveRules.hasMutatedSinceLastCache()&&this._cacheStore.invalidate("univariate-roots-rules");let i=this._cache("univariate-roots-rules",()=>HCe(this,this._solveRules.rules));return this._solveRules.markCached(),i}if(e==="harmonization"){this._harmonizationRules.hasMutatedSinceLastCache()&&this._cacheStore.invalidate("harmonization-rules");let i=this._cache("harmonization-rules",()=>HCe(this,this._harmonizationRules.rules));return this._harmonizationRules.markCached(),i}}_fn(e,i,n){let r=n?.canonical??!0;return cE(i,this)?this.error("object-foreign-engine"):new Us(this,e,i,{...n,canonical:r})}_object(e,i,n,r){return F0r(this,e,i,n,r)}array(e,i){return U0r(this,e,i)}_array(e,i){return _yt(this,this.type(e),i)}ask(e){return yTi(this,e)}verify(e){return avr(this,e)}assume(e){return evr(this,e)}infer(e){return fvr(this,e)}forget(e){GTi(this,e)}undeclare(e){MHn(this,e)}};QHi(()=>new eDe);





var VZr=new Set(["Add","Subtract","Negate","Multiply","Divide","Power","Square","Sqrt","Root","List","Tuple"]);












var FPt=new WeakMap;








var tDe=eDe;eDe._latexSyntaxFactory=()=>new TIe;QHi(()=>new eDe({latexSyntax:new TIe}));var jZr={ComputeEngine:tDe,version:"0.212.0",LatexSyntax:TIe,LATEX_DICTIONARY:soe,isExpression:sl,isNumber:E,isSymbol:U,isFunction:y,isString:dt,isCharacter:yo,isTensor:EO,isDictionary:Oi,isObject:rh,isMutableArray:Dl,isCollection:kfn,isIndexedCollection:Yfn,numericValue:cI,sym:Se,compile:rvt,canCompile:Zbr,functionLiteralKey:RWn,createDocumentEnvironment:_Zr};globalThis[Symbol.for("io.cortexjs.compute-engine")]=jZr;const OZr=new tDe,PZr=["arcsin","arccos","arctan","sinh","cosh","tanh","sin","cos","tan","csc","sec","cot","sqrt","exp","ln","log"],UZr=["alpha","beta","gamma","delta","epsilon","zeta","eta","theta","iota","kappa","lambda","mu","nu","xi","rho","sigma","tau","upsilon","phi","chi","psi","omega"];


const PAe=/(<=|>=|<|>|\\le|\\ge|\\leq|\\geq|≤|≥)/;


















class zPt{scalars=new Map;coords=new Map;matrices=new Map;evaluators=new Map;slices=new Map;sampleClouds=new Map;pmfs=new Map;histograms=new Map;regressions=new Map;integrals=new Map;marginals=new Map;balances=new Map;computedLatex=new Map;derivativeLatex=new Map;distributionTargets=new Map;sortedOrder=[];reverseDeps=new Map}class XTi{scene=new zPt;get scalars(){return this.scene.scalars}get coords(){return this.scene.coords}get matrices(){return this.scene.matrices}get evaluators(){return this.scene.evaluators}get slices(){return this.scene.slices}get sampleClouds(){return this.scene.sampleClouds}get pmfs(){return this.scene.pmfs}get histograms(){return this.scene.histograms}get regressions(){return this.scene.regressions}get integrals(){return this.scene.integrals}get marginals(){return this.scene.marginals}get balances(){return this.scene.balances}get computedLatex(){return this.scene.computedLatex}get derivativeLatex(){return this.scene.derivativeLatex}get distributionTargets(){return this.scene.distributionTargets}get sortedOrder(){return this.scene.sortedOrder}get reverseDeps(){return this.scene.reverseDeps}setTopology(e,i){this.scene.sortedOrder=e,this.scene.reverseDeps=i}adoptEvaluatedScene(e){this.scene=e.scene,this.invariants=e.invariants,this.nodeRevisions.clear();for(const i of this.sortedOrder)this.markNodeDirty(i)}invariants={timestamp:0,nodeInvariants:{}};hoverProbe={active:!1,x:0,y:0,z:0,source:"2d"};revision=0;nodeRevisions=new Map;nodeRevisionCounter=0;frameListeners=new Set;hoverListeners=new Set;markNodeDirty(e){this.nodeRevisions.set(e,++this.nodeRevisionCounter)}getNodeRevision(e){return this.nodeRevisions.get(e)??0}revisionStamp(e){let i="";for(const n of e)i+=`${n}:${this.getNodeRevision(n)}|`;return i}subscribeFrame(e){return this.frameListeners.add(e),()=>this.frameListeners.delete(e)}notifyFrame(){this.revision+=1;for(const e of this.frameListeners)e()}subscribeHover(e){return this.hoverListeners.add(e),()=>this.hoverListeners.delete(e)}setHoverProbe(e){this.hoverProbe=e;for(const i of this.hoverListeners)i()}buildScope(e){const i={};for(const[n,r]of this.scalars)i[n]=r;return e&&Object.assign(i,e),i}reset(){this.scene=new zPt,this.nodeRevisions.clear(),this.nodeRevisionCounter=0,this.invariants={timestamp:0,nodeInvariants:{}},this.hoverProbe={active:!1,x:0,y:0,z:0,source:"2d"},this.notifyFrame()}}const rt=new XTi,qce=new Set;let cat=!1;







let Iat=!1;


const TTi=16;let KI=new Float64Array(0),y5e=0;const hat=[],mat=[];






const lv=[];let MO=[],cH=new Uint32Array(0),Zte=new Uint32Array(0);const wte=new Uint32Array(256);


















const E$=Math.sqrt(15),z_=(6-E$)/21,eje=(9+2*E$)/21,tje=(155-E$)/1200,K_=(6+E$)/21,ije=(9-2*E$)/21,nje=(155+E$)/1200,qAe=[[1/3,1/3,1/3,9/40],[eje,z_,z_,tje],[z_,eje,z_,tje],[z_,z_,eje,tje],[ije,K_,K_,nje],[K_,ije,K_,nje],[K_,K_,ije,nje]],JPt=[.5-.5/Math.sqrt(3),.5+.5/Math.sqrt(3)],_Pt=[.5,.5];





const Zwr=.5*Math.log(2*Math.PI);
























const tbe=8192,eB=t=>Number.isFinite(t)&&Math.abs(t)<=1e15;
const sI=new tDe,Dk=new Set(["x","y","z","t","u","v","x_1","x_2","x1","x2","e","i","pi","Pi","ExponentialE","ImaginaryUnit","Infinity","NaN","True","False"]),KK=new Set(["x","y","z","t","u","v","x_1","x_2","x1","x2"]);
const oje=["#2563EB","#DC2626","#059669","#D97706","#7C3AED","#0891B2","#DB2777","#65A30D"],Vwr="#7D7A72";let nde=1;






const Xv=new Set(["__CallNode__","__NumericDeriv__","__NumericDerivAt__","__NumericExprDeriv__","__NumericDefiniteInt__","__NumericAccum__","__Piecewise__","__Unresolved__"]),Xwr=new Set(["Add","Subtract","Multiply","Divide","Rational","Negate","Power","Root","Sqrt","Sin","Cos","Tan","Sec","Csc","Cot","Arcsin","Arccos","Arctan","Arcsec","Arccsc","Arccot","Sinh","Cosh","Tanh","Exp","Ln","Log","Abs","Floor","Ceil","Round","Sign","Min","Max","Delimiter","D","Derivative","Prime","Apply","Function","Block","Integrate","Limits","Equal","NotEqual","Less","Greater","LessEqual","GreaterEqual","Complex","Hold","Error","Expand","Factor","Simplify","Sequence","List","Tuple","atan2"]);



























const jwr=new Set(["Nothing","True","False","Block","Function","Limits","ComplexInfinity"]);














/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rDe="187",LK={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Mz={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$Ti=0,vat=1,qTi=2,$wr=3,qwr=0,rae=1,ezi=2,y7=3,hD=0,fA=1,pS=2,EK=0,YU=1,Zat=2,wat=3,Gat=4,tzi=5,eGr=6,LT=100,izi=101,nzi=102,rzi=103,ozi=104,szi=200,azi=201,lzi=202,gzi=203,pvt=204,fvt=205,uzi=206,czi=207,dzi=208,Izi=209,hzi=210,mzi=211,pzi=212,fzi=213,Czi=214,G5e=0,x5e=1,N5e=2,h6=3,B5e=4,S5e=5,M5e=6,W5e=7,Nme=0,Azi=1,bzi=2,hM=0,Cvt=1,Avt=2,bvt=3,yvt=4,vvt=5,Zvt=6,wvt=7,xat="attached",yzi="detached",oDe=300,Xk=301,k4=302,oae=303,sae=304,ode=1e3,qb=1001,sde=1002,Gh=1003,Gvt=1004,tGr=1004,v7=1005,iGr=1005,dI=1006,aae=1007,nGr=1007,$1=1008,rGr=1008,Lb=1009,xvt=1010,Nvt=1011,m6=1012,sDe=1013,Xw=1014,lA=1015,eN=1016,aDe=1017,lDe=1018,Y4=1020,Bvt=35902,Svt=35899,Mvt=1021,Wvt=1022,ey=1023,Hk=1026,dR=1027,gDe=1028,Bme=1029,mD=1030,uDe=1031,oGr=1032,cDe=1033,lae=33776,gae=33777,uae=33778,cae=33779,R5e=35840,k5e=35841,Y5e=35842,V5e=35843,F5e=36196,D5e=37492,X5e=37496,H5e=37488,T5e=37489,ade=37490,z5e=37491,K5e=37808,L5e=37809,E5e=37810,J5e=37811,_5e=37812,j5e=37813,O5e=37814,P5e=37815,U5e=37816,Q5e=37817,$5e=37818,q5e=37819,eRe=37820,tRe=37821,iRe=36492,nRe=36494,rRe=36495,oRe=36283,sRe=36284,lde=36285,aRe=36286,vzi=2200,Zzi=2201,wzi=2202,gde=2300,lRe=2301,kGe=2302,Nat=2303,Wz=2400,Rz=2401,ude=2402,dDe=2500,Rvt=2501,sGr=0,aGr=1,lGr=2,Gzi=3200,gGr=3201,uGr=3202,cGr=3203,Tk=0,xzi=1,Y5="",Sb="srgb",cde="srgb-linear",dde="linear",iu="srgb",dGr="",IGr="rg",hGr="ga",mGr=0,YGe=7680,pGr=7681,fGr=7682,CGr=7683,AGr=34055,bGr=34056,yGr=5386,vGr=512,ZGr=513,wGr=514,GGr=515,xGr=516,NGr=517,BGr=518,Nzi=519,Bzi=512,Szi=513,Mzi=514,kvt=515,Wzi=516,Rzi=517,Yvt=518,Vvt=519,IDe=35044,SGr=35048,MGr=35040,WGr=35045,RGr=35049,kGr=35041,YGr=35046,VGr=35050,FGr=35042,DGr="100",Bat="300 es",Ov=2e3,V4=2001,XGr={COMPUTE:"compute",RENDER:"render"},HGr={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},TGr={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},zGr={TEXTURE_COMPARE:"depthTextureCompare"},KGr={NONE:0,SHARED:1,FULL:2};
const EGr={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};



const UPt={};let pD=null;







const OGr={[G5e]:G5e,[N5e]:M5e,[B5e]:B5e,[h6]:S5e,[x5e]:x5e,[M5e]:N5e,[W5e]:W5e,[S5e]:h6};class AN{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(i)===-1&&n[e].push(i)}hasEventListener(e,i){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(i)!==-1}removeEventListener(e,i){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const o=r.indexOf(i);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const n=i[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}}const mC=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let QPt=1234567;const JK=Math.PI/180,p6=180/Math.PI;






















const Dzi={DEG2RAD:JK,RAD2DEG:p6,generateUUID:Ow,clamp:Zs,euclideanModulo:Fvt,mapLinear:PGr,inverseLerp:UGr,lerp:dae,damp:QGr,pingpong:$Gr,smoothstep:qGr,smootherstep:e1r,randInt:t1r,randFloat:i1r,randFloatSpread:n1r,seededRandom:r1r,degToRad:o1r,radToDeg:s1r,isPowerOfTwo:a1r,ceilPowerOfTwo:l1r,floorPowerOfTwo:Fzi,setQuaternionFromProperEuler:g1r,normalize:xC,denormalize:kz};class vn{static{this.prototype.isVector2=!0}constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,n=this.y,r=e.elements;return this.x=r[0]*i+r[3]*n+r[6],this.y=r[1]*i+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Zs(this.x,e.x,i.x),this.y=Zs(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Zs(this.x,e,i),this.y=Zs(this.y,e,i),this}clampLength(e,i){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zs(n,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const n=this.dot(e)/i;return Math.acos(Zs(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,n=this.y-e.y;return i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,n){return this.x=e.x+(i.x-e.x)*n,this.y=e.y+(i.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const n=Math.cos(i),r=Math.sin(i),o=this.x-e.x,s=this.y-e.y;return this.x=o*n-s*r+e.x,this.y=o*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Of{constructor(e=0,i=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=n,this._w=r}static slerpFlat(e,i,n,r,o,s,a){let l=n[r+0],g=n[r+1],u=n[r+2],c=n[r+3],d=o[s+0],I=o[s+1],h=o[s+2],m=o[s+3];if(c!==m||l!==d||g!==I||u!==h){let p=l*d+g*I+u*h+c*m;p<0&&(d=-d,I=-I,h=-h,m=-m,p=-p);let f=1-a;if(p<.9995){const C=Math.acos(p),A=Math.sin(C);f=Math.sin(f*C)/A,a=Math.sin(a*C)/A,l=l*f+d*a,g=g*f+I*a,u=u*f+h*a,c=c*f+m*a}else{l=l*f+d*a,g=g*f+I*a,u=u*f+h*a,c=c*f+m*a;const C=1/Math.sqrt(l*l+g*g+u*u+c*c);l*=C,g*=C,u*=C,c*=C}}e[i]=l,e[i+1]=g,e[i+2]=u,e[i+3]=c}static multiplyQuaternionsFlat(e,i,n,r,o,s){const a=n[r],l=n[r+1],g=n[r+2],u=n[r+3],c=o[s],d=o[s+1],I=o[s+2],h=o[s+3];return e[i]=a*h+u*c+l*I-g*d,e[i+1]=l*h+u*d+g*c-a*I,e[i+2]=g*h+u*I+a*d-l*c,e[i+3]=u*h-a*c-l*d-g*I,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,n,r){return this._x=e,this._y=i,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const n=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,g=a(n/2),u=a(r/2),c=a(o/2),d=l(n/2),I=l(r/2),h=l(o/2);switch(s){case"XYZ":this._x=d*u*c+g*I*h,this._y=g*I*c-d*u*h,this._z=g*u*h+d*I*c,this._w=g*u*c-d*I*h;break;case"YXZ":this._x=d*u*c+g*I*h,this._y=g*I*c-d*u*h,this._z=g*u*h-d*I*c,this._w=g*u*c+d*I*h;break;case"ZXY":this._x=d*u*c-g*I*h,this._y=g*I*c+d*u*h,this._z=g*u*h+d*I*c,this._w=g*u*c-d*I*h;break;case"ZYX":this._x=d*u*c-g*I*h,this._y=g*I*c+d*u*h,this._z=g*u*h-d*I*c,this._w=g*u*c+d*I*h;break;case"YZX":this._x=d*u*c+g*I*h,this._y=g*I*c+d*u*h,this._z=g*u*h-d*I*c,this._w=g*u*c-d*I*h;break;case"XZY":this._x=d*u*c-g*I*h,this._y=g*I*c-d*u*h,this._z=g*u*h+d*I*c,this._w=g*u*c+d*I*h;break;default:Nr("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const n=i/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,n=i[0],r=i[4],o=i[8],s=i[1],a=i[5],l=i[9],g=i[2],u=i[6],c=i[10],d=n+a+c;if(d>0){const I=.5/Math.sqrt(d+1);this._w=.25/I,this._x=(u-l)*I,this._y=(o-g)*I,this._z=(s-r)*I}else if(n>a&&n>c){const I=2*Math.sqrt(1+n-a-c);this._w=(u-l)/I,this._x=.25*I,this._y=(r+s)/I,this._z=(o+g)/I}else if(a>c){const I=2*Math.sqrt(1+a-n-c);this._w=(o-g)/I,this._x=(r+s)/I,this._y=.25*I,this._z=(l+u)/I}else{const I=2*Math.sqrt(1+c-n-a);this._w=(s-r)/I,this._x=(o+g)/I,this._y=(l+u)/I,this._z=.25*I}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let n=e.dot(i)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zs(this.dot(e),-1,1)))}rotateTowards(e,i){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,i/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const n=e._x,r=e._y,o=e._z,s=e._w,a=i._x,l=i._y,g=i._z,u=i._w;return this._x=n*u+s*a+r*g-o*l,this._y=r*u+s*l+o*a-n*g,this._z=o*u+s*g+n*l-r*a,this._w=s*u-n*a-r*l-o*g,this._onChangeCallback(),this}slerp(e,i){let n=e._x,r=e._y,o=e._z,s=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,o=-o,s=-s,a=-a);let l=1-i;if(a<.9995){const g=Math.acos(a),u=Math.sin(g);l=Math.sin(l*g)/u,i=Math.sin(i*g)/u,this._x=this._x*l+n*i,this._y=this._y*l+r*i,this._z=this._z*l+o*i,this._w=this._w*l+s*i,this._onChangeCallback()}else this._x=this._x*l+n*i,this._y=this._y*l+r*i,this._z=this._z*l+o*i,this._w=this._w*l+s*i,this.normalize();return this}slerpQuaternions(e,i,n){return this.copy(e).slerp(i,n)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(i),o*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Vt{static{this.prototype.isVector3=!0}constructor(e=0,i=0,n=0){this.x=e,this.y=i,this.z=n}set(e,i,n){return n===void 0&&(n=this.z),this.x=e,this.y=i,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion($Pt.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion($Pt.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*i+o[3]*n+o[6]*r,this.y=o[1]*i+o[4]*n+o[7]*r,this.z=o[2]*i+o[5]*n+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,n=this.y,r=this.z,o=e.elements,s=1/(o[3]*i+o[7]*n+o[11]*r+o[15]);return this.x=(o[0]*i+o[4]*n+o[8]*r+o[12])*s,this.y=(o[1]*i+o[5]*n+o[9]*r+o[13])*s,this.z=(o[2]*i+o[6]*n+o[10]*r+o[14])*s,this}applyQuaternion(e){const i=this.x,n=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,g=2*(s*r-a*n),u=2*(a*i-o*r),c=2*(o*n-s*i);return this.x=i+l*g+s*c-a*u,this.y=n+l*u+a*g-o*c,this.z=r+l*c+o*u-s*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*i+o[4]*n+o[8]*r,this.y=o[1]*i+o[5]*n+o[9]*r,this.z=o[2]*i+o[6]*n+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Zs(this.x,e.x,i.x),this.y=Zs(this.y,e.y,i.y),this.z=Zs(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Zs(this.x,e,i),this.y=Zs(this.y,e,i),this.z=Zs(this.z,e,i),this}clampLength(e,i){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zs(n,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,n){return this.x=e.x+(i.x-e.x)*n,this.y=e.y+(i.y-e.y)*n,this.z=e.z+(i.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const n=e.x,r=e.y,o=e.z,s=i.x,a=i.y,l=i.z;return this.x=r*l-o*a,this.y=o*s-n*l,this.z=n*a-r*s,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const n=e.dot(this)/i;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return aje.copy(this).projectOnVector(e),this.sub(aje)}reflect(e){return this.sub(aje.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const n=this.dot(e)/i;return Math.acos(Zs(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return i*i+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,n){const r=Math.sin(i)*e;return this.x=r*Math.sin(n),this.y=Math.cos(i)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,n){return this.x=e*Math.sin(i),this.y=n,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=n,this.z=r,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,n=Math.sqrt(1-i*i);return this.x=n*Math.cos(e),this.y=i,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const aje=new Vt,$Pt=new Of;class ra{static{this.prototype.isMatrix3=!0}constructor(e,i,n,r,o,s,a,l,g){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,n,r,o,s,a,l,g)}set(e,i,n,r,o,s,a,l,g){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=i,u[4]=o,u[5]=l,u[6]=n,u[7]=s,u[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,n=e.elements;return i[0]=n[0],i[1]=n[1],i[2]=n[2],i[3]=n[3],i[4]=n[4],i[5]=n[5],i[6]=n[6],i[7]=n[7],i[8]=n[8],this}extractBasis(e,i,n){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const n=e.elements,r=i.elements,o=this.elements,s=n[0],a=n[3],l=n[6],g=n[1],u=n[4],c=n[7],d=n[2],I=n[5],h=n[8],m=r[0],p=r[3],f=r[6],C=r[1],A=r[4],b=r[7],v=r[2],G=r[5],w=r[8];return o[0]=s*m+a*C+l*v,o[3]=s*p+a*A+l*G,o[6]=s*f+a*b+l*w,o[1]=g*m+u*C+c*v,o[4]=g*p+u*A+c*G,o[7]=g*f+u*b+c*w,o[2]=d*m+I*C+h*v,o[5]=d*p+I*A+h*G,o[8]=d*f+I*b+h*w,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],g=e[7],u=e[8];return i*s*u-i*a*g-n*o*u+n*a*l+r*o*g-r*s*l}invert(){const e=this.elements,i=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],g=e[7],u=e[8],c=u*s-a*g,d=a*l-u*o,I=g*o-s*l,h=i*c+n*d+r*I;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/h;return e[0]=c*m,e[1]=(r*g-u*n)*m,e[2]=(a*n-r*s)*m,e[3]=d*m,e[4]=(u*i-r*l)*m,e[5]=(r*o-a*i)*m,e[6]=I*m,e[7]=(n*l-g*i)*m,e[8]=(s*i-n*o)*m,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,n,r,o,s,a){const l=Math.cos(o),g=Math.sin(o);return this.set(n*l,n*g,-n*(l*s+g*a)+s+e,-r*g,r*l,-r*(-g*s+l*a)+a+i,0,0,1),this}scale(e,i){return JR("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lje.makeScale(e,i)),this}rotate(e){return JR("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lje.makeRotation(-e)),this}translate(e,i){return JR("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lje.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),n=Math.sin(e);return this.set(i,-n,0,n,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,n=e.elements;for(let r=0;r<9;r++)if(i[r]!==n[r])return!1;return!0}fromArray(e,i=0){for(let n=0;n<9;n++)this.elements[n]=e[n+i];return this}toArray(e=[],i=0){const n=this.elements;return e[i]=n[0],e[i+1]=n[1],e[i+2]=n[2],e[i+3]=n[3],e[i+4]=n[4],e[i+5]=n[5],e[i+6]=n[6],e[i+7]=n[7],e[i+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const lje=new ra,qPt=new ra().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eUt=new ra().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);
const hl=u1r();

let L_;class Xzi{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{L_===void 0&&(L_=Ide("canvas")),L_.width=e.width,L_.height=e.height;const r=L_.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=L_}return n.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Ide("canvas");i.width=e.width,i.height=e.height;const n=i.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=_R(o[s]/255)*255;return n.putImageData(r,0,0),i}else if(e.data){const i=e.data.slice(0);for(let n=0;n<i.length;n++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[n]=Math.floor(_R(i[n]/255)*255):i[n]=_R(i[n]);return{data:i,width:e.width,height:e.height}}else return Nr("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let c1r=0;class XS{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:c1r++}),this.uuid=Ow(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(gje(r[s].image)):o.push(gje(r[s]))}else o=gje(r);n.url=o}return i||(e.images[this.uuid]=n),n}}
class d1r extends XS{constructor(e=null){JR('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}}let I1r=0;const uje=new Vt;class fI extends AN{constructor(e=fI.DEFAULT_IMAGE,i=fI.DEFAULT_MAPPING,n=qb,r=qb,o=dI,s=$1,a=ey,l=Lb,g=fI.DEFAULT_ANISOTROPY,u=Y5){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I1r++}),this.uuid=Ow(),this.name="",this.source=new XS(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=g,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vn(0,0),this.repeat=new vn(1,1),this.center=new vn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ra,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uje).x}get height(){return this.source.getSize(uje).y}get depth(){return this.source.getSize(uje).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const n=e[i];if(n===void 0){Nr(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const r=this[i];if(r===void 0){Nr(`Texture.setValues(): property '${i}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[i]=n}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),i||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oDe)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ode:e.x=e.x-Math.floor(e.x);break;case qb:e.x=e.x<0?0:1;break;case sde:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ode:e.y=e.y-Math.floor(e.y);break;case qb:e.y=e.y<0?0:1;break;case sde:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}fI.DEFAULT_IMAGE=null;fI.DEFAULT_MAPPING=oDe;fI.DEFAULT_ANISOTROPY=1;class sc{static{this.prototype.isVector4=!0}constructor(e=0,i=0,n=0,r=1){this.x=e,this.y=i,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,n,r){return this.x=e,this.y=i,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,n=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*i+s[4]*n+s[8]*r+s[12]*o,this.y=s[1]*i+s[5]*n+s[9]*r+s[13]*o,this.z=s[2]*i+s[6]*n+s[10]*r+s[14]*o,this.w=s[3]*i+s[7]*n+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,n,r,o;const l=e.elements,g=l[0],u=l[4],c=l[8],d=l[1],I=l[5],h=l[9],m=l[2],p=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(c-m)<.01&&Math.abs(h-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(c+m)<.1&&Math.abs(h+p)<.1&&Math.abs(g+I+f-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const A=(g+1)/2,b=(I+1)/2,v=(f+1)/2,G=(u+d)/4,w=(c+m)/4,x=(h+p)/4;return A>b&&A>v?A<.01?(n=0,r=.707106781,o=.707106781):(n=Math.sqrt(A),r=G/n,o=w/n):b>v?b<.01?(n=.707106781,r=0,o=.707106781):(r=Math.sqrt(b),n=G/r,o=x/r):v<.01?(n=.707106781,r=.707106781,o=0):(o=Math.sqrt(v),n=w/o,r=x/o),this.set(n,r,o,i),this}let C=Math.sqrt((p-h)*(p-h)+(c-m)*(c-m)+(d-u)*(d-u));return Math.abs(C)<.001&&(C=1),this.x=(p-h)/C,this.y=(c-m)/C,this.z=(d-u)/C,this.w=Math.acos((g+I+f-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Zs(this.x,e.x,i.x),this.y=Zs(this.y,e.y,i.y),this.z=Zs(this.z,e.z,i.z),this.w=Zs(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Zs(this.x,e,i),this.y=Zs(this.y,e,i),this.z=Zs(this.z,e,i),this.w=Zs(this.w,e,i),this}clampLength(e,i){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zs(n,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,n){return this.x=e.x+(i.x-e.x)*n,this.y=e.y+(i.y-e.y)*n,this.z=e.z+(i.z-e.z)*n,this.w=e.w+(i.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dvt extends AN{constructor(e=1,i=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dI,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=n.depth,this.scissor=new sc(0,0,e,i),this.scissorTest=!1,this.viewport=new sc(0,0,e,i),this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=new fI({width:e,height:i,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:dI,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,n=1){if(this.width!==e||this.height!==i||this.depth!==n){this.width=e,this.height=i,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=i,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const r=Object.assign({},e.textures[i].image);this.textures[i].source=new XS(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class n2 extends Dvt{constructor(e=1,i=1,n={}){super(e,i,n),this.isWebGLRenderTarget=!0}}class mDe extends fI{constructor(e=null,i=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:n,depth:r},this.magFilter=Gh,this.minFilter=Gh,this.wrapR=qb,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class h1r extends n2{constructor(e=1,i=1,n=1,r={}){super(e,i,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new mDe(null,e,i,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}}class pDe extends fI{constructor(e=null,i=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:n,depth:r},this.magFilter=Gh,this.minFilter=Gh,this.wrapR=qb,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class m1r extends n2{constructor(e=1,i=1,n=1,r={}){super(e,i,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new pDe(null,e,i,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}}class Vs{static{this.prototype.isMatrix4=!0}constructor(e,i,n,r,o,s,a,l,g,u,c,d,I,h,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,n,r,o,s,a,l,g,u,c,d,I,h,m,p)}set(e,i,n,r,o,s,a,l,g,u,c,d,I,h,m,p){const f=this.elements;return f[0]=e,f[4]=i,f[8]=n,f[12]=r,f[1]=o,f[5]=s,f[9]=a,f[13]=l,f[2]=g,f[6]=u,f[10]=c,f[14]=d,f[3]=I,f[7]=h,f[11]=m,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vs().fromArray(this.elements)}copy(e){const i=this.elements,n=e.elements;return i[0]=n[0],i[1]=n[1],i[2]=n[2],i[3]=n[3],i[4]=n[4],i[5]=n[5],i[6]=n[6],i[7]=n[7],i[8]=n[8],i[9]=n[9],i[10]=n[10],i[11]=n[11],i[12]=n[12],i[13]=n[13],i[14]=n[14],i[15]=n[15],this}copyPosition(e){const i=this.elements,n=e.elements;return i[12]=n[12],i[13]=n[13],i[14]=n[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,n){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,i,n){return this.set(e.x,i.x,n.x,0,e.y,i.y,n.y,0,e.z,i.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,n=e.elements,r=1/E_.setFromMatrixColumn(e,0).length(),o=1/E_.setFromMatrixColumn(e,1).length(),s=1/E_.setFromMatrixColumn(e,2).length();return i[0]=n[0]*r,i[1]=n[1]*r,i[2]=n[2]*r,i[3]=0,i[4]=n[4]*o,i[5]=n[5]*o,i[6]=n[6]*o,i[7]=0,i[8]=n[8]*s,i[9]=n[9]*s,i[10]=n[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,n=e.x,r=e.y,o=e.z,s=Math.cos(n),a=Math.sin(n),l=Math.cos(r),g=Math.sin(r),u=Math.cos(o),c=Math.sin(o);if(e.order==="XYZ"){const d=s*u,I=s*c,h=a*u,m=a*c;i[0]=l*u,i[4]=-l*c,i[8]=g,i[1]=I+h*g,i[5]=d-m*g,i[9]=-a*l,i[2]=m-d*g,i[6]=h+I*g,i[10]=s*l}else if(e.order==="YXZ"){const d=l*u,I=l*c,h=g*u,m=g*c;i[0]=d+m*a,i[4]=h*a-I,i[8]=s*g,i[1]=s*c,i[5]=s*u,i[9]=-a,i[2]=I*a-h,i[6]=m+d*a,i[10]=s*l}else if(e.order==="ZXY"){const d=l*u,I=l*c,h=g*u,m=g*c;i[0]=d-m*a,i[4]=-s*c,i[8]=h+I*a,i[1]=I+h*a,i[5]=s*u,i[9]=m-d*a,i[2]=-s*g,i[6]=a,i[10]=s*l}else if(e.order==="ZYX"){const d=s*u,I=s*c,h=a*u,m=a*c;i[0]=l*u,i[4]=h*g-I,i[8]=d*g+m,i[1]=l*c,i[5]=m*g+d,i[9]=I*g-h,i[2]=-g,i[6]=a*l,i[10]=s*l}else if(e.order==="YZX"){const d=s*l,I=s*g,h=a*l,m=a*g;i[0]=l*u,i[4]=m-d*c,i[8]=h*c+I,i[1]=c,i[5]=s*u,i[9]=-a*u,i[2]=-g*u,i[6]=I*c+h,i[10]=d-m*c}else if(e.order==="XZY"){const d=s*l,I=s*g,h=a*l,m=a*g;i[0]=l*u,i[4]=-c,i[8]=g*u,i[1]=d*c+m,i[5]=s*u,i[9]=I*c-h,i[2]=h*c-I,i[6]=a*u,i[10]=m*c+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(p1r,e,f1r)}lookAt(e,i,n){const r=this.elements;return _y.subVectors(e,i),_y.lengthSq()===0&&(_y.z=1),_y.normalize(),I3.crossVectors(n,_y),I3.lengthSq()===0&&(Math.abs(n.z)===1?_y.x+=1e-4:_y.z+=1e-4,_y.normalize(),I3.crossVectors(n,_y)),I3.normalize(),ibe.crossVectors(_y,I3),r[0]=I3.x,r[4]=ibe.x,r[8]=_y.x,r[1]=I3.y,r[5]=ibe.y,r[9]=_y.y,r[2]=I3.z,r[6]=ibe.z,r[10]=_y.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const n=e.elements,r=i.elements,o=this.elements,s=n[0],a=n[4],l=n[8],g=n[12],u=n[1],c=n[5],d=n[9],I=n[13],h=n[2],m=n[6],p=n[10],f=n[14],C=n[3],A=n[7],b=n[11],v=n[15],G=r[0],w=r[4],x=r[8],N=r[12],S=r[1],M=r[5],R=r[9],Y=r[13],k=r[2],X=r[6],T=r[10],V=r[14],K=r[3],J=r[7],q=r[11],P=r[15];return o[0]=s*G+a*S+l*k+g*K,o[4]=s*w+a*M+l*X+g*J,o[8]=s*x+a*R+l*T+g*q,o[12]=s*N+a*Y+l*V+g*P,o[1]=u*G+c*S+d*k+I*K,o[5]=u*w+c*M+d*X+I*J,o[9]=u*x+c*R+d*T+I*q,o[13]=u*N+c*Y+d*V+I*P,o[2]=h*G+m*S+p*k+f*K,o[6]=h*w+m*M+p*X+f*J,o[10]=h*x+m*R+p*T+f*q,o[14]=h*N+m*Y+p*V+f*P,o[3]=C*G+A*S+b*k+v*K,o[7]=C*w+A*M+b*X+v*J,o[11]=C*x+A*R+b*T+v*q,o[15]=C*N+A*Y+b*V+v*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],n=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],g=e[13],u=e[2],c=e[6],d=e[10],I=e[14],h=e[3],m=e[7],p=e[11],f=e[15],C=l*I-g*d,A=a*I-g*c,b=a*d-l*c,v=s*I-g*u,G=s*d-l*u,w=s*c-a*u;return i*(m*C-p*A+f*b)-n*(h*C-p*v+f*G)+r*(h*A-m*v+f*w)-o*(h*b-m*G+p*w)}determinantAffine(){const e=this.elements,i=e[0],n=e[4],r=e[8],o=e[1],s=e[5],a=e[9],l=e[2],g=e[6],u=e[10];return i*(s*u-a*g)-n*(o*u-a*l)+r*(o*g-s*l)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=i,r[14]=n),this}invert(){const e=this.elements,i=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],g=e[7],u=e[8],c=e[9],d=e[10],I=e[11],h=e[12],m=e[13],p=e[14],f=e[15],C=i*a-n*s,A=i*l-r*s,b=i*g-o*s,v=n*l-r*a,G=n*g-o*a,w=r*g-o*l,x=u*m-c*h,N=u*p-d*h,S=u*f-I*h,M=c*p-d*m,R=c*f-I*m,Y=d*f-I*p,k=C*Y-A*R+b*M+v*S-G*N+w*x;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/k;return e[0]=(a*Y-l*R+g*M)*X,e[1]=(r*R-n*Y-o*M)*X,e[2]=(m*w-p*G+f*v)*X,e[3]=(d*G-c*w-I*v)*X,e[4]=(l*S-s*Y-g*N)*X,e[5]=(i*Y-r*S+o*N)*X,e[6]=(p*b-h*w-f*A)*X,e[7]=(u*w-d*b+I*A)*X,e[8]=(s*R-a*S+g*x)*X,e[9]=(n*S-i*R-o*x)*X,e[10]=(h*G-m*b+f*C)*X,e[11]=(c*b-u*G-I*C)*X,e[12]=(a*N-s*M-l*x)*X,e[13]=(i*M-n*N+r*x)*X,e[14]=(m*A-h*v-p*C)*X,e[15]=(u*v-c*A+d*C)*X,this}scale(e){const i=this.elements,n=e.x,r=e.y,o=e.z;return i[0]*=n,i[4]*=r,i[8]*=o,i[1]*=n,i[5]*=r,i[9]*=o,i[2]*=n,i[6]*=r,i[10]*=o,i[3]*=n,i[7]*=r,i[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,n,r))}makeTranslation(e,i,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,n,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,i,-n,0,0,n,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),n=Math.sin(e);return this.set(i,0,n,0,0,1,0,0,-n,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),n=Math.sin(e);return this.set(i,-n,0,0,n,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const n=Math.cos(i),r=Math.sin(i),o=1-n,s=e.x,a=e.y,l=e.z,g=o*s,u=o*a;return this.set(g*s+n,g*a-r*l,g*l+r*a,0,g*a+r*l,u*a+n,u*l-r*s,0,g*l-r*a,u*l+r*s,o*l*l+n,0,0,0,0,1),this}makeScale(e,i,n){return this.set(e,0,0,0,0,i,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,i,n,r,o,s){return this.set(1,n,o,0,e,1,s,0,i,r,1,0,0,0,0,1),this}compose(e,i,n){const r=this.elements,o=i._x,s=i._y,a=i._z,l=i._w,g=o+o,u=s+s,c=a+a,d=o*g,I=o*u,h=o*c,m=s*u,p=s*c,f=a*c,C=l*g,A=l*u,b=l*c,v=n.x,G=n.y,w=n.z;return r[0]=(1-(m+f))*v,r[1]=(I+b)*v,r[2]=(h-A)*v,r[3]=0,r[4]=(I-b)*G,r[5]=(1-(d+f))*G,r[6]=(p+C)*G,r[7]=0,r[8]=(h+A)*w,r[9]=(p-C)*w,r[10]=(1-(d+m))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,i,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const o=this.determinantAffine();if(o===0)return n.set(1,1,1),i.identity(),this;let s=E_.set(r[0],r[1],r[2]).length();const a=E_.set(r[4],r[5],r[6]).length(),l=E_.set(r[8],r[9],r[10]).length();o<0&&(s=-s),MG.copy(this);const g=1/s,u=1/a,c=1/l;return MG.elements[0]*=g,MG.elements[1]*=g,MG.elements[2]*=g,MG.elements[4]*=u,MG.elements[5]*=u,MG.elements[6]*=u,MG.elements[8]*=c,MG.elements[9]*=c,MG.elements[10]*=c,i.setFromRotationMatrix(MG),n.x=s,n.y=a,n.z=l,this}makePerspective(e,i,n,r,o,s,a=Ov,l=!1){const g=this.elements,u=2*o/(i-e),c=2*o/(n-r),d=(i+e)/(i-e),I=(n+r)/(n-r);let h,m;if(l)h=o/(s-o),m=s*o/(s-o);else if(a===Ov)h=-(s+o)/(s-o),m=-2*s*o/(s-o);else if(a===V4)h=-s/(s-o),m=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return g[0]=u,g[4]=0,g[8]=d,g[12]=0,g[1]=0,g[5]=c,g[9]=I,g[13]=0,g[2]=0,g[6]=0,g[10]=h,g[14]=m,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(e,i,n,r,o,s,a=Ov,l=!1){const g=this.elements,u=2/(i-e),c=2/(n-r),d=-(i+e)/(i-e),I=-(n+r)/(n-r);let h,m;if(l)h=1/(s-o),m=s/(s-o);else if(a===Ov)h=-2/(s-o),m=-(s+o)/(s-o);else if(a===V4)h=-1/(s-o),m=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return g[0]=u,g[4]=0,g[8]=0,g[12]=d,g[1]=0,g[5]=c,g[9]=0,g[13]=I,g[2]=0,g[6]=0,g[10]=h,g[14]=m,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(e){const i=this.elements,n=e.elements;for(let r=0;r<16;r++)if(i[r]!==n[r])return!1;return!0}fromArray(e,i=0){for(let n=0;n<16;n++)this.elements[n]=e[n+i];return this}toArray(e=[],i=0){const n=this.elements;return e[i]=n[0],e[i+1]=n[1],e[i+2]=n[2],e[i+3]=n[3],e[i+4]=n[4],e[i+5]=n[5],e[i+6]=n[6],e[i+7]=n[7],e[i+8]=n[8],e[i+9]=n[9],e[i+10]=n[10],e[i+11]=n[11],e[i+12]=n[12],e[i+13]=n[13],e[i+14]=n[14],e[i+15]=n[15],e}}const E_=new Vt,MG=new Vs,p1r=new Vt(0,0,0),f1r=new Vt(1,1,1),I3=new Vt,ibe=new Vt,_y=new Vt,tUt=new Vs,iUt=new Of;class tN{constructor(e=0,i=0,n=0,r=tN.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,n,r=this._order){return this._x=e,this._y=i,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,n=!0){const r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],g=r[5],u=r[9],c=r[2],d=r[6],I=r[10];switch(i){case"XYZ":this._y=Math.asin(Zs(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,I),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(d,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Zs(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,I),this._z=Math.atan2(l,g)):(this._y=Math.atan2(-c,o),this._z=0);break;case"ZXY":this._x=Math.asin(Zs(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,I),this._z=Math.atan2(-s,g)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Zs(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,I),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,g));break;case"YZX":this._z=Math.asin(Zs(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,g),this._y=Math.atan2(-c,o)):(this._x=0,this._y=Math.atan2(a,I));break;case"XZY":this._z=Math.asin(-Zs(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,g),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,I),this._y=0);break;default:Nr("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,n){return tUt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tUt,i,n)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return iUt.setFromEuler(this),this.setFromQuaternion(iUt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tN.DEFAULT_ORDER="XYZ";class fDe{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let C1r=0;const nUt=new Vt,J_=new Of,WW=new Vs,nbe=new Vt,Gte=new Vt,A1r=new Vt,b1r=new Of,rUt=new Vt(1,0,0),oUt=new Vt(0,1,0),sUt=new Vt(0,0,1),aUt={type:"added"},y1r={type:"removed"},__={type:"childadded",child:null},cje={type:"childremoved",child:null};class ng extends AN{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C1r++}),this.uuid=Ow(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ng.DEFAULT_UP.clone();const e=new Vt,i=new tN,n=new Of,r=new Vt(1,1,1);function o(){n.setFromEuler(i,!1)}function s(){i.setFromQuaternion(n,void 0,!1)}i._onChange(o),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Vs},normalMatrix:{value:new ra}}),this.matrix=new Vs,this.matrixWorld=new Vs,this.matrixAutoUpdate=ng.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ng.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fDe,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return J_.setFromAxisAngle(e,i),this.quaternion.multiply(J_),this}rotateOnWorldAxis(e,i){return J_.setFromAxisAngle(e,i),this.quaternion.premultiply(J_),this}rotateX(e){return this.rotateOnAxis(rUt,e)}rotateY(e){return this.rotateOnAxis(oUt,e)}rotateZ(e){return this.rotateOnAxis(sUt,e)}translateOnAxis(e,i){return nUt.copy(e).applyQuaternion(this.quaternion),this.position.add(nUt.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(rUt,e)}translateY(e){return this.translateOnAxis(oUt,e)}translateZ(e){return this.translateOnAxis(sUt,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(WW.copy(this.matrixWorld).invert())}lookAt(e,i,n){e.isVector3?nbe.copy(e):nbe.set(e,i,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Gte.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?WW.lookAt(Gte,nbe,this.up):WW.lookAt(nbe,Gte,this.up),this.quaternion.setFromRotationMatrix(WW),r&&(WW.extractRotation(r.matrixWorld),J_.setFromRotationMatrix(WW),this.quaternion.premultiply(J_.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Bo("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(aUt),__.child=e,this.dispatchEvent(__),__.child=null):Bo("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(y1r),cje.child=e,this.dispatchEvent(cje),cje.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),WW.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),WW.multiply(e.parent.matrixWorld)),e.applyMatrix4(WW),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(aUt),__.child=e,this.dispatchEvent(__),__.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let n=0,r=this.children.length;n<r;n++){const s=this.children[n].getObjectByProperty(e,i);if(s!==void 0)return s}}getObjectsByProperty(e,i,n=[]){this[e]===i&&n.push(this);const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,i,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gte,e,A1r),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gte,b1r,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,n=e.y,r=e.z,o=this.matrix.elements;o[12]+=i-o[0]*i-o[4]*n-o[8]*r,o[13]+=n-o[1]*i-o[5]*n-o[9]*r,o[14]+=r-o[2]*i-o[6]*n-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].updateMatrixWorld(e)}updateWorldMatrix(e,i,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),i===!0){const o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){const i=e===void 0||typeof e=="string",n={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let g=0,u=l.length;g<u;g++){const c=l[g];o(e.shapes,c)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,g=this.material.length;l<g;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(o(e.animations,l))}}if(i){const a=s(e.geometries),l=s(e.materials),g=s(e.textures),u=s(e.images),c=s(e.shapes),d=s(e.skeletons),I=s(e.animations),h=s(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),g.length>0&&(n.textures=g),u.length>0&&(n.images=u),c.length>0&&(n.shapes=c),d.length>0&&(n.skeletons=d),I.length>0&&(n.animations=I),h.length>0&&(n.nodes=h)}return n.object=r,n;function s(a){const l=[];for(const g in a){const u=a[g];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ng.DEFAULT_UP=new Vt(0,1,0);ng.DEFAULT_MATRIX_AUTO_UPDATE=!0;ng.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class w7 extends ng{constructor(){super(),this.isGroup=!0,this.type="Group"}}const v1r={type:"move"};class VGe{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new w7,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new w7,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Vt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Vt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new w7,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Vt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Vt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const n of e.hand.values())this._getHandJoint(i,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,n){let r=null,o=null,s=null;const a=this._targetRay,l=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){s=!0;for(const m of e.hand.values()){const p=i.getJointPose(m,n),f=this._getHandJoint(g,m);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const u=g.joints["index-finger-tip"],c=g.joints["thumb-tip"],d=u.position.distanceTo(c.position),I=.02,h=.005;g.inputState.pinching&&d>I+h?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&d<=I-h&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=i.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=i.getPose(e.targetRaySpace,n),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v1r)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),g!==null&&(g.visible=s!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const n=new w7;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[i.jointName]=n,e.add(n)}return e.joints[i.jointName]}}const Hzi={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},h3={h:0,s:0,l:0},rbe={h:0,s:0,l:0};
class eo{constructor(e,i,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,n)}set(e,i,n){if(i===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,i,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Sb){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,hl.colorSpaceToWorking(this,i),this}setRGB(e,i,n,r=hl.workingColorSpace){return this.r=e,this.g=i,this.b=n,hl.colorSpaceToWorking(this,r),this}setHSL(e,i,n,r=hl.workingColorSpace){if(e=Fvt(e,1),i=Zs(i,0,1),n=Zs(n,0,1),i===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+i):n+i-n*i,s=2*n-o;this.r=dje(s,o,e+1/3),this.g=dje(s,o,e),this.b=dje(s,o,e-1/3)}return hl.colorSpaceToWorking(this,r),this}setStyle(e,i=Sb){function n(o){o!==void 0&&parseFloat(o)<1&&Nr("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,i);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,i);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,i);break;default:Nr("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,i);if(s===6)return this.setHex(parseInt(o,16),i);Nr("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Sb){const n=Hzi[e.toLowerCase()];return n!==void 0?this.setHex(n,i):Nr("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_R(e.r),this.g=_R(e.g),this.b=_R(e.b),this}copyLinearToSRGB(e){return this.r=VU(e.r),this.g=VU(e.g),this.b=VU(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sb){return hl.workingToColorSpace(pC.copy(this),e),Math.round(Zs(pC.r*255,0,255))*65536+Math.round(Zs(pC.g*255,0,255))*256+Math.round(Zs(pC.b*255,0,255))}getHexString(e=Sb){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=hl.workingColorSpace){hl.workingToColorSpace(pC.copy(this),i);const n=pC.r,r=pC.g,o=pC.b,s=Math.max(n,r,o),a=Math.min(n,r,o);let l,g;const u=(a+s)/2;if(a===s)l=0,g=0;else{const c=s-a;switch(g=u<=.5?c/(s+a):c/(2-s-a),s){case n:l=(r-o)/c+(r<o?6:0);break;case r:l=(o-n)/c+2;break;case o:l=(n-r)/c+4;break}l/=6}return e.h=l,e.s=g,e.l=u,e}getRGB(e,i=hl.workingColorSpace){return hl.workingToColorSpace(pC.copy(this),i),e.r=pC.r,e.g=pC.g,e.b=pC.b,e}getStyle(e=Sb){hl.workingToColorSpace(pC.copy(this),e);const i=pC.r,n=pC.g,r=pC.b;return e!==Sb?`color(${e} ${i.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,i,n){return this.getHSL(h3),this.setHSL(h3.h+e,h3.s+i,h3.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,n){return this.r=e.r+(i.r-e.r)*n,this.g=e.g+(i.g-e.g)*n,this.b=e.b+(i.b-e.b)*n,this}lerpHSL(e,i){this.getHSL(h3),e.getHSL(rbe);const n=dae(h3.h,rbe.h,i),r=dae(h3.s,rbe.s,i),o=dae(h3.l,rbe.l,i);return this.setHSL(n,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,n=this.g,r=this.b,o=e.elements;return this.r=o[0]*i+o[3]*n+o[6]*r,this.g=o[1]*i+o[4]*n+o[7]*r,this.b=o[2]*i+o[5]*n+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pC=new eo;eo.NAMES=Hzi;class CDe{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new eo(e),this.density=i}clone(){return new CDe(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ADe{constructor(e,i=1,n=1e3){this.isFog=!0,this.name="",this.color=new eo(e),this.near=i,this.far=n}clone(){return new ADe(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Tzi extends ng{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tN,this.environmentIntensity=1,this.environmentRotation=new tN,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const WG=new Vt,RW=new Vt,Ije=new Vt,kW=new Vt,j_=new Vt,O_=new Vt,lUt=new Vt,hje=new Vt,mje=new Vt,pje=new Vt,fje=new sc,Cje=new sc,Aje=new sc;class Eb{constructor(e=new Vt,i=new Vt,n=new Vt){this.a=e,this.b=i,this.c=n}static getNormal(e,i,n,r){r.subVectors(n,i),WG.subVectors(e,i),r.cross(WG);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,i,n,r,o){WG.subVectors(r,i),RW.subVectors(n,i),Ije.subVectors(e,i);const s=WG.dot(WG),a=WG.dot(RW),l=WG.dot(Ije),g=RW.dot(RW),u=RW.dot(Ije),c=s*g-a*a;if(c===0)return o.set(0,0,0),null;const d=1/c,I=(g*l-a*u)*d,h=(s*u-a*l)*d;return o.set(1-I-h,h,I)}static containsPoint(e,i,n,r){return this.getBarycoord(e,i,n,r,kW)===null?!1:kW.x>=0&&kW.y>=0&&kW.x+kW.y<=1}static getInterpolation(e,i,n,r,o,s,a,l){return this.getBarycoord(e,i,n,r,kW)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,kW.x),l.addScaledVector(s,kW.y),l.addScaledVector(a,kW.z),l)}static getInterpolatedAttribute(e,i,n,r,o,s){return fje.setScalar(0),Cje.setScalar(0),Aje.setScalar(0),fje.fromBufferAttribute(e,i),Cje.fromBufferAttribute(e,n),Aje.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(fje,o.x),s.addScaledVector(Cje,o.y),s.addScaledVector(Aje,o.z),s}static isFrontFacing(e,i,n,r){return WG.subVectors(n,i),RW.subVectors(e,i),WG.cross(RW).dot(r)<0}set(e,i,n){return this.a.copy(e),this.b.copy(i),this.c.copy(n),this}setFromPointsAndIndices(e,i,n,r){return this.a.copy(e[i]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,i,n,r){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return WG.subVectors(this.c,this.b),RW.subVectors(this.a,this.b),WG.cross(RW).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Eb.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Eb.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,n,r,o){return Eb.getInterpolation(e,this.a,this.b,this.c,i,n,r,o)}containsPoint(e){return Eb.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Eb.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const n=this.a,r=this.b,o=this.c;let s,a;j_.subVectors(r,n),O_.subVectors(o,n),hje.subVectors(e,n);const l=j_.dot(hje),g=O_.dot(hje);if(l<=0&&g<=0)return i.copy(n);mje.subVectors(e,r);const u=j_.dot(mje),c=O_.dot(mje);if(u>=0&&c<=u)return i.copy(r);const d=l*c-u*g;if(d<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),i.copy(n).addScaledVector(j_,s);pje.subVectors(e,o);const I=j_.dot(pje),h=O_.dot(pje);if(h>=0&&I<=h)return i.copy(o);const m=I*g-l*h;if(m<=0&&g>=0&&h<=0)return a=g/(g-h),i.copy(n).addScaledVector(O_,a);const p=u*h-I*c;if(p<=0&&c-u>=0&&I-h>=0)return lUt.subVectors(o,r),a=(c-u)/(c-u+(I-h)),i.copy(r).addScaledVector(lUt,a);const f=1/(p+m+d);return s=m*f,a=d*f,i.copy(n).addScaledVector(j_,s).addScaledVector(O_,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class qC{constructor(e=new Vt(1/0,1/0,1/0),i=new Vt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,n=e.length;i<n;i+=3)this.expandByPoint(RG.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,n=e.count;i<n;i++)this.expandByPoint(RG.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,n=e.length;i<n;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const n=RG.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(i===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,RG):RG.fromBufferAttribute(o,s),RG.applyMatrix4(e.matrixWorld),this.expandByPoint(RG);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),obe.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),obe.copy(n.boundingBox)),obe.applyMatrix4(e.matrixWorld),this.union(obe)}const r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,RG),RG.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,n;return e.normal.x>0?(i=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),i<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xte),sbe.subVectors(this.max,xte),P_.subVectors(e.a,xte),U_.subVectors(e.b,xte),Q_.subVectors(e.c,xte),m3.subVectors(U_,P_),p3.subVectors(Q_,U_),IH.subVectors(P_,Q_);let i=[0,-m3.z,m3.y,0,-p3.z,p3.y,0,-IH.z,IH.y,m3.z,0,-m3.x,p3.z,0,-p3.x,IH.z,0,-IH.x,-m3.y,m3.x,0,-p3.y,p3.x,0,-IH.y,IH.x,0];return!bje(i,P_,U_,Q_,sbe)||(i=[1,0,0,0,1,0,0,0,1],!bje(i,P_,U_,Q_,sbe))?!1:(abe.crossVectors(m3,p3),i=[abe.x,abe.y,abe.z],bje(i,P_,U_,Q_,sbe))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,RG).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(RG).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(YW[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),YW[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),YW[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),YW[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),YW[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),YW[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),YW[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),YW[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(YW),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const YW=[new Vt,new Vt,new Vt,new Vt,new Vt,new Vt,new Vt,new Vt],RG=new Vt,obe=new qC,P_=new Vt,U_=new Vt,Q_=new Vt,m3=new Vt,p3=new Vt,IH=new Vt,xte=new Vt,sbe=new Vt,abe=new Vt,hH=new Vt;
const V5=Z1r();


class w1r{static toHalfFloat(e){return ab(e)}static fromHalfFloat(e){return rre(e)}}const Jh=new Vt,lbe=new vn;let G1r=0;class rd extends AN{constructor(e,i,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G1r++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=n,this.usage=IDe,this.updateRanges=[],this.gpuType=lA,this.version=0,this._normalizationScale=e!==void 0?hDe(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,n){e*=this.itemSize,n*=i.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=i.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,n=this.count;i<n;i++)lbe.fromBufferAttribute(this,i),lbe.applyMatrix3(e),this.setXY(i,lbe.x,lbe.y);else if(this.itemSize===3)for(let i=0,n=this.count;i<n;i++)Jh.fromBufferAttribute(this,i),Jh.applyMatrix3(e),this.setXYZ(i,Jh.x,Jh.y,Jh.z);return this}applyMatrix4(e){for(let i=0,n=this.count;i<n;i++)Jh.fromBufferAttribute(this,i),Jh.applyMatrix4(e),this.setXYZ(i,Jh.x,Jh.y,Jh.z);return this}applyNormalMatrix(e){for(let i=0,n=this.count;i<n;i++)Jh.fromBufferAttribute(this,i),Jh.applyNormalMatrix(e),this.setXYZ(i,Jh.x,Jh.y,Jh.z);return this}transformDirection(e){for(let i=0,n=this.count;i<n;i++)Jh.fromBufferAttribute(this,i),Jh.transformDirection(e),this.setXYZ(i,Jh.x,Jh.y,Jh.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let n=this.array[e*this.itemSize+i];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,i,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+i]=n,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,n){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=i,this.array[e+1]=n,this}setXYZ(e,i,n,r){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=i,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,i,n,r,o){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),n=this._normalize(n),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=i,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):kz(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):xC(e,this.array)}}class x1r extends rd{constructor(e,i,n){super(new Int8Array(e),i,n)}}class N1r extends rd{constructor(e,i,n){super(new Uint8Array(e),i,n)}}class B1r extends rd{constructor(e,i,n){super(new Uint8ClampedArray(e),i,n)}}class S1r extends rd{constructor(e,i,n){super(new Int16Array(e),i,n)}}class Xvt extends rd{constructor(e,i,n){super(new Uint16Array(e),i,n)}}class M1r extends rd{constructor(e,i,n){super(new Int32Array(e),i,n)}}class Hvt extends rd{constructor(e,i,n){super(new Uint32Array(e),i,n)}}class W1r extends rd{constructor(e,i,n){super(new Uint16Array(e),i,n),this.isFloat16BufferAttribute=!0}getX(e){let i=rre(this.array[e*this.itemSize]);return this.normalized&&(i=kz(i,this.array)),i}setX(e,i){return this.normalized&&(i=xC(i,this.array)),this.array[e*this.itemSize]=ab(i),this}getY(e){let i=rre(this.array[e*this.itemSize+1]);return this.normalized&&(i=kz(i,this.array)),i}setY(e,i){return this.normalized&&(i=xC(i,this.array)),this.array[e*this.itemSize+1]=ab(i),this}getZ(e){let i=rre(this.array[e*this.itemSize+2]);return this.normalized&&(i=kz(i,this.array)),i}setZ(e,i){return this.normalized&&(i=xC(i,this.array)),this.array[e*this.itemSize+2]=ab(i),this}getW(e){let i=rre(this.array[e*this.itemSize+3]);return this.normalized&&(i=kz(i,this.array)),i}setW(e,i){return this.normalized&&(i=xC(i,this.array)),this.array[e*this.itemSize+3]=ab(i),this}setXY(e,i,n){return e*=this.itemSize,this.normalized&&(i=xC(i,this.array),n=xC(n,this.array)),this.array[e+0]=ab(i),this.array[e+1]=ab(n),this}setXYZ(e,i,n,r){return e*=this.itemSize,this.normalized&&(i=xC(i,this.array),n=xC(n,this.array),r=xC(r,this.array)),this.array[e+0]=ab(i),this.array[e+1]=ab(n),this.array[e+2]=ab(r),this}setXYZW(e,i,n,r,o){return e*=this.itemSize,this.normalized&&(i=xC(i,this.array),n=xC(n,this.array),r=xC(r,this.array),o=xC(o,this.array)),this.array[e+0]=ab(i),this.array[e+1]=ab(n),this.array[e+2]=ab(r),this.array[e+3]=ab(o),this}}class ao extends rd{constructor(e,i,n){super(new Float32Array(e),i,n)}}const R1r=new qC,Nte=new Vt,yje=new Vt;class Pf{constructor(e=new Vt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const n=this.center;i!==void 0?n.copy(i):R1r.setFromPoints(e).getCenter(n);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const n=this.center.distanceToSquared(e);return i.copy(e),n>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nte.subVectors(e,this.center);const i=Nte.lengthSq();if(i>this.radius*this.radius){const n=Math.sqrt(i),r=(n-this.radius)*.5;this.center.addScaledVector(Nte,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yje.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nte.copy(e.center).add(yje)),this.expandByPoint(Nte.copy(e.center).sub(yje))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let k1r=0;const E2=new Vs,vje=new ng,$_=new Vt,jy=new qC,Bte=new qC,Vp=new Vt;class Na extends AN{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k1r++}),this.uuid=Ow(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(LGr(e)?Hvt:Xvt)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,n=0){this.groups.push({start:e,count:i,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ra().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return E2.makeRotationFromQuaternion(e),this.applyMatrix4(E2),this}rotateX(e){return E2.makeRotationX(e),this.applyMatrix4(E2),this}rotateY(e){return E2.makeRotationY(e),this.applyMatrix4(E2),this}rotateZ(e){return E2.makeRotationZ(e),this.applyMatrix4(E2),this}translate(e,i,n){return E2.makeTranslation(e,i,n),this.applyMatrix4(E2),this}scale(e,i,n){return E2.makeScale(e,i,n),this.applyMatrix4(E2),this}lookAt(e){return vje.lookAt(e),vje.updateMatrix(),this.applyMatrix4(vje.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($_).negate(),this.translate($_.x,$_.y,$_.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const n=[];for(let r=0,o=e.length;r<o;r++){const s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ao(n,3))}else{const n=Math.min(e.length,i.count);for(let r=0;r<n;r++){const o=e[r];i.setXYZ(r,o.x,o.y,o.z||0)}e.length>i.count&&Nr("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qC);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bo("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Vt(-1/0,-1/0,-1/0),new Vt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let n=0,r=i.length;n<r;n++){const o=i[n];jy.setFromBufferAttribute(o),this.morphTargetsRelative?(Vp.addVectors(this.boundingBox.min,jy.min),this.boundingBox.expandByPoint(Vp),Vp.addVectors(this.boundingBox.max,jy.max),this.boundingBox.expandByPoint(Vp)):(this.boundingBox.expandByPoint(jy.min),this.boundingBox.expandByPoint(jy.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bo('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pf);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bo("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Vt,1/0);return}if(e){const n=this.boundingSphere.center;if(jy.setFromBufferAttribute(e),i)for(let o=0,s=i.length;o<s;o++){const a=i[o];Bte.setFromBufferAttribute(a),this.morphTargetsRelative?(Vp.addVectors(jy.min,Bte.min),jy.expandByPoint(Vp),Vp.addVectors(jy.max,Bte.max),jy.expandByPoint(Vp)):(jy.expandByPoint(Bte.min),jy.expandByPoint(Bte.max))}jy.getCenter(n);let r=0;for(let o=0,s=e.count;o<s;o++)Vp.fromBufferAttribute(e,o),r=Math.max(r,n.distanceToSquared(Vp));if(i)for(let o=0,s=i.length;o<s;o++){const a=i[o],l=this.morphTargetsRelative;for(let g=0,u=a.count;g<u;g++)Vp.fromBufferAttribute(a,g),l&&($_.fromBufferAttribute(e,g),Vp.add($_)),r=Math.max(r,n.distanceToSquared(Vp))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Bo('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Bo("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=i.position,r=i.normal,o=i.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new rd(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));const a=[],l=[],g=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new Vt,l[N]=new Vt;const u=new Vt,c=new Vt,d=new Vt,I=new vn,h=new vn,m=new vn,p=new Vt,f=new Vt;function C(N,S,M){g[N]=g[S]=g[M]=1,u.fromBufferAttribute(n,N),c.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),I.fromBufferAttribute(o,N),h.fromBufferAttribute(o,S),m.fromBufferAttribute(o,M),c.sub(u),d.sub(u),h.sub(I),m.sub(I);const R=1/(h.x*m.y-m.x*h.y);isFinite(R)&&(p.copy(c).multiplyScalar(m.y).addScaledVector(d,-h.y).multiplyScalar(R),f.copy(d).multiplyScalar(h.x).addScaledVector(c,-m.x).multiplyScalar(R),a[N].add(p),a[S].add(p),a[M].add(p),l[N].add(f),l[S].add(f),l[M].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let N=0,S=A.length;N<S;++N){const M=A[N],R=M.start,Y=M.count;for(let k=R,X=R+Y;k<X;k+=3)C(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const b=new Vt,v=new Vt,G=new Vt,w=new Vt;function x(N){G.fromBufferAttribute(r,N),w.copy(G);const S=a[N];b.copy(S),b.sub(G.multiplyScalar(G.dot(S))).normalize(),v.crossVectors(w,S);const R=v.dot(l[N])<0?-1:1;s.setXYZW(N,b.x,b.y,b.z,R)}for(let N=0,S=n.count;N<S;++N)g[N]&&x(N);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==i.count)n=new rd(new Float32Array(i.count*3),3),this.setAttribute("normal",n);else for(let d=0,I=n.count;d<I;d++)n.setXYZ(d,0,0,0);const r=new Vt,o=new Vt,s=new Vt,a=new Vt,l=new Vt,g=new Vt,u=new Vt,c=new Vt;if(e)for(let d=0,I=e.count;d<I;d+=3){const h=e.getX(d+0),m=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(i,h),o.fromBufferAttribute(i,m),s.fromBufferAttribute(i,p),u.subVectors(s,o),c.subVectors(r,o),u.cross(c),a.fromBufferAttribute(n,h),l.fromBufferAttribute(n,m),g.fromBufferAttribute(n,p),a.add(u),l.add(u),g.add(u),n.setXYZ(h,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,g.x,g.y,g.z)}else for(let d=0,I=i.count;d<I;d+=3)r.fromBufferAttribute(i,d+0),o.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),u.subVectors(s,o),c.subVectors(r,o),u.cross(c),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,n=e.count;i<n;i++)Vp.fromBufferAttribute(e,i),Vp.normalize(),e.setXYZ(i,Vp.x,Vp.y,Vp.z)}toNonIndexed(){function e(a,l){const g=a.array,u=a.itemSize,c=a.normalized,d=new g.constructor(l.length*u);let I=0,h=0;for(let m=0,p=l.length;m<p;m++){a.isInterleavedBufferAttribute?I=l[m]*a.data.stride+a.offset:I=l[m]*u;for(let f=0;f<u;f++)d[h++]=g[I++]}return new rd(d,u,c)}if(this.index===null)return Nr("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Na,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],g=e(l,n);i.setAttribute(a,g)}const o=this.morphAttributes;for(const a in o){const l=[],g=o[a];for(let u=0,c=g.length;u<c;u++){const d=g[u],I=e(d,n);l.push(I)}i.morphAttributes[a]=l}i.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,l=s.length;a<l;a++){const g=s[a];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const g in l)l[g]!==void 0&&(e[g]=l[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const n=this.attributes;for(const l in n){const g=n[l];e.data.attributes[l]=g.toJSON(e.data)}const r={};let o=!1;for(const l in this.morphAttributes){const g=this.morphAttributes[l],u=[];for(let c=0,d=g.length;c<d;c++){const I=g[c];u.push(I.toJSON(e.data))}u.length>0&&(r[l]=u,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const g in r){const u=r[g];this.setAttribute(g,u.clone(i))}const o=e.morphAttributes;for(const g in o){const u=[],c=o[g];for(let d=0,I=c.length;d<I;d++)u.push(c[d].clone(i));this.morphAttributes[g]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let g=0,u=s.length;g<u;g++){const c=s[g];this.addGroup(c.start,c.count,c.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bDe{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=IDe,this.updateRanges=[],this.version=0,this.uuid=Ow()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,n){e*=this.stride,n*=i.stride;for(let r=0,o=this.stride;r<o;r++)this.array[e+r]=i.array[n+r];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const i=gUt(this.array);e.arrayBuffers[i]===void 0&&(e.arrayBuffers[i]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[i]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const i=gUt(this.array);e.arrayBuffers[i]===void 0&&(e.arrayBuffers[i]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:i,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}
const A0=new Vt;class F4{constructor(e,i,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?hDe(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,n=this.data.count;i<n;i++)A0.fromBufferAttribute(this,i),A0.applyMatrix4(e),this.setXYZ(i,A0.x,A0.y,A0.z);return this}applyNormalMatrix(e){for(let i=0,n=this.count;i<n;i++)A0.fromBufferAttribute(this,i),A0.applyNormalMatrix(e),this.setXYZ(i,A0.x,A0.y,A0.z);return this}transformDirection(e){for(let i=0,n=this.count;i<n;i++)A0.fromBufferAttribute(this,i),A0.transformDirection(e),this.setXYZ(i,A0.x,A0.y,A0.z);return this}getComponent(e,i){let n=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,i,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+i]=n,this}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(e,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=i,this.data.array[e+1]=n,this}setXYZ(e,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=i,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,i,n,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),n=this._normalize(n),r=this._normalize(r),o=this._normalize(o)),this.data.array[e+0]=i,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=o,this}clone(e){if(e===void 0){hde("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)i.push(this.data.array[r+o])}return new rd(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new F4(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){hde("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)i.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):kz(e,this.data.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):xC(e,this.data.array)}}const Zje=new Vt,Y1r=new Vt,V1r=new ra;class OB{constructor(e=new Vt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,n,r){return this.normal.set(e,i,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,n){const r=Zje.subVectors(n,i).cross(Y1r.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,n=!0){const r=e.delta(Zje),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(s<0||s>1)?null:i.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const i=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return i<0&&n>0||n<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const n=i||V1r.getNormalMatrix(e),r=this.coplanarPoint(Zje).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let F1r=0;class iC extends AN{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F1r++}),this.uuid=Ow(),this.name="",this.type="Material",this.blending=YU,this.side=hD,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pvt,this.blendDst=fvt,this.blendEquation=LT,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new eo(0,0,0),this.blendAlpha=0,this.depthFunc=h6,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nzi,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=YGe,this.stencilZFail=YGe,this.stencilZPass=YGe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const n=e[i];if(n===void 0){Nr(`Material: parameter '${i}' has value of undefined.`);continue}const r=this[i];if(r===void 0){Nr(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[i]=n}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(o){const s=[];for(const a in o){const l=o[a];delete l.metadata,s.push(l)}return s}if(i){const o=r(e.textures),s=r(e.images);o.length>0&&(n.textures=o),s.length>0&&(n.images=s)}return n}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new eo().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new OB().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vn().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let n=null;if(i!==null){const r=i.length;n=new Array(r);for(let o=0;o!==r;++o)n[o]=i[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Tvt extends iC{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new eo(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let q_;const Ste=new Vt,ej=new Vt,tj=new Vt,ij=new vn,Mte=new vn,zzi=new Vs,gbe=new Vt,Wte=new Vt,ube=new Vt,uUt=new vn,wje=new vn,cUt=new vn;class Kzi extends ng{constructor(e=new Tvt){if(super(),this.isSprite=!0,this.type="Sprite",q_===void 0){q_=new Na;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bDe(i,5);q_.setIndex([0,1,2,0,2,3]),q_.setAttribute("position",new F4(n,3,0,!1)),q_.setAttribute("uv",new F4(n,2,3,!1))}this.geometry=q_,this.material=e,this.center=new vn(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,i){e.camera===null&&Bo('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ej.setFromMatrixScale(this.matrixWorld),zzi.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tj.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ej.multiplyScalar(-tj.z);const n=this.material.rotation;let r,o;n!==0&&(o=Math.cos(n),r=Math.sin(n));const s=this.center;cbe(gbe.set(-.5,-.5,0),tj,s,ej,r,o),cbe(Wte.set(.5,-.5,0),tj,s,ej,r,o),cbe(ube.set(.5,.5,0),tj,s,ej,r,o),uUt.set(0,0),wje.set(1,0),cUt.set(1,1);let a=e.ray.intersectTriangle(gbe,Wte,ube,!1,Ste);if(a===null&&(cbe(Wte.set(-.5,.5,0),tj,s,ej,r,o),wje.set(0,1),a=e.ray.intersectTriangle(gbe,ube,Wte,!1,Ste),a===null))return;const l=e.ray.origin.distanceTo(Ste);l<e.near||l>e.far||i.push({distance:l,point:Ste.clone(),uv:Eb.getInterpolation(Ste,gbe,Wte,ube,uUt,wje,cUt,new vn),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const i=super.toJSON(e);return i.object.center=this.center.toArray(),i}}
const dbe=new Vt,dUt=new Vt;class Lzi extends ng{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const i=e.levels;for(let n=0,r=i.length;n<r;n++){const o=i[n];this.addLevel(o.object.clone(),o.distance,o.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,i=0,n=0){i=Math.abs(i);const r=this.levels;let o;for(o=0;o<r.length&&!(i<r[o].distance);o++);return r.splice(o,0,{distance:i,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const i=this.levels;for(let n=0;n<i.length;n++)if(i[n].distance===e){const r=i.splice(n,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const i=this.levels;if(i.length>0){let n,r;for(n=1,r=i.length;n<r;n++){let o=i[n].distance;if(i[n].object.visible&&(o-=o*i[n].hysteresis),e<o)break}return i[n-1].object}return null}raycast(e,i){if(this.levels.length>0){dbe.setFromMatrixPosition(this.matrixWorld);const r=e.ray.origin.distanceTo(dbe);this.getObjectForDistance(r).raycast(e,i)}}update(e){const i=this.levels;if(i.length>1){dbe.setFromMatrixPosition(e.matrixWorld),dUt.setFromMatrixPosition(this.matrixWorld);const n=dbe.distanceTo(dUt)/e.zoom;i[0].object.visible=!0;let r,o;for(r=1,o=i.length;r<o;r++){let s=i[r].distance;if(i[r].object.visible&&(s-=s*i[r].hysteresis),n>=s)i[r-1].object.visible=!1,i[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<o;r++)i[r].object.visible=!1}}toJSON(e){const i=super.toJSON(e);i.object.autoUpdate=this.autoUpdate,i.object.levels=[];const n=this.levels;for(let r=0,o=n.length;r<o;r++){const s=n[r];i.object.levels.push({object:s.object.uuid,distance:s.distance,hysteresis:s.hysteresis})}return i}}const VW=new Vt,Gje=new Vt,Ibe=new Vt,hbe=new Vt;class VE{constructor(e=new Vt,i=new Vt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,VW)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const n=i.dot(this.direction);return n<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=VW.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(VW.copy(this.origin).addScaledVector(this.direction,i),VW.distanceToSquared(e))}distanceSqToSegment(e,i,n,r){Gje.copy(e).add(i).multiplyScalar(.5),Ibe.copy(i).sub(e).normalize(),hbe.copy(this.origin).sub(Gje);const o=e.distanceTo(i)*.5,s=-this.direction.dot(Ibe),a=hbe.dot(this.direction),l=-hbe.dot(Ibe),g=hbe.lengthSq(),u=Math.abs(1-s*s);let c,d,I,h;if(u>0)if(c=s*l-a,d=s*a-l,h=o*u,c>=0)if(d>=-h)if(d<=h){const m=1/u;c*=m,d*=m,I=c*(c+s*d+2*a)+d*(s*c+d+2*l)+g}else d=o,c=Math.max(0,-(s*d+a)),I=-c*c+d*(d+2*l)+g;else d=-o,c=Math.max(0,-(s*d+a)),I=-c*c+d*(d+2*l)+g;else d<=-h?(c=Math.max(0,-(-s*o+a)),d=c>0?-o:Math.min(Math.max(-o,-l),o),I=-c*c+d*(d+2*l)+g):d<=h?(c=0,d=Math.min(Math.max(-o,-l),o),I=d*(d+2*l)+g):(c=Math.max(0,-(s*o+a)),d=c>0?o:Math.min(Math.max(-o,-l),o),I=-c*c+d*(d+2*l)+g);else d=s>0?-o:o,c=Math.max(0,-(s*d+a)),I=-c*c+d*(d+2*l)+g;return n&&n.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Gje).addScaledVector(Ibe,d),I}intersectSphere(e,i){if(e.radius<0)return null;VW.subVectors(e.center,this.origin);const n=VW.dot(this.direction),r=VW.dot(VW)-n*n,o=e.radius*e.radius;if(r>o)return null;const s=Math.sqrt(o-r),a=n-s,l=n+s;return l<0?null:a<0?this.at(l,i):this.at(a,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/i;return n>=0?n:null}intersectPlane(e,i){const n=this.distanceToPlane(e);return n===null?null:this.at(n,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let n,r,o,s,a,l;const g=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,d=this.origin;return g>=0?(n=(e.min.x-d.x)*g,r=(e.max.x-d.x)*g):(n=(e.max.x-d.x)*g,r=(e.min.x-d.x)*g),u>=0?(o=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(o=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),n>s||o>r||((o>n||isNaN(n))&&(n=o),(s<r||isNaN(r))&&(r=s),c>=0?(a=(e.min.z-d.z)*c,l=(e.max.z-d.z)*c):(a=(e.max.z-d.z)*c,l=(e.min.z-d.z)*c),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,i)}intersectsBox(e){return this.intersectBox(e,VW)!==null}intersectTriangle(e,i,n,r,o){const s=this.origin,a=this.direction,l=a.x,g=a.y,u=a.z,c=e.x-s.x,d=e.y-s.y,I=e.z-s.z,h=i.x-s.x,m=i.y-s.y,p=i.z-s.z,f=n.x-s.x,C=n.y-s.y,A=n.z-s.z,b=Math.abs(l),v=Math.abs(g),G=Math.abs(u);let w,x,N,S,M,R,Y,k,X,T,V,K;if(b>=v&&b>=G?(N=l,R=c,X=h,K=f,l>=0?(w=g,x=u,S=d,M=I,Y=m,k=p,T=C,V=A):(w=u,x=g,S=I,M=d,Y=p,k=m,T=A,V=C)):v>=G?(N=g,R=d,X=m,K=C,g>=0?(w=u,x=l,S=I,M=c,Y=p,k=h,T=A,V=f):(w=l,x=u,S=c,M=I,Y=h,k=p,T=f,V=A)):(N=u,R=I,X=p,K=A,u>=0?(w=l,x=g,S=c,M=d,Y=h,k=m,T=f,V=C):(w=g,x=l,S=d,M=c,Y=m,k=h,T=C,V=f)),N===0)return null;const J=w/N,q=x/N,P=1/N,L=S-J*R,j=M-q*R,O=Y-J*X,Q=k-q*X,H=T-J*K,_=V-q*K,$=H*Q-_*O,te=L*_-j*H,ee=O*j-Q*L;if(r){if($<0||te<0||ee<0)return null}else if(($<0||te<0||ee<0)&&($>0||te>0||ee>0))return null;const oe=$+te+ee;if(oe===0)return null;const se=P*($*R+te*X+ee*K);return(oe>0?se<0:se>0)?null:this.at(se/oe,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class FE extends iC{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new eo(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tN,this.combine=Nme,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const IUt=new Vs,mH=new VE,mbe=new Pf,hUt=new Vt,pbe=new Vt,fbe=new Vt,Cbe=new Vt,xje=new Vt,Abe=new Vt,mUt=new Vt,bbe=new Vt;class gf extends ng{constructor(e=new Na,i=new FE){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,n=Object.keys(i);if(n.length>0){const r=i[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,i){const n=this.geometry,r=n.attributes.position,o=n.morphAttributes.position,s=n.morphTargetsRelative;i.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(o&&a){Abe.set(0,0,0);for(let l=0,g=o.length;l<g;l++){const u=a[l],c=o[l];u!==0&&(xje.fromBufferAttribute(c,e),s?Abe.addScaledVector(xje,u):Abe.addScaledVector(xje.sub(i),u))}i.add(Abe)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const n=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mbe.copy(n.boundingSphere),mbe.applyMatrix4(o),mH.copy(e.ray).recast(e.near),!(mbe.containsPoint(mH.origin)===!1&&(mH.intersectSphere(mbe,hUt)===null||mH.origin.distanceToSquared(hUt)>(e.far-e.near)**2))&&(IUt.copy(o).invert(),mH.copy(e.ray).applyMatrix4(IUt),!(n.boundingBox!==null&&mH.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,i,mH)))}_computeIntersections(e,i,n){let r;const o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,g=o.attributes.uv,u=o.attributes.uv1,c=o.attributes.normal,d=o.groups,I=o.drawRange;if(a!==null)if(Array.isArray(s))for(let h=0,m=d.length;h<m;h++){const p=d[h],f=s[p.materialIndex],C=Math.max(p.start,I.start),A=Math.min(a.count,Math.min(p.start+p.count,I.start+I.count));for(let b=C,v=A;b<v;b+=3){const G=a.getX(b),w=a.getX(b+1),x=a.getX(b+2);r=ybe(this,f,e,n,g,u,c,G,w,x),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,i.push(r))}}else{const h=Math.max(0,I.start),m=Math.min(a.count,I.start+I.count);for(let p=h,f=m;p<f;p+=3){const C=a.getX(p),A=a.getX(p+1),b=a.getX(p+2);r=ybe(this,s,e,n,g,u,c,C,A,b),r&&(r.faceIndex=Math.floor(p/3),i.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let h=0,m=d.length;h<m;h++){const p=d[h],f=s[p.materialIndex],C=Math.max(p.start,I.start),A=Math.min(l.count,Math.min(p.start+p.count,I.start+I.count));for(let b=C,v=A;b<v;b+=3){const G=b,w=b+1,x=b+2;r=ybe(this,f,e,n,g,u,c,G,w,x),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,i.push(r))}}else{const h=Math.max(0,I.start),m=Math.min(l.count,I.start+I.count);for(let p=h,f=m;p<f;p+=3){const C=p,A=p+1,b=p+2;r=ybe(this,s,e,n,g,u,c,C,A,b),r&&(r.faceIndex=Math.floor(p/3),i.push(r))}}}}

const Rte=new sc,pUt=new sc,fUt=new sc,X1r=new sc,CUt=new Vs,vbe=new Vt,Nje=new Pf,AUt=new Vs,Bje=new VE;class Ezi extends gf{constructor(e,i){super(e,i),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xat,this.bindMatrix=new Vs,this.bindMatrixInverse=new Vs,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qC),this.boundingBox.makeEmpty();const i=e.getAttribute("position");for(let n=0;n<i.count;n++)this.getVertexPosition(n,vbe),this.boundingBox.expandByPoint(vbe)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pf),this.boundingSphere.makeEmpty();const i=e.getAttribute("position");for(let n=0;n<i.count;n++)this.getVertexPosition(n,vbe),this.boundingSphere.expandByPoint(vbe)}copy(e,i){return super.copy(e,i),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,i){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nje.copy(this.boundingSphere),Nje.applyMatrix4(r),e.ray.intersectsSphere(Nje)!==!1&&(AUt.copy(r).invert(),Bje.copy(e.ray).applyMatrix4(AUt),!(this.boundingBox!==null&&Bje.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,i,Bje)))}getVertexPosition(e,i){return super.getVertexPosition(e,i),this.applyBoneTransform(e,i),i}bind(e,i){this.skeleton=e,i===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld),this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new sc,i=this.geometry.attributes.skinWeight;for(let n=0,r=i.count;n<r;n++){e.fromBufferAttribute(i,n);const o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),i.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xat?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yzi?this.bindMatrixInverse.copy(this.bindMatrix).invert():Nr("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,i){const n=this.skeleton,r=this.geometry;pUt.fromBufferAttribute(r.attributes.skinIndex,e),fUt.fromBufferAttribute(r.attributes.skinWeight,e),i.isVector4?(Rte.copy(i),i.set(0,0,0,0)):(Rte.set(i.x,i.y,i.z,1),i.set(0,0,0)),Rte.applyMatrix4(this.bindMatrix);for(let o=0;o<4;o++){const s=fUt.getComponent(o);if(s!==0){const a=pUt.getComponent(o);CUt.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),i.addScaledVector(X1r.copy(Rte).applyMatrix4(CUt),s)}}return i.isVector4&&(i.w=Rte.w),i.applyMatrix4(this.bindMatrixInverse)}}class zvt extends ng{constructor(){super(),this.isBone=!0,this.type="Bone"}}class mw extends fI{constructor(e=null,i=1,n=1,r,o,s,a,l,g=Gh,u=Gh,c,d){super(null,s,a,l,g,u,r,o,c,d),this.isDataTexture=!0,this.image={data:e,width:i,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const bUt=new Vs,H1r=new Vs;class yDe{constructor(e=[],i=[]){this.uuid=Ow(),this.bones=e.slice(0),this.boneInverses=i,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),i.length===0)this.calculateInverses();else if(e.length!==i.length){Nr("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Vs)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,i=this.bones.length;e<i;e++){const n=new Vs;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,i=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let o=0,s=e.length;o<s;o++){const a=e[o]?e[o].matrixWorld:H1r;bUt.multiplyMatrices(a,i[o]),bUt.toArray(n,o*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new yDe(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const i=new Float32Array(e*e*4);i.set(this.boneMatrices);const n=new mw(i,e,e,ey,lA);return n.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=n,this}getBoneByName(e){for(let i=0,n=this.bones.length;i<n;i++){const r=this.bones[i];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,i){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const o=e.bones[n];let s=i[o];s===void 0&&(Nr("Skeleton: No bone found with UUID:",o),s=new zvt),this.bones.push(s),this.boneInverses.push(new Vs().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const i=this.bones,n=this.boneInverses;for(let r=0,o=i.length;r<o;r++){const s=i[r];e.bones.push(s.uuid);const a=n[r];e.boneInverses.push(a.toArray())}return e}}class f6 extends rd{constructor(e,i,n,r=1){super(e,i,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const nj=new Vs,yUt=new Vs,Zbe=[],vUt=new qC,T1r=new Vs,kte=new gf,Yte=new Pf;class Jzi extends gf{constructor(e,i,n){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new f6(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,T1r)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new qC),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<i;n++)this.getMatrixAt(n,nj),vUt.copy(e.boundingBox).applyMatrix4(nj),this.boundingBox.union(vUt)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pf),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<i;n++)this.getMatrixAt(n,nj),Yte.copy(e.boundingSphere).applyMatrix4(nj),this.boundingSphere.union(Yte)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){return i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const n=i.morphTargetInfluences,r=this.morphTexture.source.data.data,o=n.length+1,s=e*o+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(e,i){const n=this.matrixWorld,r=this.count;if(kte.geometry=this.geometry,kte.material=this.material,kte.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yte.copy(this.boundingSphere),Yte.applyMatrix4(n),e.ray.intersectsSphere(Yte)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,nj),yUt.multiplyMatrices(n,nj),kte.matrixWorld=yUt,kte.raycast(e,Zbe);for(let s=0,a=Zbe.length;s<a;s++){const l=Zbe[s];l.instanceId=o,l.object=this,i.push(l)}Zbe.length=0}}setColorAt(e,i){return this.instanceColor===null&&(this.instanceColor=new f6(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,i){return i.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,i){const n=i.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mw(new Float32Array(r*this.count),r,this.count,gDe,lA));const o=this.morphTexture.source.data.data;let s=0;for(let g=0;g<n.length;g++)s+=n[g];const a=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return o[l]=a,o.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pH=new Pf,z1r=new vn(.5,.5),wbe=new Vt;class D4{constructor(e=new OB,i=new OB,n=new OB,r=new OB,o=new OB,s=new OB){this.planes=[e,i,n,r,o,s]}set(e,i,n,r,o,s){const a=this.planes;return a[0].copy(e),a[1].copy(i),a[2].copy(n),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){const i=this.planes;for(let n=0;n<6;n++)i[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,i=Ov,n=!1){const r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],g=o[3],u=o[4],c=o[5],d=o[6],I=o[7],h=o[8],m=o[9],p=o[10],f=o[11],C=o[12],A=o[13],b=o[14],v=o[15];if(r[0].setComponents(g-s,I-u,f-h,v-C).normalize(),r[1].setComponents(g+s,I+u,f+h,v+C).normalize(),r[2].setComponents(g+a,I+c,f+m,v+A).normalize(),r[3].setComponents(g-a,I-c,f-m,v-A).normalize(),n)r[4].setComponents(l,d,p,b).normalize(),r[5].setComponents(g-l,I-d,f-p,v-b).normalize();else if(r[4].setComponents(g-l,I-d,f-p,v-b).normalize(),i===Ov)r[5].setComponents(g+l,I+d,f+p,v+b).normalize();else if(i===V4)r[5].setComponents(l,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pH.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),pH.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pH)}intersectsSprite(e){pH.center.set(0,0,0);const i=z1r.distanceTo(e.center);return pH.radius=.7071067811865476+i,pH.applyMatrix4(e.matrixWorld),this.intersectsSphere(pH)}intersectsSphere(e){const i=this.planes,n=e.center,r=-e.radius;for(let o=0;o<6;o++)if(i[o].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const i=this.planes;for(let n=0;n<6;n++){const r=i[n];if(wbe.x=r.normal.x>0?e.max.x:e.min.x,wbe.y=r.normal.y>0?e.max.y:e.min.y,wbe.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wbe)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let n=0;n<6;n++)if(i[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ZUt=new Vs;class Sme{constructor(){this.coordinateSystem=Ov,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,n=this._frustums;for(let r=0;r<i.length;r++){const o=i[r];ZUt.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[r]===void 0&&(n[r]=new D4),n[r].setFromProjectionMatrix(ZUt,o.coordinateSystem,o.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)i[r]===void 0&&(i[r]=new D4),i[r].copy(n[r]);return this._count=e._count,this}clone(){return new Sme().copy(this)}}


class E1r{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,i,n,r){const o=this.pool,s=this.list;this.index>=o.length&&o.push({start:-1,count:-1,z:-1,index:-1});const a=o[this.index];s.push(a),this.index++,a.start=e,a.count=i,a.z=n,a.index=r}reset(){this.list.length=0,this.index=0}}const eb=new Vs,J1r=new eo(1,1,1),_1r=new D4,j1r=new Sme,Gbe=new qC,fH=new Pf,Mje=new Vt,wUt=new Vt,GUt=new Vt,O1r=new Vt,Wje=new E1r,fC=new gf,xbe=[];

class _zi extends gf{constructor(e,i,n=i*2,r){super(new Na,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=i,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const i=new Float32Array(e*e*4),n=new mw(i,e,e,ey,lA);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const i=new Uint32Array(e*e),n=new mw(i,e,e,Bme,Xw);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const i=new Float32Array(e*e*4).fill(1),n=new mw(i,e,e,ey,lA);n.colorSpace=hl.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){const i=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(const o in e.attributes){const s=e.getAttribute(o),{array:a,itemSize:l,normalized:g}=s,u=new a.constructor(n*l),c=new rd(u,l,g);i.setAttribute(o,c)}if(e.getIndex()!==null){const o=n>65535?new Uint32Array(r):new Uint16Array(r);i.setIndex(new rd(o,1))}this._geometryInitialized=!0}}_validateGeometry(e){const i=this.geometry;if(!!e.getIndex()!=!!i.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const n in i.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const r=e.getAttribute(n),o=i.getAttribute(n);if(r.itemSize!==o.itemSize||r.normalized!==o.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){const i=this._instanceInfo;if(e<0||e>=i.length||i[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){const i=this._geometryInfo;if(e<0||e>=i.length||i[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qC);const e=this.boundingBox,i=this._instanceInfo;e.makeEmpty();for(let n=0,r=i.length;n<r;n++){if(i[n].active===!1)continue;const o=i[n].geometryIndex;this.getMatrixAt(n,eb),this.getBoundingBoxAt(o,Gbe).applyMatrix4(eb),e.union(Gbe)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pf);const e=this.boundingSphere,i=this._instanceInfo;e.makeEmpty();for(let n=0,r=i.length;n<r;n++){if(i[n].active===!1)continue;const o=i[n].geometryIndex;this.getMatrixAt(n,eb),this.getBoundingSphereAt(o,fH).applyMatrix4(eb),e.union(fH)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:e};let r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Sje),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=n):(r=this._instanceInfo.length,this._instanceInfo.push(n));const o=this._matricesTexture;eb.identity().toArray(o.image.data,r*16),o.needsUpdate=!0;const s=this._colorsTexture;return s&&(J1r.toArray(s.image.data,r*4),s.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,i=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);const r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},o=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=i===-1?e.getAttribute("position").count:i;const s=e.getIndex();if(s!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?s.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Sje),l=this._availableGeometryIds.shift(),o[l]=r):(l=this._geometryCount,this._geometryCount++,o.push(r)),this.setGeometryAt(l,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,l}setGeometryAt(e,i){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(i);const n=this.geometry,r=n.getIndex()!==null,o=n.getIndex(),s=i.getIndex(),a=this._geometryInfo[e];if(r&&s.count>a.reservedIndexCount||i.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const l=a.vertexStart,g=a.reservedVertexCount;a.vertexCount=i.getAttribute("position").count;for(const u in n.attributes){const c=i.getAttribute(u),d=n.getAttribute(u);P1r(c,d,l);const I=c.itemSize;for(let h=c.count,m=g;h<m;h++){const p=l+h;for(let f=0;f<I;f++)d.setComponent(p,f,0)}d.needsUpdate=!0,d.addUpdateRange(l*I,g*I)}if(r){const u=a.indexStart,c=a.reservedIndexCount;a.indexCount=i.getIndex().count;for(let d=0;d<s.count;d++)o.setX(u+d,l+s.getX(d));for(let d=s.count,I=c;d<I;d++)o.setX(u+d,l);o.needsUpdate=!0,o.addUpdateRange(u,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,i.boundingBox!==null&&(a.boundingBox=i.boundingBox.clone()),a.boundingSphere=null,i.boundingSphere!==null&&(a.boundingSphere=i.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const i=this._geometryInfo;if(e>=i.length||i[e].active===!1)return this;const n=this._instanceInfo;for(let r=0,o=n.length;r<o;r++)n[r].active&&n[r].geometryIndex===e&&this.deleteInstance(r);return i[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,i=0;const n=this._geometryInfo,r=n.map((s,a)=>a).sort((s,a)=>n[s].vertexStart-n[a].vertexStart),o=this.geometry;for(let s=0,a=n.length;s<a;s++){const l=r[s],g=n[l];if(g.active!==!1){if(o.index!==null){if(g.indexStart!==i){const{indexStart:u,vertexStart:c,reservedIndexCount:d}=g,I=o.index,h=I.array,m=e-c;for(let p=u;p<u+d;p++)h[p]=h[p]+m;I.array.copyWithin(i,u,u+d),I.addUpdateRange(i,d),I.needsUpdate=!0,g.indexStart=i}i+=g.reservedIndexCount}if(g.vertexStart!==e){const{vertexStart:u,reservedVertexCount:c}=g,d=o.attributes;for(const I in d){const h=d[I],{array:m,itemSize:p}=h;m.copyWithin(e*p,u*p,(u+c)*p),h.addUpdateRange(e*p,c*p),h.needsUpdate=!0}g.vertexStart=e}e+=g.reservedVertexCount,g.start=o.index?g.indexStart:g.vertexStart}}return this._nextIndexStart=i,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,i){if(e>=this._geometryCount)return null;const n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){const o=new qC,s=n.index,a=n.attributes.position;for(let l=r.start,g=r.start+r.count;l<g;l++){let u=l;s&&(u=s.getX(u)),o.expandByPoint(Mje.fromBufferAttribute(a,u))}r.boundingBox=o}return i.copy(r.boundingBox),i}getBoundingSphereAt(e,i){if(e>=this._geometryCount)return null;const n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){const o=new Pf;this.getBoundingBoxAt(e,Gbe),Gbe.getCenter(o.center);const s=n.index,a=n.attributes.position;let l=0;for(let g=r.start,u=r.start+r.count;g<u;g++){let c=g;s&&(c=s.getX(c)),Mje.fromBufferAttribute(a,c),l=Math.max(l,o.center.distanceToSquared(Mje))}o.radius=Math.sqrt(l),r.boundingSphere=o}return i.copy(r.boundingSphere),i}setMatrixAt(e,i){this.validateInstanceId(e);const n=this._matricesTexture,r=this._matricesTexture.image.data;return i.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,i){return this.validateInstanceId(e),i.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,i){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),i.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,i){return this.validateInstanceId(e),this._colorsTexture===null?i.isVector4?i.set(1,1,1,1):i.setRGB(1,1,1):i.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,i){return this.validateInstanceId(e),this._instanceInfo[e].visible===i?this:(this._instanceInfo[e].visible=i,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,i){return this.validateInstanceId(e),this.validateGeometryId(i),this._instanceInfo[e].geometryIndex=i,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,i={}){this.validateGeometryId(e);const n=this._geometryInfo[e];return i.vertexStart=n.vertexStart,i.vertexCount=n.vertexCount,i.reservedVertexCount=n.reservedVertexCount,i.indexStart=n.indexStart,i.indexCount=n.indexCount,i.reservedIndexCount=n.reservedIndexCount,i.start=n.start,i.count=n.count,i}setInstanceCount(e){const i=this._availableInstanceIds,n=this._instanceInfo;for(i.sort(Sje);i[i.length-1]===n.length-1;)n.pop(),i.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const r=new Int32Array(e),o=new Int32Array(e);tB(this._multiDrawCounts,r),tB(this._multiDrawStarts,o),this._multiDrawCounts=r,this._multiDrawStarts=o;const s=new Int32Array(e),a=new Int32Array(e),l=new Int32Array(e);tB(this._mergedDrawCounts,s),tB(this._mergedDrawStarts,a),tB(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=s,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;const g=this._indirectTexture,u=this._matricesTexture,c=this._colorsTexture;g.dispose(),this._initIndirectTexture(),tB(g.image.data,this._indirectTexture.image.data),u.dispose(),this._initMatricesTexture(),tB(u.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),tB(c.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,i){const n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>i)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${i}. Cannot shrink further.`);const o=this.geometry;o.dispose(),this._maxVertexCount=e,this._maxIndexCount=i,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Na,this._initializeGeometry(o));const s=this.geometry;o.index&&tB(o.index.array,s.index.array);for(const a in o.attributes)tB(o.attributes[a].array,s.attributes[a].array);this._visibilityChanged=!0}raycast(e,i){const n=this._instanceInfo,r=this._geometryInfo,o=this.matrixWorld,s=this.geometry;fC.material=this.material,fC.geometry.index=s.index,fC.geometry.attributes=s.attributes,fC.geometry.boundingBox===null&&(fC.geometry.boundingBox=new qC),fC.geometry.boundingSphere===null&&(fC.geometry.boundingSphere=new Pf);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;const g=n[a].geometryIndex,u=r[g];fC.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,fC.matrixWorld).premultiply(o),this.getBoundingBoxAt(g,fC.geometry.boundingBox),this.getBoundingSphereAt(g,fC.geometry.boundingSphere),fC.raycast(e,xbe);for(let c=0,d=xbe.length;c<d;c++){const I=xbe[c];I.object=this,I.batchId=a,i.push(I)}xbe.length=0}fC.material=null,fC.geometry.index=null,fC.geometry.attributes={},fC.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(i=>({...i,boundingBox:i.boundingBox!==null?i.boundingBox.clone():null,boundingSphere:i.boundingSphere!==null?i.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(i=>({...i})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,i,n,r="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const o=i.getIndex();let s=o===null?1:o.array.BYTES_PER_ELEMENT,a=1;n.wireframe&&(a=2,s=i.attributes.position.count>65535?4:2);const l=this._instanceInfo,g=this._multiDrawStarts,u=this._multiDrawCounts,c=this._mergedDrawStarts,d=this._mergedDrawCounts,I=this._mergedDrawInstanceCounts,h=this._geometryInfo,m=this.perObjectFrustumCulled,p=this._indirectTexture,f=p.image.data,C=e.isArrayCamera?j1r:_1r;m&&(e.isArrayCamera?C.setFromArrayCamera(e):(eb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),C.setFromProjectionMatrix(eb,e.coordinateSystem,e.reversedDepth)));let A=0,b=0;if(this.sortObjects){eb.copy(this.matrixWorld).invert(),wUt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(eb),GUt.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(eb);for(let w=0,x=l.length;w<x;w++)if(l[w].visible&&l[w].active){const N=l[w].geometryIndex;this.getMatrixAt(w,eb),this.getBoundingSphereAt(N,fH).applyMatrix4(eb);let S=!1;if(m&&(S=!C.intersectsSphere(fH)),!S){const M=h[N],R=O1r.subVectors(fH.center,wUt).dot(GUt);Wje.push(M.start,M.count,R,w)}}const v=Wje.list,G=this.customSort;G===null?v.sort(n.transparent?L1r:K1r):G.call(this,v,e);for(let w=0,x=v.length;w<x;w++){const N=v[w],S=N.start*s*a,M=N.count*a;r==="merged"?b>0&&c[b-1]===S&&d[b-1]===M?I[b-1]++:(c[b]=S,d[b]=M,I[b]=1,b++):(g[A]=S,u[A]=M),f[A]=N.index,A++}Wje.reset()}else for(let v=0,G=l.length;v<G;v++)if(l[v].visible&&l[v].active){const w=l[v].geometryIndex;let x=!1;if(m&&(this.getMatrixAt(v,eb),this.getBoundingSphereAt(w,fH).applyMatrix4(eb),x=!C.intersectsSphere(fH)),!x){const N=h[w],S=N.start*s*a,M=N.count*a;r==="merged"?b>0&&c[b-1]===S&&d[b-1]===M?I[b-1]++:(c[b]=S,d[b]=M,I[b]=1,b++):(g[A]=S,u[A]=M),f[A]=v,A++}}p.needsUpdate=!0,this._multiDrawCount=A,this._mergedDrawCount=b,this._multiDrawBytesPerElement=s,this._visibilityChanged=!1}onBeforeRender(e,i,n,r,o){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,o)}onBeforeShadow(e,i,n,r,o,s){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,o,s)}}class RA extends iC{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new eo(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const gRe=new Vt,uRe=new Vt,xUt=new Vs,Vte=new VE,Nbe=new Pf,Rje=new Vt,NUt=new Vt;let fD=class extends ng{constructor(e=new Na,i=new RA){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,n=[0];for(let r=1,o=i.count;r<o;r++)gRe.fromBufferAttribute(i,r-1),uRe.fromBufferAttribute(i,r),n[r]=n[r-1],n[r]+=gRe.distanceTo(uRe);e.setAttribute("lineDistance",new ao(n,1))}else Nr("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const n=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nbe.copy(n.boundingSphere),Nbe.applyMatrix4(r),Nbe.radius+=o,e.ray.intersectsSphere(Nbe)===!1)return;xUt.copy(r).invert(),Vte.copy(e.ray).applyMatrix4(xUt);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,g=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const I=Math.max(0,s.start),h=Math.min(u.count,s.start+s.count);for(let m=I,p=h-1;m<p;m+=g){const f=u.getX(m),C=u.getX(m+1),A=Bbe(this,e,Vte,l,f,C,m);A&&i.push(A)}if(this.isLineLoop){const m=u.getX(h-1),p=u.getX(I),f=Bbe(this,e,Vte,l,m,p,h-1);f&&i.push(f)}}else{const I=Math.max(0,s.start),h=Math.min(d.count,s.start+s.count);for(let m=I,p=h-1;m<p;m+=g){const f=Bbe(this,e,Vte,l,m,m+1,m);f&&i.push(f)}if(this.isLineLoop){const m=Bbe(this,e,Vte,l,h-1,I,h-1);m&&i.push(m)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,n=Object.keys(i);if(n.length>0){const r=i[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};
const BUt=new Vt,SUt=new Vt;class tW extends fD{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,n=[];for(let r=0,o=i.count;r<o;r+=2)BUt.fromBufferAttribute(i,r),SUt.fromBufferAttribute(i,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+BUt.distanceTo(SUt);e.setAttribute("lineDistance",new ao(n,1))}else Nr("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jzi extends fD{constructor(e,i){super(e,i),this.isLineLoop=!0,this.type="LineLoop"}}class Kvt extends iC{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new eo(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const MUt=new Vs,Sat=new VE,Sbe=new Pf,Mbe=new Vt;class Ozi extends ng{constructor(e=new Na,i=new Kvt){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const n=this.geometry,r=this.matrixWorld,o=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sbe.copy(n.boundingSphere),Sbe.applyMatrix4(r),Sbe.radius+=o,e.ray.intersectsSphere(Sbe)===!1)return;MUt.copy(r).invert(),Sat.copy(e.ray).applyMatrix4(MUt);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,g=n.index,c=n.attributes.position;if(g!==null){const d=Math.max(0,s.start),I=Math.min(g.count,s.start+s.count);for(let h=d,m=I;h<m;h++){const p=g.getX(h);Mbe.fromBufferAttribute(c,p),WUt(Mbe,p,l,r,e,i,this)}}else{const d=Math.max(0,s.start),I=Math.min(c.count,s.start+s.count);for(let h=d,m=I;h<m;h++)Mbe.fromBufferAttribute(c,h),WUt(Mbe,h,l,r,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,n=Object.keys(i);if(n.length>0){const r=i[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}
class Pzi extends fI{constructor(e,i,n,r,o=dI,s=dI,a,l,g){super(e,i,n,r,o,s,a,l,g),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const u=this;function c(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(c)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(c))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class U1r extends Pzi{constructor(e,i,n,r,o,s,a,l){super({},e,i,n,r,o,s,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}}class Q1r extends fI{constructor(e,i){super({width:e,height:i}),this.isFramebufferTexture=!0,this.magFilter=Gh,this.minFilter=Gh,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new XS(Object.assign({},e.image)),this}}class vDe extends fI{constructor(e=[],i,n,r,o,s,a,l,g,u,c,d){super(null,s,a,l,g,u,r,o,c,d),this.isCompressedTexture=!0,this.image={width:i,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class $1r extends vDe{constructor(e,i,n,r,o,s){super(e,i,n,o,s),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=qb,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class q1r extends vDe{constructor(e,i,n){super(void 0,e[0].width,e[0].height,i,n,Xk),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}}class Mme extends fI{constructor(e=[],i=Xk,n,r,o,s,a,l,g,u){super(e,i,n,r,o,s,a,l,g,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class exr extends fI{constructor(e,i,n,r,o,s,a,l,g){super(e,i,n,r,o,s,a,l,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class txr extends fI{constructor(e,i,n,r,o,s,a,l,g){super(e,i,n,r,o,s,a,l,g),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;const u=e?e.parentNode:null;u!==null&&"requestPaint"in u&&(u.onpaint=()=>{this.needsUpdate=!0},u.requestPaint())}dispose(){const e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}}class X4 extends fI{constructor(e,i,n=Xw,r,o,s,a=Gh,l=Gh,g,u=Hk,c=1){if(u!==Hk&&u!==dR)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:i,depth:c};super(d,r,o,s,a,l,u,n,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new XS(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class Lvt extends X4{constructor(e,i=Xw,n=Xk,r,o,s=Gh,a=Gh,l,g=Hk){const u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,i,n,r,o,s,a,l,g),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Evt extends fI{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zk extends Na{constructor(e=1,i=1,n=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:n,widthSegments:r,heightSegments:o,depthSegments:s};const a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);const l=[],g=[],u=[],c=[];let d=0,I=0;h("z","y","x",-1,-1,n,i,e,s,o,0),h("z","y","x",1,-1,n,i,-e,s,o,1),h("x","z","y",1,1,e,n,i,r,s,2),h("x","z","y",1,-1,e,n,-i,r,s,3),h("x","y","z",1,-1,e,i,n,r,o,4),h("x","y","z",-1,-1,e,i,-n,r,o,5),this.setIndex(l),this.setAttribute("position",new ao(g,3)),this.setAttribute("normal",new ao(u,3)),this.setAttribute("uv",new ao(c,2));function h(m,p,f,C,A,b,v,G,w,x,N){const S=b/w,M=v/x,R=b/2,Y=v/2,k=G/2,X=w+1,T=x+1;let V=0,K=0;const J=new Vt;for(let q=0;q<T;q++){const P=q*M-Y;for(let L=0;L<X;L++){const j=L*S-R;J[m]=j*C,J[p]=P*A,J[f]=k,g.push(J.x,J.y,J.z),J[m]=0,J[p]=0,J[f]=G>0?1:-1,u.push(J.x,J.y,J.z),c.push(L/w),c.push(1-q/x),V+=1}}for(let q=0;q<x;q++)for(let P=0;P<w;P++){const L=d+P+X*q,j=d+P+X*(q+1),O=d+(P+1)+X*(q+1),Q=d+(P+1)+X*q;l.push(L,j,Q),l.push(j,O,Q),K+=6}a.addGroup(I,K,N),I+=K,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zk(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ZDe extends Na{constructor(e=1,i=1,n=4,r=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:n,radialSegments:r,heightSegments:o},i=Math.max(0,i),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),o=Math.max(1,Math.floor(o));const s=[],a=[],l=[],g=[],u=i/2,c=Math.PI/2*e,d=i,I=2*c+d,h=n*2+o,m=r+1,p=new Vt,f=new Vt;for(let C=0;C<=h;C++){let A=0,b=0,v=0,G=0;if(C<=n){const N=C/n,S=N*Math.PI/2;b=-u-e*Math.cos(S),v=e*Math.sin(S),G=-e*Math.cos(S),A=N*c}else if(C<=n+o){const N=(C-n)/o;b=-u+N*i,v=e,G=0,A=c+N*d}else{const N=(C-n-o)/n,S=N*Math.PI/2;b=u+e*Math.sin(S),v=e*Math.cos(S),G=e*Math.sin(S),A=c+d+N*c}const w=Math.max(0,Math.min(1,A/I));let x=0;C===0?x=.5/r:C===h&&(x=-.5/r);for(let N=0;N<=r;N++){const S=N/r,M=S*Math.PI*2,R=Math.sin(M),Y=Math.cos(M);f.x=-v*Y,f.y=b,f.z=v*R,a.push(f.x,f.y,f.z),p.set(-v*Y,G,v*R),p.normalize(),l.push(p.x,p.y,p.z),g.push(S+x,w)}if(C>0){const N=(C-1)*m;for(let S=0;S<r;S++){const M=N+S,R=N+S+1,Y=C*m+S,k=C*m+S+1;s.push(M,R,Y),s.push(R,k,Y)}}}this.setIndex(s),this.setAttribute("position",new ao(a,3)),this.setAttribute("normal",new ao(l,3)),this.setAttribute("uv",new ao(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ZDe(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class wDe extends Na{constructor(e=1,i=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:n,thetaLength:r},i=Math.max(3,i);const o=[],s=[],a=[],l=[],g=new Vt,u=new vn;s.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let c=0,d=3;c<=i;c++,d+=3){const I=n+c/i*r;g.x=e*Math.cos(I),g.y=e*Math.sin(I),s.push(g.x,g.y,g.z),a.push(0,0,1),u.x=(s[d]/e+1)/2,u.y=(s[d+1]/e+1)/2,l.push(u.x,u.y)}for(let c=1;c<=i;c++)o.push(c,c+1,0);this.setIndex(o),this.setAttribute("position",new ao(s,3)),this.setAttribute("normal",new ao(a,3)),this.setAttribute("uv",new ao(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wDe(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class J$ extends Na{constructor(e=1,i=1,n=1,r=32,o=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:n,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:l};const g=this;r=Math.floor(r),o=Math.floor(o);const u=[],c=[],d=[],I=[];let h=0;const m=[],p=n/2;let f=0;C(),s===!1&&(e>0&&A(!0),i>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new ao(c,3)),this.setAttribute("normal",new ao(d,3)),this.setAttribute("uv",new ao(I,2));function C(){const b=new Vt,v=new Vt;let G=0;const w=(i-e)/n;for(let x=0;x<=o;x++){const N=[],S=x/o,M=S*(i-e)+e;for(let R=0;R<=r;R++){const Y=R/r,k=Y*l+a,X=Math.sin(k),T=Math.cos(k);v.x=M*X,v.y=-S*n+p,v.z=M*T,c.push(v.x,v.y,v.z),b.set(X,w,T).normalize(),d.push(b.x,b.y,b.z),I.push(Y,1-S),N.push(h++)}m.push(N)}for(let x=0;x<r;x++)for(let N=0;N<o;N++){const S=m[N][x],M=m[N+1][x],R=m[N+1][x+1],Y=m[N][x+1];(e>0||N!==0)&&(u.push(S,M,Y),G+=3),(i>0||N!==o-1)&&(u.push(M,R,Y),G+=3)}g.addGroup(f,G,0),f+=G}function A(b){const v=h,G=new vn,w=new Vt;let x=0;const N=b===!0?e:i,S=b===!0?1:-1;for(let R=1;R<=r;R++)c.push(0,p*S,0),d.push(0,S,0),I.push(.5,.5),h++;const M=h;for(let R=0;R<=r;R++){const k=R/r*l+a,X=Math.cos(k),T=Math.sin(k);w.x=N*T,w.y=p*S,w.z=N*X,c.push(w.x,w.y,w.z),d.push(0,S,0),G.x=X*.5+.5,G.y=T*.5*S+.5,I.push(G.x,G.y),h++}for(let R=0;R<r;R++){const Y=v+R,k=M+R;b===!0?u.push(k,k+1,Y):u.push(k+1,k,Y),x+=3}g.addGroup(f,x,b===!0?1:2),f+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new J$(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wme extends J${constructor(e=1,i=1,n=32,r=1,o=!1,s=0,a=Math.PI*2){super(0,e,i,n,r,o,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:s,thetaLength:a}}static fromJSON(e){return new Wme(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lX extends Na{constructor(e=[],i=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:n,detail:r};const o=[],s=[];a(r),g(n),u(),this.setAttribute("position",new ao(o,3)),this.setAttribute("normal",new ao(o.slice(),3)),this.setAttribute("uv",new ao(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(C){const A=new Vt,b=new Vt,v=new Vt;for(let G=0;G<i.length;G+=3)I(i[G+0],A),I(i[G+1],b),I(i[G+2],v),l(A,b,v,C)}function l(C,A,b,v){const G=v+1,w=[];for(let x=0;x<=G;x++){w[x]=[];const N=C.clone().lerp(b,x/G),S=A.clone().lerp(b,x/G),M=G-x;for(let R=0;R<=M;R++)R===0&&x===G?w[x][R]=N:w[x][R]=N.clone().lerp(S,R/M)}for(let x=0;x<G;x++)for(let N=0;N<2*(G-x)-1;N++){const S=Math.floor(N/2);N%2===0?(d(w[x][S+1]),d(w[x+1][S]),d(w[x][S])):(d(w[x][S+1]),d(w[x+1][S+1]),d(w[x+1][S]))}}function g(C){const A=new Vt;for(let b=0;b<o.length;b+=3)A.x=o[b+0],A.y=o[b+1],A.z=o[b+2],A.normalize().multiplyScalar(C),o[b+0]=A.x,o[b+1]=A.y,o[b+2]=A.z}function u(){const C=new Vt;for(let A=0;A<o.length;A+=3){C.x=o[A+0],C.y=o[A+1],C.z=o[A+2];const b=p(C)/2/Math.PI+.5,v=f(C)/Math.PI+.5;s.push(b,1-v)}h(),c()}function c(){for(let C=0;C<s.length;C+=6){const A=s[C+0],b=s[C+2],v=s[C+4],G=Math.max(A,b,v),w=Math.min(A,b,v);G>.9&&w<.1&&(A<.2&&(s[C+0]+=1),b<.2&&(s[C+2]+=1),v<.2&&(s[C+4]+=1))}}function d(C){o.push(C.x,C.y,C.z)}function I(C,A){const b=C*3;A.x=e[b+0],A.y=e[b+1],A.z=e[b+2]}function h(){const C=new Vt,A=new Vt,b=new Vt,v=new Vt,G=new vn,w=new vn,x=new vn;for(let N=0,S=0;N<o.length;N+=9,S+=6){C.set(o[N+0],o[N+1],o[N+2]),A.set(o[N+3],o[N+4],o[N+5]),b.set(o[N+6],o[N+7],o[N+8]),G.set(s[S+0],s[S+1]),w.set(s[S+2],s[S+3]),x.set(s[S+4],s[S+5]),v.copy(C).add(A).add(b).divideScalar(3);const M=p(v);m(G,S+0,C,M),m(w,S+2,A,M),m(x,S+4,b,M)}}function m(C,A,b,v){v<0&&C.x===1&&(s[A]=C.x-1),b.x===0&&b.z===0&&(s[A]=v/2/Math.PI+.5)}function p(C){return Math.atan2(C.z,-C.x)}function f(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lX(e.vertices,e.indices,e.radius,e.detail)}}class GDe extends lX{constructor(e=1,i=0){const n=(1+Math.sqrt(5))/2,r=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,s,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new GDe(e.radius,e.detail)}}const Wbe=new Vt,Rbe=new Vt,kje=new Vt,kbe=new Eb;class Uzi extends Na{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const r=Math.pow(10,4),o=Math.cos(JK*i),s=e.getIndex(),a=e.getAttribute("position"),l=s?s.count:a.count,g=[0,0,0],u=["a","b","c"],c=new Array(3),d=new Map,I=[];for(let h=0;h<l;h+=3){s?(g[0]=s.getX(h),g[1]=s.getX(h+1),g[2]=s.getX(h+2)):(g[0]=h,g[1]=h+1,g[2]=h+2);const{a:m,b:p,c:f}=kbe;if(m.fromBufferAttribute(a,g[0]),p.fromBufferAttribute(a,g[1]),f.fromBufferAttribute(a,g[2]),kbe.getNormal(kje),c[0]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,c[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,c[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let C=0;C<3;C++){const A=(C+1)%3,b=c[C],v=c[A],G=kbe[u[C]],w=kbe[u[A]],x=`${b}_${v}`,N=`${v}_${b}`,S=d.get(N);S?(kje.dot(S.normal)<=o&&(I.push(G.x,G.y,G.z),I.push(w.x,w.y,w.z)),d.set(N,null)):d.has(x)||d.set(x,{index0:g[C],index1:g[A],normal:kje.clone()})}}for(const h of d.values())if(h){const{index0:m,index1:p}=h;Wbe.fromBufferAttribute(a,m),Rbe.fromBufferAttribute(a,p),I.push(Wbe.x,Wbe.y,Wbe.z),I.push(Rbe.x,Rbe.y,Rbe.z)}this.setAttribute("position",new ao(I,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class bN{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Nr("Curve: .getPoint() not implemented.")}getPointAt(e,i){const n=this.getUtoTmapping(e);return this.getPoint(n,i)}getPoints(e=5){const i=[];for(let n=0;n<=e;n++)i.push(this.getPoint(n/e));return i}getSpacedPoints(e=5){const i=[];for(let n=0;n<=e;n++)i.push(this.getPointAt(n/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let n,r=this.getPoint(0),o=0;i.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),o+=n.distanceTo(r),i.push(o),r=n;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const n=this.getLengths();let r=0;const o=n.length;let s;i?s=i:s=e*n[o-1];let a=0,l=o-1,g;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),g=n[r]-s,g<0)a=r+1;else if(g>0)l=r-1;else{l=r;break}if(r=l,n[r]===s)return r/(o-1);const u=n[r],d=n[r+1]-u,I=(s-u)/d;return(r+I)/(o-1)}getTangent(e,i){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);const s=this.getPoint(r),a=this.getPoint(o),l=i||(s.isVector2?new vn:new Vt);return l.copy(a).sub(s).normalize(),l}getTangentAt(e,i){const n=this.getUtoTmapping(e);return this.getTangent(n,i)}computeFrenetFrames(e,i=!1){const n=new Vt,r=[],o=[],s=[],a=new Vt,l=new Vs;for(let I=0;I<=e;I++){const h=I/e;r[I]=this.getTangentAt(h,new Vt)}o[0]=new Vt,s[0]=new Vt;let g=Number.MAX_VALUE;const u=Math.abs(r[0].x),c=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=g&&(g=u,n.set(1,0,0)),c<=g&&(g=c,n.set(0,1,0)),d<=g&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),o[0].crossVectors(r[0],a),s[0].crossVectors(r[0],o[0]);for(let I=1;I<=e;I++){if(o[I]=o[I-1].clone(),s[I]=s[I-1].clone(),a.crossVectors(r[I-1],r[I]),a.length()>Number.EPSILON){a.normalize();const h=Math.acos(Zs(r[I-1].dot(r[I]),-1,1));o[I].applyMatrix4(l.makeRotationAxis(a,h))}s[I].crossVectors(r[I],o[I])}if(i===!0){let I=Math.acos(Zs(o[0].dot(o[e]),-1,1));I/=e,r[0].dot(a.crossVectors(o[0],o[e]))>0&&(I=-I);for(let h=1;h<=e;h++)o[h].applyMatrix4(l.makeRotationAxis(r[h],I*h)),s[h].crossVectors(r[h],o[h])}return{tangents:r,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class xDe extends bN{constructor(e=0,i=0,n=1,r=1,o=0,s=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=n,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=l}getPoint(e,i=new vn){const n=i,r=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(s?o=0:o=r),this.aClockwise===!0&&!s&&(o===r?o=-r:o=o-r);const a=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(a),g=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=l-this.aX,I=g-this.aY;l=d*u-I*c+this.aX,g=d*c+I*u+this.aY}return n.set(l,g)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Qzi extends xDe{constructor(e,i,n,r,o,s){super(e,i,n,n,r,o,s),this.isArcCurve=!0,this.type="ArcCurve"}}
const RUt=new Vt,kUt=new Vt,Yje=new Jvt,Vje=new Jvt,Fje=new Jvt;class $zi extends bN{constructor(e=[],i=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=n,this.tension=r}getPoint(e,i=new Vt){const n=i,r=this.points,o=r.length,s=(o-(this.closed?0:1))*e;let a=Math.floor(s),l=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let g,u;this.closed||a>0?g=r[(a-1)%o]:(kUt.subVectors(r[0],r[1]).add(r[0]),g=kUt);const c=r[a%o],d=r[(a+1)%o];if(this.closed||a+2<o?u=r[(a+2)%o]:(RUt.subVectors(r[o-1],r[o-2]).add(r[o-1]),u=RUt),this.curveType==="centripetal"||this.curveType==="chordal"){const I=this.curveType==="chordal"?.5:.25;let h=Math.pow(g.distanceToSquared(c),I),m=Math.pow(c.distanceToSquared(d),I),p=Math.pow(d.distanceToSquared(u),I);m<1e-4&&(m=1),h<1e-4&&(h=m),p<1e-4&&(p=m),Yje.initNonuniformCatmullRom(g.x,c.x,d.x,u.x,h,m,p),Vje.initNonuniformCatmullRom(g.y,c.y,d.y,u.y,h,m,p),Fje.initNonuniformCatmullRom(g.z,c.z,d.z,u.z,h,m,p)}else this.curveType==="catmullrom"&&(Yje.initCatmullRom(g.x,c.x,d.x,u.x,this.tension),Vje.initCatmullRom(g.y,c.y,d.y,u.y,this.tension),Fje.initCatmullRom(g.z,c.z,d.z,u.z,this.tension));return n.set(Yje.calc(l),Vje.calc(l),Fje.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let i=0,n=e.points.length;i<n;i++){const r=e.points[i];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,n=this.points.length;i<n;i++){const r=this.points[i];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,n=e.points.length;i<n;i++){const r=e.points[i];this.points.push(new Vt().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}









class _vt extends bN{constructor(e=new vn,i=new vn,n=new vn,r=new vn){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=n,this.v3=r}getPoint(e,i=new vn){const n=i,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return n.set(hae(e,r.x,o.x,s.x,a.x),hae(e,r.y,o.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qzi extends bN{constructor(e=new Vt,i=new Vt,n=new Vt,r=new Vt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=n,this.v3=r}getPoint(e,i=new Vt){const n=i,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return n.set(hae(e,r.x,o.x,s.x,a.x),hae(e,r.y,o.y,s.y,a.y),hae(e,r.z,o.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jvt extends bN{constructor(e=new vn,i=new vn){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new vn){const n=i;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new vn){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eKi extends bN{constructor(e=new Vt,i=new Vt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new Vt){const n=i;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new Vt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ovt extends bN{constructor(e=new vn,i=new vn,n=new vn){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=n}getPoint(e,i=new vn){const n=i,r=this.v0,o=this.v1,s=this.v2;return n.set(Iae(e,r.x,o.x,s.x),Iae(e,r.y,o.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pvt extends bN{constructor(e=new Vt,i=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=n}getPoint(e,i=new Vt){const n=i,r=this.v0,o=this.v1,s=this.v2;return n.set(Iae(e,r.x,o.x,s.x),Iae(e,r.y,o.y,s.y),Iae(e,r.z,o.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uvt extends bN{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new vn){const n=i,r=this.points,o=(r.length-1)*e,s=Math.floor(o),a=o-s,l=r[s===0?s:s-1],g=r[s],u=r[s>r.length-2?r.length-1:s+1],c=r[s>r.length-3?r.length-1:s+2];return n.set(YUt(a,l.x,g.x,u.x,c.x),YUt(a,l.y,g.y,u.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let i=0,n=e.points.length;i<n;i++){const r=e.points[i];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,n=this.points.length;i<n;i++){const r=this.points[i];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,n=e.points.length;i<n;i++){const r=e.points[i];this.points.push(new vn().fromArray(r))}return this}}var cRe=Object.freeze({__proto__:null,ArcCurve:Qzi,CatmullRomCurve3:$zi,CubicBezierCurve:_vt,CubicBezierCurve3:qzi,EllipseCurve:xDe,LineCurve:jvt,LineCurve3:eKi,QuadraticBezierCurve:Ovt,QuadraticBezierCurve3:Pvt,SplineCurve:Uvt});class tKi extends bN{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(i)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cRe[n](i,e))}return this}getPoint(e,i){const n=e*this.getLength(),r=this.getCurveLengths();let o=0;for(;o<r.length;){if(r[o]>=n){const s=r[o]-n,a=this.curves[o],l=a.getLength(),g=l===0?0:1-s/l;return a.getPointAt(g,i)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let i=0;for(let n=0,r=this.curves.length;n<r;n++)i+=this.curves[n].getLength(),e.push(i);return this.cacheLengths=e,e}getSpacedPoints(e=40){const i=[];for(let n=0;n<=e;n++)i.push(this.getPoint(n/e));return this.autoClose&&i.push(i[0]),i}getPoints(e=12){const i=[];let n;for(let r=0,o=this.curves;r<o.length;r++){const s=o[r],a=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(a);for(let g=0;g<l.length;g++){const u=l[g];n&&n.equals(u)||(i.push(u),n=u)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(e){super.copy(e),this.curves=[];for(let i=0,n=e.curves.length;i<n;i++){const r=e.curves[i];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let i=0,n=this.curves.length;i<n;i++){const r=this.curves[i];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let i=0,n=e.curves.length;i<n;i++){const r=e.curves[i];this.curves.push(new cRe[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class mde extends tKi{constructor(e){super(),this.type="Path",this.currentPoint=new vn,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let i=1,n=e.length;i<n;i++)this.lineTo(e[i].x,e[i].y);return this}moveTo(e,i){return this.currentPoint.set(e,i),this}lineTo(e,i){const n=new jvt(this.currentPoint.clone(),new vn(e,i));return this.curves.push(n),this.currentPoint.set(e,i),this}quadraticCurveTo(e,i,n,r){const o=new Ovt(this.currentPoint.clone(),new vn(e,i),new vn(n,r));return this.curves.push(o),this.currentPoint.set(n,r),this}bezierCurveTo(e,i,n,r,o,s){const a=new _vt(this.currentPoint.clone(),new vn(e,i),new vn(n,r),new vn(o,s));return this.curves.push(a),this.currentPoint.set(o,s),this}splineThru(e){const i=[this.currentPoint.clone()].concat(e),n=new Uvt(i);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,i,n,r,o,s){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,i+l,n,r,o,s),this}absarc(e,i,n,r,o,s){return this.absellipse(e,i,n,n,r,o,s),this}ellipse(e,i,n,r,o,s,a,l){const g=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+g,i+u,n,r,o,s,a,l),this}absellipse(e,i,n,r,o,s,a,l){const g=new xDe(e,i,n,r,o,s,a,l);if(this.curves.length>0){const c=g.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(g);const u=g.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _$ extends mde{constructor(e){super(e),this.uuid=Ow(),this.type="Shape",this.holes=[]}getPointsHoles(e){const i=[];for(let n=0,r=this.holes.length;n<r;n++)i[n]=this.holes[n].getPoints(e);return i}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let i=0,n=e.holes.length;i<n;i++){const r=e.holes[i];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let i=0,n=this.holes.length;i<n;i++){const r=this.holes[i];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let i=0,n=e.holes.length;i<n;i++){const r=e.holes[i];this.holes.push(new mde().fromJSON(r))}return this}}
































class xxr{static triangulate(e,i,n=2){return gxr(e,i,n)}}class q1{static area(e){const i=e.length;let n=0;for(let r=i-1,o=0;o<i;r=o++)n+=e[r].x*e[o].y-e[o].x*e[r].y;return n*.5}static isClockWise(e){return q1.area(e)<0}static triangulateShape(e,i){const n=[],r=[],o=[];FUt(e),DUt(n,e);let s=e.length;i.forEach(FUt);for(let l=0;l<i.length;l++)r.push(s),s+=i[l].length,DUt(n,i[l]);const a=xxr.triangulate(n,r);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}

class Rme extends Na{constructor(e=new _$([new vn(.5,.5),new vn(-.5,.5),new vn(-.5,-.5),new vn(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:i},e=Array.isArray(e)?e:[e];const n=this,r=[],o=[];for(let a=0,l=e.length;a<l;a++){const g=e[a];s(g)}this.setAttribute("position",new ao(r,3)),this.setAttribute("uv",new ao(o,2)),this.computeVertexNormals();function s(a){const l=[],g=i.curveSegments!==void 0?i.curveSegments:12,u=i.steps!==void 0?i.steps:1,c=i.depth!==void 0?i.depth:1;let d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,I=i.bevelThickness!==void 0?i.bevelThickness:.2,h=i.bevelSize!==void 0?i.bevelSize:I-.1,m=i.bevelOffset!==void 0?i.bevelOffset:0,p=i.bevelSegments!==void 0?i.bevelSegments:3;const f=i.extrudePath,C=i.UVGenerator!==void 0?i.UVGenerator:Nxr;let A,b=!1,v,G,w,x;if(f){A=f.getSpacedPoints(u),b=!0,d=!1;const de=f.isCatmullRomCurve3?f.closed:!1;v=f.computeFrenetFrames(u,de),G=new Vt,w=new Vt,x=new Vt}d||(p=0,I=0,h=0,m=0);const N=a.extractPoints(g);let S=N.shape;const M=N.holes;if(!q1.isClockWise(S)){S=S.reverse();for(let de=0,Ie=M.length;de<Ie;de++){const Ce=M[de];q1.isClockWise(Ce)&&(M[de]=Ce.reverse())}}function Y(de){const Ce=10000000000000001e-36;let we=de[0];for(let xe=1;xe<=de.length;xe++){const Fe=xe%de.length,Je=de[Fe],tt=Je.x-we.x,$e=Je.y-we.y,ut=tt*tt+$e*$e,ve=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(we.x),Math.abs(we.y)),je=Ce*ve*ve;if(ut<=je){de.splice(Fe,1),xe--;continue}we=Je}}Y(S),M.forEach(Y);const k=M.length,X=S;for(let de=0;de<k;de++){const Ie=M[de];S=S.concat(Ie)}function T(de,Ie,Ce){return Ie||Bo("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(Ie,Ce)}const V=S.length;function K(de,Ie,Ce){let we,xe,Fe;const Je=de.x-Ie.x,tt=de.y-Ie.y,$e=Ce.x-de.x,ut=Ce.y-de.y,ve=Je*Je+tt*tt,je=Je*ut-tt*$e;if(Math.abs(je)>Number.EPSILON){const qe=Math.sqrt(ve),ht=Math.sqrt($e*$e+ut*ut),xt=Ie.x-tt/qe,Ft=Ie.y+Je/qe,zt=Ce.x-ut/ht,st=Ce.y+$e/ht,Ye=((zt-xt)*ut-(st-Ft)*$e)/(Je*ut-tt*$e);we=xt+Je*Ye-de.x,xe=Ft+tt*Ye-de.y;const Ve=we*we+xe*xe;if(Ve<=2)return new vn(we,xe);Fe=Math.sqrt(Ve/2)}else{let qe=!1;Je>Number.EPSILON?$e>Number.EPSILON&&(qe=!0):Je<-Number.EPSILON?$e<-Number.EPSILON&&(qe=!0):Math.sign(tt)===Math.sign(ut)&&(qe=!0),qe?(we=-tt,xe=Je,Fe=Math.sqrt(ve)):(we=Je,xe=tt,Fe=Math.sqrt(ve/2))}return new vn(we/Fe,xe/Fe)}const J=[];for(let de=0,Ie=X.length,Ce=Ie-1,we=de+1;de<Ie;de++,Ce++,we++)Ce===Ie&&(Ce=0),we===Ie&&(we=0),J[de]=K(X[de],X[Ce],X[we]);const q=[];let P,L=J.concat();for(let de=0,Ie=k;de<Ie;de++){const Ce=M[de];P=[];for(let we=0,xe=Ce.length,Fe=xe-1,Je=we+1;we<xe;we++,Fe++,Je++)Fe===xe&&(Fe=0),Je===xe&&(Je=0),P[we]=K(Ce[we],Ce[Fe],Ce[Je]);q.push(P),L=L.concat(P)}let j;if(p===0)j=q1.triangulateShape(X,M);else{const de=[],Ie=[];for(let Ce=0;Ce<p;Ce++){const we=Ce/p,xe=I*Math.cos(we*Math.PI/2),Fe=h*Math.sin(we*Math.PI/2)+m;for(let Je=0,tt=X.length;Je<tt;Je++){const $e=T(X[Je],J[Je],Fe);te($e.x,$e.y,-xe),we===0&&de.push($e)}for(let Je=0,tt=k;Je<tt;Je++){const $e=M[Je];P=q[Je];const ut=[];for(let ve=0,je=$e.length;ve<je;ve++){const qe=T($e[ve],P[ve],Fe);te(qe.x,qe.y,-xe),we===0&&ut.push(qe)}we===0&&Ie.push(ut)}}j=q1.triangulateShape(de,Ie)}const O=j.length,Q=h+m;for(let de=0;de<V;de++){const Ie=d?T(S[de],L[de],Q):S[de];b?(w.copy(v.normals[0]).multiplyScalar(Ie.x),G.copy(v.binormals[0]).multiplyScalar(Ie.y),x.copy(A[0]).add(w).add(G),te(x.x,x.y,x.z)):te(Ie.x,Ie.y,0)}for(let de=1;de<=u;de++)for(let Ie=0;Ie<V;Ie++){const Ce=d?T(S[Ie],L[Ie],Q):S[Ie];b?(w.copy(v.normals[de]).multiplyScalar(Ce.x),G.copy(v.binormals[de]).multiplyScalar(Ce.y),x.copy(A[de]).add(w).add(G),te(x.x,x.y,x.z)):te(Ce.x,Ce.y,c/u*de)}for(let de=p-1;de>=0;de--){const Ie=de/p,Ce=I*Math.cos(Ie*Math.PI/2),we=h*Math.sin(Ie*Math.PI/2)+m;for(let xe=0,Fe=X.length;xe<Fe;xe++){const Je=T(X[xe],J[xe],we);te(Je.x,Je.y,c+Ce)}for(let xe=0,Fe=M.length;xe<Fe;xe++){const Je=M[xe];P=q[xe];for(let tt=0,$e=Je.length;tt<$e;tt++){const ut=T(Je[tt],P[tt],we);b?te(ut.x,ut.y+A[u-1].y,A[u-1].x+Ce):te(ut.x,ut.y,c+Ce)}}}H(),_();function H(){const de=r.length/3;if(d){let Ie=0,Ce=V*Ie;for(let we=0;we<O;we++){const xe=j[we];ee(xe[2]+Ce,xe[1]+Ce,xe[0]+Ce)}Ie=u+p*2,Ce=V*Ie;for(let we=0;we<O;we++){const xe=j[we];ee(xe[0]+Ce,xe[1]+Ce,xe[2]+Ce)}}else{for(let Ie=0;Ie<O;Ie++){const Ce=j[Ie];ee(Ce[2],Ce[1],Ce[0])}for(let Ie=0;Ie<O;Ie++){const Ce=j[Ie];ee(Ce[0]+V*u,Ce[1]+V*u,Ce[2]+V*u)}}n.addGroup(de,r.length/3-de,0)}function _(){const de=r.length/3;let Ie=0;$(X,Ie),Ie+=X.length;for(let Ce=0,we=M.length;Ce<we;Ce++){const xe=M[Ce];$(xe,Ie),Ie+=xe.length}n.addGroup(de,r.length/3-de,1)}function $(de,Ie){let Ce=de.length;for(;--Ce>=0;){const we=Ce;let xe=Ce-1;xe<0&&(xe=de.length-1);for(let Fe=0,Je=u+p*2;Fe<Je;Fe++){const tt=V*Fe,$e=V*(Fe+1),ut=Ie+we+tt,ve=Ie+xe+tt,je=Ie+xe+$e,qe=Ie+we+$e;oe(ut,ve,je,qe)}}}function te(de,Ie,Ce){l.push(de),l.push(Ie),l.push(Ce)}function ee(de,Ie,Ce){se(de),se(Ie),se(Ce);const we=r.length/3,xe=C.generateTopUV(n,r,we-3,we-2,we-1);ce(xe[0]),ce(xe[1]),ce(xe[2])}function oe(de,Ie,Ce,we){se(de),se(Ie),se(we),se(Ie),se(Ce),se(we);const xe=r.length/3,Fe=C.generateSideWallUV(n,r,xe-6,xe-3,xe-2,xe-1);ce(Fe[0]),ce(Fe[1]),ce(Fe[3]),ce(Fe[1]),ce(Fe[2]),ce(Fe[3])}function se(de){r.push(l[de*3+0]),r.push(l[de*3+1]),r.push(l[de*3+2])}function ce(de){o.push(de.x),o.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),i=this.parameters.shapes,n=this.parameters.options;return Bxr(i,n,e)}static fromJSON(e,i){const n=[];for(let o=0,s=e.shapes.length;o<s;o++){const a=i[e.shapes[o]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new cRe[r.type]().fromJSON(r)),new Rme(n,e.options)}}const Nxr={generateTopUV:function(t,e,i,n,r){const o=e[i*3],s=e[i*3+1],a=e[n*3],l=e[n*3+1],g=e[r*3],u=e[r*3+1];return[new vn(o,s),new vn(a,l),new vn(g,u)]},generateSideWallUV:function(t,e,i,n,r,o){const s=e[i*3],a=e[i*3+1],l=e[i*3+2],g=e[n*3],u=e[n*3+1],c=e[n*3+2],d=e[r*3],I=e[r*3+1],h=e[r*3+2],m=e[o*3],p=e[o*3+1],f=e[o*3+2];return Math.abs(a-u)<Math.abs(s-g)?[new vn(s,1-l),new vn(g,1-c),new vn(d,1-h),new vn(m,1-f)]:[new vn(a,1-l),new vn(u,1-c),new vn(I,1-h),new vn(p,1-f)]}};
class NDe extends lX{constructor(e=1,i=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new NDe(e.radius,e.detail)}}class BDe extends Na{constructor(e=[new vn(0,-.5),new vn(.5,0),new vn(0,.5)],i=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:n,phiLength:r},i=Math.floor(i),r=Zs(r,0,Math.PI*2);const o=[],s=[],a=[],l=[],g=[],u=1/i,c=new Vt,d=new vn,I=new Vt,h=new Vt,m=new Vt;let p=0,f=0;for(let C=0;C<=e.length-1;C++)switch(C){case 0:p=e[C+1].x-e[C].x,f=e[C+1].y-e[C].y,I.x=f*1,I.y=-p,I.z=f*0,m.copy(I),I.normalize(),l.push(I.x,I.y,I.z);break;case e.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:p=e[C+1].x-e[C].x,f=e[C+1].y-e[C].y,I.x=f*1,I.y=-p,I.z=f*0,h.copy(I),I.x+=m.x,I.y+=m.y,I.z+=m.z,I.normalize(),l.push(I.x,I.y,I.z),m.copy(h)}for(let C=0;C<=i;C++){const A=n+C*u*r,b=Math.sin(A),v=Math.cos(A);for(let G=0;G<=e.length-1;G++){c.x=e[G].x*b,c.y=e[G].y,c.z=e[G].x*v,s.push(c.x,c.y,c.z),d.x=C/i,d.y=G/(e.length-1),a.push(d.x,d.y);const w=l[3*G+0]*b,x=l[3*G+1],N=l[3*G+0]*v;g.push(w,x,N)}}for(let C=0;C<i;C++)for(let A=0;A<e.length-1;A++){const b=A+C*e.length,v=b,G=b+e.length,w=b+e.length+1,x=b+1;o.push(v,G,x),o.push(w,x,G)}this.setIndex(o),this.setAttribute("position",new ao(s,3)),this.setAttribute("uv",new ao(a,2)),this.setAttribute("normal",new ao(g,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new BDe(e.points,e.segments,e.phiStart,e.phiLength)}}class kme extends lX{constructor(e=1,i=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new kme(e.radius,e.detail)}}class DE extends Na{constructor(e=1,i=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:n,heightSegments:r};const o=e/2,s=i/2,a=Math.floor(n),l=Math.floor(r),g=a+1,u=l+1,c=e/a,d=i/l,I=[],h=[],m=[],p=[];for(let f=0;f<u;f++){const C=f*d-s;for(let A=0;A<g;A++){const b=A*c-o;h.push(b,-C,0),m.push(0,0,1),p.push(A/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let C=0;C<a;C++){const A=C+g*f,b=C+g*(f+1),v=C+1+g*(f+1),G=C+1+g*f;I.push(A,b,G),I.push(b,v,G)}this.setIndex(I),this.setAttribute("position",new ao(h,3)),this.setAttribute("normal",new ao(m,3)),this.setAttribute("uv",new ao(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new DE(e.width,e.height,e.widthSegments,e.heightSegments)}}class SDe extends Na{constructor(e=.5,i=1,n=32,r=1,o=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:n,phiSegments:r,thetaStart:o,thetaLength:s},n=Math.max(3,n),r=Math.max(1,r);const a=[],l=[],g=[],u=[];let c=e;const d=(i-e)/r,I=new Vt,h=new vn;for(let m=0;m<=r;m++){for(let p=0;p<=n;p++){const f=o+p/n*s;I.x=c*Math.cos(f),I.y=c*Math.sin(f),l.push(I.x,I.y,I.z),g.push(0,0,1),h.x=(I.x/i+1)/2,h.y=(I.y/i+1)/2,u.push(h.x,h.y)}c+=d}for(let m=0;m<r;m++){const p=m*(n+1);for(let f=0;f<n;f++){const C=f+p,A=C,b=C+n+1,v=C+n+2,G=C+1;a.push(A,b,G),a.push(b,v,G)}}this.setIndex(a),this.setAttribute("position",new ao(l,3)),this.setAttribute("normal",new ao(g,3)),this.setAttribute("uv",new ao(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new SDe(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class MDe extends Na{constructor(e=new _$([new vn(0,.5),new vn(-.5,-.5),new vn(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:i};const n=[],r=[],o=[],s=[];let a=0,l=0;if(Array.isArray(e)===!1)g(e);else for(let u=0;u<e.length;u++)g(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ao(r,3)),this.setAttribute("normal",new ao(o,3)),this.setAttribute("uv",new ao(s,2));function g(u){const c=r.length/3,d=u.extractPoints(i);let I=d.shape;const h=d.holes;q1.isClockWise(I)===!1&&(I=I.reverse());for(let p=0,f=h.length;p<f;p++){const C=h[p];q1.isClockWise(C)===!0&&(h[p]=C.reverse())}const m=q1.triangulateShape(I,h);for(let p=0,f=h.length;p<f;p++){const C=h[p];I=I.concat(C)}for(let p=0,f=I.length;p<f;p++){const C=I[p];r.push(C.x,C.y,0),o.push(0,0,1),s.push(C.x,C.y)}for(let p=0,f=m.length;p<f;p++){const C=m[p],A=C[0]+c,b=C[1]+c,v=C[2]+c;n.push(A,b,v),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),i=this.parameters.shapes;return Sxr(i,e)}static fromJSON(e,i){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const s=i[e.shapes[r]];n.push(s)}return new MDe(n,e.curveSegments)}}
class j$ extends Na{constructor(e=1,i=32,n=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:n,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},i=Math.max(3,Math.floor(i)),n=Math.max(2,Math.floor(n));const l=Math.min(s+a,Math.PI);let g=0;const u=[],c=new Vt,d=new Vt,I=[],h=[],m=[],p=[];for(let f=0;f<=n;f++){const C=[],A=f/n,b=s+A*a,v=e*Math.cos(b),G=Math.sqrt(e*e-v*v);let w=0;f===0&&s===0?w=.5/i:f===n&&l===Math.PI&&(w=-.5/i);for(let x=0;x<=i;x++){const N=x/i,S=r+N*o;c.x=-G*Math.cos(S),c.y=v,c.z=G*Math.sin(S),h.push(c.x,c.y,c.z),d.copy(c).normalize(),m.push(d.x,d.y,d.z),p.push(N+w,1-A),C.push(g++)}u.push(C)}for(let f=0;f<n;f++)for(let C=0;C<i;C++){const A=u[f][C+1],b=u[f][C],v=u[f+1][C],G=u[f+1][C+1];(f!==0||s>0)&&I.push(A,b,G),(f!==n-1||l<Math.PI)&&I.push(b,v,G)}this.setIndex(I),this.setAttribute("position",new ao(h,3)),this.setAttribute("normal",new ao(m,3)),this.setAttribute("uv",new ao(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new j$(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class WDe extends lX{constructor(e=1,i=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,r,e,i),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new WDe(e.radius,e.detail)}}class Yme extends Na{constructor(e=1,i=.4,n=12,r=48,o=Math.PI*2,s=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:n,tubularSegments:r,arc:o,thetaStart:s,thetaLength:a},n=Math.floor(n),r=Math.floor(r);const l=[],g=[],u=[],c=[],d=new Vt,I=new Vt,h=new Vt;for(let m=0;m<=n;m++){const p=s+m/n*a;for(let f=0;f<=r;f++){const C=f/r*o;I.x=(e+i*Math.cos(p))*Math.cos(C),I.y=(e+i*Math.cos(p))*Math.sin(C),I.z=i*Math.sin(p),g.push(I.x,I.y,I.z),d.x=e*Math.cos(C),d.y=e*Math.sin(C),h.subVectors(I,d).normalize(),u.push(h.x,h.y,h.z),c.push(f/r),c.push(m/n)}}for(let m=1;m<=n;m++)for(let p=1;p<=r;p++){const f=(r+1)*m+p-1,C=(r+1)*(m-1)+p-1,A=(r+1)*(m-1)+p,b=(r+1)*m+p;l.push(f,C,b),l.push(C,A,b)}this.setIndex(l),this.setAttribute("position",new ao(g,3)),this.setAttribute("normal",new ao(u,3)),this.setAttribute("uv",new ao(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yme(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class RDe extends Na{constructor(e=1,i=.4,n=64,r=8,o=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:i,tubularSegments:n,radialSegments:r,p:o,q:s},n=Math.floor(n),r=Math.floor(r);const a=[],l=[],g=[],u=[],c=new Vt,d=new Vt,I=new Vt,h=new Vt,m=new Vt,p=new Vt,f=new Vt;for(let A=0;A<=n;++A){const b=A/n*o*Math.PI*2;C(b,o,s,e,I),C(b+.01,o,s,e,h),p.subVectors(h,I),f.addVectors(h,I),m.crossVectors(p,f),f.crossVectors(m,p),m.normalize(),f.normalize();for(let v=0;v<=r;++v){const G=v/r*Math.PI*2,w=-i*Math.cos(G),x=i*Math.sin(G);c.x=I.x+(w*f.x+x*m.x),c.y=I.y+(w*f.y+x*m.y),c.z=I.z+(w*f.z+x*m.z),l.push(c.x,c.y,c.z),d.subVectors(c,I).normalize(),g.push(d.x,d.y,d.z),u.push(A/n),u.push(v/r)}}for(let A=1;A<=n;A++)for(let b=1;b<=r;b++){const v=(r+1)*(A-1)+(b-1),G=(r+1)*A+(b-1),w=(r+1)*A+b,x=(r+1)*(A-1)+b;a.push(v,G,x),a.push(G,w,x)}this.setIndex(a),this.setAttribute("position",new ao(l,3)),this.setAttribute("normal",new ao(g,3)),this.setAttribute("uv",new ao(u,2));function C(A,b,v,G,w){const x=Math.cos(A),N=Math.sin(A),S=v/b*A,M=Math.cos(S);w.x=G*(2+M)*.5*x,w.y=G*(2+M)*N*.5,w.z=G*Math.sin(S)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new RDe(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class kDe extends Na{constructor(e=new Pvt(new Vt(-1,-1,0),new Vt(-1,1,0),new Vt(1,1,0)),i=64,n=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:n,radialSegments:r,closed:o};const s=e.computeFrenetFrames(i,o);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const a=new Vt,l=new Vt,g=new vn;let u=new Vt;const c=[],d=[],I=[],h=[];m(),this.setIndex(h),this.setAttribute("position",new ao(c,3)),this.setAttribute("normal",new ao(d,3)),this.setAttribute("uv",new ao(I,2));function m(){for(let A=0;A<i;A++)p(A);p(o===!1?i:0),C(),f()}function p(A){u=e.getPointAt(A/i,u);const b=s.normals[A],v=s.binormals[A];for(let G=0;G<=r;G++){const w=G/r*Math.PI*2,x=Math.sin(w),N=-Math.cos(w);l.x=N*b.x+x*v.x,l.y=N*b.y+x*v.y,l.z=N*b.z+x*v.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,c.push(a.x,a.y,a.z)}}function f(){for(let A=1;A<=i;A++)for(let b=1;b<=r;b++){const v=(r+1)*(A-1)+(b-1),G=(r+1)*A+(b-1),w=(r+1)*A+b,x=(r+1)*(A-1)+b;h.push(v,G,x),h.push(G,w,x)}}function C(){for(let A=0;A<=i;A++)for(let b=0;b<=r;b++)g.x=A/i,g.y=b/r,I.push(g.x,g.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new kDe(new cRe[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class sKi extends Na{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const i=[],n=new Set,r=new Vt,o=new Vt;if(e.index!==null){const s=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let g=0,u=l.length;g<u;++g){const c=l[g],d=c.start,I=c.count;for(let h=d,m=d+I;h<m;h+=3)for(let p=0;p<3;p++){const f=a.getX(h+p),C=a.getX(h+(p+1)%3);r.fromBufferAttribute(s,f),o.fromBufferAttribute(s,C),XUt(r,o,n)===!0&&(i.push(r.x,r.y,r.z),i.push(o.x,o.y,o.z))}}}else{const s=e.attributes.position;for(let a=0,l=s.count/3;a<l;a++)for(let g=0;g<3;g++){const u=3*a+g,c=3*a+(g+1)%3;r.fromBufferAttribute(s,u),o.fromBufferAttribute(s,c),XUt(r,o,n)===!0&&(i.push(r.x,r.y,r.z),i.push(o.x,o.y,o.z))}}this.setAttribute("position",new ao(i,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}
var HUt=Object.freeze({__proto__:null,BoxGeometry:zk,CapsuleGeometry:ZDe,CircleGeometry:wDe,ConeGeometry:Wme,CylinderGeometry:J$,DodecahedronGeometry:GDe,EdgesGeometry:Uzi,ExtrudeGeometry:Rme,IcosahedronGeometry:NDe,LatheGeometry:BDe,OctahedronGeometry:kme,PlaneGeometry:DE,PolyhedronGeometry:lX,RingGeometry:SDe,ShapeGeometry:MDe,SphereGeometry:j$,TetrahedronGeometry:WDe,TorusGeometry:Yme,TorusKnotGeometry:RDe,TubeGeometry:kDe,WireframeGeometry:sKi});class aKi extends iC{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new eo(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}




const gKi={clone:A6,merge:R0};var Wxr=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rxr=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kk extends iC{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wxr,this.fragmentShader=Rxr,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=A6(e.uniforms),this.uniformsGroups=Mxr(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?i.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?i.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?i.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?i.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?i.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?i.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?i.uniforms[r]={type:"m4",value:s.toArray()}:i.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(i.extensions=n),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=i[r.value]||null;break;case"c":this.uniforms[n].value=new eo().setHex(r.value);break;case"v2":this.uniforms[n].value=new vn().fromArray(r.value);break;case"v3":this.uniforms[n].value=new Vt().fromArray(r.value);break;case"v4":this.uniforms[n].value=new sc().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ra().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Vs().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Qvt extends Kk{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $vt extends iC{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new eo(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new eo(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tk,this.normalScale=new vn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tN,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uKi extends $vt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vn(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zs(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new eo(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new eo(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new eo(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return JR('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){JR('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class cKi extends iC{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new eo(16777215),this.specular=new eo(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new eo(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tk,this.normalScale=new vn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tN,this.combine=Nme,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dKi extends iC{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new eo(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new eo(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tk,this.normalScale=new vn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class IKi extends iC{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tk,this.normalScale=new vn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class hKi extends iC{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new eo(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new eo(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tk,this.normalScale=new vn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tN,this.combine=Nme,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qvt extends iC{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gzi,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class e2t extends iC{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class mKi extends iC{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new eo(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tk,this.normalScale=new vn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pKi extends RA{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}






class Vxr{static convertArray(e,i){return x1(e,i)}static isTypedArray(e){return kzi(e)}static hasTangents(e){return G7(e)}static getKeyframeOrder(e){return fKi(e)}static sortedArray(e,i,n){return Rat(e,i,n)}static flattenJSON(e,i,n,r){CKi(e,i,n,r)}static subclip(e,i,n,r,o=30){return kxr(e,i,n,r,o)}static makeClipAdditive(e,i=0,n=e,r=30){return Yxr(e,i,n,r)}}class O${constructor(e,i,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new i.constructor(n),this.sampleValues=i,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const i=this.parameterPositions;let n=this._cachedIndex,r=i[n],o=i[n-1];e:{t:{let s;i:{n:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<o)break n;return n=i.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=r,r=i[++n],e<r)break t}s=i.length;break i}if(!(e>=o)){const a=i[1];e<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=o,o=i[--n-1],e>=o)break t}s=n,n=0;break i}break e}for(;n<s;){const a=n+s>>>1;e<i[a]?s=a:n=a+1}if(r=i[n],o=i[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=i.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,r)}return this.interpolate_(n,o,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const i=this.resultBuffer,n=this.sampleValues,r=this.valueSize,o=e*r;for(let s=0;s!==r;++s)i[s]=n[o+s];return i}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class AKi extends O${constructor(e,i,n,r){super(e,i,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wz,endingEnd:Wz}}intervalChanged_(e,i,n){const r=this.parameterPositions;let o=e-2,s=e+1,a=r[o],l=r[s];if(a===void 0)switch(this.getSettings_().endingStart){case Rz:o=e,a=2*i-n;break;case ude:o=r.length-2,a=i+r[o]-r[o+1];break;default:o=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rz:s=e,l=2*n-i;break;case ude:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=i}const g=(n-i)*.5,u=this.valueSize;this._weightPrev=g/(i-a),this._weightNext=g/(l-n),this._offsetPrev=o*u,this._offsetNext=s*u}interpolate_(e,i,n,r){const o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=e*a,g=l-a,u=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,I=this._weightNext,h=(n-i)/(r-i),m=h*h,p=m*h,f=-d*p+2*d*m-d*h,C=(1+d)*p+(-1.5-2*d)*m+(-.5+d)*h+1,A=(-1-I)*p+(1.5+I)*m+.5*h,b=I*p-I*m;for(let v=0;v!==a;++v)o[v]=f*s[u+v]+C*s[g+v]+A*s[l+v]+b*s[c+v];return o}}class t2t extends O${constructor(e,i,n,r){super(e,i,n,r)}interpolate_(e,i,n,r){const o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=e*a,g=l-a,u=(n-i)/(r-i),c=1-u;for(let d=0;d!==a;++d)o[d]=s[g+d]*c+s[l+d]*u;return o}}class bKi extends O${constructor(e,i,n,r){super(e,i,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class yKi extends O${interpolate_(e,i,n,r){const o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=e*a,g=l-a,u=this.inTangents,c=this.outTangents;if(!u||!c){const h=(n-i)/(r-i),m=1-h;for(let p=0;p!==a;++p)o[p]=s[g+p]*m+s[l+p]*h;return o}const d=a*2,I=e-1;for(let h=0;h!==a;++h){const m=s[g+h],p=s[l+h],f=I*d+h*2,C=c[f],A=c[f+1],b=e*d+h*2,v=u[b],G=u[b+1],w=Dxr(n,i,C,v,r);o[h]=vKi(w,m,A,G,p)}return o}}


class Pw{constructor(e,i,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=x1(i,this.TimeBufferType),this.values=x1(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const i=e.constructor;let n;if(i.toJSON!==this.toJSON)n=i.toJSON(e);else{n={name:e.name,times:x1(e.times,Array),values:x1(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),G7(e.settings)&&(n.settings={inTangents:x1(e.settings.inTangents,Array),outTangents:x1(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bKi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new t2t(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new AKi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const i=new yKi(this.times,this.values,this.getValueSize(),e);return this.settings&&(i.inTangents=this.settings.inTangents,i.outTangents=this.settings.outTangents),i}setInterpolation(e){let i;switch(e){case gde:i=this.InterpolantFactoryMethodDiscrete;break;case lRe:i=this.InterpolantFactoryMethodLinear;break;case kGe:i=this.InterpolantFactoryMethodSmooth;break;case Nat:i=this.InterpolantFactoryMethodBezier;break}if(i===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nr("KeyframeTrack:",n),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gde;case this.InterpolantFactoryMethodLinear:return lRe;case this.InterpolantFactoryMethodSmooth:return kGe;case this.InterpolantFactoryMethodBezier:return Nat}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const i=this.times;for(let n=0,r=i.length;n!==r;++n)i[n]+=e;G7(this.settings)&&(zUt(this.settings.inTangents,e),zUt(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const i=this.times;for(let n=0,r=i.length;n!==r;++n)i[n]*=e;G7(this.settings)&&(KUt(this.settings.inTangents,e),KUt(this.settings.outTangents,e))}return this}trim(e,i){const n=this.times,r=n.length;let o=0,s=r-1;for(;o!==r&&n[o]<e;)++o;for(;s!==-1&&n[s]>i;)--s;if(++s,o!==0||s!==r){o>=s&&(s=Math.max(s,1),o=s-1);const a=this.getValueSize();this.times=n.slice(o,s),this.values=this.values.slice(o*a,s*a)}return this}validate(){let e=!0;const i=this.getValueSize();i-Math.floor(i)!==0&&(Bo("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,o=n.length;o===0&&(Bo("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let a=0;a!==o;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){Bo("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(s!==null&&s>l){Bo("KeyframeTrack: Out of order keys.",this,a,l,s),e=!1;break}s=l}if(r!==void 0&&kzi(r))for(let a=0,l=r.length;a!==l;++a){const g=r[a];if(isNaN(g)){Bo("KeyframeTrack: Value is not a valid number.",this,a,g),e=!1;break}}return e}optimize(){const e=this.times.slice(),i=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===kGe,o=e.length-1;let s=1;for(let a=1;a<o;++a){let l=!1;const g=e[a],u=e[a+1];if(g!==u&&(a!==1||g!==e[0]))if(r)l=!0;else{const c=a*n,d=c-n,I=c+n;for(let h=0;h!==n;++h){const m=i[c+h];if(m!==i[d+h]||m!==i[I+h]){l=!0;break}}}if(l){if(a!==s){e[s]=e[a];const c=a*n,d=s*n;for(let I=0;I!==n;++I)i[d+I]=i[c+I]}++s}}if(o>0){e[s]=e[o];for(let a=o*n,l=s*n,g=0;g!==n;++g)i[l+g]=i[a+g];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=i.slice(0,s*n)):(this.times=e,this.values=i),this}clone(){const e=this.times.slice(),i=this.values.slice(),n=this.constructor,r=new n(this.name,e,i);return r.createInterpolant=this.createInterpolant,G7(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}}

Pw.prototype.ValueTypeName="";Pw.prototype.TimeBufferType=Float32Array;Pw.prototype.ValueBufferType=Float32Array;Pw.prototype.DefaultInterpolation=lRe;class XE extends Pw{constructor(e,i,n){super(e,i,n)}}XE.prototype.ValueTypeName="bool";XE.prototype.ValueBufferType=Array;XE.prototype.DefaultInterpolation=gde;XE.prototype.InterpolantFactoryMethodLinear=void 0;XE.prototype.InterpolantFactoryMethodSmooth=void 0;class i2t extends Pw{constructor(e,i,n,r){super(e,i,n,r)}}i2t.prototype.ValueTypeName="color";class YDe extends Pw{constructor(e,i,n,r){super(e,i,n,r)}}YDe.prototype.ValueTypeName="number";class ZKi extends O${constructor(e,i,n,r){super(e,i,n,r)}interpolate_(e,i,n,r){const o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=(n-i)/(r-i);let g=e*a;for(let u=g+a;g!==u;g+=4)Of.slerpFlat(o,0,s,g-a,s,g,l);return o}}class VDe extends Pw{constructor(e,i,n,r){super(e,i,n,r)}InterpolantFactoryMethodLinear(e){return new ZKi(this.times,this.values,this.getValueSize(),e)}}VDe.prototype.ValueTypeName="quaternion";VDe.prototype.InterpolantFactoryMethodSmooth=void 0;class HE extends Pw{constructor(e,i,n){super(e,i,n)}}HE.prototype.ValueTypeName="string";HE.prototype.ValueBufferType=Array;HE.prototype.DefaultInterpolation=gde;HE.prototype.InterpolantFactoryMethodLinear=void 0;HE.prototype.InterpolantFactoryMethodSmooth=void 0;class n2t extends Pw{constructor(e,i,n,r){super(e,i,n,r)}}n2t.prototype.ValueTypeName="vector";class Ade{constructor(e="",i=-1,n=[],r=dDe){this.name=e,this.tracks=n,this.duration=i,this.blendMode=r,this.uuid=Ow(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const i=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,a=n.length;s!==a;++s)i.push(Hxr(n[s]).scale(r));const o=new this(e.name,e.duration,i,e.blendMode);return o.uuid=e.uuid,o.userData=JSON.parse(e.userData||"{}"),o}static toJSON(e){const i=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:i,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let o=0,s=n.length;o!==s;++o)i.push(Pw.toJSON(n[o]));return r}static CreateFromMorphTargetSequence(e,i,n,r){const o=i.length,s=[];for(let a=0;a<o;a++){let l=[],g=[];l.push((a+o-1)%o,a,(a+1)%o),g.push(0,1,0);const u=fKi(l);l=Rat(l,1,u),g=Rat(g,1,u),!r&&l[0]===0&&(l.push(o),g.push(g[0])),s.push(new YDe(".morphTargetInfluences["+i[a].name+"]",l,g).scale(1/n))}return new this(e,-1,s)}static findByName(e,i){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===i)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,i,n){const r={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const g=e[a],u=g.name.match(o);if(u&&u.length>1){const c=u[1];let d=r[c];d||(r[c]=d=[]),d.push(g)}}const s=[];for(const a in r)s.push(this.CreateFromMorphTargetSequence(a,r[a],i,n));return s}resetDuration(){const e=this.tracks;let i=0;for(let n=0,r=e.length;n!==r;++n){const o=this.tracks[n];i=Math.max(i,o.times[o.times.length-1])}return this.duration=i,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let i=0;i<this.tracks.length;i++)e=e&&this.tracks[i].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const i=new this.constructor(this.name,this.duration,e,this.blendMode);return i.userData=JSON.parse(JSON.stringify(this.userData)),i}toJSON(){return this.constructor.toJSON(this)}}

const HS={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(LUt(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!LUt(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};
class r2t{constructor(e,i,n){const r=this;let o=!1,s=0,a=0,l;const g=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,o===!1&&r.onStart!==void 0&&r.onStart(u,s,a),o=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,a),s===a&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,c){return g.push(u,c),this},this.removeHandler=function(u){const c=g.indexOf(u);return c!==-1&&g.splice(c,2),this},this.getHandler=function(u){for(let c=0,d=g.length;c<d;c+=2){const I=g[c],h=g[c+1];if(I.global&&(I.lastIndex=0),I.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const wKi=new r2t;class wy{constructor(e){this.manager=e!==void 0?e:wKi,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,i){const n=this;return new Promise(function(r,o){n.load(e,r,i,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}wy.DEFAULT_MATERIAL_NAME="__DEFAULT";const FW={};class Txr extends Error{constructor(e,i){super(e),this.response=i}}class Lk extends wy{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,i,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=HS.get(`file:${e}`);if(o!==void 0){this.manager.itemStart(e),setTimeout(()=>{i&&i(o),this.manager.itemEnd(e)},0);return}if(FW[e]!==void 0){FW[e].push({onLoad:i,onProgress:n,onError:r});return}FW[e]=[],FW[e].push({onLoad:i,onProgress:n,onError:r});const s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(s).then(g=>{if(g.status===200||g.status===0){if(g.status===0&&Nr("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||g.body===void 0||g.body.getReader===void 0)return g;const u=FW[e],c=g.body.getReader(),d=g.headers.get("X-File-Size")||g.headers.get("Content-Length"),I=d?parseInt(d):0,h=I!==0;let m=0;const p=new ReadableStream({start(f){C();function C(){c.read().then(({done:A,value:b})=>{if(A)f.close();else{m+=b.byteLength;const v=new ProgressEvent("progress",{lengthComputable:h,loaded:m,total:I});for(let G=0,w=u.length;G<w;G++){const x=u[G];x.onProgress&&x.onProgress(v)}f.enqueue(b),C()}},A=>{f.error(A)})}}});return new Response(p)}else throw new Txr(`fetch for "${g.url}" responded with ${g.status}: ${g.statusText}`,g)}).then(g=>{switch(l){case"arraybuffer":return g.arrayBuffer();case"blob":return g.blob();case"document":return g.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return g.json();default:if(a==="")return g.text();{const c=/charset="?([^;"\s]*)"?/i.exec(a),d=c&&c[1]?c[1].toLowerCase():void 0,I=new TextDecoder(d);return g.arrayBuffer().then(h=>I.decode(h))}}}).then(g=>{HS.add(`file:${e}`,g);const u=FW[e];delete FW[e];for(let c=0,d=u.length;c<d;c++){const I=u[c];I.onLoad&&I.onLoad(g)}}).catch(g=>{const u=FW[e];if(u===void 0)throw this.manager.itemError(e),g;delete FW[e];for(let c=0,d=u.length;c<d;c++){const I=u[c];I.onError&&I.onError(g)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class zxr extends wy{constructor(e){super(e)}load(e,i,n,r){const o=this,s=new Lk(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(a){try{i(o.parse(JSON.parse(a)))}catch(l){r?r(l):Bo(l),o.manager.itemError(e)}},n,r)}parse(e){const i=[];for(let n=0;n<e.length;n++){const r=Ade.parse(e[n]);i.push(r)}return i}}class Kxr extends wy{constructor(e){super(e)}load(e,i,n,r){const o=this,s=[],a=new vDe,l=new Lk(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(o.withCredentials);let g=0;function u(c){l.load(e[c],function(d){const I=o.parse(d,!0);s[c]={width:I.width,height:I.height,format:I.format,mipmaps:I.mipmaps},g+=1,g===6&&(I.mipmapCount===1&&(a.minFilter=dI),a.image=s,a.format=I.format,a.needsUpdate=!0,i&&i(a))},n,r)}if(Array.isArray(e))for(let c=0,d=e.length;c<d;++c)u(c);else l.load(e,function(c){const d=o.parse(c,!0);if(d.isCubemap){const I=d.mipmaps.length/d.mipmapCount;for(let h=0;h<I;h++){s[h]={mipmaps:[]};for(let m=0;m<d.mipmapCount;m++)s[h].mipmaps.push(d.mipmaps[h*d.mipmapCount+m]),s[h].format=d.format,s[h].width=d.width,s[h].height=d.height}a.image=s}else a.image.width=d.width,a.image.height=d.height,a.mipmaps=d.mipmaps;d.mipmapCount===1&&(a.minFilter=dI),a.format=d.format,a.needsUpdate=!0,i&&i(a)},n,r);return a}}const rj=new WeakMap;class bde extends wy{constructor(e){super(e)}load(e,i,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,s=HS.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)o.manager.itemStart(e),setTimeout(function(){i&&i(s),o.manager.itemEnd(e)},0);else{let c=rj.get(s);c===void 0&&(c=[],rj.set(s,c)),c.push({onLoad:i,onError:r})}return s}const a=Ide("img");function l(){u(),i&&i(this);const c=rj.get(this)||[];for(let d=0;d<c.length;d++){const I=c[d];I.onLoad&&I.onLoad(this)}rj.delete(this),o.manager.itemEnd(e)}function g(c){u(),r&&r(c),HS.remove(`image:${e}`);const d=rj.get(this)||[];for(let I=0;I<d.length;I++){const h=d[I];h.onError&&h.onError(c)}rj.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",g,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",g,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),HS.add(`image:${e}`,a),o.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Lxr extends wy{constructor(e){super(e)}load(e,i,n,r){const o=new Mme;o.colorSpace=Sb;const s=new bde(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path);let a=0;function l(g){s.load(e[g],function(u){o.images[g]=u,a++,a===6&&(o.needsUpdate=!0,i&&i(o))},void 0,r)}for(let g=0;g<e.length;++g)l(g);return o}}class Exr extends wy{constructor(e){super(e)}load(e,i,n,r){const o=this,s=new mw,a=new Lk(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(o.withCredentials),a.load(e,function(l){let g;try{g=o.parse(l)}catch(u){r!==void 0?r(u):Bo(u);return}o._applyTexData(s,g),i&&i(s,g)},n,r),s}createDataTexture(e){const i=new mw;return this._applyTexData(i,this.parse(e)),i}_applyTexData(e,i){i.image!==void 0?e.image=i.image:i.data!==void 0&&(e.image.width=i.width,e.image.height=i.height,e.image.data=i.data),e.wrapS=i.wrapS!==void 0?i.wrapS:qb,e.wrapT=i.wrapT!==void 0?i.wrapT:qb,e.magFilter=i.magFilter!==void 0?i.magFilter:dI,e.minFilter=i.minFilter!==void 0?i.minFilter:dI,e.anisotropy=i.anisotropy!==void 0?i.anisotropy:1,i.colorSpace!==void 0&&(e.colorSpace=i.colorSpace),i.flipY!==void 0&&(e.flipY=i.flipY),i.format!==void 0&&(e.format=i.format),i.type!==void 0&&(e.type=i.type),i.mipmaps!==void 0&&(e.mipmaps=i.mipmaps,e.minFilter=$1),i.mipmapCount===1&&(e.minFilter=dI),i.generateMipmaps!==void 0&&(e.generateMipmaps=i.generateMipmaps),e.needsUpdate=!0}}class Jxr extends wy{constructor(e){super(e)}load(e,i,n,r){const o=new fI,s=new bde(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(a){o.image=a,o.needsUpdate=!0,i!==void 0&&i(o)},n,r),o}}class gX extends ng{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new eo(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class GKi extends gX{constructor(e,i,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ng.DEFAULT_UP),this.updateMatrix(),this.groundColor=new eo(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}toJSON(e){const i=super.toJSON(e);return i.object.groundColor=this.groundColor.getHex(),i}}const Dje=new Vs,EUt=new Vt,JUt=new Vt;class FDe{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vn(512,512),this.mapType=Lb,this.map=null,this.mapPass=null,this.matrix=new Vs,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new D4,this._frameExtents=new vn(1,1),this._viewportCount=1,this._viewports=[new sc(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;EUt.setFromMatrixPosition(e.matrixWorld),i.position.copy(EUt),JUt.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(JUt),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,n,r){Dje.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Dje,e.coordinateSystem,e.reversedDepth);const o=this._frameExtents,s=r?r.z/o.x:1,a=r?r.w/o.y:1,l=r?r.x/o.x:0,g=r?r.y/o.y:0;e.coordinateSystem===V4||e.reversedDepth?i.set(.5*s,0,0,.5*s+l,0,.5*a,0,.5*a+g,0,0,1,0,0,0,0,1):i.set(.5*s,0,0,.5*s+l,0,.5*a,0,.5*a+g,0,0,.5,.5,0,0,0,1),i.multiply(Dje)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Fbe=new Vt,Dbe=new Of,iB=new Vt;class DDe extends ng{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vs,this.projectionMatrix=new Vs,this.projectionMatrixInverse=new Vs,this.coordinateSystem=Ov,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fbe,Dbe,iB),iB.x===1&&iB.y===1&&iB.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fbe,Dbe,iB.set(1,1,1)).invert()}updateWorldMatrix(e,i,n=!1){super.updateWorldMatrix(e,i,n),this.matrixWorld.decompose(Fbe,Dbe,iB),iB.x===1&&iB.y===1&&iB.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fbe,Dbe,iB.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const f3=new Vt,_Ut=new vn,jUt=new vn;class JC extends DDe{constructor(e=50,i=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=p6*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(JK*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return p6*2*Math.atan(Math.tan(JK*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,n){f3.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(f3.x,f3.y).multiplyScalar(-e/f3.z),f3.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(f3.x,f3.y).multiplyScalar(-e/f3.z)}getViewSize(e,i){return this.getViewBounds(e,_Ut,jUt),i.subVectors(jUt,_Ut)}setViewOffset(e,i,n,r,o,s){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(JK*.5*this.fov)/this.zoom,n=2*i,r=this.aspect*n,o=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,g=s.fullHeight;o+=s.offsetX*r/l,i-=s.offsetY*n/g,r*=s.width/l,n*=s.height/g}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,i,i-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class _xr extends FDe{constructor(){super(new JC(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const i=this.camera,n=p6*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||i.far;(n!==i.fov||r!==i.aspect||o!==i.far)&&(i.fov=n,i.aspect=r,i.far=o,i.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class xKi extends gX{constructor(e,i,n=0,r=Math.PI/3,o=0,s=2){super(e,i),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ng.DEFAULT_UP),this.updateMatrix(),this.target=new ng,this.distance=n,this.angle=r,this.penumbra=o,this.decay=s,this.map=null,this.shadow=new _xr}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.distance=this.distance,i.object.angle=this.angle,i.object.decay=this.decay,i.object.penumbra=this.penumbra,i.object.target=this.target.uuid,this.map&&this.map.isTexture&&(i.object.map=this.map.toJSON(e).uuid),i.object.shadow=this.shadow.toJSON(),i}}class jxr extends FDe{constructor(){super(new JC(90,1,.5,500)),this.isPointLightShadow=!0}}class NKi extends gX{constructor(e,i,n=0,r=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new jxr}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class XDe extends DDe{constructor(e=-1,i=1,n=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=n,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,n,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=n-e,s=n+e,a=r+i,l=r-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=g*this.view.offsetX,s=o+g*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Oxr extends FDe{constructor(){super(new XDe(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class BKi extends gX{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ng.DEFAULT_UP),this.updateMatrix(),this.target=new ng,this.shadow=new Oxr}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class SKi extends gX{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class MKi extends gX{constructor(e,i,n=10,r=10){super(e,i),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const i=super.toJSON(e);return i.object.width=this.width,i.object.height=this.height,i}}class o2t{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new Vt)}set(e){for(let i=0;i<9;i++)this.coefficients[i].copy(e[i]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,i){const n=e.x,r=e.y,o=e.z,s=this.coefficients;return i.copy(s[0]).multiplyScalar(.282095),i.addScaledVector(s[1],.488603*r),i.addScaledVector(s[2],.488603*o),i.addScaledVector(s[3],.488603*n),i.addScaledVector(s[4],1.092548*(n*r)),i.addScaledVector(s[5],1.092548*(r*o)),i.addScaledVector(s[6],.315392*(3*o*o-1)),i.addScaledVector(s[7],1.092548*(n*o)),i.addScaledVector(s[8],.546274*(n*n-r*r)),i}getIrradianceAt(e,i){const n=e.x,r=e.y,o=e.z,s=this.coefficients;return i.copy(s[0]).multiplyScalar(.886227),i.addScaledVector(s[1],2*.511664*r),i.addScaledVector(s[2],2*.511664*o),i.addScaledVector(s[3],2*.511664*n),i.addScaledVector(s[4],2*.429043*n*r),i.addScaledVector(s[5],2*.429043*r*o),i.addScaledVector(s[6],.743125*o*o-.247708),i.addScaledVector(s[7],2*.429043*n*o),i.addScaledVector(s[8],.429043*(n*n-r*r)),i}add(e){for(let i=0;i<9;i++)this.coefficients[i].add(e.coefficients[i]);return this}addScaledSH(e,i){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],i);return this}scale(e){for(let i=0;i<9;i++)this.coefficients[i].multiplyScalar(e);return this}lerp(e,i){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],i);return this}equals(e){for(let i=0;i<9;i++)if(!this.coefficients[i].equals(e.coefficients[i]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,i=0){const n=this.coefficients;for(let r=0;r<9;r++)n[r].fromArray(e,i+r*3);return this}toArray(e=[],i=0){const n=this.coefficients;for(let r=0;r<9;r++)n[r].toArray(e,i+r*3);return e}static getBasisAt(e,i){const n=e.x,r=e.y,o=e.z;i[0]=.282095,i[1]=.488603*r,i[2]=.488603*o,i[3]=.488603*n,i[4]=1.092548*n*r,i[5]=1.092548*r*o,i[6]=.315392*(3*o*o-1),i[7]=1.092548*n*o,i[8]=.546274*(n*n-r*r)}}class WKi extends gX{constructor(e=new o2t,i=1){super(void 0,i),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}toJSON(e){const i=super.toJSON(e);return i.object.sh=this.sh.toArray(),i}}const OUt={};class HDe extends wy{constructor(e){super(e),this.textures={}}load(e,i,n,r){const o=this,s=new Lk(o.manager);s.setPriority(o.priority),s.setCache(o.cache),s.setPath(o.path),s.setRequestHeader(o.requestHeader),s.setWithCredentials(o.withCredentials),s.load(e,function(a){try{i(o.parse(JSON.parse(a)))}catch(l){r?r(l):Bo(l),o.manager.itemError(e)}},n,r)}parse(e){const i=this.createMaterialFromType(e.type);return i.fromJSON(e,this.textures),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return HDe.createMaterialFromType(e)}static createMaterialFromType(e){const n={ShadowMaterial:aKi,SpriteMaterial:Tvt,RawShaderMaterial:Qvt,ShaderMaterial:Kk,PointsMaterial:Kvt,MeshPhysicalMaterial:uKi,MeshStandardMaterial:$vt,MeshPhongMaterial:cKi,MeshToonMaterial:dKi,MeshNormalMaterial:IKi,MeshLambertMaterial:hKi,MeshDepthMaterial:qvt,MeshDistanceMaterial:e2t,MeshBasicMaterial:FE,MeshMatcapMaterial:mKi,LineDashedMaterial:pKi,LineBasicMaterial:RA,Material:iC,...OUt}[e];let r;return n===void 0?(JR(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),r=new iC):r=new n,r}static registerMaterial(e,i){OUt[e]=i}}class kat{static extractUrlBase(e){const i=e.lastIndexOf("/");return i===-1?"./":e.slice(0,i+1)}static resolveURL(e,i){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(i)&&/^\//.test(e)&&(i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:i+e)}}class RKi extends Na{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class kKi extends wy{constructor(e){super(e)}load(e,i,n,r){const o=this,s=new Lk(o.manager);s.setPriority(o.priority),s.setCache(o.cache),s.setPath(o.path),s.setRequestHeader(o.requestHeader),s.setWithCredentials(o.withCredentials),s.load(e,function(a){try{i(o.parse(JSON.parse(a)))}catch(l){r?r(l):Bo(l),o.manager.itemError(e)}},n,r)}parse(e){const i={},n={};function r(I,h){if(i[h]!==void 0)return i[h];const p=I.interleavedBuffers[h],f=o(I,p.buffer),C=Z7(p.type,f),A=new bDe(C,p.stride);return A.uuid=p.uuid,p.usage!==void 0&&A.setUsage(p.usage),i[h]=A,A}function o(I,h){if(n[h]!==void 0)return n[h];const p=I.arrayBuffers[h],f=new Uint32Array(p).buffer;return n[h]=f,f}const s=e.isInstancedBufferGeometry?new RKi:new Na,a=e.data.index;if(a!==void 0){const I=Z7(a.type,a.array);s.setIndex(new rd(I,1))}const l=e.data.attributes;for(const I in l){const h=l[I];let m;if(h.isInterleavedBufferAttribute){const p=r(e.data,h.data);m=new F4(p,h.itemSize,h.offset,h.normalized)}else{const p=Z7(h.type,h.array),f=h.isInstancedBufferAttribute?f6:rd;m=new f(p,h.itemSize,h.normalized)}h.name!==void 0&&(m.name=h.name),h.usage!==void 0&&m.setUsage(h.usage),h.gpuType!==void 0&&(m.gpuType=h.gpuType),s.setAttribute(I,m)}const g=e.data.morphAttributes;if(g)for(const I in g){const h=g[I],m=[];for(let p=0,f=h.length;p<f;p++){const C=h[p];let A;if(C.isInterleavedBufferAttribute){const b=r(e.data,C.data);A=new F4(b,C.itemSize,C.offset,C.normalized)}else{const b=Z7(C.type,C.array);A=new rd(b,C.itemSize,C.normalized)}C.name!==void 0&&(A.name=C.name),C.usage!==void 0&&A.setUsage(C.usage),C.gpuType!==void 0&&(A.gpuType=C.gpuType),m.push(A)}s.morphAttributes[I]=m}e.data.morphTargetsRelative&&(s.morphTargetsRelative=!0);const c=e.data.groups||e.data.drawcalls||e.data.offsets;if(c!==void 0)for(let I=0,h=c.length;I!==h;++I){const m=c[I];s.addGroup(m.start,m.count,m.materialIndex)}const d=e.data.boundingSphere;return d!==void 0&&(s.boundingSphere=new Pf().fromJSON(d)),e.name&&(s.name=e.name),e.userData&&(s.userData=e.userData),s}}const Xje={};class Pxr extends wy{constructor(e){super(e)}load(e,i,n,r){const o=this,s=this.path===""?kat.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||s;const a=new Lk(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){let g=null;try{g=JSON.parse(l)}catch(c){r!==void 0&&r(c),Bo("ObjectLoader: Can't parse "+e+".",c.message);return}const u=g.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){r!==void 0&&r(new Error("THREE.ObjectLoader: Can't load "+e)),Bo("ObjectLoader: Can't load "+e);return}o.parse(g,i)},n,r)}async loadAsync(e,i){const n=this,r=this.path===""?kat.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;const o=new Lk(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials);const s=await o.loadAsync(e,i);let a;try{a=JSON.parse(s)}catch(g){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+g.message)}const l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,i){const n=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),o=this.parseGeometries(e.geometries,r),s=this.parseImages(e.images,function(){i!==void 0&&i(g)}),a=this.parseTextures(e.textures,s),l=this.parseMaterials(e.materials,a),g=this.parseObject(e.object,o,l,a,n),u=this.parseSkeletons(e.skeletons,g);if(this.bindSkeletons(g,u),this.bindLightTargets(g),i!==void 0){let c=!1;for(const d in s)if(s[d].data instanceof HTMLImageElement){c=!0;break}c===!1&&i(g)}return g}async parseAsync(e){const i=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,n),o=await this.parseImagesAsync(e.images),s=this.parseTextures(e.textures,o),a=this.parseMaterials(e.materials,s),l=this.parseObject(e.object,r,a,s,i),g=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,g),this.bindLightTargets(l),l}static registerGeometry(e,i){Xje[e]=i}parseShapes(e){const i={};if(e!==void 0)for(let n=0,r=e.length;n<r;n++){const o=new _$().fromJSON(e[n]);i[o.uuid]=o}return i}parseSkeletons(e,i){const n={},r={};if(i.traverse(function(o){o.isBone&&(r[o.uuid]=o)}),e!==void 0)for(let o=0,s=e.length;o<s;o++){const a=new yDe().fromJSON(e[o],r);n[a.uuid]=a}return n}parseGeometries(e,i){const n={};if(e!==void 0){const r=new kKi;for(let o=0,s=e.length;o<s;o++){let a;const l=e[o];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=r.parse(l);break;default:l.type in HUt?a=HUt[l.type].fromJSON(l,i):l.type in Xje?a=Xje[l.type].fromJSON(l,i):Nr(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(e,i){const n={},r={};if(e!==void 0){const o=new HDe;o.setTextures(i);for(let s=0,a=e.length;s<a;s++){const l=e[s];n[l.uuid]===void 0&&(n[l.uuid]=o.parse(l)),r[l.uuid]=n[l.uuid]}}return r}parseAnimations(e){const i={};if(e!==void 0)for(let n=0;n<e.length;n++){const r=e[n],o=Ade.parse(r);i[o.uuid]=o}return i}parseImages(e,i){const n=this,r={};let o;function s(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),o.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){const g=l,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(g)?g:n.resourcePath+g;return s(u)}else return l.data?{data:Z7(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){const l=new r2t(i);o=new bde(l),o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin);for(let g=0,u=e.length;g<u;g++){const c=e[g],d=c.url;if(Array.isArray(d)){const I=[];for(let h=0,m=d.length;h<m;h++){const p=d[h],f=a(p);f!==null&&(f instanceof HTMLImageElement?I.push(f):I.push(new mw(f.data,f.width,f.height)))}r[c.uuid]=new XS(I)}else{const I=a(c.url);r[c.uuid]=new XS(I)}}}return r}async parseImagesAsync(e){const i=this,n={};let r;async function o(s){if(typeof s=="string"){const a=s,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:i.resourcePath+a;return await r.loadAsync(l)}else return s.data?{data:Z7(s.type,s.data),width:s.width,height:s.height}:null}if(e!==void 0&&e.length>0){r=new bde(this.manager),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let s=0,a=e.length;s<a;s++){const l=e[s],g=l.url;if(Array.isArray(g)){const u=[];for(let c=0,d=g.length;c<d;c++){const I=g[c],h=await o(I);h!==null&&(h instanceof HTMLImageElement?u.push(h):u.push(new mw(h.data,h.width,h.height)))}n[l.uuid]=new XS(u)}else{const u=await o(l.url);n[l.uuid]=new XS(u)}}}return n}parseTextures(e,i){function n(o,s){return typeof o=="number"?o:(Nr("ObjectLoader.parseTexture: Constant should be in numeric form.",o),s[o])}const r={};if(e!==void 0)for(let o=0,s=e.length;o<s;o++){const a=e[o];a.image===void 0&&Nr('ObjectLoader: No "image" specified for',a.uuid),i[a.image]===void 0&&Nr("ObjectLoader: Undefined image",a.image);const l=i[a.image],g=l.data;let u;Array.isArray(g)?(u=new Mme,g.length===6&&(u.needsUpdate=!0)):(g&&g.data?u=new mw:u=new fI,g&&(u.needsUpdate=!0)),u.source=l,u.uuid=a.uuid,a.name!==void 0&&(u.name=a.name),a.mapping!==void 0&&(u.mapping=n(a.mapping,Uxr)),a.channel!==void 0&&(u.channel=a.channel),a.offset!==void 0&&u.offset.fromArray(a.offset),a.repeat!==void 0&&u.repeat.fromArray(a.repeat),a.center!==void 0&&u.center.fromArray(a.center),a.rotation!==void 0&&(u.rotation=a.rotation),a.wrap!==void 0&&(u.wrapS=n(a.wrap[0],PUt),u.wrapT=n(a.wrap[1],PUt)),a.format!==void 0&&(u.format=a.format),a.internalFormat!==void 0&&(u.internalFormat=a.internalFormat),a.type!==void 0&&(u.type=a.type),a.colorSpace!==void 0&&(u.colorSpace=a.colorSpace),a.minFilter!==void 0&&(u.minFilter=n(a.minFilter,UUt)),a.magFilter!==void 0&&(u.magFilter=n(a.magFilter,UUt)),a.anisotropy!==void 0&&(u.anisotropy=a.anisotropy),a.flipY!==void 0&&(u.flipY=a.flipY),a.generateMipmaps!==void 0&&(u.generateMipmaps=a.generateMipmaps),a.mipmapsAutoUpdate!==void 0&&(u.mipmapsAutoUpdate=a.mipmapsAutoUpdate),a.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(u.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(u.compareFunction=a.compareFunction),a.normalized!==void 0&&(u.normalized=a.normalized),a.userData!==void 0&&(u.userData=a.userData),r[a.uuid]=u}return r}parseObject(e,i,n,r,o){let s;function a(d){return i[d]===void 0&&Nr("ObjectLoader: Undefined geometry",d),i[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){const I=[];for(let h=0,m=d.length;h<m;h++){const p=d[h];n[p]===void 0&&Nr("ObjectLoader: Undefined material",p),I.push(n[p])}return I}return n[d]===void 0&&Nr("ObjectLoader: Undefined material",d),n[d]}}function g(d){return r[d]===void 0&&Nr("ObjectLoader: Undefined texture",d),r[d]}let u,c;switch(e.type){case"Scene":s=new Tzi,e.background!==void 0&&(Number.isInteger(e.background)?s.background=new eo(e.background):s.background=g(e.background)),e.environment!==void 0&&(s.environment=g(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?s.fog=new ADe(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(s.fog=new CDe(e.fog.color,e.fog.density)),e.fog.name!==""&&(s.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(s.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(s.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&s.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(s.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&s.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":s=new JC(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(s.focus=e.focus),e.zoom!==void 0&&(s.zoom=e.zoom),e.filmGauge!==void 0&&(s.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(s.filmOffset=e.filmOffset),e.view!==void 0&&(s.view=Object.assign({},e.view));break;case"OrthographicCamera":s=new XDe(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(s.zoom=e.zoom),e.view!==void 0&&(s.view=Object.assign({},e.view));break;case"AmbientLight":s=new SKi(e.color,e.intensity);break;case"DirectionalLight":s=new BKi(e.color,e.intensity),s.target=e.target||"";break;case"PointLight":s=new NKi(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":s=new MKi(e.color,e.intensity,e.width,e.height);break;case"SpotLight":s=new xKi(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),s.target=e.target||"",e.map!==void 0&&(s.map=g(e.map));break;case"HemisphereLight":s=new GKi(e.color,e.groundColor,e.intensity);break;case"LightProbe":const d=new o2t().fromArray(e.sh);s=new WKi(d,e.intensity);break;case"SkinnedMesh":u=a(e.geometry),c=l(e.material),s=new Ezi(u,c),e.bindMode!==void 0&&(s.bindMode=e.bindMode),e.bindMatrix!==void 0&&s.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(s.skeleton=e.skeleton);break;case"Mesh":u=a(e.geometry),c=l(e.material),s=new gf(u,c);break;case"InstancedMesh":u=a(e.geometry),c=l(e.material);const I=e.count,h=e.instanceMatrix,m=e.instanceColor;s=new Jzi(u,c,I),s.instanceMatrix=new f6(new Float32Array(h.array),16),m!==void 0&&(s.instanceColor=new f6(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":u=a(e.geometry),c=l(e.material),s=new _zi(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,c),s.geometry=u,s.perObjectFrustumCulled=e.perObjectFrustumCulled,s.sortObjects=e.sortObjects,s._drawRanges=e.drawRanges,s._reservedRanges=e.reservedRanges,s._geometryInfo=e.geometryInfo.map(p=>{let f=null,C=null;return p.boundingBox!==void 0&&(f=new qC().fromJSON(p.boundingBox)),p.boundingSphere!==void 0&&(C=new Pf().fromJSON(p.boundingSphere)),{...p,boundingBox:f,boundingSphere:C}}),s._instanceInfo=e.instanceInfo,s._availableInstanceIds=e.availableInstanceIds,s._availableGeometryIds=e.availableGeometryIds,s._nextIndexStart=e.nextIndexStart,s._nextVertexStart=e.nextVertexStart,s._geometryCount=e.geometryCount,s._maxInstanceCount=e.maxInstanceCount,s._maxVertexCount=e.maxVertexCount,s._maxIndexCount=e.maxIndexCount,s._geometryInitialized=e.geometryInitialized,s._matricesTexture=g(e.matricesTexture.uuid),s._indirectTexture=g(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(s._colorsTexture=g(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(s.boundingSphere=new Pf().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(s.boundingBox=new qC().fromJSON(e.boundingBox));break;case"LOD":s=new Lzi;break;case"Line":s=new fD(a(e.geometry),l(e.material));break;case"LineLoop":s=new jzi(a(e.geometry),l(e.material));break;case"LineSegments":s=new tW(a(e.geometry),l(e.material));break;case"PointCloud":case"Points":s=new Ozi(a(e.geometry),l(e.material));break;case"Sprite":s=new Kzi(l(e.material)),e.center!==void 0&&s.center.fromArray(e.center);break;case"Group":s=new w7;break;case"Bone":s=new zvt;break;default:s=new ng}if(s.uuid=e.uuid,e.name!==void 0&&(s.name=e.name),e.pivot!==void 0&&(s.pivot=new Vt().fromArray(e.pivot)),e.matrix!==void 0?(s.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(s.matrixAutoUpdate=e.matrixAutoUpdate),s.matrixAutoUpdate&&(s.matrix.decompose(s.position,s.quaternion,s.scale),s.pivot!==null&&s.position.copy(s.pivot).applyMatrix4(s.matrix).sub(s.pivot))):(e.position!==void 0&&s.position.fromArray(e.position),e.rotation!==void 0&&s.rotation.fromArray(e.rotation),e.quaternion!==void 0&&s.quaternion.fromArray(e.quaternion),e.scale!==void 0&&s.scale.fromArray(e.scale)),e.up!==void 0&&s.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(s.castShadow=e.castShadow),e.receiveShadow!==void 0&&(s.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(s.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(s.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(s.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(s.shadow.radius=e.shadow.radius),e.shadow.blurSamples!==void 0&&(s.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(s.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(s.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&s.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(s.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(s.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(s.visible=e.visible),e.frustumCulled!==void 0&&(s.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(s.renderOrder=e.renderOrder),e.static!==void 0&&(s.static=e.static),e.userData!==void 0&&(s.userData=e.userData),e.layers!==void 0&&(s.layers.mask=e.layers),e.children!==void 0){const d=e.children;for(let I=0;I<d.length;I++)s.add(this.parseObject(d[I],i,n,r,o))}if(e.animations!==void 0){const d=e.animations;for(let I=0;I<d.length;I++){const h=d[I];s.animations.push(o[h])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(s.autoUpdate=e.autoUpdate);const d=e.levels;for(let I=0;I<d.length;I++){const h=d[I],m=s.getObjectByProperty("uuid",h.object);m!==void 0&&s.addLevel(m,h.distance,h.hysteresis)}}return s}bindSkeletons(e,i){Object.keys(i).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){const r=i[n.skeleton];r===void 0?Nr("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(r,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(i){if(i.isDirectionalLight||i.isSpotLight){const n=i.target,r=e.getObjectByProperty("uuid",n);r!==void 0?i.target=r:i.target=new ng}})}}const Uxr={UVMapping:oDe,CubeReflectionMapping:Xk,CubeRefractionMapping:k4,EquirectangularReflectionMapping:oae,EquirectangularRefractionMapping:sae},PUt={RepeatWrapping:ode,ClampToEdgeWrapping:qb,MirroredRepeatWrapping:sde},UUt={NearestFilter:Gh,NearestMipmapNearestFilter:Gvt,NearestMipmapLinearFilter:v7,LinearFilter:dI,LinearMipmapNearestFilter:aae,LinearMipmapLinearFilter:$1},Hje=new WeakMap;class Qxr extends wy{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Nr("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Nr("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,i,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,s=HS.get(`image-bitmap:${e}`);if(s!==void 0){if(o.manager.itemStart(e),s.then){s.then(g=>{Hje.has(s)===!0?(r&&r(Hje.get(s)),o.manager.itemError(e),o.manager.itemEnd(e)):(i&&i(g),o.manager.itemEnd(e))});return}setTimeout(function(){i&&i(s),o.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(g){return g.blob()}).then(function(g){return createImageBitmap(g,Object.assign({},o.options,{colorSpaceConversion:"none"}))}).then(function(g){return HS.add(`image-bitmap:${e}`,g),i&&i(g),o.manager.itemEnd(e),g}).catch(function(g){r&&r(g),Hje.set(l,g),HS.remove(`image-bitmap:${e}`),o.manager.itemError(e),o.manager.itemEnd(e)});HS.add(`image-bitmap:${e}`,l),o.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}let Xbe,s2t=class{static getContext(){return Xbe===void 0&&(Xbe=new(window.AudioContext||window.webkitAudioContext)),Xbe}static setContext(e){Xbe=e}};class $xr extends wy{constructor(e){super(e)}load(e,i,n,r){const o=this,s=new Lk(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setResponseType("arraybuffer"),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(l){try{const g=l.slice(0),u=s2t.getContext(),c=e+"#decode";o.manager.itemStart(c),u.decodeAudioData(g,function(d){i(d),o.manager.itemEnd(c)}).catch(function(d){a(d),o.manager.itemEnd(c)})}catch(g){a(g)}},n,r);function a(l){r?r(l):Bo(l),o.manager.itemError(e)}}}const QUt=new Vs,$Ut=new Vs,CH=new Vs;class qxr{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new JC,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new JC,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){const i=this._cache;if(i.focus!==e.focus||i.fov!==e.fov||i.aspect!==e.aspect*this.aspect||i.near!==e.near||i.far!==e.far||i.zoom!==e.zoom||i.eyeSep!==this.eyeSep){i.focus=e.focus,i.fov=e.fov,i.aspect=e.aspect*this.aspect,i.near=e.near,i.far=e.far,i.zoom=e.zoom,i.eyeSep=this.eyeSep,CH.copy(e.projectionMatrix);const r=i.eyeSep/2,o=r*i.near/i.focus,s=i.near*Math.tan(JK*i.fov*.5)/i.zoom;let a,l;$Ut.elements[12]=-r,QUt.elements[12]=r,a=-s*i.aspect+o,l=s*i.aspect+o,CH.elements[0]=2*i.near/(l-a),CH.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(CH),a=-s*i.aspect-o,l=s*i.aspect-o,CH.elements[0]=2*i.near/(l-a),CH.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(CH)}this.cameraL.matrix.copy(e.matrixWorld).multiply($Ut),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(QUt),this.cameraR.matrixWorldNeedsUpdate=!0}}const oj=-90,sj=1;class dRe extends ng{constructor(e,i,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new JC(oj,sj,e,i);r.layers=this.layers,this.add(r);const o=new JC(oj,sj,e,i);o.layers=this.layers,this.add(o);const s=new JC(oj,sj,e,i);s.layers=this.layers,this.add(s);const a=new JC(oj,sj,e,i);a.layers=this.layers,this.add(a);const l=new JC(oj,sj,e,i);l.layers=this.layers,this.add(l);const g=new JC(oj,sj,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[n,r,o,s,a,l]=i;for(const g of i)this.remove(g);if(e===Ov)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===V4)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,s,a,l,g,u]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;const m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(i,o),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(i,s),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(i,a),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(i,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(i,g),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(i,u),e.setRenderTarget(c,d,I),e.xr.enabled=h,n.texture.needsPMREMUpdate=!0}}class YKi extends JC{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class VKi{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=eNr.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}
const AH=new Vt,Tje=new Of,tNr=new Vt,bH=new Vt,yH=new Vt;class iNr extends ng{constructor(){super(),this.type="AudioListener",this.context=s2t.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new VKi}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();const i=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(AH,Tje,tNr),bH.set(0,0,-1).applyQuaternion(Tje),yH.set(0,1,0).applyQuaternion(Tje),i.positionX){const n=this.context.currentTime+this.timeDelta;i.positionX.linearRampToValueAtTime(AH.x,n),i.positionY.linearRampToValueAtTime(AH.y,n),i.positionZ.linearRampToValueAtTime(AH.z,n),i.forwardX.linearRampToValueAtTime(bH.x,n),i.forwardY.linearRampToValueAtTime(bH.y,n),i.forwardZ.linearRampToValueAtTime(bH.z,n),i.upX.linearRampToValueAtTime(yH.x,n),i.upY.linearRampToValueAtTime(yH.y,n),i.upZ.linearRampToValueAtTime(yH.z,n)}else i.setPosition(AH.x,AH.y,AH.z),i.setOrientation(bH.x,bH.y,bH.z,yH.x,yH.y,yH.z)}}let FKi=class extends ng{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Nr("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Nr("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const i=this.context.createBufferSource();return i.buffer=this.buffer,i.loop=this.loop,i.loopStart=this.loopStart,i.loopEnd=this.loopEnd,i.onended=this.onEnded.bind(this),i.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=i,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Nr("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Nr("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,i=this.filters.length;e<i;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,i=this.filters.length;e<i;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Nr("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Nr("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Nr("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,i){return super.copy(e,i),e.sourceType!=="buffer"?(Nr("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}};const vH=new Vt,qUt=new Of,nNr=new Vt,ZH=new Vt;class rNr extends FKi{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,i,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=i,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(vH,qUt,nNr),ZH.set(0,0,1).applyQuaternion(qUt);const i=this.panner;if(i.positionX){const n=this.context.currentTime+this.listener.timeDelta;i.positionX.linearRampToValueAtTime(vH.x,n),i.positionY.linearRampToValueAtTime(vH.y,n),i.positionZ.linearRampToValueAtTime(vH.z,n),i.orientationX.linearRampToValueAtTime(ZH.x,n),i.orientationY.linearRampToValueAtTime(ZH.y,n),i.orientationZ.linearRampToValueAtTime(ZH.z,n)}else i.setPosition(vH.x,vH.y,vH.z),i.setOrientation(ZH.x,ZH.y,ZH.z)}}class oNr{constructor(e,i=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=i,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0;const i=this.getFrequencyData();for(let n=0;n<i.length;n++)e+=i[n];return e/i.length}}class DKi{constructor(e,i,n){this.binding=e,this.valueSize=n;let r,o,s;switch(i){case"quaternion":r=this._slerp,o=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,o=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,o=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=o,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,i){const n=this.buffer,r=this.valueSize,o=e*r+r;let s=this.cumulativeWeight;if(s===0){for(let a=0;a!==r;++a)n[o+a]=n[a];s=i}else{s+=i;const a=i/s;this._mixBufferRegion(n,o,0,a,r)}this.cumulativeWeight=s}accumulateAdditive(e){const i=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(i,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const i=this.valueSize,n=this.buffer,r=e*i+i,o=this.cumulativeWeight,s=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const l=i*this._origIndex;this._mixBufferRegion(n,r,l,1-o,i)}s>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*i,1,i);for(let l=i,g=i+i;l!==g;++l)if(n[l]!==n[l+i]){a.setValue(n,r);break}}saveOriginalState(){const e=this.binding,i=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(i,r);for(let o=n,s=r;o!==s;++o)i[o]=i[r+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,i=e+this.valueSize;for(let n=e;n<i;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,i=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[i+n]=this.buffer[e+n]}_select(e,i,n,r,o){if(r>=.5)for(let s=0;s!==o;++s)e[i+s]=e[n+s]}_slerp(e,i,n,r){Of.slerpFlat(e,i,e,i,e,n,r)}_slerpAdditive(e,i,n,r,o){const s=this._workIndex*o;Of.multiplyQuaternionsFlat(e,s,e,i,e,n),Of.slerpFlat(e,i,e,i,e,s,r)}_lerp(e,i,n,r,o){const s=1-r;for(let a=0;a!==o;++a){const l=i+a;e[l]=e[l]*s+e[n+a]*r}}_lerpAdditive(e,i,n,r,o){for(let s=0;s!==o;++s){const a=i+s;e[a]=e[a]+e[n+s]*r}}}const a2t="\\[\\]\\.:\\/",sNr=new RegExp("["+a2t+"]","g"),l2t="[^"+a2t+"]",aNr="[^"+a2t.replace("\\.","")+"]",lNr=/((?:WC+[\/:])*)/.source.replace("WC",l2t),gNr=/(WCOD+)?/.source.replace("WCOD",aNr),uNr=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",l2t),cNr=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",l2t),dNr=new RegExp("^"+lNr+gNr+uNr+cNr+"$"),INr=["material","materials","bones","map"];class hNr{constructor(e,i,n){const r=n||ug.parseTrackName(i);this._targetGroup=e,this._bindings=e.subscribe_(i,r)}getValue(e,i){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,i)}setValue(e,i){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=n.length;r!==o;++r)n[r].setValue(e,i)}bind(){const e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=e.length;i!==n;++i)e[i].bind()}unbind(){const e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=e.length;i!==n;++i)e[i].unbind()}}class ug{constructor(e,i,n){this.path=i,this.parsedPath=n||ug.parseTrackName(i),this.node=ug.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,i,n){return e&&e.isAnimationObjectGroup?new ug.Composite(e,i,n):new ug(e,i,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sNr,"")}static parseTrackName(e){const i=dNr.exec(e);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const o=n.nodeName.substring(r+1);INr.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,i){if(i===void 0||i===""||i==="."||i===-1||i===e.name||i===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(i);if(n!==void 0)return n}if(e.children){const n=function(o){for(let s=0;s<o.length;s++){const a=o[s];if(a.name===i||a.uuid===i)return a;const l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,i){e[i]=this.targetObject[this.propertyName]}_getValue_array(e,i){const n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)e[i++]=n[r]}_getValue_arrayElement(e,i){e[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,i){this.resolvedProperty.toArray(e,i)}_setValue_direct(e,i){this.targetObject[this.propertyName]=e[i]}_setValue_direct_setNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,i){const n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[i++]}_setValue_array_setNeedsUpdate(e,i){const n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,i){const n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,i){this.resolvedProperty[this.propertyIndex]=e[i]}_setValue_arrayElement_setNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,i){this.resolvedProperty.fromArray(e,i)}_setValue_fromArray_setNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,i){this.bind(),this.getValue(e,i)}_setValue_unbound(e,i){this.bind(),this.setValue(e,i)}bind(){let e=this.node;const i=this.parsedPath,n=i.objectName,r=i.propertyName;let o=i.propertyIndex;if(e||(e=ug.findNode(this.rootNode,i.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Nr("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let g=i.objectIndex;switch(n){case"materials":if(!e.material){Bo("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Bo("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Bo("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===g){g=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Bo("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Bo("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Bo("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(g!==void 0){if(e[g]===void 0){Bo("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[g]}}const s=e[r];if(s===void 0){const g=i.nodeName;Bo("PropertyBinding: Trying to update property for track: "+g+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Bo("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Bo("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=o}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ug.Composite=hNr;ug.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ug.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ug.prototype.GetterByBindingType=[ug.prototype._getValue_direct,ug.prototype._getValue_array,ug.prototype._getValue_arrayElement,ug.prototype._getValue_toArray];ug.prototype.SetterByBindingTypeAndVersioning=[[ug.prototype._setValue_direct,ug.prototype._setValue_direct_setNeedsUpdate,ug.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_array,ug.prototype._setValue_array_setNeedsUpdate,ug.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_arrayElement,ug.prototype._setValue_arrayElement_setNeedsUpdate,ug.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_fromArray,ug.prototype._setValue_fromArray_setNeedsUpdate,ug.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class mNr{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Ow(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const e={};this._indicesByUUID=e;for(let n=0,r=arguments.length;n!==r;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const i=this;this.stats={objects:{get total(){return i._objects.length},get inUse(){return this.total-i.nCachedObjects_}},get bindingsPerObject(){return i._bindings.length}}}add(){const e=this._objects,i=this._indicesByUUID,n=this._paths,r=this._parsedPaths,o=this._bindings,s=o.length;let a,l=e.length,g=this.nCachedObjects_;for(let u=0,c=arguments.length;u!==c;++u){const d=arguments[u],I=d.uuid;let h=i[I];if(h===void 0){h=l++,i[I]=h,e.push(d);for(let m=0,p=s;m!==p;++m)o[m].push(new ug(d,n[m],r[m]))}else if(h<g){a=e[h];const m=--g,p=e[m];i[p.uuid]=h,e[h]=p,i[I]=m,e[m]=d;for(let f=0,C=s;f!==C;++f){const A=o[f],b=A[m];let v=A[h];A[h]=b,v===void 0&&(v=new ug(d,n[f],r[f])),A[m]=v}}else e[h]!==a&&Bo("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=g}remove(){const e=this._objects,i=this._indicesByUUID,n=this._bindings,r=n.length;let o=this.nCachedObjects_;for(let s=0,a=arguments.length;s!==a;++s){const l=arguments[s],g=l.uuid,u=i[g];if(u!==void 0&&u>=o){const c=o++,d=e[c];i[d.uuid]=u,e[u]=d,i[g]=c,e[c]=l;for(let I=0,h=r;I!==h;++I){const m=n[I],p=m[c],f=m[u];m[u]=p,m[c]=f}}}this.nCachedObjects_=o}uncache(){const e=this._objects,i=this._indicesByUUID,n=this._bindings,r=n.length;let o=this.nCachedObjects_,s=e.length;for(let a=0,l=arguments.length;a!==l;++a){const g=arguments[a],u=g.uuid,c=i[u];if(c!==void 0)if(delete i[u],c<o){const d=--o,I=e[d],h=--s,m=e[h];c!==d&&(i[I.uuid]=c),e[c]=I,d!==h&&(i[m.uuid]=d),e[d]=m,e.pop();for(let p=0,f=r;p!==f;++p){const C=n[p],A=C[d],b=C[h];C[c]=A,C[d]=b,C.pop()}}else{const d=--s,I=e[d];c!==d&&(i[I.uuid]=c),e[c]=I,e.pop();for(let h=0,m=r;h!==m;++h){const p=n[h];p[c]=p[d],p.pop()}}}this.nCachedObjects_=o}subscribe_(e,i){const n=this._bindingsIndicesByPath;let r=n[e];const o=this._bindings;if(r!==void 0)return o[r];const s=this._paths,a=this._parsedPaths,l=this._objects,g=l.length,u=this.nCachedObjects_,c=new Array(g);r=o.length,n[e]=r,s.push(e),a.push(i),o.push(c);for(let d=u,I=l.length;d!==I;++d){const h=l[d];c[d]=new ug(h,e,i)}return c}unsubscribe_(e){const i=this._bindingsIndicesByPath,n=i[e];if(n!==void 0){const r=this._paths,o=this._parsedPaths,s=this._bindings,a=s.length-1,l=s[a],g=r[a];i[g]=n,s[n]=l,s.pop(),o[n]=o[a],o.pop(),r[n]=r[a],r.pop()}}}class XKi{constructor(e,i,n=null,r=i.blendMode){this._mixer=e,this._clip=i,this._localRoot=n,this.blendMode=r;const o=i.tracks,s=o.length,a=new Array(s),l={endingStart:Wz,endingEnd:Wz};for(let g=0;g!==s;++g){const u=o[g].createInterpolant(null);a[g]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Zzi,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,i){return this.loop=e,this.repetitions=i,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,i,n=!1){if(e.fadeOut(i),this.fadeIn(i),n===!0){const r=this._clip.duration,o=e._clip.duration,s=o/r,a=r/o;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,s,i),this.warp(a,1,i)}return this}crossFadeTo(e,i,n=!1){return e.crossFadeFrom(this,i,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,i,n){const r=this._mixer,o=r.time,s=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,g=a.sampleValues;return l[0]=o,l[1]=o+n,g[0]=e/s,g[1]=i/s,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,i,n,r){if(!this.enabled){this._updateWeight(e);return}const o=this._startTime;if(o!==null){const l=(e-o)*n;l<0||n===0?i=0:(this._startTime=null,i=n*l)}i*=this._updateTimeScale(e);const s=this._updateTime(i),a=this._updateWeight(e);if(a>0){const l=this._interpolants,g=this._propertyBindings;switch(this.blendMode){case Rvt:for(let u=0,c=l.length;u!==c;++u)l[u].evaluate(s),g[u].accumulateAdditive(a);break;case dDe:default:for(let u=0,c=l.length;u!==c;++u)l[u].evaluate(s),g[u].accumulate(r,a)}}}_updateWeight(e){let i=0;if(this.enabled){i=this.weight;const n=this._weightInterpolant;if(n!==null){const r=n.evaluate(e)[0];i*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=i,i}_updateTimeScale(e){let i=0;if(!this.paused){i=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const r=n.evaluate(e)[0];i*=r,e>n.parameterPositions[1]&&(i===0?this.paused=!0:(this._restoreTimeScale!==null&&(i=this._restoreTimeScale),this.timeScale=i),this.stopWarping())}}return this._effectiveTimeScale=i,i}_updateTime(e){const i=this._clip.duration,n=this.loop;let r=this.time+e,o=this._loopCount;const s=n===wzi;if(e===0)return o===-1?r:s&&(o&1)===1?i-r:r;if(n===vzi){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=i)r=i;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(o===-1&&(e>=0?(o=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),r>=i||r<0){const a=Math.floor(r/i);r-=i*a,o+=Math.abs(a);const l=this.repetitions-o;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?i:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const g=e<0;this._setEndings(g,!g,s)}else this._setEndings(!1,!1,s);this._loopCount=o,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=o,this.time=r;if(s&&(o&1)===1)return i-r}return r}_setEndings(e,i,n){const r=this._interpolantSettings;n?(r.endingStart=Rz,r.endingEnd=Rz):(e?r.endingStart=this.zeroSlopeAtStart?Rz:Wz:r.endingStart=ude,i?r.endingEnd=this.zeroSlopeAtEnd?Rz:Wz:r.endingEnd=ude)}_scheduleFading(e,i,n){const r=this._mixer,o=r.time;let s=this._weightInterpolant;s===null&&(s=r._lendControlInterpolant(),this._weightInterpolant=s);const a=s.parameterPositions,l=s.sampleValues;return a[0]=o,l[0]=i,a[1]=o+e,l[1]=n,this}}const pNr=new Float32Array(1);class fNr extends AN{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,i){const n=e._localRoot||this._root,r=e._clip.tracks,o=r.length,s=e._propertyBindings,a=e._interpolants,l=n.uuid,g=this._bindingsByRootAndName;let u=g[l];u===void 0&&(u={},g[l]=u);for(let c=0;c!==o;++c){const d=r[c],I=d.name;let h=u[I];if(h!==void 0)++h.referenceCount,s[c]=h;else{if(h=s[c],h!==void 0){h._cacheIndex===null&&(++h.referenceCount,this._addInactiveBinding(h,l,I));continue}const m=i&&i._propertyBindings[c].binding.parsedPath;h=new DKi(ug.create(n,I,m),d.ValueTypeName,d.getValueSize()),++h.referenceCount,this._addInactiveBinding(h,l,I),s[c]=h}a[c].resultBuffer=h.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,r=e._clip.uuid,o=this._actionsByClip[r];this._bindAction(e,o&&o.knownActions[0]),this._addInactiveAction(e,r,n)}const i=e._propertyBindings;for(let n=0,r=i.length;n!==r;++n){const o=i[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const i=e._propertyBindings;for(let n=0,r=i.length;n!==r;++n){const o=i[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const i=e._cacheIndex;return i!==null&&i<this._nActiveActions}_addInactiveAction(e,i,n){const r=this._actions,o=this._actionsByClip;let s=o[i];if(s===void 0)s={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,o[i]=s;else{const a=s.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),s.actionByRoot[n]=e}_removeInactiveAction(e){const i=this._actions,n=i[i.length-1],r=e._cacheIndex;n._cacheIndex=r,i[r]=n,i.pop(),e._cacheIndex=null;const o=e._clip.uuid,s=this._actionsByClip,a=s[o],l=a.knownActions,g=l[l.length-1],u=e._byClipCacheIndex;g._byClipCacheIndex=u,l[u]=g,l.pop(),e._byClipCacheIndex=null;const c=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete c[d],l.length===0&&delete s[o],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const i=e._propertyBindings;for(let n=0,r=i.length;n!==r;++n){const o=i[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(e){const i=this._actions,n=e._cacheIndex,r=this._nActiveActions++,o=i[r];e._cacheIndex=r,i[r]=e,o._cacheIndex=n,i[n]=o}_takeBackAction(e){const i=this._actions,n=e._cacheIndex,r=--this._nActiveActions,o=i[r];e._cacheIndex=r,i[r]=e,o._cacheIndex=n,i[n]=o}_addInactiveBinding(e,i,n){const r=this._bindingsByRootAndName,o=this._bindings;let s=r[i];s===void 0&&(s={},r[i]=s),s[n]=e,e._cacheIndex=o.length,o.push(e)}_removeInactiveBinding(e){const i=this._bindings,n=e.binding,r=n.rootNode.uuid,o=n.path,s=this._bindingsByRootAndName,a=s[r],l=i[i.length-1],g=e._cacheIndex;l._cacheIndex=g,i[g]=l,i.pop(),delete a[o],Object.keys(a).length===0&&delete s[r]}_lendBinding(e){const i=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,o=i[r];e._cacheIndex=r,i[r]=e,o._cacheIndex=n,i[n]=o}_takeBackBinding(e){const i=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,o=i[r];e._cacheIndex=r,i[r]=e,o._cacheIndex=n,i[n]=o}_lendControlInterpolant(){const e=this._controlInterpolants,i=this._nActiveControlInterpolants++;let n=e[i];return n===void 0&&(n=new t2t(new Float32Array(2),new Float32Array(2),1,pNr),n.__cacheIndex=i,e[i]=n),n}_takeBackControlInterpolant(e){const i=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,o=i[r];e.__cacheIndex=r,i[r]=e,o.__cacheIndex=n,i[n]=o}clipAction(e,i,n){const r=i||this._root,o=r.uuid;let s=typeof e=="string"?Ade.findByName(r,e):e;const a=s!==null?s.uuid:e,l=this._actionsByClip[a];let g=null;if(n===void 0&&(s!==null?n=s.blendMode:n=dDe),l!==void 0){const c=l.actionByRoot[o];if(c!==void 0&&c.blendMode===n)return c;g=l.knownActions[0],s===null&&(s=g._clip)}if(s===null)return null;const u=new XKi(this,s,i,n);return this._bindAction(u,g),this._addInactiveAction(u,a,o),u}existingAction(e,i){const n=i||this._root,r=n.uuid,o=typeof e=="string"?Ade.findByName(n,e):e,s=o?o.uuid:e,a=this._actionsByClip[s];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){const e=this._actions,i=this._nActiveActions;for(let n=i-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const i=this._actions,n=this._nActiveActions,r=this.time+=e,o=Math.sign(e),s=this._accuIndex^=1;for(let g=0;g!==n;++g)i[g]._update(r,e,o,s);const a=this._bindings,l=this._nActiveBindings;for(let g=0;g!==l;++g)a[g].apply(s);return this}setTime(e){this.time=0;for(let i=0;i<this._actions.length;i++)this._actions[i].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const i=this._actions,n=e.uuid,r=this._actionsByClip,o=r[n];if(o!==void 0){const s=o.knownActions;for(let a=0,l=s.length;a!==l;++a){const g=s[a];this._deactivateAction(g);const u=g._cacheIndex,c=i[i.length-1];g._cacheIndex=null,g._byClipCacheIndex=null,c._cacheIndex=u,i[u]=c,i.pop(),this._removeInactiveBindingsForAction(g)}delete r[n]}}uncacheRoot(e){const i=e.uuid,n=this._actionsByClip;for(const s in n){const a=n[s].actionByRoot,l=a[i];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const r=this._bindingsByRootAndName,o=r[i];if(o!==void 0)for(const s in o){const a=o[s];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,i){const n=this.existingAction(e,i);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class CNr extends Dvt{constructor(e=1,i=1,n=1,r={}){super(e,i,r),this.isRenderTarget3D=!0,this.depth=n;for(let o=0;o<this.textures.length;o++){const s=new pDe(null,e,i,n);s.isRenderTargetTexture=!0,s.renderTarget=this,this.textures[o]=s}this._setTextureOptions(r)}}class g2t{constructor(e){this.value=e}clone(){return new g2t(this.value.clone===void 0?this.value:this.value.clone())}}let ANr=0;class bNr extends AN{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:ANr++}),this.name="",this.usage=IDe,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){const i=this.uniforms.indexOf(e);return i!==-1&&this.uniforms.splice(i,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;const i=e.uniforms;this.uniforms.length=0;for(let n=0,r=i.length;n<r;n++){const o=i[n];Array.isArray(o)?this.uniforms.push(o.map(s=>s.clone())):this.uniforms.push(o.clone())}return this}clone(){return new this.constructor().copy(this)}}class yNr extends bDe{constructor(e,i,n=1){super(e,i),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const i=super.clone(e);return i.meshPerAttribute=this.meshPerAttribute,i}toJSON(e){const i=super.toJSON(e);return i.isInstancedInterleavedBuffer=!0,i.meshPerAttribute=this.meshPerAttribute,i}}class vNr{constructor(e,i,n,r,o,s=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=i,this.itemSize=n,this.elementSize=r,this.count=o,this.normalized=s,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,i){return this.type=e,this.elementSize=i,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}}const eQt=new Vs;class ZNr{constructor(e,i,n=0,r=1/0){this.ray=new VE(e,i),this.near=n,this.far=r,this.camera=null,this.layers=new fDe,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Bo("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return eQt.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eQt),this}intersectObject(e,i=!0,n=[]){return Yat(e,this,n,i),n.sort(tQt),n}intersectObjects(e,i=!0,n=[]){for(let r=0,o=e.length;r<o;r++)Yat(e[r],this,n,i);return n.sort(tQt),n}}

class wNr{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Nr("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}class Vat{constructor(e=1,i=0,n=0){this.radius=e,this.phi=i,this.theta=n}set(e,i,n){return this.radius=e,this.phi=i,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Zs(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,n){return this.radius=Math.sqrt(e*e+i*i+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Zs(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class GNr{constructor(e=1,i=0,n=0){this.radius=e,this.theta=i,this.y=n}set(e,i,n){return this.radius=e,this.theta=i,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=i,this}clone(){return new this.constructor().copy(this)}}class xNr{static{this.prototype.isMatrix2=!0}constructor(e,i,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let n=0;n<4;n++)this.elements[n]=e[n+i];return this}set(e,i,n,r){const o=this.elements;return o[0]=e,o[2]=i,o[1]=n,o[3]=r,this}}const iQt=new vn;class HKi{constructor(e=new vn(1/0,1/0),i=new vn(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromPoints(e){this.makeEmpty();for(let i=0,n=e.length;i<n;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const n=iQt.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,iQt).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const nQt=new Vt,Hbe=new Vt,aj=new Vt,lj=new Vt,zje=new Vt,NNr=new Vt,BNr=new Vt;class SNr{constructor(e=new Vt,i=new Vt){this.start=e,this.end=i}set(e,i){return this.start.copy(e),this.end.copy(i),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,i){return this.delta(i).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,i){nQt.subVectors(e,this.start),Hbe.subVectors(this.end,this.start);const n=Hbe.dot(Hbe);if(n===0)return 0;let o=Hbe.dot(nQt)/n;return i&&(o=Zs(o,0,1)),o}closestPointToPoint(e,i,n){const r=this.closestPointToPointParameter(e,i);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,i=NNr,n=BNr){const r=10000000000000001e-32;let o,s;const a=this.start,l=e.start,g=this.end,u=e.end;aj.subVectors(g,a),lj.subVectors(u,l),zje.subVectors(a,l);const c=aj.dot(aj),d=lj.dot(lj),I=lj.dot(zje);if(c<=r&&d<=r)return i.copy(a),n.copy(l),i.distanceToSquared(n);if(c<=r)o=0,s=I/d,s=Zs(s,0,1);else{const h=aj.dot(zje);if(d<=r)s=0,o=Zs(-h/c,0,1);else{const m=aj.dot(lj),p=c*d-m*m;p!==0?o=Zs((m*I-h*d)/p,0,1):o=0,s=(m*o+I)/d,s<0?(s=0,o=Zs(-h/c,0,1)):s>1&&(s=1,o=Zs((m-h)/c,0,1))}}return i.copy(a).addScaledVector(aj,o),n.copy(l).addScaledVector(lj,s),i.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const rQt=new Vt;class MNr extends ng{constructor(e,i){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=i,this.type="SpotLightHelper";const n=new Na,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let s=0,a=1,l=32;s<l;s++,a++){const g=s/l*Math.PI*2,u=a/l*Math.PI*2;r.push(Math.cos(g),Math.sin(g),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new ao(r,3));const o=new RA({fog:!1,toneMapped:!1});this.cone=new tW(n,o),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;const e=this.light.distance?this.light.distance:1e3,i=e*Math.tan(this.light.angle);this.cone.scale.set(i,i,e),rQt.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(rQt),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const C3=new Vt,Tbe=new Vs,Kje=new Vs;class WNr extends tW{constructor(e){const i=TKi(e),n=new Na,r=[],o=[];for(let g=0;g<i.length;g++){const u=i[g];u.parent&&u.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),o.push(0,0,0),o.push(0,0,0))}n.setAttribute("position",new ao(r,3)),n.setAttribute("color",new ao(o,3));const s=new RA({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,s),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=i,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;const a=new eo(255),l=new eo(65280);this.setColors(a,l)}updateMatrixWorld(e){const i=this.bones,n=this.geometry,r=n.getAttribute("position");Kje.copy(this.root.matrixWorld).invert();for(let o=0,s=0;o<i.length;o++){const a=i[o];a.parent&&a.parent.isBone&&(Tbe.multiplyMatrices(Kje,a.matrixWorld),C3.setFromMatrixPosition(Tbe),r.setXYZ(s,C3.x,C3.y,C3.z),Tbe.multiplyMatrices(Kje,a.parent.matrixWorld),C3.setFromMatrixPosition(Tbe),r.setXYZ(s+1,C3.x,C3.y,C3.z),s+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,i){const r=this.geometry.getAttribute("color");for(let o=0;o<r.count;o+=2)r.setXYZ(o,e.r,e.g,e.b),r.setXYZ(o+1,i.r,i.g,i.b);return r.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}
class RNr extends gf{constructor(e,i,n){const r=new j$(i,4,2),o=new FE({wireframe:!0,fog:!1,toneMapped:!1});super(r,o),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const kNr=new Vt,oQt=new eo,sQt=new eo;class YNr extends ng{constructor(e,i,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const r=new kme(i);r.rotateY(Math.PI*.5),this.material=new FE({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);const o=r.getAttribute("position"),s=new Float32Array(o.count*3);r.setAttribute("color",new rd(s,3)),this.add(new gf(r,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{const i=e.geometry.getAttribute("color");oQt.copy(this.light.color),sQt.copy(this.light.groundColor);for(let n=0,r=i.count;n<r;n++){const o=n<r/2?oQt:sQt;i.setXYZ(n,o.r,o.g,o.b)}i.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(kNr.setFromMatrixPosition(this.light.matrixWorld).negate())}}class VNr extends tW{constructor(e=10,i=10,n=4473924,r=8947848){n=new eo(n),r=new eo(r);const o=i/2,s=e/i,a=e/2,l=[],g=[];for(let d=0,I=0,h=-a;d<=i;d++,h+=s){l.push(-a,0,h,a,0,h),l.push(h,0,-a,h,0,a);const m=d===o?n:r;m.toArray(g,I),I+=3,m.toArray(g,I),I+=3,m.toArray(g,I),I+=3,m.toArray(g,I),I+=3}const u=new Na;u.setAttribute("position",new ao(l,3)),u.setAttribute("color",new ao(g,3));const c=new RA({vertexColors:!0,toneMapped:!1});super(u,c),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class FNr extends tW{constructor(e=10,i=16,n=8,r=64,o=4473924,s=8947848){o=new eo(o),s=new eo(s);const a=[],l=[];if(i>1)for(let c=0;c<i;c++){const d=c/i*(Math.PI*2),I=Math.sin(d)*e,h=Math.cos(d)*e;a.push(0,0,0),a.push(I,0,h);const m=c&1?o:s;l.push(m.r,m.g,m.b),l.push(m.r,m.g,m.b)}for(let c=0;c<n;c++){const d=c&1?o:s,I=e-e/n*c;for(let h=0;h<r;h++){let m=h/r*(Math.PI*2),p=Math.sin(m)*I,f=Math.cos(m)*I;a.push(p,0,f),l.push(d.r,d.g,d.b),m=(h+1)/r*(Math.PI*2),p=Math.sin(m)*I,f=Math.cos(m)*I,a.push(p,0,f),l.push(d.r,d.g,d.b)}}const g=new Na;g.setAttribute("position",new ao(a,3)),g.setAttribute("color",new ao(l,3));const u=new RA({vertexColors:!0,toneMapped:!1});super(g,u),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}const aQt=new Vt,zbe=new Vt,lQt=new Vt;class DNr extends ng{constructor(e,i,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",i===void 0&&(i=1);let r=new Na;r.setAttribute("position",new ao([-i,i,0,i,i,0,i,-i,0,-i,-i,0,-i,i,0],3));const o=new RA({fog:!1,toneMapped:!1});this.lightPlane=new fD(r,o),this.add(this.lightPlane),r=new Na,r.setAttribute("position",new ao([0,0,0,0,0,1],3)),this.targetLine=new fD(r,o),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),aQt.setFromMatrixPosition(this.light.matrixWorld),zbe.setFromMatrixPosition(this.light.target.matrixWorld),lQt.subVectors(zbe,aQt),this.lightPlane.lookAt(zbe),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(zbe),this.targetLine.scale.z=lQt.length()}}const Kbe=new Vt,SI=new DDe;class XNr extends tW{constructor(e){const i=new Na,n=new RA({color:16777215,vertexColors:!0,toneMapped:!1}),r=[],o=[],s={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(h,m){l(h),l(m)}function l(h){r.push(0,0,0),o.push(0,0,0),s[h]===void 0&&(s[h]=[]),s[h].push(r.length/3-1)}i.setAttribute("position",new ao(r,3)),i.setAttribute("color",new ao(o,3)),super(i,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=s,this.update();const g=new eo(16755200),u=new eo(16711680),c=new eo(43775),d=new eo(16777215),I=new eo(3355443);this.setColors(g,u,c,d,I)}setColors(e,i,n,r,o){const a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,i.r,i.g,i.b),a.setXYZ(25,i.r,i.g,i.b),a.setXYZ(26,i.r,i.g,i.b),a.setXYZ(27,i.r,i.g,i.b),a.setXYZ(28,i.r,i.g,i.b),a.setXYZ(29,i.r,i.g,i.b),a.setXYZ(30,i.r,i.g,i.b),a.setXYZ(31,i.r,i.g,i.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,r.r,r.g,r.b),a.setXYZ(39,r.r,r.g,r.b),a.setXYZ(40,o.r,o.g,o.b),a.setXYZ(41,o.r,o.g,o.b),a.setXYZ(42,o.r,o.g,o.b),a.setXYZ(43,o.r,o.g,o.b),a.setXYZ(44,o.r,o.g,o.b),a.setXYZ(45,o.r,o.g,o.b),a.setXYZ(46,o.r,o.g,o.b),a.setXYZ(47,o.r,o.g,o.b),a.setXYZ(48,o.r,o.g,o.b),a.setXYZ(49,o.r,o.g,o.b),a.needsUpdate=!0,this}update(){const e=this.geometry,i=this.pointMap,n=1,r=1;let o,s;if(SI.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)o=1,s=0;else if(this.camera.coordinateSystem===Ov)o=-1,s=1;else if(this.camera.coordinateSystem===V4)o=0,s=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);hh("c",i,e,SI,0,0,o),hh("t",i,e,SI,0,0,s),hh("n1",i,e,SI,-n,-r,o),hh("n2",i,e,SI,n,-r,o),hh("n3",i,e,SI,-n,r,o),hh("n4",i,e,SI,n,r,o),hh("f1",i,e,SI,-n,-r,s),hh("f2",i,e,SI,n,-r,s),hh("f3",i,e,SI,-n,r,s),hh("f4",i,e,SI,n,r,s),hh("u1",i,e,SI,n*.7,r*1.1,o),hh("u2",i,e,SI,-n*.7,r*1.1,o),hh("u3",i,e,SI,0,r*2,o),hh("cf1",i,e,SI,-n,0,s),hh("cf2",i,e,SI,n,0,s),hh("cf3",i,e,SI,0,-r,s),hh("cf4",i,e,SI,0,r,s),hh("cn1",i,e,SI,-n,0,o),hh("cn2",i,e,SI,n,0,o),hh("cn3",i,e,SI,0,-r,o),hh("cn4",i,e,SI,0,r,o),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}
const Lbe=new qC;class HNr extends tW{constructor(e,i=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),o=new Na;o.setIndex(new rd(n,1)),o.setAttribute("position",new rd(r,3)),super(o,new RA({color:i,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Lbe.setFromObject(this.object),Lbe.isEmpty())return;const e=Lbe.min,i=Lbe.max,n=this.geometry.attributes.position,r=n.array;r[0]=i.x,r[1]=i.y,r[2]=i.z,r[3]=e.x,r[4]=i.y,r[5]=i.z,r[6]=e.x,r[7]=e.y,r[8]=i.z,r[9]=i.x,r[10]=e.y,r[11]=i.z,r[12]=i.x,r[13]=i.y,r[14]=e.z,r[15]=e.x,r[16]=i.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=i.x,r[22]=e.y,r[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,i){return super.copy(e,i),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class TNr extends tW{constructor(e,i=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],o=new Na;o.setIndex(new rd(n,1)),o.setAttribute("position",new ao(r,3)),super(o,new RA({color:i,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const i=this.box;i.isEmpty()||(i.getCenter(this.position),i.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class zNr extends fD{constructor(e,i=1,n=16776960){const r=n,o=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],s=new Na;s.setAttribute("position",new ao(o,3)),s.computeBoundingSphere(),super(s,new RA({color:r,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=i;const a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Na;l.setAttribute("position",new ao(a,3)),l.computeBoundingSphere(),this.add(new gf(l,new FE({color:r,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const gQt=new Vt;let Ebe,Lje;class KNr extends ng{constructor(e=new Vt(0,0,1),i=new Vt(0,0,0),n=1,r=16776960,o=n*.2,s=o*.2){super(),this.type="ArrowHelper",Ebe===void 0&&(Ebe=new Na,Ebe.setAttribute("position",new ao([0,0,0,0,1,0],3)),Lje=new Wme(.5,1,5,1),Lje.translate(0,-.5,0)),this.position.copy(i),this.line=new fD(Ebe,new RA({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new gf(Lje,new FE({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,o,s)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{gQt.set(e.z,0,-e.x).normalize();const i=Math.acos(e.y);this.quaternion.setFromAxisAngle(gQt,i)}}setLength(e,i=e*.2,n=i*.2){this.line.scale.set(1,Math.max(1e-4,e-i),1),this.line.updateMatrix(),this.cone.scale.set(n,i,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class LNr extends tW{constructor(e=1){const i=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new Na;r.setAttribute("position",new ao(i,3)),r.setAttribute("color",new ao(n,3));const o=new RA({vertexColors:!0,toneMapped:!1});super(r,o),this.type="AxesHelper"}setColors(e,i,n){const r=new eo,o=this.geometry.attributes.color.array;return r.set(e),r.toArray(o,0),r.toArray(o,3),r.set(i),r.toArray(o,6),r.toArray(o,9),r.set(n),r.toArray(o,12),r.toArray(o,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class ENr{constructor(){this.type="ShapePath",this.color=new eo,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,i){return this.currentPath=new mde,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,i),this}lineTo(e,i){return this.currentPath.lineTo(e,i),this}quadraticCurveTo(e,i,n,r){return this.currentPath.quadraticCurveTo(e,i,n,r),this}bezierCurveTo(e,i,n,r,o,s){return this.currentPath.bezierCurveTo(e,i,n,r,o,s),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,g){let u=!1;const c=g.length;for(let d=0,I=c-1;d<c;I=d++){const h=g[d],m=g[I];h.y>l.y!=m.y>l.y&&l.x<(m.x-h.x)*(l.y-h.y)/(m.y-h.y)+h.x&&(u=!u)}return u}function i(l,g){const u=g.getCenter(new vn);if(e(u,l))return u;const c=u.y,d=[],I=l.length;for(let h=0;h<I;h++){const m=l[h],p=l[(h+1)%I];if(m.y>c!=p.y>c){const f=m.x+(c-m.y)*(p.x-m.x)/(p.y-m.y);d.push(f)}}return d.length>1&&(d.sort((h,m)=>h-m),u.x=(d[0]+d[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Nr('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");const r=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),o=[];for(const l of this.subPaths){const g=l.getPoints();if(g.length<3)continue;const u=q1.area(g);if(u===0)continue;const c=new HKi;for(let d=0;d<g.length;d++)c.expandByPoint(g[d]);o.push({subPath:l,points:g,boundingBox:c,interiorPoint:i(g,c),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}o.sort((l,g)=>g.absArea-l.absArea);for(let l=0;l<o.length;l++){const g=o[l];let u=0;for(let c=l-1;c>=0;c--){const d=o[c];if(d.boundingBox.containsBox(g.boundingBox)&&e(g.interiorPoint,d.points)){g.container=d.exclude?d.container:d,u=d.winding,g.winding+=u;break}}r(g.winding)===r(u)&&(g.exclude=!0)}for(const l of o)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");const s=[],a=new Map;for(const l of o){if(l.exclude||l.role!=="outer")continue;const g=new _$;g.curves=l.subPath.curves,s.push(g),a.set(l,g)}for(const l of o){if(l.exclude||l.role!=="hole")continue;const g=a.get(l.container);if(!g)continue;const u=new mde;u.curves=l.subPath.curves,g.holes.push(u)}return s}}class zKi extends AN{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}




class PNr{static contain(e,i){return JNr(e,i)}static cover(e,i){return _Nr(e,i)}static fill(e){return jNr(e)}static getByteLength(e,i,n,r){return Fat(e,i,n,r)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rDe}}));typeof window<"u"&&(window.__THREE__?Nr("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rDe);

var QNr=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$Nr=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qNr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eBr=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tBr=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iBr=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nBr=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rBr=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oBr=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,sBr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aBr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lBr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gBr=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,uBr=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,cBr=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dBr=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,IBr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hBr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mBr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pBr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fBr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,CBr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ABr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,bBr=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yBr=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,vBr=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ZBr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wBr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GBr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xBr="gl_FragColor = linearToOutputTexel( gl_FragColor );",NBr=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,BBr=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,SBr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,MBr=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,WBr=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RBr=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kBr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YBr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,VBr=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FBr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DBr=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,XBr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HBr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,TBr=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zBr=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,KBr=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,LBr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,EBr=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JBr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_Br=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jBr=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,OBr=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,PBr=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,UBr=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,QBr=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$Br=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qBr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eSr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tSr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iSr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nSr=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rSr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oSr=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sSr=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aSr=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lSr=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gSr=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uSr=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cSr=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dSr=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ISr=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hSr=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mSr=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pSr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fSr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CSr=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ASr=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bSr=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ySr=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vSr=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ZSr=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wSr=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GSr=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,xSr=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,NSr=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BSr=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,SSr=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,MSr=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WSr=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RSr=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,kSr=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,YSr=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,VSr=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,FSr=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DSr=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,XSr=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HSr=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,TSr=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zSr=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,KSr=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,LSr=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ESr=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,JSr=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_Sr=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jSr=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,OSr=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,PSr=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
