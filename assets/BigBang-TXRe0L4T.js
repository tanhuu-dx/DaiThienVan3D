import{Fn as e,In as t,J as n,Mn as r,Ot as i,W as a,Y as o,g as s,ht as c,ir as l,jn as u}from"./three.core-DEqBeNVe.js";import{c as d,l as f,n as p,r as m}from"./chunks-D9KyNNbz.js";import{F as h}from"./index-uXGQtYv7.js";import{n as g,t as _}from"./noise3D-C6KhfUno.js";import{spline as v,step as y}from"./EuropaDive-CkeiTJo9.js";import{i as b,l as x,n as S,r as C,s as w,u as T}from"./bigbang-Dx7v_X82.js";var E=e=>({value:new s(e)});function D(e){return new r({side:1,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:_()},uTime:{value:0},uZoom:{value:0},uRidge:{value:0},uBias:{value:0},uFine:{value:1},uGain:{value:1},uFill:{value:0},uLow:E(`#000`),uMid:E(`#000`),uHigh:E(`#000`),uMap:{value:null},uSky:{value:0},uTint:{value:0}},vertexShader:d+`
varying vec3 vD;
void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+f+`}`,fragmentShader:m+`
precision highp sampler3D;
uniform sampler3D uTex; uniform sampler2D uMap; uniform float uTime, uZoom, uRidge, uBias, uFine, uGain, uFill, uSky, uTint; uniform vec3 uLow, uMid, uHigh; varying vec3 vD;
float field(vec3 p){
float f = fract(uZoom), b = floor(uZoom), s = 0.0, w = 0.0;
for (int j = 0; j < 3; j++){
float x = float(j) - f, k = sq(sin(3.14159265 * (x + 1.0) / 3.0)), id = float(j) + b;
vec4 n = textureLod(uTex, p * uFine * exp2(x) + vec3(id * 0.37, id * 0.61 + uTime * 0.006, id * 0.83), 0.0);
s += k * mix(n.r, n.g, uRidge); w += k;
}
return clamp((s / w - 0.5) * 1.9 + 0.5 - uBias, 0.0, 1.0);
}
void main(){
vec3 d = normalize(vD), col = vec3(0.0);
if (uSky < 0.999) {
float T = 1.0, jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
const int N = ${e};
for (int i = 0; i < N; i++){
float t = 0.02 + 0.62 * (float(i) + 0.25 + 0.5 * jit) / float(N), h = smoothstep(0.34, 0.78, field(d * t));
vec3 e = mix(uLow, uMid, smoothstep(0.0, 0.55, h)); e = mix(e, uHigh, smoothstep(0.5, 1.0, h));
float a = (0.35 + 2.6 * h) * 1.9 / float(N);
col += T * a * e; T *= 1.0 - min(a, 0.9);
if (T < 0.03) break;
}
col += T * uMid * uFill;
}
if (uSky > 0.001) {
vec2 uv = vec2(0.5 + atan(d.z, d.x + 1e-6) / 6.2831853, 0.5 + asin(clamp(d.y, -1.0, 1.0)) / 3.14159265);
float m = (mix(textureLod(uMap, uv, 1.0).r, textureLod(uMap, uv, 3.0).r, 0.5) - 0.5) * 2.0;
vec3 even = uMid * (1.0 + 0.45 * m), chart = mix(vec3(0.78, 0.50, 0.24), m > 0.0 ? vec3(0.80, 0.20, 0.03) : vec3(0.05, 0.20, 0.46), smoothstep(0.0, 0.7, abs(m)) * 0.9) * 0.55;
col = mix(col, mix(even, chart, uTint), uSky);
}
gl_FragColor = vec4(col * uGain, 1.0);
`+p+`}`})}function O({attrs:e,uniforms:t={},place:n,paint:i,solid:a=!1,zero:o=!1}){return new r({alphaToCoverage:a,transparent:!a,depthWrite:a,blending:a?1:5,blendEquation:100,blendSrc:201,blendDst:o?205:201,uniforms:{uTime:{value:0},...t},vertexShader:d+`
uniform float uTime; ${e} varying vec2 vU; varying vec4 vC; varying vec4 vS; varying float vR;
${n}
void main(){
vec3 p; float r = 0.0; vC = vec4(1.0); vS = vec4(0.0);
place(p, r);
vec4 mv = modelViewMatrix * vec4(p, 1.0);
vU = position.xy; vR = r;
mv.xy += position.xy * r;
gl_Position = projectionMatrix * mv;
if (r <= 0.0 || mv.z > -0.06) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
`+f+`}`,fragmentShader:m+`
precision highp sampler3D; uniform sampler3D uTex;
uniform float uTime; varying vec2 vU; varying vec4 vC; varying vec4 vS; varying float vR;
void main(){
float r2 = dot(vU, vU); if (r2 > 1.0) discard;
${i}
`+(a?`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float rr = sqrt(r2); gl_FragColor.a = clamp((1.0 - rr) / max(fwidth(rr), 1e-4), 0.0, 1.0);
          gl_FragDepth = log2(max(vFragDepth - sqrt(1.0 - r2) * vR, 1.0)) * logDepthBufFC * 0.5;
        #endif
`:p)+`}`})}var k=()=>O({zero:!0,uniforms:{uS:{value:1},uYoung:{value:0},uFar:{value:110},uFade:{value:1},uEye:{value:new l},uHop:{value:new l},uTex:{value:_()}},attrs:`attribute vec3 aAt; attribute vec4 aSeed; uniform float uS, uYoung, uFar, uFade; uniform vec3 uEye, uHop;`,place:`void place(out vec3 p, out float r){
p = (mod(aAt - uHop + 200.0, 400.0) - 200.0) * uS; float d = distance(p, uEye);
vS = aSeed; r = (1.3 + 4.6 * aSeed.x * aSeed.x) * mix(1.0, 0.42, uYoung);
float a = (1.0 - smoothstep(uFar * 0.45, uFar, d)) * uFade * smoothstep(5.0, 13.0, d); vC = vec4(a, smoothstep(0.02, 0.06, r / d), uYoung, 1.0);
if (a < 0.004) r = 0.0;
}`,paint:`
float c = cos(vS.y * 6.283), s = sin(vS.y * 6.283), inc = 0.24 + 0.72 * vS.z, w = floor(vS.w * 91.0) + 1.0;
vec2 q = vec2(c * vU.x - s * vU.y, (s * vU.x + c * vU.y) / inc);
float r = length(q), th = atan(q.y, q.x + 1e-5), edge = 1.0 - smoothstep(0.55, 1.0, max(r, sqrt(r2)));
float arm = 0.5 + 0.5 * cos(2.0 * th + 5.2 * log(r + 0.05) * (vS.w > 0.5 ? 1.0 : -1.0)), k = smoothstep(0.32, 0.78, 0.45 * textureLod(uTex, vec3(q * 0.42 + vS.w * 7.0, vS.y), 0.0).b + 0.33 * textureLod(uTex, vec3(q * 1.1 + vS.y * 5.0, vS.w), 0.0).b + 0.22 * textureLod(uTex, vec3(q * 2.7 + vS.y * 3.0, vS.z), 0.0).b);
float disc = exp(-r * 3.4) * mix(1.0, 0.25 + 1.5 * arm * arm + 0.35 * k * arm, vC.y), core = exp(-r2 * 95.0) + 0.5 * exp(-dot(q, q) * 42.0);
vec3 spiral = vec3(0.30, 0.46, 1.0) * disc * 1.25 + vec3(1.0, 0.70, 0.40) * core * 1.1, round_ = vec3(1.0, 0.66, 0.38) * exp(-length(vec2(q.x, q.y * inc / (0.5 + 0.5 * inc))) * 6.0) * 1.7;
vec3 col = mix(vS.x + vS.w * 0.3 > 0.92 ? round_ : spiral, vec3(0.42, 0.62, 1.0) * (exp(-r2 * 9.0) * 0.5 + k * k * exp(-r * 3.4) * 2.0), vC.z);
col *= edge * vC.x;
gl_FragColor = vec4(col, clamp(max(col.r, col.b) * 0.7, 0.0, 1.0));`}),A=`
attribute vec3 aAt, aHe; attribute vec4 aId; uniform float uS, uPair, uHe;
vec3 dirOf(float a){ return normalize(vec3(sin(a * 91.7), cos(a * 57.3), sin(a * 33.1 + 1.0)) + 1e-4); }
float gate(float u, float seed){ return smoothstep(seed * 0.72, seed * 0.72 + 0.28, u); }
vec3 tetra(float i){ return (i < 0.5 ? vec3(1.0, 1.0, 1.0) : i < 1.5 ? vec3(1.0, -1.0, -1.0) : i < 2.5 ? vec3(-1.0, 1.0, -1.0) : vec3(-1.0, -1.0, 1.0)) * 0.52; }
vec3 spin(vec3 v, float a){ float c = cos(a), s = sin(a); v.xz = mat2(c, -s, s, c) * v.xz; c = cos(a * 0.7); s = sin(a * 0.7); v.xy = mat2(c, -s, s, c) * v.xy; return v; }
vec3 center(){
vec3 p = aAt * uS; float m = length(aAt) < 0.1 ? 0.0 : 1.0;
p += m * 0.55 * vec3(sin(uTime * 0.9 + aId.z * 40.0), cos(uTime * 0.8 + aId.z * 60.0), sin(uTime * 0.7 + aId.z * 90.0));
if (aId.x < 3.5) {
float g = fract(aHe.x * 3.17 + aHe.y * 1.31); if (length(aHe) < 0.1) g = 0.0;
float d = gate(uPair, g), h = gate(uHe, g), side = mod(aId.x, 2.0) < 0.5 ? -1.0 : 1.0;
vec3 H = aHe * uS, two = H + vec3(side * 2.7, side * 0.7, 0.0) + spin(vec3(0.88 * (aId.x < 1.5 ? 1.0 : -1.0), 0.0, 0.0), uTime * 1.3 + side);
p = mix(p, two, d); p = mix(p, H + spin(tetra(aId.x), uTime * 0.6), h);
}
return p;
}`,j=()=>({uS:{value:1},uPair:{value:0},uHe:{value:0},uBind:{value:0},uAnn:{value:0},uTurn:{value:0},uFade:{value:1},uFar:{value:26},uEye:{value:new l}}),M=`uniform float uBind, uAnn, uTurn, uFade, uFar; uniform vec3 uEye; float haze(vec3 p){ return smoothstep(1.6, 3.6, distance(p, uEye)) * (1.0 - smoothstep(uFar * 0.3, uFar, distance(p, uEye))); }`,N=`vec3 n = vec3(vU, sqrt(1.0 - r2)); float l = max(dot(n, normalize(vec3(-0.45, 0.65, 0.62))), 0.0), rim = pow(1.0 - n.z, 2.5);`,P=e=>O({solid:!0,uniforms:e,attrs:A+M,place:`void place(out vec3 p, out float r){
vec3 c = center(); float j = aId.y, a = uTime * 2.6 + aId.z * 50.0;
vec3 wild = vec3(sin(a * 0.61 + j * 2.0), cos(a * 0.47 + j * 4.0), sin(a * 0.53 + j * 1.3));
if (j < 2.5) {
float b = gate(uBind, aId.z), g = 6.28318 * j / 3.0;
vec3 orb = spin(vec3(cos(g), sin(g), 0.25 * sin(a + g)) * 0.46, a * 0.55), loose = dirOf(aId.z * 9.0 + j) * 4.6 + wild * 1.7;
p = c + mix(loose, orb, b); r = 0.2;
vC.rgb = j < 0.5 ? vec3(1.0, 0.09, 0.07) : j < 1.5 ? vec3(0.10, 0.95, 0.22) : vec3(0.12, 0.32, 1.0);
} else {
float x = gate(uAnn, aId.z), s = j < 3.5 ? 1.0 : -1.0;
p = aAt * uS + wild * 0.8 + dirOf(aId.z * 7.0) * s * 3.2 * (1.0 - x); r = 0.2 * step(x, 0.985);
vC.rgb = j < 3.5 ? vec3(1.0, 0.09, 0.07) : vec3(0.05, 0.95, 0.95);
}
vC.a = haze(p); r *= smoothstep(0.02, 0.2, vC.a) * uFade;
}`,paint:N+`gl_FragColor = vec4(vC.rgb * (0.35 + 1.1 * l + 1.2 * rim) * vC.a + vec3(0.9) * pow(l, 26.0) * vC.a, 1.0);`}),F=(e,t)=>O({solid:t,zero:!0,uniforms:{...e,uSolid:{value:0}},attrs:A+M+`uniform float uSolid;`,place:`void place(out vec3 p, out float r){
p = center();
bool born = mod(aId.x, 2.0) < 0.5 ? false : true; float n = aId.x < 1.5 ? 1.0 : born && aId.x > 3.5 && aId.x < 15.5 ? 1.0 - gate(uTurn, aId.z) : 0.0;
vC.rgb = mix(vec3(1.0, 0.24, 0.07), vec3(0.16, 0.42, 1.0), n);
float a = haze(p); vC.a = a; r = 0.86 * ${t?`uSolid * smoothstep(0.02, 0.25, a)`:`gate(uBind, aId.z) * step(0.02, a) * (1.0 - uSolid)`} * uFade;
}`,paint:t?N+`gl_FragColor = vec4((vC.rgb * (0.16 + 0.95 * l) + mix(vC.rgb, vec3(1.0), 0.35) * rim * 0.9 + vec3(0.7) * pow(l, 40.0)) * mix(0.25, 1.0, vC.a), 1.0);`:`float z = sqrt(1.0 - r2), rim = pow(1.0 - z, 1.7), swirl = 0.5 + 0.5 * sin(vU.x * 7.0 + uTime * 2.0 + 3.0 * sin(vU.y * 5.0 - uTime));
float a = (0.12 + 0.75 * rim + 0.07 * swirl) * (1.0 - smoothstep(0.94, 1.0, r2)) * vC.a; gl_FragColor = vec4(vC.rgb * a * 1.25 + vec3(1.0) * pow(max(dot(normalize(vec3(vU, z)), normalize(vec3(-0.45, 0.65, 0.62))), 0.0), 30.0) * 0.35 * vC.a, a * 0.45);`}),I=e=>O({uniforms:e,attrs:A+M,place:`void place(out vec3 p, out float r){
float x, b; bool pair = aId.y > 2.5;
if (pair) { float a = uTime * 2.6 + aId.z * 50.0; p = aAt * uS + 0.8 * vec3(sin(a * 0.61 + 6.0), cos(a * 0.47 + 12.0), sin(a * 0.53 + 3.9)); x = gate(uAnn, aId.z); b = smoothstep(0.8, 0.97, x) * (1.0 - smoothstep(0.985, 1.0, x)); vC.rgb = vec3(1.0, 0.86, 0.6); }
else { p = aHe * uS; float g = length(aHe) < 0.1 ? 0.0 : fract(aHe.x * 3.17 + aHe.y * 1.31); x = gate(uHe, g); b = smoothstep(0.6, 0.93, x) * (1.0 - smoothstep(0.96, 1.0, x)); vC.rgb = vec3(0.7, 0.8, 1.0); }
vC.a = b * haze(p) * uFade; r = b > 0.002 ? (pair ? 1.7 : 3.4) : 0.0;
}`,paint:`float g = exp(-r2 * 7.0) * (1.0 - r2), ray = exp(-abs(vU.x) * 26.0) * exp(-abs(vU.y) * 3.5) + exp(-abs(vU.y) * 26.0) * exp(-abs(vU.x) * 3.5);
gl_FragColor = vec4(vC.rgb * (g * 1.3 + ray * (1.0 - r2)) * vC.a, 1.0);`}),L=()=>O({zero:!0,uniforms:{uS:{value:1},uCatch:{value:0},uFar:{value:46},uEye:{value:new l},uDim:{value:1}},attrs:`attribute vec3 aAt; attribute vec4 aId; uniform float uS, uCatch, uFar, uDim; uniform vec3 uEye;`,place:`void place(out vec3 p, out float r){
float he = aId.y, seed = aId.z, kind = aId.x, t0 = he > 0.5 ? seed * 0.25 : 0.25 + seed * 0.55, x = smoothstep(t0, t0 + 0.2, uCatch), a = uTime * 3.4 + seed * 70.0 + aId.w * 3.0;
float m = length(aAt) < 0.1 ? 0.0 : 1.0;
vec3 c = aAt * uS + m * 0.5 * vec3(sin(uTime * 0.31 + seed * 40.0), cos(uTime * 0.27 + seed * 70.0), sin(uTime * 0.23 + seed * 90.0));
p = c; vS.x = kind; vS.y = x;
if (kind < 0.5) { r = he > 0.5 ? 0.62 : 0.46; vC.rgb = he > 0.5 ? vec3(1.0, 0.75, 0.2) : vec3(1.0, 0.30, 0.10); }
else if (kind < 1.5) { r = x > 0.0 ? (he > 0.5 ? 1.5 : 2.3) * mix(1.5, 1.0, x) : 0.0; vC.rgb = (he > 0.5 ? vec3(0.62, 0.95, 0.85) : vec3(0.42, 0.72, 1.0)) * x; }
else {
vec3 far = vec3(sin(a * 0.71) + sin(a * 1.93 + 1.0), cos(a * 0.83 + 2.0) + sin(a * 1.71), sin(a * 0.67 + 4.0) + cos(a * 2.03)) * 2.6;
p = c + far * (1.0 - x); r = 0.42 * (1.0 - smoothstep(0.6, 1.0, x)); vC.rgb = vec3(0.35, 0.8, 1.0) * 1.3;
}
vC.rgb *= (1.0 - smoothstep(uFar * 0.25, uFar, distance(p, uEye))) * smoothstep(0.4, 2.5, distance(p, uEye)) * uDim;
if (vC.b + vC.r < 0.01) r = 0.0;
}`,paint:`float r = sqrt(r2);
if (vS.x > 0.5 && vS.x < 1.5) { float d = exp(-r * 4.6) - 0.01, h, k;
vec2 g = (vU + 2.0) * 21.0, c = floor(g); h = fract(sin(dot(c, vec2(12.99, 78.23))) * 43758.5); k = fract(h * 91.7 + uTime * 0.5);
float dot_ = (1.0 - smoothstep(0.05, 0.30, length(g - c - 0.5 - 0.36 * vec2(sin(h * 40.0), cos(h * 60.0))))) * sin(3.14159 * k) * step(h, 0.25 + 2.0 * d);
gl_FragColor = vec4(vC.rgb * max(d, 0.0) * (0.95 + 2.6 * dot_) + vC.rgb * dot_ * 0.10 * (1.0 - r), max(d, 0.0) * 0.55 * vC.b); }
else { float g = exp(-r2 * 7.0) * (1.0 - r2), a = clamp((vC.r + vC.b) * 0.8, 0.0, 1.0); gl_FragColor = vec4((vC.rgb * g * 1.3 + vec3(1.0) * exp(-r2 * 40.0) * 0.7 * a), g * 0.8 * a); }`});function R(){return new r({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uCol:E(`#fff`),uLen:{value:1},uFar:{value:40}},vertexShader:d+`
attribute vec3 aAt, aDir; uniform float uLen, uFar; varying vec2 vU; varying float vA;
void main(){
vec4 a = modelViewMatrix * vec4(aAt, 1.0), b = modelViewMatrix * vec4(aAt - aDir * uLen, 1.0);
vec2 s = a.xy / min(a.z, -0.1) - b.xy / min(b.z, -0.1); s = length(s) < 1e-5 ? vec2(1.0, 0.0) : normalize(s);
vec4 mv = mix(b, a, position.y * 0.5 + 0.5); mv.xy += vec2(s.y, -s.x) * position.x * 0.12;
vU = position.xy; vA = (1.0 - smoothstep(uFar * 0.3, uFar, -a.z)) * smoothstep(0.5, 3.0, -a.z);
gl_Position = projectionMatrix * mv;
if (a.z > -0.3 || b.z > -0.3) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
`+f+`}`,fragmentShader:m+`
uniform vec3 uCol; varying vec2 vU; varying float vA;
void main(){ float h = vU.y * 0.5 + 0.5; gl_FragColor = vec4(uCol * exp(-vU.x * vU.x * 5.0) * h * h * (1.0 - smoothstep(0.93, 1.0, h)) * vA, 1.0);`+p+`}`})}var z=()=>new r({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTex:{value:_()},uTime:{value:0},uA:{value:1},uZoom:{value:0}},vertexShader:d+`
varying vec3 vN, vP, vV;
void main(){ vP = position; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = -mv.xyz; gl_Position = projectionMatrix * mv;`+f+`}`,fragmentShader:m+`
precision highp sampler3D;
uniform sampler3D uTex; uniform float uTime, uA, uZoom; varying vec3 vN, vP, vV;
void main(){
float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.4), n = texture(uTex, vP * 0.55 + uTime * 0.01).g;
gl_FragColor = vec4((vec3(1.0, 0.72, 0.36) * f * 1.5 + vec3(0.55, 0.5, 1.0) * smoothstep(0.62, 0.9, n) * 0.35) * uA, 1.0);`+p+`}`}),B=T.slice(0,4).map(e=>e[0]),V=(e,t,n)=>Math.max(t,Math.min(n,e)),H=(e,t,n)=>e+(t-e)*n,U=(e,t,n)=>new l(e,t,n);function*W(){yield*g()}function G(e,t){let n=1;for(;n<e.length-1&&t>e[n][0];)n++;let[r,i]=e[n-1],[a,o]=e[n];return Math.exp(H(Math.log(i),Math.log(o),V((t-r)/(a-r),0,1)))}var K=e=>()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function q(e,t,r){let a=new i(2,2),s=new o;s.index=a.index,s.setAttribute(`position`,a.attributes.position);for(let[t,r,i]of e)s.setAttribute(t,new n(r instanceof Float32Array?r:new Float32Array(r),i));s.instanceCount=r;let l=new c(s,t);return l.frustumCulled=!1,l}var J={bang:[v([[0,5,40],[3,5,33],[8,7,26],[6,6,20],[2,4,16],[0,3,12]]),v([[0,0,0],[2,0,0],[0,1,-4],[-2,1,-6],[0,1,-8],[0,1,-10]])],blow:[v([[.6,.9,5.4],[.2,.5,4.8],[-.3,.3,4.6],[-.4,.2,4.4]]),v([[0,0,0],[0,0,0],[0,0,0],[0,0,0]])],seeds:[v([[3,3,15],[6,2,11],[3.4,1,5.4],[-1.8,1.2,5.6],[-7,3.5,13],[-3.5,2.6,11.5],[2.5,1.8,8]]),v([[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]])],atoms:[v([[4,3,19],[2,2,14],[.6,1,8],[-1.5,1.2,8.5],[-3,2.2,13],[-4,3,19]]),v([[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,.6,0],[0,1.5,0]])]},Y=class{constructor(t,n){Object.assign(this,{assets:t,engine:n}),this.Q={high:0,medium:1,low:2}[n.quality]??1,this.scene=new u,this.bloom=.3,this.k=this.i=this.yaw=this.pit=0,this.zoomK=1,this.at={};let r=W();for(;!r.next().done;);let i=this.Q,a=this.scene;this.med=new c(new e(400,32,20),D([28,20,16][i])),this.med.frustumCulled=!1,this.med.renderOrder=-10,a.add(this.med),this.buildGalaxies([26e3,17e3,9e3][i]),this.patch=new c(new e(1,96,64),z()),this.patch.frustumCulled=!1,a.add(this.patch),this.buildSeeds([28,20,13][i],[150,100,60][i]),this.buildAtoms([420,280,170][i],[360,240,130][i])}buildGalaxies(e){let t=K(41),n=[],r=[];for(let i=0;i<e;i++)n.push((t()-.5)*400,(t()-.5)*400,(t()-.5)*400),r.push(t(),t(),t(),t());this.gal=q([[`aAt`,n,3],[`aSeed`,r,4]],k(),e),this.scene.add(this.gal)}buildSeeds(e,t){let n=K(77),r=e=>[(n()-.5)*e,(n()-.5)*e,(n()-.5)*e],i={at:[],he:[],id:[]},o={at:[],he:[],id:[]},s={at:[],he:[],id:[]},c=(e,t,n,r)=>(e.at.push(...t),e.he.push(...n),e.id.push(...r)),l=[[0,0,0],[8.5,3.2,-4],[-3.4,1.7,-1.2],[-8,-3.6,-5]];for(let t=0;t<e;t++){let e=t?r(38):[0,0,0];for(;t&&Math.hypot(...e)<9;)e=r(38);for(let a=0;a<16;a++){let s=t||a>3?r(42):l[a];for(;(t||a>3)&&Math.hypot(...s)<5.5;)s=r(42);let u=!t&&a<4?a*.12:n();for(let t=0;t<3;t++)c(i,s,e,[a,t,u,0]);c(o,s,e,[a,0,u,0])}c(s,[0,0,1],e,[0,0,0,0])}for(let e=0;e<t;e++){let t=r(e<14?13:40),a=n();for(let e of[3,4])c(i,t,[0,0,0],[9,e,a,0]);c(s,t,[0,0,0],[9,3,a,0])}let u=this.N=j(),d=(e,t)=>{let n=q([[`aAt`,e.at,3],[`aHe`,e.he,3],[`aId`,e.id,4]],t,e.id.length/4);return this.seeds.add(n),n};this.seeds=new a,this.quark=d(i,P(u)),this.ball=d(o,F(u,!0)),this.skin=d(o,F(u,!1)),this.flash=d(s,I(u)),this.skin.renderOrder=2,this.flash.renderOrder=3,this.scene.add(this.seeds)}buildAtoms(e,t){let n=K(123),r=[],i=[];for(let t=0;t<e;t++){let e=+(t%13==4),a=t?[0,0,0].map(()=>(n()-.5)*62):[0,0,0];for(;t&&Math.hypot(...a)<5;)a=a.map(()=>(n()-.5)*62);let o=t?n():.12;for(let[t,n]of e?[[0,0],[1,0],[2,0],[2,1]]:[[0,0],[1,0],[2,0]])r.push(...a),i.push(t,e,o,n)}this.atoms=new a,this.atomM=L(),this.atoms.add(q([[`aAt`,r,3],[`aId`,i,4]],this.atomM,i.length/4)),this.ph={n:t,p:new Float32Array(t*3).map(()=>(Math.random()-.5)*60),d:new Float32Array(t*3)};for(let e=0;e<t;e++)this.turn(e);this.photon=q([[`aAt`,this.ph.p,3],[`aDir`,this.ph.d,3]],R(),t),this.atoms.add(this.photon),this.scene.add(this.atoms)}turn(e){let t=Math.random()*2-1,n=Math.random()*6.2832,r=Math.sqrt(1-t*t),i=this.ph.d;i[e*3]=r*Math.cos(n),i[e*3+1]=r*Math.sin(n),i[e*3+2]=t}light(e,t){let{n,p:r,d:i}=this.ph,a=1-Math.exp(-e*2.6*t);for(let t=0;t<n;t++){Math.random()<a&&this.turn(t);for(let n=t*3;n<t*3+3;n++)r[n]+=i[n]*11*e,Math.abs(r[n])>30&&(r[n]-=Math.sign(r[n])*60)}this.photon.geometry.attributes.aAt.needsUpdate=this.photon.geometry.attributes.aDir.needsUpdate=!0}enter(e,t){var n;this.cam=e,t.enabled=!1,e.fov=50,e.near=.05,e.up.set(0,1,0),e.updateProjectionMatrix(),this.i=this.k=0,(n=this.med.material.uniforms.uMap).value||(n.value=this.assets.tex(`cmb_model.webp`,{srgb:!1,lazy:!0}))}leave(){this.playing=!1,this.cam.near=.001,this.cam.updateProjectionMatrix()}get view(){return B[this.i]}get jd(){return this.i+this.k}set jd(e){e=V(e,0,B.length);let t=Math.min(B.length-1,Math.floor(e));t!==this.i&&this.jump(t),this.k=e-t}setView(e){this.jump(B.indexOf(e)),this.k=0}jump(e){this.i=e,this.yaw=this.pit=0,this.zoomK=1}startTour(){this.jump(0),this.k=0,this.playing=!0}stopTour(){this.playing=!1}drag(e,t){this.rest=5,this.yaw-=e*.005,this.pit=V(this.pit+t*.004,-1.1,1.1)}zoom(e){this.rest=5,this.zoomK=V(this.zoomK*e,.55,1.7)}update(e,t,n,r,i=.016){if(i=Math.min(i,.1),this.playing&&!this.hold&&(this.k+=i/x[this.view],this.k>=1&&(this.k=1,this.i===B.length-1&&(this.playing=!1),this.onStage?.(B[this.i+1]))),this.rest=Math.max(0,(this.rest||0)-i),!this.rest&&this.playing){let e=Math.exp(-i*.8);this.yaw*=e,this.pit*=e,this.zoomK=1+(this.zoomK-1)*e}this.place(this.k),this.t=t;let a=this.view,o=n.position;this.med.position.copy(o),this.gal.visible=a===`bang`,this.patch.visible=a===`blow`,this.seeds.visible=a===`seeds`,this.atoms.visible=a===`atoms`;let s=this.med.material.uniforms;s.uTime.value=t,s.uSky.value=s.uTint.value=s.uFill.value=0,this.names=this.tagAt=null,this[`${a}Stage`](this.k,t,o,s,i)}place(e){let n=this.view,[r,i]=J[n],a=this.cam,o=i(e),s=r(e).sub(o);a.aspect<1&&s.multiplyScalar(n===`bang`?1:n===`blow`?1.25:1.4);let c=new t().setFromVector3(s.multiplyScalar(this.zoomK));c.theta+=this.yaw,c.phi=V(c.phi-this.pit,.12,3),a.position.copy(s.setFromSpherical(c).add(o)),a.lookAt(o),a.rotateX(-.09)}tone(e,t,n,r,i,a,o=0,s=1){e.uBias.value=o,e.uFine.value=s,e.uLow.value.set(t),e.uMid.value.set(n),e.uHigh.value.set(r),e.uGain.value=i,e.uRidge.value=a}bangStage(e,t,n,r){let i=this.gal.material.uniforms,a=G(w.bang,e),o=y(.68,.8,e),c=y(.8,.97,e);i.uS.value=Math.max(.27,2.6*(2.7255/a)**(e<.28?1:.82)),i.uFar.value=H(125,62,y(.25,.6,e)),i.uYoung.value=y(.34,.6,e),i.uFade.value=1-y(.58,.72,e),i.uEye.value.copy(n),i.uHop.value.set(34,6,-16).multiplyScalar(y(.26,.5,e)),i.uTime.value=t,this.tone(r,`#02030a`,`#0a1030`,`#26306a`,.35,0),r.uZoom.value=6-3*e;let l=C(Math.min(a,6300),this.tmp||(this.tmp=new s));r.uLow.value.lerp(l.clone().multiplyScalar(.1),o),r.uMid.value.lerp(l.clone().multiplyScalar(.55),o),r.uHigh.value.lerp(l.clone().multiplyScalar(2),o),r.uGain.value=H(H(.35,.03,y(.5,.66,e)),H(.5,.5,c),o)}blowStage(e,t,n,r){let i=y(.22,.76,e),a=y(.77,.87,e),o=.012*9e3**i,c=1-y(.7,.8,e);this.tone(r,`#02010c`,`#35107e`,`#ffa04a`,.8,.25,.2,2.4),r.uLow.value.lerp(new s(`#7a2a08`),a),r.uMid.value.lerp(new s(`#ff9a3c`),a),r.uHigh.value.lerp(new s(`#ffd596`),a),r.uGain.value=H(.8,.62,a)+(h()?0:.55*Math.exp(-(((e-.82)/.035)**2))),r.uZoom.value=40+9*i+.4*e,r.uBias.value=.2*(1-a);let l=this.patch;l.scale.setScalar(o),l.material.uniforms.uTime.value=t,l.material.uniforms.uA.value=c*(o>4?Math.max(.15,1-(o-4)/30):1)*H(2.2,1,y(.02,.4,o)),e>.24&&o<2.4&&(this.names={patch:`Phần sẽ thành vũ trụ ta thấy`},this.tagAt={patch:U(0,o+.1,0)})}phase(e){return{bind:y(.32,.45,e),ann:V((e-.13)/.2,0,1),turn:y(.44,.6,e),solid:y(.47,.54,e),pair:V((e-.68)/.12,0,1),he:V((e-.76)/.14,0,1)}}seedsStage(e,t,n,r){let i=this.phase(e),a=this.N;a.uS.value=H(.8,1.12,e),a.uBind.value=i.bind,a.uAnn.value=i.ann,a.uTurn.value=i.turn,a.uPair.value=i.pair,a.uHe.value=i.he,a.uEye.value.copy(n),this.ball.material.uniforms.uSolid.value=this.skin.material.uniforms.uSolid.value=i.solid,this.quark.visible=i.solid<.99,this.skin.visible=i.bind>0&&i.solid<.99,this.ball.visible=i.solid>0;for(let e of[this.quark,this.ball,this.skin,this.flash])e.material.uniforms.uTime.value=t;let o=y(.38,.6,e);this.tone(r,`#2a0402`,`#a02306`,`#ffb03a`,H(.75,.3,y(.18,.4,e)),.7,.36,1.7),r.uLow.value.lerp(new s(`#02030d`),o),r.uMid.value.lerp(new s(`#0c1340`),o),r.uHigh.value.lerp(new s(`#5b52c8`),o),r.uGain.value=H(r.uGain.value,.5,o),r.uBias.value=H(.36,.2,o),r.uZoom.value=20+1.6*e;let c=a.uS.value;e>.44&&e<.66?(this.names={n:`Neutron`,p:`Proton`},this.tagAt={n:U(0,1,0),p:U(-3.4,1.7,-1.2).multiplyScalar(c).add(U(0,1.2,0))}):e>.91&&(this.names={he:`Hạt nhân heli`},this.tagAt={he:U(0,1.9,0)})}atomsStage(e,t,n,r,i){let a=V((e-.3)/.34,0,1),o=y(.5,.7,e),c=G(w.atoms,e),l=this.atomM.uniforms,u=C(c,this.tmp||(this.tmp=new s));l.uTime.value=t,l.uCatch.value=a,l.uS.value=H(.85,1.15,e),l.uEye.value.copy(n),l.uFar.value=H(32,46,o),l.uDim.value=1-.75*y(.78,.95,e);let d=u.clone().lerp(new s(`#ff9a40`),.75*(1-o)),f=1-y(.25,.8,a);this.playing&&!this.hold&&this.light(i,f);let p=this.photon.material.uniforms;p.uCol.value.copy(u).lerp(new s(`#fff`),.45).multiplyScalar(H(2.4,1.6,o)*l.uDim.value),p.uLen.value=H(1.7,4.5,o),p.uFar.value=H(24,44,o),r.uRidge.value=0,r.uBias.value=.08,r.uFine.value=1.4,r.uZoom.value=60+.8*e,r.uLow.value.copy(d).multiplyScalar(.05),r.uMid.value.copy(d).multiplyScalar(.3+.2*o),r.uHigh.value.copy(d).multiplyScalar(.95),r.uGain.value=H(.55,.58,o),r.uSky.value=o,r.uTint.value=y(.78,.92,e),r.uGain.value=H(r.uGain.value,.62,r.uTint.value),e>.05&&e<.34?(this.names={h:`Hạt nhân hydro`},this.tagAt={h:U(0,.5,0)}):e>.5&&e<.74&&(this.names={a:`Nguyên tử hydro`},this.tagAt={a:U(0,1.3,0)})}read(){let e=this.view;if(e===`blow`){let e=y(.22,.76,this.k);return{T:null,R:34e-29*1e26**e,t:1e-36*1e4**e}}let t=G(w[e],this.k);return{T:t,t:S(t),R:b(t)}}};export{Y as BigBang,W as prepare};