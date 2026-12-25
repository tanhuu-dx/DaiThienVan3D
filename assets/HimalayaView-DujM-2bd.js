import{An as e,B as t,D as n,Dt as r,Lt as i,O as a,On as o,Pn as s,U as c,V as l,W as u,a as d,ar as f,at as p,bt as m,c as h,it as g,jn as _,kt as v,mt as y,nr as b,p as ee,pt as te,qn as x,rr as S,tr as ne,wt as re,yn as C,z as w}from"./three.core-BJW1tNk1.js";import{c as T,l as E,n as D,r as O}from"./chunks-D9KyNNbz.js";import{a as ie,c as ae,l as oe}from"./common-lN0xVg9P.js";import{V as se,W as k}from"./index-D6gIo2Th.js";import{t as ce}from"./noise3D-CaZTtCQx.js";import{a as le,i as A,o as ue,r as de}from"./himalaya-Bjlais65.js";var j=6371,fe=8,pe=1.3,M=[.0058,.0135,.0331],N=.006,P=`
const float RE = ${j}.0; const float HR = ${fe}.0; const float HM = ${pe};
const vec3 BR = vec3(${M.join(`, `)}); const float BM = ${N};
vec3 upAt(vec3 p){ return normalize(p + vec3(0.0, RE, 0.0)); }
float dipOf(float h){ return -acos(clamp(RE / (RE + max(h, 0.001)), 0.0, 1.0)); }
`,F=`
uniform sampler2D uSky; uniform vec3 uSun; uniform vec3 uUp; uniform float uCamH;
vec4 skyLut(vec3 d){
float e = asin(clamp(dot(d, uUp), -1.0, 1.0)), eh = dipOf(uCamH), q = e - eh;
float v = q >= 0.0 ? 0.5 + 0.5 * sqrt(q / (1.5708 - eh)) : 0.5 - 0.5 * sqrt(-q / (1.5708 + eh));
v = q >= 0.0 ? max(v, 0.5 + 0.5 / 128.0) : min(v, 0.5 - 0.5 / 128.0);
vec3 a = d - uUp * dot(d, uUp), b = uSun - uUp * dot(uSun, uUp);
float c = dot(a, b) / max(length(a) * length(b), 1e-5);
return texture2D(uSky, vec2(acos(clamp(c, -1.0, 1.0)) / 3.14159265, v));
}
float massTo(float h0, float h1, float t, float H){
float dh = h1 - h0;
float m = abs(dh) < 0.02 ? exp(-h0 / H) : H * (exp(-h0 / H) - exp(-h1 / H)) / dh;
return m * t;
}
vec3 aerial(vec3 col, vec3 rel, float h){
float t = length(rel); vec3 d = rel / max(t, 1e-4);
vec4 s = skyLut(d);
vec3 T = exp(-BR * massTo(uCamH, h, t, HR) - BM * 1.1 * massTo(uCamH, h, t, HM));
vec3 full = 1.0 - exp(-BR * s.a);
return col * T + s.rgb * clamp((1.0 - T) / max(full, vec3(1e-4)), 0.0, 1.0);
}
`,I=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,me=()=>new _({depthTest:!1,depthWrite:!1,uniforms:{uCamH:{value:5},uSunE:{value:.5},uE:{value:20}},vertexShader:I,fragmentShader:`varying vec2 vUv; uniform float uCamH, uSunE, uE;`+P+`
vec2 dens(float h){ return vec2(exp(-h / HR), exp(-h / HM)); }
void main(){
float az = vUv.x * 3.14159265, k = (vUv.y - 0.5) * 2.0, h0 = max(uCamH, 0.01), eh = dipOf(h0);
float e = k >= 0.0 ? eh + k * k * (1.5708 - eh) : eh - k * k * (1.5708 + eh);
vec3 d = vec3(cos(e) * cos(az), sin(e), cos(e) * sin(az)), s = vec3(cos(uSunE), sin(uSunE), 0.0);
vec3 o = vec3(0.0, RE + h0, 0.0);
float b = dot(o, d), RT = RE + 90.0, D = b * b - dot(o, o) + RT * RT;
if (D < 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0001); return; }
float t0 = max(0.0, -b - sqrt(D)), t1 = -b + sqrt(D), G = b * b - dot(o, o) + RE * RE;
if (k < 0.0 && G > 0.0) t1 = -b - sqrt(G);
float mu = dot(d, s), pr = 0.0597 * (1.0 + mu * mu), g = 0.76;
float pm = 0.1194 * (1.0 - g * g) * (1.0 + mu * mu) / ((2.0 + g * g) * pow(1.0 + g * g - 2.0 * g * mu, 1.5));
vec3 L = vec3(0.0); vec2 od = vec2(0.0);
const int N = 28;
for (int i = 0; i < N; i++) {
float a = float(i) / float(N), c = float(i + 1) / float(N);
a *= a; c *= c;
float x0 = mix(t0, t1, a), x1 = mix(t0, t1, c), dt = x1 - x0;
vec3 p = o + d * (x0 + x1) * 0.5; float r = length(p), h = max(r - RE, 0.0);
vec2 q = dens(h) * dt; od += q * 0.5;
float sb = dot(p, s), sg = sb * sb - r * r + (RE - 4.0) * (RE - 4.0);
float vis = sb < 0.0 ? 1.0 - smoothstep(-900.0, 900.0, sg) : 1.0;
float st = -sb + sqrt(max(sb * sb - r * r + RT * RT, 0.0)); vec2 so = vec2(0.0);
for (int j = 0; j < 7; j++) { float u0 = float(j) / 7.0, u1 = float(j + 1) / 7.0; u0 *= u0; u1 *= u1; so += dens(max(length(p + s * st * (u0 + u1) * 0.5) - RE, 0.0)) * st * (u1 - u0); }
vec3 T = exp(-BR * (od.x + so.x) - BM * 1.1 * (od.y + so.y) - vec3(0.00065, 0.00188, 0.00008) * so.x);
vec3 Tm = exp(-BR * (od.x + so.x * 0.10) - BM * 1.1 * od.y - vec3(0.00065, 0.00188, 0.00008) * (so.x + od.x) * 0.7);
L += vis * (T * (BR * q.x * pr + BM * q.y * pm) + Tm * BR * q.x * 0.028);
od += q * 0.5;
}
gl_FragColor = vec4(L * uE, max(od.x, 0.0001));
}`}),he=()=>new _({depthTest:!1,depthWrite:!1,uniforms:{uH:{value:null},uBox:{value:new S},uSun:{value:new b},uCell:{value:.04}},vertexShader:I,fragmentShader:`varying vec2 vUv; uniform sampler2D uH; uniform vec4 uBox; uniform vec3 uSun; uniform float uCell;
void main(){
float h = texture2D(uH, vUv).r, k = 1.0, t = uCell * 1.4, c = max(length(uSun.xz), 1e-3);
vec2 d = uSun.xz / c; float tn = uSun.y / c;
for (int i = 0; i < 90; i++) {
vec2 uv = vUv + d * t / uBox.zw; float y = h + t * tn + 0.006;
if (y > 8.95 || uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) break;
k = min(k, 0.5 + 45.0 * (y - texture2D(uH, uv).r) / t);
if (k <= 0.0) break;
t = t * 1.045 + uCell * 0.55;
}
gl_FragColor = vec4(vec3(smoothstep(0.0, 1.0, k)), 1.0);
}`});function ge(){let e=()=>({value:new b}),t=()=>({value:new S}),n=()=>({value:null});return{uSky:n(),uSun:e(),uUp:{value:new b(0,1,0)},uCamH:{value:5},uCam:e(),uSunC:e(),uAmb:e(),uTime:{value:0},uNearHF:n(),uMidHF:n(),uFarHF:n(),uCol:n(),uNoise:{value:ce()},uNear:t(),uMid:t(),uFar:t(),uTop:{value:4.75},uExp:{value:1},uCloud:{value:1}}}function L(e,t,n,r,i,a){return new _({uniforms:{...e,uH:{value:n.height},uSize:{value:new ne(n.w,n.h)},uBox:r,uInner:i||r,uN:{value:n.normal},uShade:{value:a}},defines:{[t]:1},vertexShader:T+`precision highp sampler2D;
uniform sampler2D uH; uniform vec2 uSize; uniform vec4 uBox; varying vec3 vRel; varying vec3 vP; varying vec2 vUv;
float hAt(vec2 uv){ vec2 p = clamp(uv * uSize - 0.5, vec2(0.0), uSize - 1.001); ivec2 i = ivec2(p); vec2 f = p - vec2(i);
return mix(mix(texelFetch(uH, i, 0).r, texelFetch(uH, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(uH, i + ivec2(0, 1), 0).r, texelFetch(uH, i + ivec2(1, 1), 0).r, f.x), f.y); }
void main(){
vec2 q = (modelMatrix * vec4(position.x, 0.0, position.z, 1.0)).xz;
vUv = (q - uBox.xy) / uBox.zw;
float h = hAt(vUv); vP = vec3(q.x, h, q.y);
vec3 w = vec3(q.x, h + position.y * modelMatrix[0][0] * 0.05 - dot(q, q) / ${2*j}.0, q.y);
vRel = w - cameraPosition; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * vRel, 1.0);`+E+`}`,fragmentShader:O+P+F+`
precision highp sampler3D;
uniform sampler2D uN, uShade, uCol; uniform sampler3D uNoise; uniform vec4 uBox, uInner; uniform vec3 uSunC, uAmb; uniform float uExp;
varying vec3 vRel; varying vec3 vP; varying vec2 vUv;
vec3 land(float h, float up, vec2 q, float n){
float north = smoothstep(-6.0, 22.0, -q.y + q.x * 0.12 + n * 14.0);
vec3 forest = mix(vec3(0.030, 0.050, 0.020), vec3(0.075, 0.068, 0.036), smoothstep(1.2, 3.9, h + n * 0.6));
vec3 rock = mix(vec3(0.078, 0.067, 0.049), vec3(0.215, 0.176, 0.104), north);
vec3 c = mix(forest, rock, smoothstep(3.5, 4.3, h + n * 0.5 + north * 2.5));
float line = mix(4.85, 5.55, north) + n * 0.7 + (1.0 - up) * 1.3;
return mix(c, vec3(0.80, 0.82, 0.85), smoothstep(line - 0.16, line + 0.22, h));
}
void main(){`+D+`
float d = length(vRel);
vec4 nz3 = texture(uNoise, vP / 23.0);
#ifdef NEAR
vec2 e2 = min(vUv, 1.0 - vUv) * uBox.zw; float edge = smoothstep(0.4, 4.0, min(e2.x, e2.y) + (nz3.r - 0.5) * 2.0);
#else
vec2 nu = (vP.xz - uInner.xy) / uInner.zw;
vec2 e2 = min(nu, 1.0 - nu) * uInner.zw; if (min(e2.x, e2.y) > 0.25) discard;
float edge = 0.0;
#endif
vec4 N4 = texture2D(uN, vUv); float sh = texture2D(uShade, vUv).r;
vec3 n; n.xz = N4.rg * 2.0 - 1.0; n.y = sqrt(max(1.0 - dot(n.xz, n.xz), 0.02));
vec3 alb = vec3(0.0);
if (edge < 1.0) alb = land(vP.y, n.y, vP.xz, nz3.r - 0.5);
#ifdef NEAR
vec3 sat = texture2D(uCol, vUv).rgb; float g = dot(sat, vec3(0.3, 0.5, 0.2));
sat = mix(sat, vec3(g), 0.45 * smoothstep(5.4, 6.4, vP.y));
alb = mix(alb, sat, edge);
float k = 1.0 - smoothstep(3.0, 11.0, d);
if (k > 0.0) {
vec3 q = vP * vec3(1.0, 1.6, 1.0);
vec4 a = texture(uNoise, q / 1.9), b = texture(uNoise, q / 0.43), c = texture(uNoise, q / 0.11);
float rocky = 1.0 - smoothstep(0.28, 0.62, g), k2 = 1.0 - smoothstep(0.8, 3.5, d);
float f = (a.b - 0.5) + (b.b - 0.5) * 0.8 + (c.b - 0.5) * 0.7 * k2, r = (b.a - 0.45) + (c.a - 0.45) * k2;
float steep = smoothstep(0.82, 0.45, n.y), cut = (g - 0.42) * 2.2 + f * 1.15 - max(r, 0.0) * 0.8 - steep * 0.22;
float hi = smoothstep(4.7, 5.6, vP.y) * k, on = smoothstep(-0.10, 0.10, cut);
vec3 rockC = mix(vec3(0.105, 0.090, 0.076), vec3(0.20, 0.17, 0.135), clamp(0.5 + f + sin(vP.y * 34.0 + a.r * 9.0) * 0.18, 0.0, 1.0));
alb = mix(alb, mix(mix(alb * 0.45, rockC, 0.7), max(alb, vec3(0.74, 0.77, 0.80)), on), hi * 0.85);
rocky = mix(rocky, 1.0 - on, hi);
alb *= 1.0 + k * (rocky * (f * 0.9 - max(r, 0.0) * 0.5) + (1.0 - rocky) * f * 0.12);
vec3 bump = vec3(a.r - a.b, 0.0, a.g - a.a) * 0.35 + vec3(b.r - b.b, 0.0, b.g - b.a) * 0.5 + vec3(c.r - c.b, 0.0, c.g - c.a) * 0.4 * k2;
n = normalize(n + bump * k * mix(0.28, 1.1, rocky));
}
#endif
float snow = smoothstep(0.35, 0.65, alb.g), nl = max(dot(n, uSun), 0.0), ao = N4.b;
nl = mix(nl, (nl + 0.12) / 1.12, snow) * sh;
vec3 V = -vRel / d, H = normalize(V + uSun);
vec3 c = alb * (uSunC * nl + uAmb * ao * (0.72 + 0.28 * n.y) + (uSunC * max(uSun.y, 0.0) + uAmb) * 0.14 * (1.0 - ao));
c += uSunC * sh * snow * 0.05 * pow(max(dot(n, H), 0.0), 38.0) * step(0.001, nl);
#ifdef FAR
vec2 f2 = min(vUv, 1.0 - vUv) * uBox.zw; float fe = smoothstep(0.0, 70.0, min(f2.x, f2.y));
c = mix(vec3(0.085, 0.080, 0.058) * (uSunC * max(uSun.y, 0.0) + uAmb), c, fe);
#endif
gl_FragColor = vec4(aerial(c, vRel, vP.y) * uExp, 1.0);
}`})}var _e=e=>new _({uniforms:e,side:1,depthTest:!1,depthWrite:!1,vertexShader:T+`varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);`+E+`}`,fragmentShader:O+P+F+`varying vec3 vD; uniform vec3 uSunC, uAmb; uniform float uExp;
void main(){`+D+`
vec3 d = normalize(vD); vec4 s = skyLut(d); vec3 T = exp(-BR * s.a), c = s.rgb;
float e = asin(clamp(dot(d, uUp), -1.0, 1.0)) - dipOf(uCamH);
if (e < 0.0) c += vec3(0.085, 0.080, 0.058) * (uSunC * max(uSun.y, 0.0) + uAmb) * T;
else { float a = acos(clamp(dot(d, uSun), -1.0, 1.0)); c += uSunC * (9.0 * smoothstep(0.0062, 0.0046, a) + 0.10 * exp(-a * 42.0)); }
gl_FragColor = vec4(c * uExp, 1.0);
}`}),ve=(e,t)=>new _({uniforms:e,transparent:!0,depthWrite:!1,side:2,premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205,defines:{STEPS:t},vertexShader:T+`uniform float uTop; varying vec3 vRel; varying vec3 vP;
void main(){ vec2 q = position.xz; vP = vec3(q.x, uTop, q.y); vRel = vec3(q.x, uTop - dot(q, q) / ${2*j}.0, q.y) - cameraPosition;
gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * vRel, 1.0);`+E+`}`,fragmentShader:O+P+F+`precision highp sampler3D;
uniform sampler2D uNearHF, uMidHF, uFarHF; uniform sampler3D uNoise; uniform vec4 uNear, uMid, uFar; uniform float uTop; uniform vec3 uSunC, uAmb; uniform float uTime, uExp, uCloud; varying vec3 vRel; varying vec3 vP;
const float BASE = ${3 .toFixed(1)};
float inside(vec2 a){ vec2 e = min(a, 1.0 - a); return min(e.x, e.y); }
float ground(vec2 q){ vec2 a = (q - uNear.xy) / uNear.zw, b = (q - uMid.xy) / uMid.zw;
return inside(a) > 0.0 ? textureLod(uNearHF, a, 0.0).r : inside(b) > 0.0 ? textureLod(uMidHF, b, 0.0).r : textureLod(uFarHF, (q - uFar.xy) / uFar.zw, 0.0).r; }
float dens(vec3 p, float fine){
vec3 w = vec3(uTime * 0.004, 0.0, -uTime * 0.0022);
float big = texture(uNoise, vec3(p.x / 95.0, 0.31, p.z / 80.0) + w * 0.12).r;
vec2 rq = vec2(p.x * 0.8 - p.z * 0.6, p.x * 0.6 + p.z * 0.8);
float wide = texture(uNoise, vec3(rq / 410.0, 0.77)).r * 0.6 + texture(uNoise, vec3(rq.yx / 173.0, 0.13)).r * 0.4, afar = 1.0 - fine;
float cov = uCloud * smoothstep(-6.0, 9.0, p.z + (big - 0.5) * 26.0 - p.x * 0.10) * (0.55 + 0.9 * big) * mix(1.0, smoothstep(0.40, 0.66, wide) * 1.35, smoothstep(25.0, 90.0, length(p.xz)));
vec4 a = mix(texture(uNoise, vec3(p.x, p.y * 1.7, p.z) / 13.0 + w), texture(uNoise, vec3(rq.x, p.y, rq.y) / 61.0), afar), b = texture(uNoise, vec3(p.x, p.y * 1.3, p.z) / 3.1 + w * 3.0);
float top = mix(BASE + 0.55, uTop - 0.05, clamp(a.r * 1.5 - 0.28 + (big - 0.5) * 0.9, 0.0, 1.0));
float s = cov * 1.25 - 0.42 + (uTop - 4.75) * 0.85 + (a.r - 0.5) * 0.9 - (1.0 - b.b) * 0.34;
return clamp(s * mix(1.5, 2.6, fine), 0.0, 1.0) * smoothstep(0.0, 0.42, top - p.y) * smoothstep(BASE - 0.1, BASE + 0.35, p.y);
}
void main(){`+D+`
float d0 = length(vRel); vec3 d = vRel / d0;
vec2 fe = min((vP.xz - uFar.xy), uFar.xy + uFar.zw - vP.xz); float rim = smoothstep(0.0, 110.0, min(fe.x, fe.y));
float dn = dot(d, normalize(vec3(vP.x, RE, vP.z)));
if (dn > -0.004 || uCloud < 0.01 || rim <= 0.0) discard;
float len = min((uTop - BASE) / -dn, 16.0), dt = 0.0;
float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
float fine = 1.0 - smoothstep(60.0, 260.0, d0), mu = dot(d, uSun);
float ph = 0.55 + 0.9 * pow(max(mu, 0.0), 6.0) + 0.25 * mu * mu;
vec3 L = vec3(0.0); float T = 1.0, mean = 0.0, wsum = 0.0; vec3 p = vP; float sunny = -1.0;
for (int i = 0; i < STEPS; i++) {
float a0 = pow(float(i) / float(STEPS), 1.7), a1 = pow(float(i + 1) / float(STEPS), 1.7), tt = len * mix(a0, a1, 0.15 + 0.7 * j);
dt = len * (a1 - a0); p = vP + d * tt;
float g = ground(p.xz); if (p.y < g) break;
float s = dens(p, fine);
if (s > 0.01) {
s *= smoothstep(0.0, 0.16, p.y - g);
if (sunny < 0.0) {
sunny = 1.0; float s1 = 0.9, c = max(length(uSun.xz), 1e-3);
for (int m = 0; m < 9; m++) { vec2 q = p.xz + uSun.xz / c * s1; sunny = min(sunny, 0.5 + 14.0 * (p.y + s1 * uSun.y / c - ground(q)) / s1); s1 *= 1.55; }
sunny = smoothstep(0.0, 1.0, sunny);
}
vec3 u = p + uSun * 0.34, u2 = p + uSun * 0.95;
float od = dens(u, fine) * 0.5 + dens(u2, fine) * 0.8, lit = exp(-od * 2.1) * 0.8 + 0.2 * exp(-od * 0.5);
float hz = clamp((p.y - BASE) / (uTop - BASE), 0.0, 1.0);
vec3 c = uSunC * sunny * lit * ph * 0.62 + uAmb * (0.42 + 0.58 * hz);
float a = 1.0 - exp(-s * dt * 5.5);
L += T * a * c; mean += T * a * tt; wsum += T * a; T *= 1.0 - a;
if (T < 0.02) break;
}
}
float A = (1.0 - T) * rim; if (A < 0.004) discard;
vec3 c = L / max(1.0 - T, 1e-3);
gl_FragColor = vec4(aerial(c, d * (d0 + mean / max(wsum, 1e-3)), 4.2) * uExp * A, A);
}`}),ye=e=>new _({uniforms:{...e,uPx:{value:900},uWind:{value:new b(1,0,0)},uGust:{value:1}},transparent:!0,depthWrite:!1,vertexShader:T+`attribute vec4 aSeed; attribute vec4 aFrom; uniform float uTime, uPx, uGust; uniform vec3 uWind; varying float vA; varying vec4 vS; varying vec3 vRel;
void main(){
float life = fract(aSeed.x + uTime * (0.035 + 0.02 * aSeed.y)), L = aFrom.w * (0.55 + 0.75 * aSeed.z) * uGust, t = life * L;
vec3 side = normalize(cross(uWind, vec3(0.0, 1.0, 0.0)));
float gu = 0.5 + 0.5 * sin(uTime * 0.21 - life * 5.0 + aFrom.x * 3.0 + sin(uTime * 0.07 + aFrom.z) * 2.0);
vec3 p = aFrom.xyz + uWind * t + vec3(0.0, 0.05 + 0.16 * sin(life * 2.4) - 0.05 * t, 0.0)
+ (side * (aSeed.w - 0.5) + vec3(0.0, aSeed.y - 0.5, 0.0) * 0.6) * (0.06 + 0.24 * t)
+ side * 0.10 * t * sin(t * 1.7 - uTime * 0.3 + aFrom.x) + vec3(0.0, 0.05 * t * sin(t * 2.6 - uTime * 0.42), 0.0);
p.y -= dot(p.xz, p.xz) / ${2*j}.0;
vRel = p - cameraPosition; vec4 mv = vec4(mat3(viewMatrix) * vRel, 1.0); gl_Position = projectionMatrix * mv;
float size = 0.10 + 0.34 * t; gl_PointSize = clamp(size * uPx / max(-mv.z, 0.05), 1.0, 420.0);
vA = smoothstep(0.0, 0.05, life) * pow(1.0 - life, 1.4) * (0.35 + 0.9 * gu) * uGust * smoothstep(0.25, 0.9, -mv.z) * mix(2.6, 1.0, smoothstep(0.0, 0.3, life)); vS = vec4(aSeed.zw, aSeed.x, uTime);`+E+`}`,fragmentShader:O+P+F+`precision highp sampler3D; uniform sampler3D uNoise; uniform vec3 uSunC, uAmb; uniform float uExp; varying float vA; varying vec4 vS; varying vec3 vRel;
void main(){`+D+`
vec2 q = gl_PointCoord - 0.5; float r = length(q) * 2.0; if (r > 1.0) discard;
float n = texture(uNoise, vec3(q * 0.35 + vS.xy, vS.z + vS.w * 0.01)).g;
float a = vA * sq(1.0 - r) * smoothstep(0.42, 0.85, n + 0.12) * 0.19; if (a < 0.002) discard;
float mu = max(dot(normalize(vRel), uSun), 0.0);
vec3 c = uSunC * (0.30 + 0.75 * pow(mu, 5.0)) + uAmb * 0.8;
gl_FragColor = vec4(aerial(c, vRel, 8.7) * uExp, a);
}`}),R=Math.PI/180,z=20,B=-12*R,V=27.99*R,H=(e,t,n)=>Math.max(t,Math.min(n,e)),U=(e,t,n)=>e+(t-e)*n,W=e=>e*e*(3-2*e),G=(e,t)=>(e*e+t*t)/(2*j),K=(e,t,n)=>new b(e,t,n),q=null;function be(e){if(q)return q;let t=`himalaya/`,n=async e=>{let n;return await oe(t+e,(e,t)=>n={w:e,h:t,m:new Float32Array(e*t)},(e,t,r)=>{for(let i=0;i<r;i++)n.m[t+i]=(e[i*4]*256+e[i*4+1])/1e3}),n};return q=(se()?Promise.reject(Error(`single`)):Promise.all([fetch(t+`manifest.json`).then(e=>{if(!e.ok)throw Error(`HTTP `+e.status);return e.json()}),n(`near-h.webp`),n(`mid-h.webp`),n(`far-h.webp`),(n=>new Promise((r,i)=>{let a=new ae().load(t+n,()=>r(a),void 0,i,{flip:!1});a.colorSpace=o,a.anisotropy=e?4:8}))(e?`near-c2.webp`:`near-c.webp`)])).then(async([e,t,n,r,i])=>({man:e,near:await k(J(t,e.near),10),mid:await k(J(n,e.mid),10),far:await k(J(r,e.far),10),colour:i})).catch(e=>{throw q=null,e}),q}function*J({w:e,h:r,m:o},s){let c=e*r,l=new Uint16Array(c),d=new Uint8Array(c*4);for(let e=0;e<c;e++)l[e]=a.toHalfFloat(o[e]),e%1e5==99999&&(yield);let f=(s[1]-s[0])/e,h=(s[3]-s[2])/r,_=yield*xe(o,e,r,Math.max(2,Math.round(1.1/f)));for(let t=0,n=0;t<r;t++){t%40==39&&(yield);let i=t?-e:0,a=t<r-1?e:0;for(let t=0;t<e;t++,n++){let r=t?-1:0,s=+(t<e-1),c=(o[n+s]-o[n+r])/(2*f),l=(o[n+a]-o[n+i])/(2*h),u=127.5/Math.sqrt(c*c+l*l+1);d[n*4]=127.5-c*u,d[n*4+1]=127.5-l*u,d[n*4+2]=255*H(.78+(o[n]-_[n])*.75,.32,1),d[n*4+3]=255}}let v=(t,i,a,o)=>{let s=new n(t,e,r,i,a);return s.minFilter=s.magFilter=o,s.needsUpdate=!0,s},y=v(d,i,x,g);return y.generateMipmaps=!0,y.minFilter=p,y.anisotropy=4,{box:s,w:e,h:r,m:o,height:v(o,C,t,m),soft:v(l,C,u,g),normal:y}}function*xe(e,t,n,r){let i=new Float32Array(e.length),a=new Float32Array(e.length),o=function*(e,t,n,i,a,o){for(let s=0;s<i;s++){s%60==59&&(yield);let i=s*o,c=0;for(let t=-r;t<=r;t++)c+=e[i+H(t,0,n-1)*a];for(let o=0;o<n;o++)t[i+o*a]=c/(2*r+1),c+=e[i+Math.min(o+r+1,n-1)*a]-e[i+Math.max(o-r,0)*a]}};return yield*o(e,i,t,n,1,t),yield*o(i,a,n,t,t,1),a}function Se(e,t,n){let[r,i,a,o]=e.box,s=H((t-r)/(i-r)*e.w-.5,0,e.w-1.001),c=H((n-a)/(o-a)*e.h-.5,0,e.h-1.001),l=s|0,u=c|0,d=s-l,f=c-u,p=u*e.w+l;return U(U(e.m[p],e.m[p+1],d),U(e.m[p+e.w],e.m[p+e.w+1],d),f)}var Y={};function Ce(e){if(Y[e])return Y[e];let t=[],n=[],r=e+1;for(let n=0;n<=e;n++)for(let r=0;r<=e;r++)t.push(r/e-.5,0,n/e-.5);for(let t=0;t<e;t++)for(let i=0;i<e;i++){let e=t*r+i;n.push(e,e+r,e+1,e+1,e+r,e+r+1)}let i=r=>{for(let i=0;i<e;i++){let e=r(i),a=r(i+1),o=t.length/3;for(let n of[e,a])t.push(t[n*3],-1,t[n*3+2]);n.push(e,a,o,a,o+1,o,e,o,a,a,o,o+1)}};i(e=>e),i(t=>e*r+t),i(e=>e*r),i(t=>t*r+e);let a=new h;return a.setAttribute(`position`,new w(t,3)),a.setIndex(n),Y[e]=a}var X=class{constructor(e,t,n,r,i,a){this.group=new c,this.steps=i;let[o,s,l,u]=e.box,f=(s-o)/t,p=(u-l)/n;this.half=Math.hypot(f,p)/2,this.chunks=[];for(let s=0;s<n;s++)for(let c=0;c<t;c++){let u=9,m=0;for(let r=Math.floor(s*e.h/n);r<(s+1)*e.h/n;r+=2)for(let n=Math.floor(c*e.w/t);n<(c+1)*e.w/t;n+=2){let t=e.m[r*e.w+n];t<u&&(u=t),t>m&&(m=t)}let h=new y(Ce(i[i.length-1][1]),r),g=o+(c+.5)*f,_=l+(s+.5)*p,v=G(g,_);h.position.set(g,0,_),h.scale.set(f,1,p),h.frustumCulled=!1,h.renderOrder=a,this.group.add(h),this.chunks.push({mesh:h,c:K(g,m-v,_),box:new d(K(g-f/2,u-v-4,_-p/2),K(g+f/2,m+.2,_+p/2))})}}update(e,t){for(let n of this.chunks){let r=t.intersectsBox(n.box);if(n.mesh.visible=r,!r)continue;let i=Math.max(0,n.c.distanceTo(e.position)-this.half);n.mesh.geometry=Ce((this.steps.find(e=>i<e[0])||this.steps[this.steps.length-1])[1])}}};function we(e,t){let n=j+e,r=Math.sin(t),i=-n*r+Math.sqrt(n*n*r*r-n*n+(j+90)**2),a=0,o=0;for(let e=0;e<24;e++){let t=(e/24)**2*i,s=((e+1)/24)**2*i,c=(t+s)/2,l=Math.max(0,Math.sqrt(n*n+c*c+2*n*c*r)-j);a+=Math.exp(-l/8)*(s-t),o+=Math.exp(-l/1.3)*(s-t)}let s=[65e-5,.00188,8e-5];return M.map((e,t)=>Math.exp(-e*a-N*1.1*o-s[t]*a*.35))}function Te(e,t){let n=[0,0,0],r=0;for(let i of[12,38,68])for(let a of[20,70,120,165]){let o=Math.sin(i*R),s=o*Math.sin(t)+Math.cos(i*R)*Math.cos(t)*Math.cos(a*R),c=.0597*(1+s*s)+.028;for(let r=0;r<5;r++){let i=e+3.2*r*r,a=e+3.2*(r+1)**2,s=(i+a)/2,l=Math.exp(-s/8)*(a-i)/o,u=we(s,t);for(let t=0;t<3;t++)n[t]+=o*u[t]*M[t]*l*c*Math.exp(-(M[t]*8*(Math.exp(-e/8)-Math.exp(-s/8)))/o)}r+=o}return n.map(e=>e/r*z)}var Z=K(.06,8.849,-.1),Q=e=>{let t=new ee(e.map(e=>K(...e)),!1,`centripetal`);return e=>t.getPoint(H(e,0,1))},$=(e,[t,n],[r,i],[a,o])=>s=>{let c=U(t,n,s)*R,l=U(r,i,s);return K(e.x+Math.sin(c)*l,U(a,o,s),e.z-Math.cos(c)*l)},Ee={range:[Q([[-150,150,330],[-105,112,262],[-62,66,170],[-34,30,86]]),Q([[10,0,-20],[0,3,-10],[-4,5,0]])],khumbu:[Q([[-26,11.5,40],[-17.5,7.4,21],[-11.8,6.35,9.5],[-9.4,6.25,2.6],[-7.3,6.7,-.9],[-5.6,7.6,.2]]),Q([[-9,5.6,6],[-7.5,5.8,0],[-4,6.6,-1],[-1,7.6,0],[.06,8.5,-.1]])],summit:[$(Z,[226,160],[6.6,4.2],[9.9,9.3]),()=>K(.25,8.45,-.05)],sea:[$(Z,[318,262],[2.9,2],[9.25,8.95]),()=>K(.06,8.6,-.1)],sunset:[Q([[-4,9.3,13],[-9,9,17],[-14,8.6,21]]),Q([[-60,3.5,34],[-34,5,2],[-8,7.2,-2],[-2,7.4,0]])]},De=class{constructor(t,n){this.engine=n,this.quality=n.quality,this.scene=new e,this.scene.userData.late=()=>this.load(),this.bloom=.1,this.hour=8.2,this.clouds=1,this.S=ge();let i=(e,t,n)=>new f(e,t,{type:n,depthBuffer:!1,minFilter:g,magFilter:g});this.lut={mat:me(),rt:i(256,128,u)},this.lut.mat.uniforms.uE.value=z,this.S.uSky.value=this.lut.rt.texture,this.shade={mat:he()},this.rt=i,this.quad=new y(new r(2,2)),this.quad.frustumCulled=!1,this.quadCam=new re(-1,1,1,-1,0,1),this.sky=new y(new s(100,48,24),_e(this.S)),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.scene.add(this.sky),this.frustum=new l,this.labels=[],this.free={target:Z.clone(),idle:0}}load(){return this._load||(this._load=be(this.quality!==`high`||this.engine.renderer.capabilities.maxTextureSize<4096).then(async e=>(this.build(e),await this.engine.warmAdded(this.scene),e)).catch(e=>{throw this._load=null,e}))}build(e){this.data=e;let t=this.S,n={high:0,medium:1,low:2}[this.quality]??1,r=e=>new S(e[0],e[2],e[1]-e[0],e[3]-e[2]);t.uNear.value.copy(r(e.near.box)),t.uMid.value.copy(r(e.mid.box)),t.uFar.value.copy(r(e.far.box)),t.uMidHF.value=e.mid.soft,t.uNearHF.value=e.near.soft,t.uFarHF.value=e.far.soft,t.uCol.value=e.colour;let i=[1,2,4][n];this.shade.near=this.rt(1600/i,1200/i,x),this.shade.mid=this.rt(800/i,625/i|0,x),this.shade.far=this.rt(1024/i,480/i,x);let a=[[[7,100],[16,50],[36,25],[1e9,12]],[[4,100],[11,50],[28,25],[1e9,12]],[[7,50],[20,25],[1e9,12]]][n],o=[[[30,50],[80,25],[1e9,13]],[[18,50],[60,25],[1e9,13]],[[40,25],[1e9,13]]][n],s=[[[90,64],[260,32],[1e9,16]],[[60,64],[180,32],[1e9,16]],[[110,32],[1e9,16]]][n];this.sheets=[new X(e.near,16,12,L(t,`NEAR`,e.near,t.uNear,null,this.shade.near.texture),a,0),new X(e.mid,16,12,L(t,`MID`,e.mid,t.uMid,t.uNear,this.shade.mid.texture),o,1),new X(e.far,20,10,L(t,`FAR`,e.far,t.uFar,t.uMid,this.shade.far.texture),s,2)];for(let e of this.sheets)this.scene.add(e.group);return this.buildClouds([36,20,13][n]),this.buildPlumes([1500,900,420][n]),this.buildLabels(),this.dirty=!0,e}buildClouds(e){let t=[0,0,0],n=[];[4,10,20,36,60,95,140,200,280,380,500,640].forEach((e,r)=>{for(let i=0;i<64;i++){let a=i/64*Math.PI*2;t.push(Math.cos(a)*e,0,Math.sin(a)*e);let o=1+r*64+i,s=1+r*64+(i+1)%64;r?n.push(o-64,s,o,o-64,s-64,s):n.push(0,s,o)}});let r=new h;r.setAttribute(`position`,new w(t,3)),r.setIndex(n),this.cloud=new y(r,ve(this.S,e)),this.cloud.frustumCulled=!1,this.cloud.renderOrder=5,this.scene.add(this.cloud)}buildPlumes(e){let t=[],n=[],r=[];for(let[i,a,o,s]of[[`everest`,.62,4.6,.3],[`lhotse`,.2,2.2,.35],[`makalu`,.18,2.4,.25]]){let c=this.data.man.peaks.find(e=>e.id===i);for(let i=0;i<e*a;i++){let e=Math.random()*Math.PI*2,i=s*Math.random()**2.2,a=c.x+Math.cos(e)*i,l=c.z+Math.sin(e)*i;n.push(a,this.heightAt(a,l),l,o*(i<.1?1:.55)),t.push(Math.random(),Math.random(),Math.random(),Math.random()),r.push(0,0,0)}}let i=new h;i.setAttribute(`position`,new w(r,3)),i.setAttribute(`aSeed`,new w(t,4)),i.setAttribute(`aFrom`,new w(n,4)),this.plume=new v(i,ye(this.S)),this.plume.material.uniforms.uWind.value.set(.96,0,.28).normalize(),this.plume.frustumCulled=!1,this.plume.renderOrder=6,this.scene.add(this.plume)}buildLabels(){let{man:e}=this.data,t=e=>new Intl.NumberFormat(`vi-VN`).format(e).replace(/\./g,`\xA0`),n=(e,t,n,r,i,a=`layer`)=>{let o=ie(e,n,i?()=>this.onPick&&this.onPick(i):null,a);i&&(o.element.style.pointerEvents=`auto`,o.element.style.cursor=`pointer`),o.position.copy(t),o.visible=!1,this.scene.add(o),this.labels.push({l:o,p:t,range:r,id:i})};for(let r of A){let i=e.peaks.find(e=>e.id===r.id);r.at=K(i.x,r.h/1e3,i.z),n(`${r.vi} · ${t(r.h)} m`,K(i.x,r.h/1e3+.06,i.z),r.id===`everest`?`#ffd76a`:`#dfeaff`,r.id===`everest`?[0,600]:[0,75],r.id,r.id===`everest`?`here`:`layer`)}let r=(t,n)=>{let r=(t.lon-e.lon0)*e.kx,i=(e.lat0-t.lat)*e.kz;return K(r,n-G(r,i),i)};for(let e of de)n(`${e.vi} · ${t(e.h)} m`,r(e,e.h/1e3+.1),`#dfeaff`,[60,700]);for(let e of le)n(e.vi,r(e,e.h),`#ffcf8a`,[110,900])}heightAt(e,t){let n=this.data,r=n=>e>n[0]&&e<n[1]&&t>n[2]&&t<n[3];return Se(r(n.near.box)?n.near:r(n.mid.box)?n.mid:n.far,e,t)}enter(e,t){this.cam=e,this.controls=t,t.enabled=!0,this._bound||(t.addEventListener(`start`,()=>this.grab()),this._bound=!0),e.fov=46,e.near=.01,e.updateProjectionMatrix(),t.minDistance=1.2,t.maxDistance=420,this.place(0,`range`)}leave(){this.cam.near=.001,this.cam.updateProjectionMatrix(),this.controls.minDistance=0,this.controls.maxDistance=1/0,this.tour=null,this.fly=null}grab(){this.free.idle=0,(this.tour||this.fly)&&(this.tour=null,this.fly=null,this.onGrab&&this.onGrab())}play(e){let t=ue.find(t=>t.id===e)||ue[0],n=this.shown?{p:this.cam.position.clone(),t:this.controls.target.clone()}:null;this.tour={s:t,t:0,from:n,blend:n&&t.id!==`range`?3.2:0},this.fly=null,this.stage=t.id,this.tour.blend||(this.hour=t.hour[0]),this.shown=!0}place(e,t){let[n,r]=Ee[t],i=this.cam,a=n(e),o=r(e);a.y-=G(a.x,a.z),o.y-=G(o.x,o.z),i.aspect<1&&a.sub(o).multiplyScalar(t===`range`?1.35:1.12).add(o),i.position.copy(a),this.controls.target.copy(o)}goPeak(e){let t=A.find(t=>t.id===e);if(!t||!t.at)return;this.tour=null,this.stage=null;let n=K(-.62,.17,.76).normalize().multiplyScalar(t.dist*(this.cam.aspect<1?1.35:1)),r=t.at.clone().add(K(0,-.35,0));this.fly={t:0,s:H(2.2+this.cam.position.distanceTo(r)*.05,3,7),p0:this.cam.position.clone(),t0:this.controls.target.clone(),p1:r.clone().add(n),t1:r},this.shown=!0}sunAt(e){let t=(e-12)*15*R,n=Math.sin(V),r=Math.cos(V),i=Math.sin(B),a=Math.cos(B),o=n*i+r*a*Math.cos(t);return K(-a*Math.sin(t),o,-(r*i-n*a*Math.cos(t))).normalize()}draw(e,t){let n=this.engine.renderer,r=n.getRenderTarget();this.quad.material=e,n.setRenderTarget(t),n.render(this.quad,this.quadCam),n.setRenderTarget(r)}light(e){let t=this.S,n=this.sunAt(this.hour),r=Math.asin(n.y);t.uSun.value.copy(n);let i=t.uUp.value.copy(e.position).add(K(0,j,0)),a=i.length()-j;i.normalize(),t.uCamH.value=Math.max(a,.05);let o=Math.asin(H(n.dot(i),-1,1));if(this.dirty||Math.abs(o-(this.lE??9))>2e-4||Math.abs(a-(this.lH??-9))>.004*(1+a)){this.lE=o,this.lH=a;let e=this.lut.mat.uniforms;e.uCamH.value=t.uCamH.value,e.uSunE.value=o,this.draw(this.lut.mat,this.lut.rt)}if(this.data&&(this.dirty||this.sSun.angleTo(n)>.0035)){this.sSun=n.clone();let e=this.shade.mat.uniforms;e.uSun.value.copy(n);for(let[t,n]of[[this.data.near,this.shade.near],[this.data.mid,this.shade.mid],[this.data.far,this.shade.far]])e.uH.value=t.soft,e.uBox.value.set(t.box[0],t.box[2],t.box[1]-t.box[0],t.box[3]-t.box[2]),e.uCell.value=(t.box[1]-t.box[0])/n.width,this.draw(this.shade.mat,n);this.dirty=!1}if(Math.abs(r-(this.cE??9))>5e-4){this.cE=r;let e=we(7.5,Math.max(r,-.045)),i=Te(5.5,Math.max(r,-.06)),a=H((r+.055)/.03,0,1);t.uSunC.value.set(...e.map(e=>e*a*z/Math.PI)),t.uAmb.value.set(...i.map(e=>e*1.25+.004));let o=t.uSunC.value,s=(.3*o.x+.6*o.y+.1*o.z)*Math.max(.62,n.y+.42)+.5*t.uAmb.value.y;t.uExp.value=H(.5*Math.max(s,.02)**-.72,.2,2.2)}}update(e,t,n,r,i=.016){i=Math.min(i,.1);let a=this.controls,o=this.S;if(o.uTime.value=t,!this.data){this.light(n);return}if(this.tour)this.flyTour(i);else if(this.fly)this.flyPeak(i);else if(this.free.idle+=i,this.free.idle>4){let e=i*.018*Math.min(1,(this.free.idle-4)/3);n.position.sub(a.target).applyAxisAngle(K(0,1,0),e).add(a.target)}a.update();let s=n.position,c=Math.max(this.heightAt(s.x,s.z)+.16,this.clouds>.05?o.uTop.value+.3:0)-G(s.x,s.z);s.y<c&&(s.y=c),n.lookAt(a.target),n.updateMatrixWorld(),o.uCloud.value+=(this.clouds-o.uCloud.value)*(1-Math.exp(-i*1.6)),o.uTop.value+=((this.stage===`sunset`?5.4:4.75)-o.uTop.value)*(1-Math.exp(-i*.5)),this.cloud.visible=o.uCloud.value>.02,this.light(n),this.frustum.setFromProjectionMatrix(new te().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));for(let e of this.sheets)e.update(n,this.frustum);let l=this.plume.material.uniforms;l.uPx.value=this.engine.renderer.domElement.height*.5/Math.tan(n.fov*R/2),this.plume.visible=s.distanceTo(Z)<90,this.tick=(this.tick||0)-i,this.tick<=0&&(this.tick=.2,this.cullLabels(s))}flyTour(e){let t=this.tour,n=t.s;t.t+=e*(this.speed||1);let r=H(t.t/n.s,0,1);this.place(r<1?U(r,W(r),.6):1,n.id);let i=U(n.hour[0],n.hour[1],r);if(t.t<t.blend){let n=W(t.t/t.blend),r=this.cam,a=t.from.p.clone().lerp(r.position,n);a.y+=Math.sin(n*Math.PI)*Math.min(6,t.from.p.distanceTo(r.position)*.12),r.position.copy(a),this.controls.target.lerpVectors(t.from.t,this.controls.target,n),this.hour+=(i-this.hour)*(1-Math.exp(-e*1.6))}else this.hour+=(i-this.hour)*(1-Math.exp(-e*3));r>=1&&(this.tour=null,this.free.idle=0,this.onEnd&&this.onEnd(n.id))}flyPeak(e){let t=this.fly;t.t+=e;let n=W(H(t.t/t.s,0,1));this.cam.position.lerpVectors(t.p0,t.p1,n).y+=Math.sin(n*Math.PI)*Math.min(4,t.p0.distanceTo(t.p1)*.1),this.controls.target.lerpVectors(t.t0,t.t1,Math.min(1,n*1.25)),t.t>=t.s&&(this.fly=null,this.free.idle=0)}cullLabels(e){for(let t of this.labels){let n=t.p.distanceTo(e),r=n>t.range[0]&&n<t.range[1]&&!this.hideNames;if(r)for(let i=1;i<60&&r;i++){let a=i/60*Math.min(1,60/n),o=U(e.x,t.p.x,a),s=U(e.z,t.p.z,a);U(e.y,t.p.y,a)+.02<this.heightAt(o,s)-G(o,s)&&(r=!1)}t.l.visible=r}}};export{De as HimalayaView};