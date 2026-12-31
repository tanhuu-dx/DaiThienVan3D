import{At as e,E as t,Fn as n,Mn as r,Mt as i,Ot as a,Rn as o,Rt as s,Sn as c,W as l,Yn as u,ar as d,at as f,c as p,d as m,et as h,ft as g,g as _,gt as v,ht as y,ir as b,jn as x,kn as S,mt as C,nt as w,rr as T,s as E,tt as D,v as O,wn as k,zn as A}from"./three.core-DEqBeNVe.js";import{a as j,c as M,l as N,n as P,r as F}from"./chunks-D9KyNNbz.js";import{a as I,n as ee,s as L}from"./common-D-UEzRo8.js";import{f as R,p as te,r as ne}from"./astro--tPh60Oy.js";import{r as re}from"./bodies-DRhVsKrX.js";import{n as ie}from"./stars-BdA6GiCd.js";import{q as ae,ut as oe}from"./index-uXGQtYv7.js";import{n as se,t as ce}from"./noise3D-C6KhfUno.js";import{n as le,r as ue}from"./LabShaders-LNcqqFws.js";import{t as de}from"./LabSystem-D_PHdwIl.js";import{n as z,t as B}from"./StarSurface-D4IlrPYq.js";import{C as fe,S as pe,T as me,_ as V,a as he,b as ge,c as _e,d as ve,f as ye,g as be,i as xe,l as Se,n as Ce,o as we,r as Te,t as Ee,u as H,w as De,x as Oe}from"./starTimeline-CwRqJuek.js";var U=null,ke=()=>U||ae(Ae());function*Ae(){if(U)return U;let e=20260,n=()=>(e=e*1664525+1013904223>>>0)/4294967296;function*r(e){let t=Float32Array.from({length:e*e*e},n),r=new Uint8Array(64),i=new Uint8Array(64),a=new Float32Array(64);for(let t=0;t<64;t++){let n=t/64*e,o=Math.floor(n),s=n-o;r[t]=o,i[t]=(o+1)%e,a[t]=s*s*s*(s*(s*6-15)+10)}let o=new Float32Array(262144);for(let n=0,s=0;n<64;n++,yield)for(let c=0;c<64;c++){let l=(r[n]*e+r[c])*e,u=(r[n]*e+i[c])*e,d=(i[n]*e+r[c])*e,f=(i[n]*e+i[c])*e,p=a[c],m=a[n];for(let e=0;e<64;e++,s++){let n=r[e],c=i[e],h=a[e],g=t[l+n]+(t[l+c]-t[l+n])*h,_=t[u+n]+(t[u+c]-t[u+n])*h,v=t[d+n]+(t[d+c]-t[d+n])*h,y=t[f+n]+(t[f+c]-t[f+n])*h,b=g+(_-g)*p,x=v+(y-v)*p;o[s]=b+(x-b)*m}}return o}let i=yield*r(4),a=yield*r(6),o=yield*r(6),l=yield*r(8),d=yield*r(12),p=yield*r(12),m=yield*r(16),h=yield*r(24),g=yield*r(4),_=yield*r(4),v=yield*r(4);function*y(e,t){let n=new Float32Array(262144);for(let r=0,i=0;r<64;r++,yield)for(let a=0;a<64;a++)for(let o=0;o<64;o++,i++){let s=o+(g[i]-.5)*t+64,c=a+(_[i]-.5)*t+64,l=r+(v[i]-.5)*t+64,u=Math.floor(s),d=Math.floor(c),f=Math.floor(l),p=s-u,m=c-d,h=l-f,y=(t,n,r)=>e[((r&63)*64+(n&63))*64+(t&63)],b=y(u,d,f)*(1-p)+y(u+1,d,f)*p,x=y(u,d+1,f)*(1-p)+y(u+1,d+1,f)*p,S=y(u,d,f+1)*(1-p)+y(u+1,d,f+1)*p,C=y(u,d+1,f+1)*(1-p)+y(u+1,d+1,f+1)*p;n[i]=(b*(1-m)+x*m)*(1-h)+(S*(1-m)+C*m)*h}return n}let b=(e,t,n)=>e.map((e,r)=>e*(1-n)+t[r]*n),x=yield*y(b(a,d,.25),34),S=yield*y(b(o,p,.25),34),C=yield*y(b(l,m,.3),30),w=new Uint8Array(1048576),T=e=>Math.max(0,Math.min(255,Math.round(e*255))),E=(e,t)=>Math.max(0,1-Math.abs(e-.5)*t);for(let e=0;e<262144;e++)e&16383||(yield),w[e*4]=T((i[e]*.55+l[e]*.3+m[e]*.15-.5)*1.7+.5),w[e*4+1]=T(E(x[e],6)*E(S[e],6)),w[e*4+2]=T(E(C[e],7)),w[e*4+3]=T((l[e]*.5+m[e]*.3+h[e]*.2-.5)*1.7+.5);return U=new t(w,64,64,64),U.format=s,U.type=u,U.minFilter=U.magFilter=f,U.wrapS=U.wrapT=U.wrapR=c,U.needsUpdate=!0,U}var je={pn:`
uniform float uIon;
vec4 gas(vec3 p, float r, vec3 d){
vec4 n = N(p * 0.55 + uSeed), m = N(p * 1.5 + uSeed);
vec3 q = p * vec3(1.0, 0.74, 1.0);
float re = length(q) * (1.0 + 0.16 * (n.r - 0.5) + 0.07 * (m.a - 0.5));
float eq = 1.0 - d.y * d.y;
float rs = 0.50;
float shell = exp(-sq((re - rs) / 0.075)) * (0.16 + 1.1 * eq * eq) * (0.45 + 1.1 * m.a);
float cav = smoothstep(rs + 0.03, 0.12, re);
vec4 k = N(d * 1.55 + vec3(uSeed * 0.3, r * 0.10, 0.0));
float knot = smoothstep(0.42, 0.9, k.g) * smoothstep(rs - 0.06, rs + 0.02, re) * smoothstep(rs + 0.34, rs + 0.03, re) * eq;
float web = pow(m.b, 3.0) * exp(-sq((re - rs - 0.02) / 0.09)) * (0.3 + eq);
float halo = exp(-sq((r - 0.78) / 0.035)) * 0.16 * (0.3 + n.r) + exp(-sq((r - 0.93) / 0.03)) * 0.07 * n.r;
vec3 he = vec3(0.16, 0.34, 1.0), o3 = vec3(0.05, 0.85, 0.62), ha = vec3(1.0, 0.16, 0.10), n2 = vec3(1.0, 0.30, 0.08);
float x = (re - rs) / 0.09;
vec3 sc = mix(mix(he, o3, smoothstep(-2.4, -0.9, x)), mix(vec3(0.85, 0.75, 0.25), ha, smoothstep(0.0, 1.2, x)), smoothstep(-0.7, 0.5, x));
sc = mix(ha * 0.8, sc, uIon);
vec3 e = sc * shell * 3.4 + mix(he, o3, smoothstep(0.05, 0.42, re)) * cav * (0.30 + 0.35 * n.r) * uIon * 1.2
+ n2 * (knot * 2.6 + web * 1.5) + (ha * 0.7 + o3 * 0.12) * halo * 2.2;
return vec4(e, (shell * 0.5 + knot * 2.2) * 0.9);
}`,snr:`
vec4 gas(vec3 p, float r, vec3 d){
p = R(p); vec4 n = N(p * 0.5 + uSeed), m = N(p * 0.95 + uSeed * 1.7);
vec3 q = p * vec3(1.18, 0.92, 1.1);
float re = length(q) * (1.0 + 0.26 * (n.r - 0.5));
float cage = smoothstep(0.24, 0.52, re) * smoothstep(0.86, 0.66, re);
vec4 h = N(p.yzx * 2.1 + uSeed);
float fil = (pow(m.g, 2.2) * 2.2 + pow(h.g, 2.6) * 1.1) * cage * smoothstep(0.30, 0.62, n.a + 0.35 * m.g);
float skin = pow(m.b, 4.0) * exp(-sq((re - 0.72) / 0.07));
float syn = exp(-re * re * 5.5) * (0.35 + 0.9 * n.a) + 0.10 * smoothstep(0.8, 0.3, re);
float rs = 0.93 + 0.035 * (n.r - 0.5);
float shock = exp(-sq((r - rs) / 0.016)) * (0.25 + 0.9 * sq(m.b));
vec3 ha = vec3(1.0, 0.20, 0.07), s2 = vec3(1.0, 0.50, 0.12), o3 = vec3(0.10, 0.80, 0.62);
vec3 fc = mix(mix(ha, s2, m.a), o3, smoothstep(0.52, 0.72, n.a) * 0.85);
vec3 e = fc * (fil * 5.2 + skin * 1.2) + vec3(0.16, 0.34, 1.0) * syn * 0.62 + vec3(0.42, 0.62, 1.0) * shock * 0.9;
return vec4(e, fil * 2.6);
}`,ejecta:`
uniform vec3 uCol[5]; uniform vec4 uEdge; uniform float uMix; uniform float uHeat; uniform float uOpac; uniform float uClump;
vec4 gas(vec3 p, float r, vec3 d){
p = R(p); d = R(d); vec4 a = N(d * 0.50 + uSeed), n = N(p * 0.75 + uSeed), m = N(p.yzx * 1.5 + uSeed * 1.3);
float f = (a.r - 0.5) * 1.5 + (n.r - 0.5) * 1.1 + (m.a - 0.5) * 0.35;
float rr = r * (1.0 - uMix * f);
float out1 = smoothstep(1.0, 0.86, r * (1.0 + 0.30 * uMix * (n.r - 0.5)));
if (out1 <= 0.0) return vec4(0.0);
float w = 0.035;
vec3 c = uCol[0]; float dn = 1.5;
float s0 = smoothstep(uEdge.x - w, uEdge.x + w, rr), s1 = smoothstep(uEdge.y - w, uEdge.y + w, rr), s2 = smoothstep(uEdge.z - w, uEdge.z + w, rr), s3 = smoothstep(uEdge.w - w, uEdge.w + w, rr);
c = mix(c, uCol[1], s0); c = mix(c, uCol[2], s1); c = mix(c, uCol[3], s2); c = mix(c, uCol[4], s3);
dn = mix(1.5, 0.7, smoothstep(0.1, 0.9, rr));
float cl = mix(1.0, 0.12 + smoothstep(0.42, 0.85, n.a) * 0.55 + 4.5 * pow(m.g, 1.8) + 2.2 * pow(m.b, 6.0) * smoothstep(0.3, 0.7, n.r) + 3.0 * sq(n.g), uClump);
float rim = exp(-sq((r - 0.9) / 0.03)) * (0.3 + m.b) * 0.8;
float dens = (dn * cl + rim) * out1;
vec3 hot = mix(vec3(1.0, 0.42, 0.14), vec3(1.0, 0.86, 0.72), clamp(uHeat * 1.15 - 0.55 * smoothstep(0.35, 0.95, r) + 0.7 * (n.r - 0.5), 0.0, 1.0));
vec3 e = mix(c, hot, clamp(uHeat * (1.25 - 0.6 * r), 0.0, 1.0)) * dens * (0.85 + 3.0 * uHeat);
return vec4(e, dens * uOpac);
}`,kn:`
uniform float uBlue; uniform float uRed; uniform float uHeat; uniform float uOpac;
vec4 gas(vec3 p, float r, vec3 d){
vec3 pr = R(p); vec4 n = N(pr * 0.7 + uSeed), m = N(pr * 1.6 + uSeed);
float mu = abs(d.y) + 0.16 * (n.r - 0.5);
float pol = smoothstep(0.42, 0.72, mu) * smoothstep(1.0, 0.8, r) * smoothstep(0.05, 0.35, r);
float eq = exp(-sq(mu / 0.40)) * smoothstep(0.74, 0.5, r * (1.0 + 0.25 * (n.a - 0.5))) * smoothstep(0.04, 0.2, r);
float cl = 0.12 + 0.75 * smoothstep(0.35, 0.8, n.a) + 1.6 * pow(m.b, 5.0) + 3.0 * pow(m.g, 1.8);
vec3 b = mix(vec3(0.22, 0.48, 1.0), vec3(0.8, 0.9, 1.1), clamp(uHeat, 0.0, 1.0));
vec3 c = mix(vec3(1.0, 0.07, 0.025), vec3(1.0, 0.30, 0.06), n.r);
vec3 e = b * pol * uBlue * (0.25 + 0.75 * cl) * 1.1 + c * eq * uRed * cl * 3.4;
return vec4(e, (eq * 2.6 + pol * 0.25) * cl * uOpac);
}`};function Me(e,{steps:t=56,body:n}={}){let i=e===`cc`||e===`ia`,a={uTime:{value:0},uBright:{value:1},uSeed:{value:3.7},uNoise:{value:ke()},uCamL:{value:new b}};return e===`pn`&&(a.uIon={value:1}),i&&Object.assign(a,{uCol:{value:Array.from({length:5},()=>new _)},uEdge:{value:new d(.2,.4,.6,.8)},uMix:{value:e===`cc`?.55:.16},uHeat:{value:0},uOpac:{value:.4},uClump:{value:e===`cc`?.85:.35}}),e===`kn`&&Object.assign(a,{uBlue:{value:1},uRed:{value:1},uHeat:{value:0},uOpac:{value:.6}}),new r({uniforms:a,side:1,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:M+`
varying vec3 vP;
void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+N+`}`,fragmentShader:F+`
precision highp sampler3D;
uniform sampler3D uNoise; uniform vec3 uCamL; uniform float uSeed; uniform float uTime; uniform float uBright;
varying vec3 vP;
vec4 N(vec3 p){ return texture(uNoise, p); }
vec3 R(vec3 p){ return mat3(0.36, 0.48, -0.8, -0.8, 0.6, 0.0, 0.48, 0.64, 0.6) * p; }
${n||je[i?`ejecta`:e]}
void main(){
vec3 rd = normalize(vP - uCamL), ro = uCamL;
float b = dot(ro, rd), h = b * b - dot(ro, ro) + 1.0;
if (h <= 0.0) discard;
h = sqrt(h);
float t0 = max(-b - h, 0.0), t1 = -b + h;
float dt = (t1 - t0) / float(${t});
float t = t0 + dt * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
vec3 col = vec3(0.0); float tr = 1.0;
for (int i = 0; i < ${t}; i++) {
vec3 p = ro + rd * t; float r = length(p);
if (r < 1.0) {
vec4 g = gas(p, r, p / max(r, 1e-4));
float a = exp(-g.a * dt * 3.0);
col += tr * g.rgb * dt; tr *= a;
if (tr < 0.01) break;
}
t += dt;
}
col *= uBright;
float l = max(col.r, max(col.g, col.b));
if (!(l < 1e5)) discard;
col *= 1.0 / (1.0 + 0.35 * l);
float al = (1.0 - tr) * min(uBright * 1.5, 1.0);
if (l + al < 0.002) discard;
gl_FragColor = vec4(col, al);
`+P+`}`})}var Ne=new C;function Pe(e,t){let r=new y(new n(1.02,40,20),Me(e,t));return r.renderOrder=2,r.onBeforeRender=(e,t,n)=>r.material.uniforms.uCamL.value.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Ne.copy(r.matrixWorld).invert()),r}function Fe({wind:e=!1}={}){return new r({uniforms:{uTime:{value:0},uR0:{value:1},uSpan:{value:1},uR:{value:1},uAmt:{value:1},uPx:{value:Math.min(window.devicePixelRatio||1,2)},uColor:{value:new _(1,.6,.4)}},transparent:!0,depthWrite:!1,blending:2,vertexShader:M+`
attribute vec3 aDir; attribute float aPhase; attribute float aSpeed; attribute float aSize; attribute vec3 aCol;
uniform float uTime; uniform float uR0; uniform float uSpan; uniform float uR; uniform float uPx;
varying vec3 vCol; varying float vA;
void main(){
${e?`
        float f = fract(aPhase + uTime * aSpeed);
        vec3 p = aDir * (uR0 * 1.02 + f * uSpan);
        vA = smoothstep(0.0, 0.08, f) * (1.0 - f);
        `:`
        vec3 p = aDir * aSpeed * uR;
        vA = 1.0;
        `}
        vCol = aCol;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = aSize * uPx;
        gl_Position = projectionMatrix * mv;
      `+N+`}`,fragmentShader:F+`
uniform float uAmt; uniform vec3 uColor;
varying vec3 vCol; varying float vA;
void main(){
vec2 d = gl_PointCoord - 0.5;
float r2 = dot(d, d) * 4.0;
if (r2 > 1.0) discard;
float a = (exp(-r2 * 6.0) + exp(-r2 * 2.0) * 0.3) * vA * uAmt;
vec3 c = ${e?`uColor`:`vCol`};
gl_FragColor = vec4(c * a, a);
`+P+`}`})}function Ie(e,t){return new r({uniforms:{uNoise:{value:ce()},uC:{value:e.map(e=>new _(e))},uR:{value:t.slice()},uK:{value:0},uTime:{value:0},uBurn:{value:1},uIron:{value:0}},side:1,vertexShader:M+`
varying vec3 vP; varying vec3 vCam;
void main(){ vP = position; vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+N+`}`,fragmentShader:F+`
precision highp sampler3D;
uniform sampler3D uNoise; uniform vec3 uC[7]; uniform float uR[7]; uniform int uK; uniform float uTime, uBurn, uIron;
uniform mat4 modelMatrix, projectionMatrix;
varying vec3 vP; varying vec3 vCam;
vec2 sph(vec3 ro, vec3 rd, float R){ float b = dot(ro, rd), h = b * b - dot(ro, ro) + R * R; if (h < 0.0) return vec2(-1.0); h = sqrt(h); return vec2(-b - h, -b + h); }
vec3 inside(vec3 p, float px){
float r = length(p);
vec3 col = uC[0]; float rOut = 1.0, rIn = 0.0; int id = 0;
for (int i = 0; i < 7; i++) { if (i > uK) break; if (r <= uR[i]) { col = uC[i]; id = i; rOut = uR[i]; rIn = i < uK ? uR[i + 1] : 0.0; } }
float k = (r - rIn) / max(rOut - rIn, 1e-3);
float sc = 1.0 / max(rOut - rIn, 0.06);
vec3 q = p * (0.35 + 0.16 * sc) + vec3(0.0, uTime * 0.006 * sc, 0.0);
vec4 n = texture(uNoise, q + 0.15 * texture(uNoise, q * 0.7).rgb);
float cell = 0.55 + 0.7 * n.r + 0.35 * n.a * n.a;
vec3 c = mix(pow(col, vec3(1.7)), vec3(dot(col, vec3(0.33))), 0.06) * cell * mix(0.62, 0.34, k);
float w = clamp(px * 1.2, 0.004, 0.008);
if (id < uK) c += vec3(1.0, 0.55, 0.22) * 0.8 * exp(-sq((r - rIn) / (w * 1.6))) * (0.5 + 0.9 * n.g);
c *= 1.0 - 0.45 * exp(-sq((rOut - r) / w)) * step(0.0, 0.999 - rOut);
float rc = uR[uK];
c += vec3(1.0, 0.55, 0.25) * uBurn * 0.3 * exp(-max(r - rc, 0.0) / (rc * 0.12 + 0.012));
return c;
}
void main(){
vec3 ro = vCam, rd = normalize(vP - vCam);
vec2 S = sph(ro, rd, 1.0);
if (S.y < 0.0) discard;
float best = 1e9; vec3 col = vec3(0.0);
float px = fwidth(vP.x) + fwidth(vP.y);
px = min(px, 0.02);
float t = S.x; vec3 p = ro + rd * t;
if (t > 0.0 && !(p.x < 0.0 && p.z < 0.0)) {
best = t;
float mu = max(dot(p, -rd), 0.0);
vec4 n = texture(uNoise, p * 0.55 + vec3(0.0, uTime * 0.004, 0.0));
vec4 m = texture(uNoise, p * 1.7 - vec3(uTime * 0.006));
float cells = 0.35 + 0.9 * smoothstep(0.3, 0.8, n.r) + 0.4 * m.a * m.a - 0.25 * n.g;
col = mix(vec3(0.62, 0.09, 0.015), vec3(1.0, 0.42, 0.12), clamp(cells, 0.0, 1.2)) * (0.12 + 0.5 * pow(mu, 0.6)) * (0.45 + 0.6 * cells);
} else {
float a = -ro.x / rd.x; vec3 pa = ro + rd * a;
if (a > 0.0 && pa.z < 0.0 && dot(pa, pa) < 1.0) { best = a; col = inside(pa, px) * 0.92; }
float b = -ro.z / rd.z; vec3 pb = ro + rd * b;
if (b > 0.0 && b < best && pb.x < 0.0 && dot(pb, pb) < 1.0) { best = b; col = inside(pb, px); }
float rc = uR[uK];
vec2 C = sph(ro, rd, rc);
if (C.x > 0.0 && C.x < best) {
best = C.x; p = ro + rd * C.x; vec3 N = p / rc;
float mu = max(dot(N, -rd), 0.0);
vec4 n = texture(uNoise, N * 0.6 + vec3(0.0, uTime * 0.015, 0.0));
vec4 m = texture(uNoise, N * 1.6 - vec3(uTime * 0.02));
vec3 cc = uC[uK];
vec3 fire = (cc * cc * 0.55 + vec3(0.75, 0.4, 0.14) * uBurn) * (0.3 + 0.9 * n.r + 0.7 * m.a * m.a) * (0.35 + 0.75 * mu);
vec3 iron = vec3(0.34, 0.2, 0.15) * (0.4 + 0.8 * n.r) * (0.25 + 0.9 * mu) + vec3(1.0, 0.45, 0.18) * pow(m.g, 5.0) * 0.8 + vec3(0.9, 0.35, 0.15) * pow(1.0 - mu, 3.0) * 0.5;
col = mix(fire, iron, uIron);
}
}
if (best > 1e8) discard;
gl_FragColor = vec4(col, 1.0);
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
float cw = (projectionMatrix * viewMatrix * modelMatrix * vec4(ro + rd * best, 1.0)).w;
gl_FragDepth = log2(1.0 + cw) * logDepthBufFC * 0.5;
#endif
}`})}function Le(e=`#9fd8ff`){return new r({uniforms:{uColor:{value:new _(e)},uAmt:{value:1}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:M+`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+N+`}`,fragmentShader:F+`
uniform vec3 uColor; uniform float uAmt;
varying vec2 vUv;
void main(){
float along = vUv.y;
float a = pow(along, 1.6) * 0.55 * uAmt;
gl_FragColor = vec4(uColor * a, a);
`+P+`}`})}function Re(e=`#6fe0a8`){return new r({uniforms:{uColor:{value:new _(e)},uIn:{value:.99},uOut:{value:1.7},uAmt:{value:.35}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:M+`
varying float vR;
void main(){ vR = length(position.xy); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+N+`}`,fragmentShader:F+`
uniform vec3 uColor; uniform float uIn; uniform float uOut; uniform float uAmt;
varying float vR;
void main(){
float k = (vR - uIn) / max(uOut - uIn, 1e-9);
float a = smoothstep(0.0, 0.12, k) * smoothstep(1.0, 0.88, k) * uAmt;
float edge = (exp(-sq(k / 0.02)) + exp(-sq((k - 1.0) / 0.02))) * uAmt * 1.4;
a = clamp(a * 0.35 + edge, 0.0, 1.0);
gl_FragColor = vec4(uColor * a, a);
`+P+`}`})}var ze=1/Math.sqrt(.655);function Be(){return new r({uniforms:{uTime:{value:0},uGain:{value:1},uMag:{value:new b(0,1,0)},uSpin:{value:new b(0,1,0)},uAng:{value:0}},vertexShader:M+`
varying vec3 vN; varying vec3 vW;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w;`+N+`}`,fragmentShader:F+j+`
uniform float uTime; uniform float uGain; uniform vec3 uMag; uniform vec3 uSpin; uniform float uAng;
varying vec3 vN; varying vec3 vW;
void main(){
vec3 N = normalize(vN), V = normalize(cameraPosition - vW);
float mu = clamp(dot(N, V), 0.0, 1.0);
float cp = 1.0 - (1.0 - mu) / ${.655.toFixed(4)};
vec3 T = normalize(N - mu * V + 1e-6);
vec3 P = cp * V + sqrt(max(1.0 - cp * cp, 0.0)) * T;
float c = cos(uAng), s = sin(uAng);
vec3 q = P * c - cross(uSpin, P) * s + uSpin * dot(uSpin, P) * (1.0 - c);
float m = dot(P, uMag);
float cap = exp(-(1.0 - abs(m)) * 26.0), ring = exp(-sq((1.0 - abs(m) - 0.10) / 0.035));
float n = fbm(q * 3.0), cr = 1.0 - abs(snoise(q * 7.0 + n));
float T6 = 0.52 + 0.10 * n + 0.10 * pow(cr, 8.0) + 0.18 * m * m;
vec3 col = mix(vec3(0.10, 0.20, 0.62), vec3(0.34, 0.58, 1.25), clamp(T6, 0.0, 1.0)) * (0.35 + 0.65 * T6);
col += vec3(0.75, 0.55, 1.25) * ring * 0.55 + vec3(1.5, 1.7, 2.1) * cap;
col *= 0.42 + 0.58 * pow(mu, 0.6);
col *= 1.0 + 0.16 * dot(cross(uSpin, P), V);
gl_FragColor = vec4(col * uGain, 1.0);
`+P+`}`})}var Ve=`float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }`,He=M+`
varying vec3 vP; varying vec3 vCam;
void main(){
vP = position;
vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
`+N+`}`;function Ue({steps:e=56}={}){return new r({uniforms:{uNoise:{value:ce()},uKind:{value:0},uTau:{value:10},uHot:{value:1},uGain:{value:1},uHotCol:{value:new _(1,.86,.66)},uC:{value:[0,1,2,3,4].map(()=>new _(1,1,1))},uB:{value:new d(.24,.38,.6,.78)},uRT:{value:1},uShock:{value:0},uW:{value:new b(1,1,1)},uOcc:{value:new d(0,0,0,0)},uSeed:{value:0}},side:1,transparent:!0,depthWrite:!1,depthTest:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,vertexShader:He,fragmentShader:F+Ve+`
precision highp sampler3D;
uniform sampler3D uNoise; uniform float uKind, uTau, uHot, uGain, uRT, uShock, uSeed;
uniform vec3 uHotCol; uniform vec3 uC[5]; uniform vec4 uB; uniform vec3 uW; uniform vec4 uOcc;
varying vec3 vP; varying vec3 vCam;
vec4 field(vec3 p){
float r = length(p);
vec3 d = p / max(r, 1e-4);
vec4 n1 = texture(uNoise, p * 0.42 + uSeed);
vec4 n2 = texture(uNoise, p * 1.15 + uSeed + 0.37);
float finger = texture(uNoise, d * 0.34 + uSeed + 0.71).r - 0.5;
float edge = 1.0 + (finger * 0.5 + (n1.r - 0.5) * 0.35) * uRT * 0.6;
float re = r / edge;
if (uKind > 2.5) {
float eq = 1.0 - 0.45 * d.y * d.y;
float sh = smoothstep(0.42, 0.72, re) * smoothstep(1.0, 0.82, re);
float cl = smoothstep(0.38, 0.85, n1.g * 0.55 + n2.a * 0.45);
float dn = sh * eq * (0.12 + 1.9 * cl * cl);
return vec4(dn, mix(uC[0], uC[1], smoothstep(0.55, 0.95, re)) * (0.55 + 0.9 * n2.r));
}
if (uKind > 1.5) {
float c = abs(d.y) + (n1.r - 0.5) * 0.22;
float pole = smoothstep(0.5, 0.78, c) * smoothstep(1.0, 0.72, re) * smoothstep(0.12, 0.4, r);
float torus = smoothstep(0.72, 0.4, c) * smoothstep(0.86, 0.5, re) * smoothstep(0.1, 0.28, r);
float cl = smoothstep(0.35, 0.8, n1.g * 0.5 + n2.g * 0.5);
float gold = pow(n2.a, 6.0) * torus;
float dn = pole * uW.x * (0.3 + cl) + torus * uW.y * (0.35 + 1.5 * cl) + gold * uW.z;
vec3 col = uC[0] * pole * uW.x * (0.5 + cl) + uC[1] * torus * uW.y * (0.4 + 1.3 * cl) + uC[2] * gold * uW.z * 5.0;
return vec4(dn, col / max(dn, 1e-3));
}
float rl = re + (n2.r - 0.5) * 0.16 * uRT;
vec3 col = mix(uC[0], uC[1], smoothstep(uB.x - 0.05, uB.x + 0.05, rl));
col = mix(col, uC[2], smoothstep(uB.y - 0.05, uB.y + 0.05, rl));
col = mix(col, uC[3], smoothstep(uB.z - 0.06, uB.z + 0.06, rl));
col = mix(col, uC[4], smoothstep(uB.w - 0.06, uB.w + 0.06, rl));
float body = smoothstep(1.0, 0.8, re) * (1.0 - 0.45 * re);
float fil = n1.g * 0.45 + n2.g * 0.35 + n2.a * 0.2;
fil = smoothstep(0.46, 0.8, fil);
col = pow(col, vec3(mix(1.15, 1.7, clamp(uRT, 0.0, 1.0))));
float clump = mix(0.45 + 0.9 * n2.r * n1.g, 0.02 + 3.2 * fil * fil * fil, clamp(uRT, 0.0, 1.0));
float dn = body * clump;
dn *= 0.35 + 0.65 * smoothstep(0.03, 0.22, r);
float sh = exp(-sq((re - 0.94) / 0.028)) * uShock * (0.25 + 1.4 * n2.a * n2.a);
col = mix(col, vec3(0.45, 0.72, 1.0), clamp(sh * 1.6 / (dn + sh + 1e-3), 0.0, 1.0));
return vec4(dn + sh, col * (0.35 + 1.5 * fil * mix(0.6, 1.0, clamp(uRT, 0.0, 1.0))));
}
void main(){
vec3 ro = vCam, rd = normalize(vP - vCam);
float b = dot(ro, rd), c = dot(ro, ro) - 1.0;
float h = b * b - c;
if (h <= 0.0) discard;
h = sqrt(h);
float t0 = max(-b - h, 0.0), t1 = -b + h;
if (uOcc.w > 0.0) {
vec3 oc = ro - uOcc.xyz; float bo = dot(oc, rd), ho = bo * bo - dot(oc, oc) + uOcc.w * uOcc.w;
if (ho > 0.0 && -bo - sqrt(ho) > 0.0) t1 = min(t1, -bo - sqrt(ho));
}
if (t1 <= t0) discard;
float ds = (t1 - t0) / float(${e});
float t = t0 + ds * ign(gl_FragCoord.xy);
vec3 col = vec3(0.0); float T = 1.0;
for (int i = 0; i < ${e}; i++) {
vec3 p = ro + rd * t;
vec4 f = field(p);
if (f.x > 0.002) {
float a = 1.0 - exp(-f.x * uTau * ds);
float r = length(p);
vec3 hot = uHotCol * mix(vec3(1.25, 1.12, 1.0), vec3(1.0, 0.55, 0.3), smoothstep(0.35, 1.0, r)) * (0.55 + 0.75 * f.x);
vec3 e = mix(f.yzw, hot, uHot);
col += T * a * e;
T *= 1.0 - a;
if (T < 0.015) break;
}
t += ds;
}
gl_FragColor = vec4(col * uGain, (1.0 - T) * min(1.0, uGain * 1.2));
`+P+`}`})}function We({steps:e=60}={}){return new r({uniforms:{uNoise:{value:ce()},uQ:{value:.6},uXL:{value:.5},uCen:{value:1},uLevel:{value:new T(4,4)},uLim:{value:new T(.8,.7)},uShow:{value:new T(1,1)},uColA:{value:new _(1,.8,.5)},uColB:{value:new _(1,.55,.28)},uGain:{value:1},uTime:{value:0},uHeat:{value:0}},side:1,vertexShader:He,fragmentShader:F+`
precision highp sampler3D;
uniform sampler3D uNoise; uniform mat4 modelMatrix, projectionMatrix;
uniform float uQ, uXL, uCen, uGain, uTime, uHeat; uniform vec2 uLevel, uLim, uShow; uniform vec3 uColA, uColB;
varying vec3 vP; varying vec3 vCam;
float pot(vec3 p, out vec3 g){
vec3 b = p - vec3(1.0, 0.0, 0.0);
float r1 = max(length(p), 1e-3), r2 = max(length(b), 1e-3);
float cm = uQ / (1.0 + uQ);
vec2 w = vec2(p.x - cm, p.z);
float psi = 1.0 / r1 + uQ / r2 + 0.5 * uCen * (1.0 + uQ) * dot(w, w);
g = p / (r1 * r1 * r1) + uQ * b / (r2 * r2 * r2) - uCen * (1.0 + uQ) * vec3(w.x, 0.0, w.y);
bool A = p.x < uXL;
float f = (A ? uLevel.x : uLevel.y) - psi;
float over = A ? r1 - uLim.x : r2 - uLim.y;
if (over > 0.0) { f = max(f, 0.0) + over * 3.0; g = A ? p / r1 * 3.0 : b / r2 * 3.0; }
if ((A ? uShow.x : uShow.y) < 0.5) { f = abs(p.x - uXL) + 0.01; g = vec3(A ? -1.0 : 1.0, 0.0, 0.0); }
return f;
}
void main(){
vec3 ro = vCam, rd = normalize(vP - vCam);
float b = dot(ro - vec3(0.5, 0.0, 0.0), rd), c = dot(ro - vec3(0.5, 0.0, 0.0), ro - vec3(0.5, 0.0, 0.0)) - 1.96;
float h = b * b - c;
if (h <= 0.0) discard;
float t = max(-b - sqrt(h), 0.0), tEnd = -b + sqrt(h);
vec3 g; float f = 1.0; bool hit = false;
for (int i = 0; i < ${e}; i++) {
f = pot(ro + rd * t, g);
if (f < 0.004) { hit = true; break; }
t += clamp(0.75 * f / max(length(g), 0.6), 0.004, 0.14);
if (t > tEnd) break;
}
if (!hit) discard;
vec3 p = ro + rd * t;
f = pot(p, g);
float gl = length(g);
vec3 N = normalize(g);
float mu = clamp(dot(N, -rd), 0.0, 1.0);
bool A = p.x < uXL;
float w = smoothstep(uXL - 0.16, uXL + 0.16, p.x);
float gA = uLevel.x * uLevel.x, gB = uLevel.y * uLevel.y / max(uQ, 0.05);
float gRef = mix(uShow.x > 0.5 ? gA : gB, uShow.y > 0.5 ? gB : gA, w) * 0.55;
if (uShow.x < 0.5) w = 1.0;
float gd = clamp(pow(gl / gRef, 0.6), 0.25, 1.15);
vec3 q = (A ? p : p - vec3(1.0, 0.0, 0.0));
vec4 n = texture(uNoise, q * 2.6 + vec3(0.0, uTime * 0.006, uTime * 0.004));
vec4 n2 = texture(uNoise, q * 7.0 - vec3(uTime * 0.012));
float gran = 0.72 + 0.35 * n.r + 0.28 * (n2.b - 0.5) + 0.22 * n2.a;
vec3 col = mix(uColA, uColB, w);
col *= gran * gd * mix(0.35, 1.0, pow(mu, 0.55));
col = mix(col, col * vec3(1.0, 0.62, 0.4), smoothstep(0.6, 0.15, mu) * 0.6);
float neck = exp(-sq((p.x - uXL) / 0.22));
col += vec3(1.0, 0.72, 0.42) * (0.18 + uHeat) * neck * (0.5 + n.g);
gl_FragColor = vec4(col * uGain, 1.0);
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
float cw = (projectionMatrix * viewMatrix * modelMatrix * vec4(p, 1.0)).w;
gl_FragDepth = log2(1.0 + cw) * logDepthBufFC * 0.5;
#endif
}`})}var Ge=(e,t)=>1/Math.abs(e)+t/Math.abs(e-1)+.5*(1+t)*(e-t/(1+t))**2;function Ke(e){let t=.02,n=.98,r=t=>-1/(t*t)+e/((1-t)*(1-t))+(1+e)*(t-e/(1+e));for(let e=0;e<50;e++){let e=(t+n)/2;r(e)<0?t=e:n=e}return(t+n)/2}function qe(e){let t=Math.cbrt(e);return .49*t*t/(.6*t*t+Math.log(1+t))}function Je(e,t,n){let r=Ke(e),i=Ge(r,e),a=(t,n)=>{let r=1/0,i=n;for(let a=1;a<=160;a++){let o=n+t*a*.0075,s=Ge(o,e);s<r&&(r=s,i=o)}return[r,Math.abs(i-n)]},[o,s]=a(1,1),[,c]=a(-1,0),l={limA:c*.99,limB:s*.99},u=Math.max(t/qe(1/e),n/qe(e));if(u>=1){let e=i+(o-i)*.8*Math.min(1,(u-1)*2);return{xl:r,a:e,b:e,...l}}return{xl:r,a:Math.max(i,Ge(-t,e)),b:Math.max(i,Ge(1+n,e)),...l}}function Ye(){return new r({uniforms:{uT:{value:0},uTc:{value:8},uW0:{value:1.3},uCw:{value:3.2},uAmt:{value:1},uCol:{value:new _(`#5fe3ff`)},uPhi:{value:1},uWell:{value:[new b,new b]}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:M+`
uniform float uT, uTc, uW0, uCw, uAmt, uPhi; uniform vec3 uWell[2];
varying vec2 vP; varying float vH; varying float vF;
float Phi(float t){ float x = max(1.0 - t / uTc, 0.012); return uPhi * uW0 * uTc * 1.6 * (1.0 - pow(x, 0.625)); }
void main(){
vec3 p = position;
float r = length(p.xy), ang = atan(p.y, p.x);
float tr = uT - max(r - 0.6, 0.0) / uCw, tEnd = uTc * 0.988;
float h, A;
if (tr < tEnd) { float x = max(1.0 - tr / uTc, 0.012); A = pow(x, -0.25); h = cos(2.0 * (Phi(tr) - ang)); }
else {
float d = tr - tEnd, wr = uW0 * uPhi * pow(0.012, -0.375) * 1.3;
A = pow(0.012, -0.25) * exp(-d * 3.5); h = cos(2.0 * (Phi(tEnd) + wr * d - ang));
}
float env = smoothstep(0.5, 1.6, r) * smoothstep(15.0, 8.0, r) / (1.0 + 0.2 * r);
vH = h * A * env * uAmt;
vF = smoothstep(15.0, 6.0, r);
p.z += 0.2 * vH;
for (int i = 0; i < 2; i++) { float d = length(p.xy - uWell[i].xy); p.z -= uWell[i].z / (1.0 + d * d * 9.0); }
p.z -= 0.35;
vP = position.xy;
gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);`+N+`}`,fragmentShader:F+`
uniform vec3 uCol; varying vec2 vP; varying float vH; varying float vF;
float line(vec2 q, float w){ vec2 f = fwidth(q); vec2 g = abs(fract(q - 0.5) - 0.5) / max(f, vec2(1e-5));
return (1.0 - min(min(g.x, g.y) / w, 1.0)) * clamp(1.4 - 1.6 * max(f.x, f.y), 0.0, 1.0); }
void main(){
float l = line(vP * 2.0, 1.2) * 0.55 + line(vP * 0.5, 1.6) * 0.45;
float up = max(vH, 0.0), dn = max(-vH, 0.0);
vec3 c = mix(uCol * 0.55, uCol * 1.5, min(up, 1.0)) ;
c = mix(c, vec3(0.5, 0.42, 1.0), min(dn, 1.0) * 0.7);
float a = l * (0.1 + 0.55 * min(abs(vH), 1.4)) * vF + 0.06 * up * up * vF;
gl_FragColor = vec4(c * a, a);
`+P+`}`})}function Xe(e,t=.4,{steps:n=90}={}){return new r({uniforms:{uSky:{value:e},uSkyK:{value:t},uC:{value:[new b,new b]},uRs:{value:new T(1,1)},uSpan:{value:1},uO:{value:new b},uGlow:{value:1}},transparent:!0,depthWrite:!1,vertexShader:M+`
varying vec3 vW; varying vec2 vQ;
void main(){ vQ = position.xy; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;`+N+`}`,fragmentShader:F+`
uniform samplerCube uSky; uniform float uSkyK, uSpan, uGlow; uniform vec3 uC[2]; uniform vec2 uRs; uniform vec3 uO;
varying vec3 vW; varying vec2 vQ;
void main(){
float q = length(vQ);
float fade = 1.0 - smoothstep(0.55, 1.0, q);
if (fade <= 0.0) discard;
vec3 dir = normalize(vW - cameraPosition);
vec3 x = cameraPosition - uO;
float S = uSpan * 1.25;
float b = dot(x, dir), disc = b * b - dot(x, x) + S * S;
if (disc < 0.0) discard;
x += uO + dir * max(-b - sqrt(disc), 0.0);
vec3 v = dir; bool cap = false; float near = 1e9;
for (int i = 0; i < ${n}; i++) {
vec3 d0 = x - uC[0], d1 = x - uC[1];
float r0 = length(d0), r1 = length(d1);
if (r0 < uRs.x || r1 < uRs.y) { cap = true; break; }
near = min(near, min(r0 / uRs.x, r1 / uRs.y));
vec3 o = x - uO;
if (dot(o, o) > S * S * 1.05 && dot(o, v) > 0.0) break;
float dl = clamp(0.09 * min(r0, r1), 0.03 * min(uRs.x, uRs.y), S * 0.09);
vec3 h0 = cross(d0, v), h1 = cross(d1, v);
vec3 a = -1.5 * uRs.x * dot(h0, h0) * d0 / pow(r0, 5.0) - 1.5 * uRs.y * dot(h1, h1) * d1 / pow(r1, 5.0);
v += a * dl; x += v * dl;
}
vec3 col = vec3(0.0); float ring = 0.0;
if (!cap) {
col = textureCube(uSky, normalize(v) * vec3(-1.0, 1.0, 1.0)).rgb * uSkyK;
float gl = uGlow * (exp(-sq((near - 1.5) / 0.22)) * 1.5 + 0.22 * exp(-max(near - 1.5, 0.0) * 0.9));
col += vec3(1.0, 0.72, 0.42) * gl; ring = gl;
}
float bent = smoothstep(0.04, 0.35, length(normalize(v) - dir));
gl_FragColor = vec4(col, cap ? 1.0 : fade * max(bent, clamp(ring * 2.0, 0.0, 1.0)));
`+P+`}`})}var W=g.smoothstep,Ze=g.clamp,Qe=Math.LN2,G=Qe/6.075,$e=Qe/77.24,K=Object.fromEntries(Object.entries(we).map(([e,t])=>[e,new _(t)]));function et(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.18,`rgba(255,255,255,0.6)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new m(e);return r.colorSpace=S,r}function tt(){return new r({uniforms:{uPx:{value:Math.min(window.devicePixelRatio||1,2)*1},uK:{value:1},uSoft:{value:0}},transparent:!0,depthWrite:!1,blending:2,vertexShader:M+`
attribute vec3 aCol; attribute float aSize; attribute float aA;
uniform float uPx; uniform float uK;
varying vec3 vCol; varying float vA;
void main(){
vCol = aCol; vA = aA;
vec4 mv = modelViewMatrix * vec4(position, 1.0);
gl_PointSize = clamp(aSize * uPx * uK / max(-mv.z, 1e-6), 1.0, 48.0);
if (aA < 0.003) gl_PointSize = 0.0;
gl_Position = projectionMatrix * mv;
`+N+`}`,fragmentShader:F+`
varying vec3 vCol; varying float vA; uniform float uSoft;
void main(){
vec2 d = gl_PointCoord - 0.5;
float r2 = dot(d, d) * 4.0;
if (r2 > 1.0) discard;
float a = mix(exp(-r2 * 5.0) + exp(-r2 * 1.6) * 0.25, (1.0 - r2) * (1.0 - r2) * 0.6, uSoft) * vA;
gl_FragColor = vec4(vCol * a, a);
`+P+`}`})}function nt(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.46,`rgba(255,255,255,0)`),n.addColorStop(.53,`rgba(255,255,255,1)`),n.addColorStop(.62,`rgba(255,255,255,0.35)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new m(e);return r.colorSpace=S,r}function rt(e,t,n,r){let i=t/Math.sqrt(1+n);e.scale.set(t*(1+n),i,i),e.rotation.set(0,r,0)}function it(){return new r({uniforms:{uA:{value:new _},uB:{value:new _},uBands:{value:0},uHeat:{value:0},uHitT:{value:-1},uHitDir:{value:new b(1,0,0)},uLightPos:{value:new b(-40,25,30)},uTime:{value:0},uSeed:{value:0}},vertexShader:M+`
varying vec3 vObj; varying vec3 vN; varying vec3 vW;
void main(){
vObj = position;
vN = normalize(mat3(modelMatrix) * normal);
vec4 w = modelMatrix * vec4(position, 1.0);
vW = w.xyz;
gl_Position = projectionMatrix * viewMatrix * w;
`+N+`}`,fragmentShader:F+j+`
uniform vec3 uA; uniform vec3 uB; uniform float uBands; uniform float uHeat; uniform vec3 uLightPos; uniform float uTime; uniform float uSeed; uniform float uHitT; uniform vec3 uHitDir;
varying vec3 vObj; varying vec3 vN; varying vec3 vW;
void main(){
vec3 o = normalize(vObj), p = o + vec3(uSeed);
vec3 N = normalize(vN), L = normalize(uLightPos - vW), V = normalize(cameraPosition - vW);
float ang = acos(clamp(dot(N, uHitDir), -1.0, 1.0));
float hs = uHitT >= 0.0 ? exp(-sq(ang / (0.34 + 0.3 * uHitT))) * exp(-uHitT * 0.38) : 0.0;
float wave = uHitT >= 0.0 ? exp(-sq((ang - uHitT * 1.25) / 0.09)) * exp(-uHitT * 0.9) : 0.0;
float n = fbm(p * 3.0) * 0.5 + 0.5;
vec3 base; float bump = 0.0;
if (uBands > 0.5) {
float lat = o.y + 0.03 * fbm(vec3(o.x * 3.0, o.y * 9.0, o.z * 3.0) + uSeed);
float sh = sin(lat * 9.0) * uTime * 0.03;
vec3 q = vec3(o.x * cos(sh) - o.z * sin(sh), o.y, o.x * sin(sh) + o.z * cos(sh));
float sw = fbm(vec3(q.x * 4.0, q.y * 15.0, q.z * 4.0) + uSeed + 0.6 * fbm(q * 6.0));
float band = 0.5 + 0.5 * sin(lat * 21.0 + sw * 1.7);
float fine = 0.5 + 0.5 * sin(lat * 57.0 + sw * 3.0);
base = mix(uA, uB, smoothstep(0.15, 0.85, band * 0.72 + fine * 0.18 + 0.12 * sw));
base *= 0.9 + 0.25 * sw;
vec3 sp = q - normalize(vec3(0.75, -0.36, 0.55)); sp.y *= 2.0;
base = mix(base, vec3(0.62, 0.2, 0.09), smoothstep(0.2, 0.1, length(sp)) * 0.8);
base = mix(base, vec3(0.1, 0.06, 0.05), clamp(hs * 0.9, 0.0, 0.75) * smoothstep(0.8, 3.0, uHitT));
} else {
float h1 = fbm(p * 5.5);
float rid = 1.0 - abs(snoise(p * 4.0));
base = mix(uA, uB, smoothstep(0.28, 0.72, n + 0.18 * h1));
base *= 0.8 + 0.35 * rid * rid;
bump = n * 0.6 + h1 * 0.35;
vec3 dx = dFdx(vW), dy = dFdy(vW);
vec3 r1 = cross(dy, N), r2 = cross(N, dx);
float det = dot(dx, r1);
vec3 gr = sign(det) * (dFdx(bump) * r1 + dFdy(bump) * r2);
N = normalize(abs(det) * N - 0.05 * length(vW - cameraPosition) * 0.1 * gr);
}
float d = max(dot(N, L), 0.0);
float rim = pow(1.0 - max(dot(normalize(vN), V), 0.0), 3.0);
vec3 col = base * (0.025 + 0.85 * smoothstep(-0.05, 1.0, dot(N, L)) * mix(d, 1.0, 0.15 * uBands));
col += uB * rim * (uBands > 0.5 ? 0.3 : 0.08) * (0.05 + d);
float crack = pow(1.0 - abs(snoise(p * 7.0 + 3.0)), 5.0);
float ht = clamp(uHeat * (0.35 + 0.65 * n), 0.0, 1.0);
col += vec3(1.0, 0.24, 0.04) * ht * (0.3 + 1.5 * crack);
col += mix(vec3(1.0, 0.28, 0.05), vec3(1.0, 0.85, 0.6), clamp(hs * 1.3 - 0.3, 0.0, 1.0)) * hs * (1.1 + 1.2 * crack);
col += vec3(1.0, 0.62, 0.3) * wave * 0.8;
gl_FragColor = vec4(col, 1.0);
`+P+`}`})}var at={rock:[new _(.16,.11,.08),new _(.55,.42,.3),0],gas:[new _(.55,.36,.2),new _(.95,.82,.62),1]},ot={star:new _(`#ffb070`),rock:new _(`#c08a5a`),gas:new _(`#e8b27a`),wd:new _(`#dfe8ff`),ns:new _(`#8fc3ff`)};function q(e,t,n,r){let i=2*Math.sinh(Math.asinh(1.5*e)/3),a=t*(1+i*i),o=2*Math.atan(i)+n;return r.set(a*Math.cos(o),0,-a*Math.sin(o))}var st=Array.from({length:7},()=>new b().randomDirection().multiplyScalar(2.5+Math.random()*4));function ct(e,t=0){let n=0;for(let r=0;r<st.length;r++)n+=Math.sin(st[r].dot(e)+r*1.7+t);return n/st.length}var J=new b,Y=new b,lt=new i,X=new _,ut=new _,dt=class{constructor({assets:e,quality:t=`high`}){this.assets=e,this.quality=t,this.group=new l,this.group.visible=!1,this.kind=`ns`,this.opts={},this.t=0,this.playing=!0,this.N=t===`low`?2600:7e3,this.glowT=et(),this.build()}build(){let t=this.group,r=this.N,i=new p;this.pos=new Float32Array(r*3),this.col=new Float32Array(r*3),this.size=new Float32Array(r),this.alpha=new Float32Array(r),i.setAttribute(`position`,new E(this.pos,3)),i.setAttribute(`aCol`,new E(this.col,3)),i.setAttribute(`aSize`,new E(this.size,1)),i.setAttribute(`aA`,new E(this.alpha,1)),this.pts=new e(i,tt()),this.pts.frustumCulled=!1,this.pts.renderOrder=6,t.add(this.pts),this.p0=new Float32Array(r*3),this.dir=new Float32Array(r*3),this.spd=new Float32Array(r),this.grp=new Uint8Array(r),this.ph=new Float32Array(r),this.vel=new Float32Array(r*3),this.fl=new Uint8Array(r),this.starMat=z(),this.star=new y(new n(1,96,48),this.starMat),t.add(this.star),this.starGlow=new y(new a(2,2),B()),this.starGlow.renderOrder=5,t.add(this.starGlow),this.smallMat=z(),this.smallMat.uniforms.uColor.value.setRGB(.75,.85,1),this.smallMat.uniforms.uGain.value=2.6,this.smallMat.uniforms.uSpots.value=0,this.small=[0,1].map(()=>{let e=new y(new n(1,40,20),this.smallMat),r=new y(new a(2,2),B());return r.material.uniforms.uColor.value.setRGB(.55,.75,1),r.renderOrder=5,t.add(e,r),{m:e,gl:r}}),this.core=new o(new A({map:this.glowT,color:new _(2.2,1.3,.7),blending:2,depthTest:!1,depthWrite:!1,transparent:!0})),this.core.renderOrder=9,t.add(this.core),this.flash=new o(new A({map:this.glowT,color:new _(5,4.6,4),blending:2,depthTest:!1,depthWrite:!1,transparent:!0})),this.flash.renderOrder=10,t.add(this.flash),this.ns=new l,this.nsMat=Be(),this.nsBody=new y(new n(ze,64,32),this.nsMat),this.ns.add(this.nsBody),this.nsGlow=new y(new a(2,2),B()),this.nsGlow.material.uniforms.uColor.value.setRGB(.5,.7,1),this.nsGlow.renderOrder=5,this.ns.add(this.nsGlow),this.spin=new l,this.mag=new l,this.mag.rotation.z=35*Math.PI/180,this.spin.add(this.mag),this.ns.add(this.spin),this.beams=[];for(let e of[1,-1]){let t=new y(new O(1.5,16,48,1,!0),Le(`#a9dcff`));t.position.y=e*8.6,t.rotation.x=e>0?Math.PI:0,t.renderOrder=6,this.mag.add(t),this.beams.push(t);let n=new o(new A({map:this.glowT,color:new _(1.6,1.9,2.6),blending:2,depthWrite:!1,transparent:!0}));n.position.y=e*1.22,n.scale.setScalar(.5),n.renderOrder=7,this.mag.add(n)}let s=new l,c=new D({color:`#9d8cff`,transparent:!0,opacity:.55,blending:2,depthWrite:!1});for(let e of[1.7,2.6,4,6.5]){let t=Math.asin(Math.sqrt(1/e));for(let n=0;n<8;n++){let r=n/8*Math.PI*2+e,i=[];for(let n=0;n<=64;n++){let a=t+(Math.PI-2*t)*n/64,o=e*Math.sin(a)**2;i.push(new b(o*Math.sin(a)*Math.cos(r),o*Math.cos(a),o*Math.sin(a)*Math.sin(r)))}let a=new h(new p().setFromPoints(i),c);s.add(a)}}this.fieldLines=s,this.mag.add(s);let u=40*Math.PI/180;this.obsDir=new b(Math.sin(u),Math.cos(u),0);let d=new h(new p().setFromPoints([this.obsDir.clone().multiplyScalar(1.4),this.obsDir.clone().multiplyScalar(9)]),new w({color:`#7fe0a0`,dashSize:.25,gapSize:.18,transparent:!0,opacity:.8}));d.computeLineDistances(),this.obsLine=d,this.ns.add(d),this.obsLabel=I(`Hướng về Trái Đất`,`#7fe0a0`,null,`layer`),this.obsLabel.position.copy(this.obsDir).multiplyScalar(9.3),this.ns.add(this.obsLabel),this.axisLine=new h(new p().setFromPoints([new b(0,-3.2,0),new b(0,3.2,0)]),new D({color:`#ffffff`,transparent:!0,opacity:.35})),this.ns.add(this.axisLine),t.add(this.ns);let f=this.quality===`low`?110:220;this.gw=new y(new a(30,30,f,f),Ye()),this.gw.frustumCulled=!1,this.gw.rotation.x=-Math.PI/2,this.gw.renderOrder=3,t.add(this.gw),this.jets=new l;for(let e of[1,-1]){let t=new y(new O(.35,14,24,1,!0),Le(`#d9b8ff`));t.position.y=e*7,t.rotation.x=e>0?Math.PI:0,t.renderOrder=7,this.jets.add(t)}t.add(this.jets),this.bh=new y(new a(32,32),ue(this.assets.sky(),.18,{steps:this.quality===`low`?70:110})),this.bh.renderOrder=8,t.add(this.bh),this.ringT=nt(),this.holes=[0,1].map(()=>{let e=new y(new n(1,40,20),new v({color:0})),r=new o(new A({map:this.ringT,color:new _(1,.78,.5),blending:2,depthWrite:!1,transparent:!0,opacity:.6}));return r.renderOrder=9,t.add(e,r),{m:e,ring:r}}),this.planets=[0,1].map(e=>{let r=new y(new n(1,64,32),it());return r.material.uniforms.uSeed.value=e*3.7,t.add(r),r}),this.star2Mat=z(),this.star2=new y(new n(1,64,32),this.star2Mat),this.star2Glow=new y(new a(2,2),B()),this.star2Glow.renderOrder=5,t.add(this.star2,this.star2Glow),this.flashCol=this.flash.material.color.clone();let m={low:26,medium:40,high:60}[this.quality]||40;this.ejMat=Ue({steps:m}),this.ej=new y(new n(1,48,24),this.ejMat),this.ej.renderOrder=5.5,t.add(this.ej),this.rocheMat=We({steps:this.quality===`low`?44:64}),this.roche=new y(new n(1.45,32,16).translate(.5,0,0),this.rocheMat),t.add(this.roche),this.lens2=new y(new a(2,2),Xe(this.assets.sky(),.9,{steps:this.quality===`low`?60:100})),this.lens2.renderOrder=8,t.add(this.lens2),this.lblA=I(``,`#ffd36a`,null,`layer`),this.lblB=I(``,`#9fd8ff`,null,`layer`),this.lblC=I(``,`#7fe0ff`,null,`layer`),this.lblNote=I(`Minh họa, không theo tỉ lệ`,`#9fb7ff`,null,`ruler`),t.add(this.lblA,this.lblB,this.lblC,this.lblNote)}setKind(e,t={}){this.kind=xe.includes(e)?e:`ns`,this.opts=t||{},this.restart()}stageList(){return this.opts&&this.opts.stages||he[this.kind]||he.ns}restart(){this.t=0,this.playing=!0,this.stage=0,this.pulses=0,this.lastPulse=!1,this.diskAmt=0,this.ballT=null,this.fHz=0,this.seed()}seed(){let e=this.N,{p0:t,dir:n,spd:r,grp:i,ph:a,size:o,alpha:s}=this;i.fill(0),s.fill(0);let c=new b,l=(e,s,l,u,d)=>{c.randomDirection(),t[e*3]=c.x*l,t[e*3+1]=c.y*l,t[e*3+2]=c.z*l,n[e*3]=c.x,n[e*3+1]=c.y,n[e*3+2]=c.z,r[e]=u,i[e]=s,o[e]=d,a[e]=Math.random()};if(this.kind===`cc`){let t=[[1,.38,2,3],[2,.15,1.4,2],[3,.2,.9,1.4],[4,.1,.5,.9],[5,.09,.15,.5],[6,.08,.05,.1]],i=0;for(let[a,o,s,u]of t){let t=Math.floor(e*o);for(let o=0;o<t&&i<e;o++,i++){let e=s+Math.random()*(u-s);l(i,a,e,0,a===6?2.2:3.2+Math.random()*2.4),c.set(n[i*3],n[i*3+1],n[i*3+2]);let t=ct(c);r[i]=a===6?7+Math.random()*2:(.35+.42*e)*(1+.55*t*(a>=3?1.3:.7))*(.85+Math.random()*.3),a>=3&&t>.35&&(r[i]*=1.25)}}}else if(this.kind===`ia`){let t=!!this.opts.dd,s=t?0:Math.floor(e*.2),u=t?0:Math.floor(e*.05),d=0;for(;d<s;d++)i[d]=7,a[d]=Math.random(),o[d]=5+Math.random()*9,r[d]=Math.random();for(let e=0;e<u;e++,d++)l(d,11,0,.4+Math.random()*.4,2.8+Math.random()*2);for(;d<e;d++){let e=Math.random(),t=e<.55?8:e<.88?9:10;l(d,t,.05,0,3+Math.random()*2.6),c.set(n[d*3],n[d*3+1],n[d*3+2]);let i=t===8?.35+Math.random()*.4:t===9?.75+Math.random()*.3:1.05+Math.random()*.25;r[d]=i*(1+.18*ct(c,2))}}else if(this.kind===`kn`)for(let t=0;t<e;t++){let e=Math.random(),i=e<.33?12:e<.86?13:14;l(t,i,.1,0,i===14?2.2+Math.random()*1.6:3+Math.random()*2.6);let a=n[t*3],o=n[t*3+1],s=n[t*3+2],c=o;c=i===12?Math.sign(o||1)*(.55+.45*Math.abs(o)):o*.38,J.set(a,c,s).normalize(),n[t*3]=J.x,n[t*3+1]=J.y,n[t*3+2]=J.z,r[t]=(i===12?1+Math.random()*.45:.55+Math.random()*.4)*(1+.15*ct(J,4))}else if(this.kind===`nsbh`)for(let t=0;t<e;t++){let e=Math.random()<.14;l(t,e?16:15,0,0,e?2.4+Math.random()*2:2.2+Math.random()*2.2),r[t]=e?.7+Math.random()*.8:.7+Math.random()*1.8,n[t*3+1]*=.25}else if(this.kind===`tde`){if(!this.opts.whole)for(let t=0;t<e;t++)l(t,17,0,0,9+Math.random()*13),r[t]=Math.random()*2-1}else if(this.kind===`merge`){let t=this.opts.a===`star`&&this.opts.b===`star`,n=this.opts.a===`star`;for(let i=0;i<e;i++){let e=t?Math.random()<.3?19:20:n?20:18;l(i,e,0,0,e===18?1.6+5*Math.random()**4:2.6+Math.random()*2.4),r[i]=e===18?.4+Math.random()*1.2:.25+Math.random()*.5}}}update(e,t,n){this.playing&&(this.t+=e),this.time=t;let r=this.t,i=this.kind,a=this.stageList(),o=0;for(;o+1<a.length&&r>=a[o+1].t;)o++;this.stage=o;for(let e of[this.star,this.starGlow,this.core,this.flash,this.ns,this.gw,this.jets,this.bh,this.lblA,this.lblB,this.lblC,this.star2,this.star2Glow,this.ej,this.roche,this.lens2,...this.planets])e.visible=!1;for(let e of this.small)e.m.visible=e.gl.visible=!1,e.m.rotation.set(0,0,0);this.smallMat.uniforms.uGain.value=2.6;for(let e of this.holes)e.m.visible=e.ring.visible=!1;this.ns.position.set(0,0,0),this.star.position.set(0,0,0),this.starGlow.position.set(0,0,0),this.star.scale.setScalar(1),this.star.quaternion.identity(),this.flash.material.color.copy(this.flashCol),this.bh.material.uniforms.uDisk.value=1,this.bh.material.uniforms.uGain.value=1,this.bh.position.set(0,0,0),this.gw.material.uniforms.uPhi.value=1;for(let e of this.gw.material.uniforms.uWell.value)e.z=0;this.sndF=0,this.sndG=0,this.pts.visible=i!==`ns`&&i!==`bbh`,this.lblNote.visible=!0,this.frameR=4,i===`ns`?this.updNS(r,t,n,1,!0):i===`cc`?this.updCC(r,t,n):i===`ia`?this.opts.dd?this.updIADD(r,t,n):this.updIA(r,t,n,e):i===`kn`?this.updKN(r,t,n):i===`bbh`?this.updBBH(r,t,n):i===`nsbh`?this.updNSBH(r,t,n):i===`tde`?this.updTDE(r,t,n):i===`merge`&&this.updMerge(r,t,n),this.lblNote.position.set(0,-this.frameR*.78,0),this.pts.visible&&(this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.aCol.needsUpdate=!0,this.pts.geometry.attributes.aA.needsUpdate=!0,this.pts.geometry.attributes.aSize.needsUpdate=!0,this.pts.material.uniforms.uK.value=this.frameR*5.5,this.pts.material.uniforms.uSoft.value=+(i===`tde`||i===`ia`&&r<8)),this.updSound(e)}ejecta(e,t,n){let r=this.ejMat.uniforms;this.ej.visible=n.gain>.004,this.ej.position.copy(e),this.ej.scale.setScalar(Math.max(t,.001)),r.uKind.value=n.kind,r.uTau.value=n.tau,r.uHot.value=Ze(n.hot||0,0,1),r.uGain.value=n.gain,r.uShock.value=n.shock||0,r.uRT.value=n.rt===void 0?1:n.rt,r.uSeed.value=n.seed||0,n.b&&r.uB.value.set(...n.b),n.w&&r.uW.value.set(...n.w),(n.cols||[]).forEach((e,t)=>r.uC.value[t].copy(e)),n.hotCol?r.uHotCol.value.setRGB(...n.hotCol):r.uHotCol.value.setRGB(1,.86,.66),n.occ?r.uOcc.value.set((n.occ.pos.x-e.x)/t,(n.occ.pos.y-e.y)/t,(n.occ.pos.z-e.z)/t,n.occ.r/t):r.uOcc.value.set(0,0,0,0)}rocheAt(e,t,n,r,i,a,o={}){let s=this.roche,c=this.rocheMat.uniforms;s.visible=!0,s.position.copy(e),s.rotation.set(0,t,0),s.scale.setScalar(n);let l=Je(r,i/n,a/n);return c.uQ.value=r,c.uXL.value=l.xl,c.uLevel.value.set(l.a,l.b),c.uShow.value.set(o.showA===!1?0:1,o.showB===!1?0:1),c.uCen.value=o.cen===void 0?1:o.cen,c.uLim.value.set(o.lim||l.limA,o.lim||l.limB),c.uHeat.value=o.heat||0,c.uTime.value=this.time||0,o.level&&c.uLevel.value.set(o.level,o.level),l}wells(e,t,n,r){let i=this.gw.material.uniforms.uWell.value;i[0].set(e.x,-e.z,t),n&&i[1].set(n.x,-n.z,r)}ballStep(e,{GM:t,rIn:n,rDisk:r,circ:i=null,only:a=null}){let o=Math.max(1,Math.min(14,Math.ceil(e/.02))),s=e/o;if(!(s>0))return;let{pos:c,vel:l,fl:u,grp:d}=this;for(let e=0;e<this.N;e++){if(!d[e]||u[e]===3||a&&d[e]!==a)continue;let f=e*3,p=c[f],m=c[f+1],h=c[f+2],g=l[f],_=l[f+1],v=l[f+2];for(let a=0;a<o;a++){let a=Math.sqrt(p*p+m*m+h*h),o=-t/Math.max(a*a*a,1e-4);if(g+=o*p*s*.5,_+=o*m*s*.5,v+=o*h*s*.5,p+=g*s,m+=_*s,h+=v*s,a=Math.sqrt(p*p+m*m+h*h),a<n){u[e]=3;break}o=-t/Math.max(a*a*a,1e-4),g+=o*p*s*.5,_+=o*m*s*.5,v+=o*h*s*.5;let c=(p*g+m*_+h*v)/a;if(u[e]===0&&c>0?u[e]=4:u[e]===4&&c<0&&(!i||i(e))&&(u[e]=1),u[e]===1&&a<r&&(u[e]=2),u[e]===2){let e=Math.hypot(p,h)||1e-6,n=Math.sqrt(t/a),r=h*g-p*v>=0?1:-1,i=r*h/e,o=-r*p/e,c=1-Math.exp(-3.2*s);g+=(i*n-p/e*n*.02-g)*c,v+=(o*n-h/e*n*.02-v)*c,_+=(-m*5-_)*c}}c[f]=p,c[f+1]=m,c[f+2]=h,l[f]=g,l[f+1]=_,l[f+2]=v}}faceCam(e,t){e.quaternion.copy(t.quaternion)}updNS(e,t,n,r,a){let o=this.ns;o.visible=!0,o.scale.setScalar(r),this.spinRate=a?Math.PI:Math.PI*1.6,this.spin.rotation.y=t*this.spinRate;let s=this.nsMat.uniforms;s.uAng.value=this.spin.rotation.y,s.uMag.value.set(0,1,0).applyQuaternion(this.mag.getWorldQuaternion(lt)),s.uGain.value=a?.7:2.2,this.nsGlow.quaternion.copy(n.quaternion),this.nsGlow.scale.setScalar(4),this.nsGlow.material.uniforms.uTime.value=t,this.nsGlow.material.uniforms.uIntensity.value=a?.1:.7,this.fieldLines.visible=a,this.obsLine.visible=this.obsLabel.visible=this.axisLine.visible=a;for(let e of this.beams)e.material.uniforms.uAmt.value=a?.6:.5;if(a){this.frameR=6.2,J.set(0,1,0).applyQuaternion(this.mag.getWorldQuaternion(new i));let e=Math.abs(J.dot(this.obsDir))>Math.cos(11*Math.PI/180);e&&!this.lastPulse&&(this.pulses++,this.pulseT=t,this.blip()),this.lastPulse=e,this.lblA.visible=!0,L(this.lblA,this.kid?`Sao neutron (to bằng thành phố)`:`Sao neutron · rộng ~24 km`),this.lblA.position.set(0,-1.6,0),this.lblB.visible=!0,L(this.lblB,this.kid?`Luồng sáng quét như hải đăng`:`Chùm sóng vô tuyến dọc trục từ`),J.set(0,7,0).applyQuaternion(this.mag.getWorldQuaternion(new i)),this.lblB.position.copy(J)}}updCC(e,t,n){let r=4.4,i=e<r;if(this.star.visible=this.starGlow.visible=i,i){let i=e>2.3?1+.025*Math.sin(t*40)*W(e,2.3,2.6):1+.01*Math.sin(t*1.3);this.star.scale.setScalar(3*i),this.starMat.uniforms.uColor.value.setRGB(1,.22,.05).multiplyScalar(1+2.5*W(e,3.9,r)),this.starMat.uniforms.uGain.value=.85,this.starMat.uniforms.uSpots.value=1,this.starMat.uniforms.uTime.value=t,this.faceCam(this.starGlow,n),this.starGlow.scale.setScalar(3*2.6),this.starGlow.material.uniforms.uColor.value.setRGB(1,.42,.2),this.starGlow.material.uniforms.uTime.value=t,this.starGlow.material.uniforms.uIntensity.value=.45,this.core.visible=e<3.2;let a=e<2.3?.9:g.lerp(.9,.18,W(e,2.3,3));this.core.scale.setScalar(a*(1+.08*Math.sin(t*6))),this.core.material.opacity=e<3?.95:1-W(e,3,3.2),this.lblA.visible=e<3,L(this.lblA,this.kid?`Lõi sắt (nhìn xuyên vào trong)`:`Lõi sắt ~1,4 M☉ (nhìn xuyên)`),this.lblA.position.set(.9,.6,0)}this.frameR=i?4.6:4.6+2.4*this.expand(e-r,.2);let a=e>r?Math.exp(-(e-r)*1.8):e>3&&e<3.4?.3*(1-(e-3)/.4):0;if(this.flash.visible=a>.01,this.flash.scale.setScalar(e>r?7+(e-r)*2.5:2.5),this.flash.material.opacity=e>r?.3*Math.exp(-(e-r)*2.6):Math.min(.75,a),!i){let t=e-r,n=3+1.55*this.expand(t,.2);this.ejecta(J.set(0,0,0),n,{kind:0,tau:1.7+60/(1+1.3*t)**2.4,hot:1-W(t,.4,2.8),hotCol:[1,.8-.12*W(t,0,3),.62-.22*W(t,0,3)],gain:.4*Math.exp(-t*.8)+.45,shock:W(t,1.2,4)*.55,rt:.45+.75*W(t,0,2.5),cols:[K.Fe,K.Si,K.CO,K.He,K.H],b:[.26,.4,.6,.77],seed:.13})}e>5.6000000000000005&&this.updNS(e,t,n,.22*W(e,5.6000000000000005,6.6000000000000005),!1);let{pos:o,col:s,alpha:c,p0:l,dir:u,spd:d,grp:f,ph:p}=this,m=this.expand(e-r,.2),h=Math.max(0,e-3),_=e-r,v=[null,K.H,K.He,K.CO,K.Si,K.Fe,K.nu];for(let n=0;n<this.N;n++){let r=f[n];if(r){if(r===6){let t=.08+h*d[n];o[n*3]=u[n*3]*t,o[n*3+1]=u[n*3+1]*t,o[n*3+2]=u[n*3+2]*t,c[n]=e>3&&t<22?.55*(1-t/22):0,X.copy(K.nu)}else{let e=d[n]*m;o[n*3]=l[n*3]+u[n*3]*e,o[n*3+1]=l[n*3+1]+u[n*3+1]*e,o[n*3+2]=l[n*3+2]+u[n*3+2]*e;let i=Math.exp(-Math.max(_,0)*.7);X.copy(v[r]).lerp(K.nu,i*.35),c[n]=_>0&&n%3==0?W(_,1.5,3.5)*(.22+.12*Math.sin(p[n]*40+t*.6))*(1-.35*W(_,10,18)):0}s[n*3]=X.r,s[n*3+1]=X.g,s[n*3+2]=X.b}}}expand(e,t){return e=Math.max(e,0),e*1.6/(1+t*e)}updIA(e,t,n,r){let i=3.2,a=.45,o=Math.min(e,8)*.85,s=Math.cos(o),c=-Math.sin(o),l=new b(-s*i*a,0,-c*i*a),u=new b(s*i*.55,0,c*i*.55),d=u.clone();if(e>8){let t=new b(-Math.sin(o),0,-Math.cos(o));d.addScaledVector(t,(e-8)*.9)}this.wdPos=l,this.star.visible=e>8,this.starGlow.visible=!0;let f=1.05;if(e<=8){let e=a/.55;this.rocheAt(l,o,i,e,.02,qe(e)*i*.995,{showA:!1}),this.rocheMat.uniforms.uColB.value.setRGB(1,.5,.2),this.rocheMat.uniforms.uGain.value=1.25}this.star.position.copy(d),this.star.scale.setScalar(f),this.starMat.uniforms.uColor.value.setRGB(1,.5,.2),this.starMat.uniforms.uGain.value=1,this.starMat.uniforms.uSpots.value=1,this.starMat.uniforms.uTime.value=t,this.starGlow.position.copy(d),this.faceCam(this.starGlow,n),this.starGlow.scale.setScalar(f*3),this.starGlow.material.uniforms.uColor.value.setRGB(1,.6,.3),this.starGlow.material.uniforms.uIntensity.value=.35,this.starGlow.material.uniforms.uTime.value=t;let p=this.small[0],m=e<8;if(p.m.visible=p.gl.visible=m,m){p.m.position.copy(l),p.m.scale.setScalar(.13),p.gl.position.copy(l),this.faceCam(p.gl,n);let r=W(e,5.6,8);p.gl.scale.setScalar(.6+r*1+.12*Math.sin(t*9)*r),p.gl.material.uniforms.uIntensity.value=.45+r*.6,p.gl.material.uniforms.uTime.value=t,this.smallMat.uniforms.uTime.value=t}this.lblA.visible=m,L(this.lblA,`${this.kid,`Sao lùn trắng`} ${this.wdMass(e).toFixed(2).replace(`.`,`,`)} M☉`),this.lblA.position.copy(l).add(J.set(0,.55,0)),this.lblB.visible=!0,L(this.lblB,e>8?this.kid?`Sao bạn bị bắn văng`:`Sao bạn bị bắn văng (còn sống)`:this.kid?`Sao bạn`:`Sao bạn (cho khí)`),this.lblB.position.copy(d).add(J.set(0,1.55,0));let h=e>8?Math.exp(-(e-8)*1.6):0;this.flash.visible=h>.01,this.flash.position.copy(this.boomAt||l),this.flash.scale.setScalar(3.5+(e-8)*2),this.flash.material.opacity=Math.min(.75,h),e<=8&&(this.boomAt=l.clone());let v=this.boomAt,y=Math.max(0,e-8),x=this.iaDays(e),S=Math.exp(-G*x),C=G/($e-G)*(Math.exp(-G*x)-Math.exp(-$e*x)),w=Math.max(0,1-S-C);this.decay={days:x,fNi:S,fCo:C,fFe:w};let T=(1-Math.exp(-x/9))*(.35+.65*Math.exp(-Math.max(x-18,0)/30))+.15,E=this.expand(y,.15);if(this.frameR=4.6+2.2*E,e>8){let e=.12+1.42*E,t=new _(K.Ni.r*S+K.Co.r*C+K.Fe.r*w,K.Ni.g*S+K.Co.g*C+K.Fe.g*w,K.Ni.b*S+K.Co.b*C+K.Fe.b*w);this.ejecta(v,e,{kind:1,tau:2+60/(1+.9*y)**2.2,hot:1-W(y,.6,3.4),gain:.35+.5*T,rt:.35,shock:.25*W(y,2,5),cols:[t,t,K.Si,K.Si,K.CO],b:[.3,.56,.7,.86],occ:{pos:d,r:f},seed:.51})}let{pos:D,col:O,alpha:k,p0:A,dir:j,spd:M,grp:N,ph:P}=this,F=u.clone().lerp(l,.341),I=u.clone().sub(l),ee=F.distanceTo(l),R=Math.atan2(-I.z,I.x);for(let e=0;e<this.N;e++){let n=N[e];if(n){if(n===7){let n=(P[e]+t*.12)%1,r=g.lerp(ee,.16,n**.55),i=R+n*Math.PI*5.2*(.9+.2*M[e]),a=1+(P[(e*7+3)%this.N]-.5)*.5*W(n,.12,.4),o=(M[e]-.5)*.06*(1-n);D[e*3]=l.x+Math.cos(i)*r*a,D[e*3+1]=o,D[e*3+2]=l.z-Math.sin(i)*r*a,k[e]=m?.2*W(n,0,.05)*(.6+.4*n):Math.max(0,.45-y*2),X.copy(K.H).lerp(K.nu,n*n*.8),m||(D[e*3]+=(D[e*3]-v.x)*y*2,D[e*3+2]+=(D[e*3+2]-v.z)*y*2)}else if(n===11){let t=M[e]*E,n=J.copy(u).sub(v).normalize();D[e*3]=u.x+(j[e*3]*.5+n.x)*(f*.9+t),D[e*3+1]=u.y+j[e*3+1]*(f*.9+t)*.6,D[e*3+2]=u.z+(j[e*3+2]*.5+n.z)*(f*.9+t),k[e]=y>.1?.25*W(y,.1,.6)*(1-.6*W(y,6,12)):0,X.copy(K.H)}else{let r=M[e]*E;D[e*3]=v.x+j[e*3]*r,D[e*3+1]=v.y+j[e*3+1]*r,D[e*3+2]=v.z+j[e*3+2]*r,n===8?X.setRGB(K.Ni.r*S+K.Co.r*C+K.Fe.r*w,K.Ni.g*S+K.Co.g*C+K.Fe.g*w,K.Ni.b*S+K.Co.b*C+K.Fe.b*w):X.copy(n===9?K.Si:K.CO),X.lerp(K.nu,Math.exp(-y*1.2)*.6),k[e]=y>0&&e%4==0?W(y,1.5,4)*T*(.2+.1*Math.sin(P[e]*37+t*.5)):0}O[e*3]=X.r,O[e*3+1]=X.g,O[e*3+2]=X.b}}}wdMass(e){return g.lerp(1.2,1.38,W(Math.min(e,8),0,8))}iaDays(e){let t=Math.max(0,e-8);return t*4+t*t*1.6}knPhi(e){return 16.64*(1-Math.max(1-e/8,.012)**.625)}knOmega(e){return 1.3*Math.max(1-e/8,.012)**-.375}updKN(e,t,n){let r=e<8,i=2.4*Math.max(1-e/8,0)**.25,a=this.knPhi(Math.min(e,8));this.gw.visible=!0;let o=this.gw.material.uniforms;o.uT.value=e,o.uAmt.value=1-W(e,13,16),this.chirp=r?this.knOmega(e)/1.3:0,this.ring=r?0:Math.exp(-(e-8)*5);for(let o=0;o<2;o++){let s=this.small[o];if(s.m.visible=s.gl.visible=r,!r)continue;let c=o?-1:1,l=J.set(Math.cos(a)*i*.5*c,0,-Math.sin(a)*i*.5*c);s.m.position.copy(l);let u=W(e,7.2,8);s.m.scale.set(.2*(1+.5*u),.2*(1-.15*u),.2*(1-.15*u)),s.m.rotation.y=a,s.gl.position.copy(l),this.faceCam(s.gl,n),s.gl.scale.setScalar(.7+.5*u),s.gl.material.uniforms.uIntensity.value=.4+.6*u,s.gl.material.uniforms.uTime.value=t}this.smallMat.uniforms.uTime.value=t,r&&(this.lblA.visible=!0,L(this.lblA,this.kid?`Hai sao neutron`:`Hai sao neutron · cách nhau ${Math.round(i*50)} km (minh họa)`),this.lblA.position.set(0,1.1,0)),this.lblB.visible=e<12,L(this.lblB,this.kid?`Gợn sóng hấp dẫn (vẽ to lên rất nhiều)`:`Sóng hấp dẫn · biên độ phóng đại hàng tỉ tỉ lần`),this.lblB.position.set(6.5,0,6.5);let s=Math.max(0,e-8),c=r?0:Math.exp(-s*1.6);this.flash.visible=c>.01,this.flash.position.set(0,0,0),this.flash.scale.setScalar(3+s*1.5),this.flash.material.opacity=Math.min(.75,c);let l=s-1.7;if(this.jets.visible=l>0&&l<1.4,this.jets.visible){let e=l<.15?l/.15:Math.exp(-(l-.15)*3);for(let t of this.jets.children)t.material.uniforms.uAmt.value=e*1.6}if(!r&&s<1&&this.updNS(e,t,n,.26,!1),!r&&s>=1){this.bh.visible=!0,this.bh.quaternion.copy(n.quaternion);let e=.14*W(s,1,1.4);this.bh.scale.setScalar(e);let r=this.bh.material.uniforms;r.uTime.value=t,this.bh.getWorldPosition(r.uCenter.value),r.uRs.value=Math.max(e*this.group.scale.x,1e-4)}let u=this.expand(s,.12);this.frameR=r?3.8:3.8+2.2*u;let d=s*1.2;if(this.knDays=d,r){let e=.5*i;this.wells(J.set(Math.cos(a)*e,0,-Math.sin(a)*e),.45,Y.set(-Math.cos(a)*e,0,Math.sin(a)*e),.45)}else this.wells(J.set(0,0,0),.7),this.ejecta(J.set(0,0,0),.12+1.5*u,{kind:2,tau:3.2+45/(1+s)**2,hot:1-W(s,.2,1.6),hotCol:[.8,.9,1.15],gain:.75+.9*Math.exp(-s*.6),cols:[K.blue,K.red,K.Au],w:[1.15*Math.exp(-d/2.2),.35+.75*W(d,.3,2.5)*Math.exp(-d/14),.9*W(d,.6,2.5)],seed:.29});let{pos:f,col:p,alpha:m,dir:h,spd:g,grp:_,ph:v}=this;for(let e=0;e<this.N;e++){let n=_[e];if(!n)continue;let i=g[e]*u;f[e*3]=h[e*3]*(.1+i),f[e*3+1]=h[e*3+1]*(.1+i),f[e*3+2]=h[e*3+2]*(.1+i);let a=0;n===12?(a=.55*Math.exp(-d/2.2),X.copy(K.blue)):n===13?(a=.5*W(d,.3,2.5)*Math.exp(-d/14),X.copy(K.red)):(a=(.35+.6*(.5+.5*Math.sin(t*5+v[e]*60)))*W(d,.6,2.5)*(.4+.6*Math.exp(-d/20)),X.copy(v[e]<.3?K.Pt:K.Au)),X.lerp(K.nu,Math.exp(-s*2)*.7),m[e]=!r&&(n===14||e%4==0)?a*W(s,.6,2)*(n===14?.7:.4):0,p[e*3]=X.r,p[e*3+1]=X.g,p[e*3+2]=X.b}}phiT(e,t,n){let r=Math.max(1-e/t,.012);return n*t*1.6*(1-r**.625)}lensAt(e,t,n,r,i=0,a=1){let o=this.bh;o.visible=!0,o.position.copy(e),o.quaternion.copy(n.quaternion),o.scale.setScalar(t);let s=o.material.uniforms;if(s.uTime.value=r,s.uCenter.value.copy(e).applyMatrix4(this.group.matrixWorld),s.uRs.value=Math.max(t*this.group.scale.x,1e-4),s.uDisk.value=i,s.uGain.value=a,!i){let n=this.holes[0];n.ring.visible=!0,n.ring.position.copy(e),n.ring.scale.setScalar(t*2.6*4.3),n.ring.material.opacity=.4}}holeAt(e,t,n,r){e.m.visible=e.ring.visible=!0,e.m.position.copy(t),e.m.scale.setScalar(n),e.ring.position.copy(t),e.ring.scale.setScalar(n*4.3),e.ring.material.opacity=r}setPlanet(e,t,n=0,r=null,i=1){let[a,o,s]=at[t]||at.rock,c=e.material.uniforms;c.uA.value.copy(a).multiplyScalar(i),c.uB.value.copy(o).multiplyScalar(i),c.uBands.value=s,c.uHeat.value=n,c.uTime.value=this.time||0,r?c.uLightPos.value.copy(r):c.uLightPos.value.set(-40,25,30),e.visible=!0}gwNote(e,t){this.lblC.visible=this.t<t,L(this.lblC,this.kid?`Gợn sóng hấp dẫn (vẽ to lên rất nhiều)`:`Sóng hấp dẫn · biên độ phóng đại hàng tỉ tỉ lần`),this.lblC.position.copy(e)}updBBH(e,t,n){let r=this.opts,i=this.kid,a=e<8,o=!!r.emri,s=r.m1||36,c=r.m2||29,l=s+c,u=r.mf||l,d=Math.max(s,c),f=o?.42:s/d*.24,p=o?.07:c/d*.24,m=Math.max(1-e/8,0),h=Math.max((o?2.8:2.6)*m**.25,(f+p)*.85),g=this.knPhi(Math.min(e,8))*(o?1.8:1);this.gw.visible=!0;let _=this.gw.material.uniforms;_.uT.value=e,_.uAmt.value=(o?.55:1)*(1-W(e,12,15));let v=Math.cos(g),y=-Math.sin(g),x=new b(v*h*(c/l),0,y*h*(c/l)),S=new b(-v*h*(s/l),0,-y*h*(s/l)),C=new b,w=o?f:u/d*.24;if(_.uPhi.value=o?1.8:1,a?this.wells(x,o?1:s/d*.6,S,o?.06:c/d*.6):this.wells(C,1),o)this.lensAt(C,f/2.6,n,t,0),a&&this.holeAt(this.holes[1],S,p,.6*(1-W(e,7.5,8)));else if(a){let e=this.lens2,t=e.material.uniforms,r=this.group.scale.x,i=h*.6+1.15;e.visible=!0,this.faceCam(e,n),e.scale.setScalar(i),t.uC.value[0].copy(x).applyMatrix4(this.group.matrixWorld),t.uC.value[1].copy(S).applyMatrix4(this.group.matrixWorld),t.uO.value.setFromMatrixPosition(this.group.matrixWorld),t.uRs.value.set(f/2.6*r,p/2.6*r),t.uSpan.value=i*r}else{let r=e-8,i=1+.12*Math.exp(-r*2.2)*Math.sin(r*26);this.lensAt(C,w/2.6*i,n,t,0);let a=this.holes[0];a.ring.visible=!0,a.ring.position.copy(C),a.ring.scale.setScalar(w*4.3*i),a.ring.material.opacity=.3+.3*Math.exp(-r*1.5)}let T=Math.max(0,e-8),E=!a&&!o?.45*Math.exp(-T*3):0;this.flash.visible=E>.01,this.flash.material.color.setRGB(1.4,2.2,3.2),this.flash.position.copy(C),this.flash.scale.setScalar(1.4+T*3),this.flash.material.opacity=E;let D=e=>e>=1e5?`${(e/1e6).toLocaleString(`vi-VN`,{maximumFractionDigits:1})} triệu M☉`:`${e} M☉`;if(this.lblA.visible=!0,a)this.lblB.visible=!0,o?(L(this.lblA,i?`Hố đen khổng lồ`:`Hố đen siêu nặng ~${D(s)}`),L(this.lblB,i?`Hố đen bé`:`Hố đen sao ~${D(c)}`)):r.smbh?(L(this.lblA,i?`Hố đen khổng lồ`:`Hố đen siêu nặng`),L(this.lblB,i?`Hố đen khổng lồ thứ hai`:`Hố đen siêu nặng thứ hai`)):(L(this.lblA,i?`Hố đen nặng ${s} Mặt Trời`:`~${s} M☉`),L(this.lblB,i?`Hố đen nặng ${c} Mặt Trời`:`~${c} M☉`)),this.lblA.position.copy(o?C:x).add(J.set(0,f+.32,0)),this.lblB.position.copy(S).add(J.set(0,p+.28,0));else{let e=r.rad==null?s+c-u:r.rad;L(this.lblA,o?i?`Hố đen khổng lồ vẫn y như cũ`:`Hố đen siêu nặng — gần như không đổi`:r.smbh?i?`Hố đen khổng lồ mới`:`Hố đen siêu nặng mới`:i?`Hố đen mới nặng ${u} Mặt Trời`:`~${u} M☉ · ~${e} M☉ đã thành sóng hấp dẫn`),this.lblA.position.set(0,w+.42,0)}this.gwNote(J.set(4.6,0,4.6),13),this.frameR=o?3.6:3.1;let O=o||r.smbh?320:15500/u;if(a){let t=this.knOmega(e)/1.3;this.fHz=O/7*t**1.18,this.sndF=Math.min(this.fHz,O),this.sndG=.06+.14*Math.min(1,(t-1)/4)}else{let e=o?0:Math.exp(-T*5);this.fHz=e>.02?O:0,this.sndF=O,this.sndG=.2*e}}updNSBH(e,t,n){let r=this.kid,i=7.2,a=1.5,o=7.5,s=.3,c=.1,l=e=>{let t=2.4*Math.max(1-Math.min(e,i)/8,0)**.25,n=this.knPhi(Math.min(e,i));return{a:t,P:n,ex:Math.cos(n),ez:-Math.sin(n)}},u=l(e),d=1-W(e,i,8),f=new b(u.ex*u.a*(a/o),0,u.ez*u.a*(a/o)).multiplyScalar(d),p=new b(-u.ex*u.a*(6/o),0,-u.ez*u.a*(6/o)),m=l(i),h=new b(-m.ex*m.a*(6/o),0,-m.ez*m.a*(6/o)),_=h.length(),v=Math.atan2(-h.z,h.x),y=h.clone().normalize(),x=new b(-Math.sin(v),0,-Math.cos(v));this.gw.visible=!0;let S=this.gw.material.uniforms;S.uT.value=e,S.uAmt.value=.8*(1-W(e,11,14));let C=e-i,w=W(C,.5,1)*Math.exp(-Math.max(0,C-1)/2.2);e<8?this.holeAt(this.holes[0],f,s,.5):this.lensAt(new b,s/2.6,n,t,1,.25+w),this.wells(f,.8,p,e<i?.3:0);let T=this.small[1],E=e<7.55;if(T.m.visible=T.gl.visible=E,E){let r=W(e,6.6000000000000005,7.5),i=1-W(e,7.3,7.55);T.m.position.copy(p),T.m.lookAt(f),T.m.scale.set(c*(1-.35*r)*i,c*(1-.35*r)*i,c*(1+2.6*r)*i),T.gl.position.copy(p),this.faceCam(T.gl,n),T.gl.scale.setScalar(.5*i+.001),T.gl.material.uniforms.uIntensity.value=.45,T.gl.material.uniforms.uTime.value=t,this.smallMat.uniforms.uTime.value=t}let D=C>0?.35*Math.exp(-C*2.5):0;this.flash.visible=D>.01,this.flash.material.color.setRGB(2.2,2.6,3.4),this.flash.position.copy(h),this.flash.scale.setScalar(1.2+C),this.flash.material.opacity=D;let{pos:O,col:k,alpha:A,dir:j,spd:M,grp:N,ph:P}=this;for(let e=0;e<this.N;e++){let t=N[e];if(!t||C<=0)A[e]=0;else{if(t===15){let t=C-P[e]*.45;if(t<0)J.copy(h).addScaledVector(y,-(P[e]-.5)*.6),A[e]=.45,X.copy(K.blue).lerp(K.nu,.4);else{let n=Math.min(t/M[e],1),r=g.lerp(_*(.85+.3*P[e]),s*1.05,n**.7),i=v+(P[e]-.5)*.5+2.4*t/Math.max(r,.32)**1.5;J.set(r*Math.cos(i),j[e*3+1]*.06*(1-n),-r*Math.sin(i)),A[e]=n<1?.55*(1-W(n,.75,1)):0,X.copy(K.blue).lerp(K.nu,.3+.6*n)}}else Y.set(j[e*3],j[e*3+1],j[e*3+2]).multiplyScalar(.35).addScaledVector(y,.6).addScaledVector(x,.8).normalize(),J.copy(h).addScaledVector(Y,M[e]*C*1.1),A[e]=.5*W(C,0,.2)*Math.exp(-C/4),X.copy(P[e]<.3?K.Au:K.red);O[e*3]=J.x,O[e*3+1]=J.y,O[e*3+2]=J.z,k[e*3]=X.r,k[e*3+1]=X.g,k[e*3+2]=X.b}}if(this.lblA.visible=!0,L(this.lblA,r?`Hố đen`:`Hố đen ~6 M☉`),this.lblA.position.copy(e<8?f:J.set(0,0,0)).add(Y.set(0,.62,0)),this.lblB.visible=e<9.4,L(this.lblB,e<i?r?`Sao neutron`:`Sao neutron ~1,5 M☉`:r?`Bị xé thành sợi!`:`Bị lực thủy triều xé thành dải`),this.lblB.position.copy(e<i?p:h).add(Y.set(0,.3,0)),this.gwNote(J.set(4.4,0,4.4),12),this.frameR=3.2,e<i){let t=this.knOmega(e)/1.3;this.fHz=0,this.sndF=Math.min(60*t**1.2,600),this.sndG=.06+.12*Math.min(1,(t-1)/3)}else this.sndF=600,this.sndG=.15*Math.exp(-C*6)}updTDE(e,t,n){let r=this.opts,i=this.kid,a=r.center||`smbh`,o=r.victim||`star`,s=!!r.whole,c=1.15,l=.9,u=3.5999999999999996,d=a===`smbh`||a===`bh`,f=a===`smbh`?.14:.11,p=f*2.6,m=new b,h=new b,g;if(s){let t=Math.max(1-e/6,0);g=5*t**(2/3);let n=3.3+1.4*(1-Math.sqrt(t));h.set(g*Math.cos(n),0,-g*Math.sin(n))}else q((Math.min(e,3.9999999999999996)-3.8)*1,c,l,h),g=h.length();let _=s?g>p*1.02:e<3.9499999999999997,v=s?1+.8*W(-g,-1.3,-p):1+2.2*W(e,2.5,3.8499999999999996),y=s?W(g,p,p*3.2):1,x=s?1:1-.7*W(e,3.6499999999999995,3.9499999999999997),S=null,C=.1;if(_){if(o===`star`)S=this.star,C=.3,this.starMat.uniforms.uColor.value.setRGB(1,.72,.42).multiplyScalar(.25+.75*y),this.starMat.uniforms.uGain.value=.75,this.starMat.uniforms.uSpots.value=1,this.starMat.uniforms.uTime.value=t,this.starGlow.visible=!0,this.starGlow.position.copy(h),this.faceCam(this.starGlow,n),this.starGlow.scale.setScalar(C*3*x),this.starGlow.material.uniforms.uColor.value.setRGB(1,.62,.32),this.starGlow.material.uniforms.uIntensity.value=.18*y,this.starGlow.material.uniforms.uTime.value=t;else if(o===`rock`||o===`gas`)S=this.planets[0],C=o===`gas`?.24:.15,this.setPlanet(S,o,s?0:.9*W(e,2.8,u),null,y);else{let e=this.small[1];S=e.m,C=o===`wd`?.08:.05,this.smallMat.uniforms.uGain.value=2.6*y,this.smallMat.uniforms.uTime.value=t,e.gl.visible=!0,e.gl.position.copy(h),this.faceCam(e.gl,n),e.gl.scale.setScalar(.45*y+.001),e.gl.material.uniforms.uIntensity.value=.45*y,e.gl.material.uniforms.uTime.value=t}S.visible=!0,S.position.copy(h),S.lookAt(m);let r=1/Math.sqrt(v);S.scale.set(C*r*x,C*r*x,C*v*x)}let w=0,T=e-u;if(!s){let{pos:t,col:n,alpha:r,dir:i,grp:a,ph:s,vel:d,fl:f}=this;if(T>0&&this.ballT===null){let e=q(-.19900000000000018,c,l,new b).sub(q(-.20100000000000018,c,l,new b)).multiplyScalar(500),n=q(-.20000000000000018,c,l,new b),r=n.clone().normalize(),o=e.clone().addScaledVector(r,-e.dot(r)).normalize(),p=1+2.2*W(u,2.5,3.8499999999999996),m=1/Math.sqrt(p);for(let c=0;c<this.N;c++){if(a[c]!==17)continue;let l=C*s[c]**.45,u=c*3,h=i[u]*l*p*.8,g=i[u+1]*l*m,_=i[u+2]*l*m;t[u]=n.x+r.x*h+o.x*_,t[u+1]=g,t[u+2]=n.z+r.z*h+o.z*_;let v=.35*h;d[u]=e.x+o.x*v,d[u+1]=0,d[u+2]=e.z+o.z*v,f[c]=0}this.ballT=u}this.ballT!==null&&(this.ballStep((e-this.ballT)*1.7,{GM:3.041749999999999,rIn:Math.max(p,.16)*.9,rDisk:c*1.35,only:17}),this.ballT=e);let m=ot[o]||ot.star,h=0;for(let e=0;e<this.N;e++){if(a[e]!==17||T<=0){r[e]=0;continue}let i=e*3,o=Math.hypot(t[i],t[i+1],t[i+2]);(f[e]===2||f[e]===3)&&h++;let s=f[e]===3?0:.075*W(T,0,.15)*(1-W(o,7,11)),c=f[e]===2?.35+.65*W(o,1.9,.45):.55*W(o,1.4,.4);X.copy(m).lerp(K.red,.45*W(o,2,6)).lerp(K.nu,c),f[e]===2&&(s*=.9),r[e]=s*(.4+1.3*W(T,.3,3)),n[i]=X.r,n[i+1]=X.g,n[i+2]=X.b}w=h}let E=s?0:W(w/(this.N*.3),.06,.8);if(this.diskAmt=E,d)this.lensAt(m,f,n,t,+(E>.01),E*(a===`smbh`?1:.85));else if(a===`ns`)this.updNS(e,t,n,.16,!1),this.nsGlow.material.uniforms.uIntensity.value=.5+.4*E;else{let e=this.small[0];e.m.visible=e.gl.visible=!0,e.m.position.copy(m),e.m.scale.setScalar(.12),e.gl.position.copy(m),this.faceCam(e.gl,n),e.gl.scale.setScalar(.55+.2*E),e.gl.material.uniforms.uIntensity.value=.3+.25*E,e.gl.material.uniforms.uTime.value=t,this.smallMat.uniforms.uTime.value=t}let D=(d?0:.2)*E*(1+Math.max(0,e-8)/2.5)**(-5/3);this.flash.visible=D>.01,this.flash.material.color.setRGB(2,2.3,3),this.flash.position.copy(m),this.flash.scale.setScalar(1.6),this.flash.material.opacity=Math.min(.75,D);let O={smbh:i?`Hố đen khổng lồ`:`Hố đen siêu nặng (~triệu M☉)`,bh:i?`Hố đen`:`Hố đen ~10 M☉`,ns:`Sao neutron`,wd:`Sao lùn trắng`},k={star:`Ngôi sao`,rock:`Hành tinh đá`,gas:`Hành tinh khí`,wd:`Sao lùn trắng`,ns:`Sao neutron`};this.lblA.visible=!0,L(this.lblA,O[a]),this.lblA.position.set(0,-(d?p:.2)-.3,0),this.lblB.visible=!0,_&&(s||e<u)?(L(this.lblB,k[o]),this.lblB.position.copy(h).add(J.set(0,C*1.2+.25,0))):s?(L(this.lblB,i?`Ực! Nuốt chửng rồi`:`Nuốt chửng — không chớp sáng`),this.lblB.position.set(0,p+.4,0)):(this.lblB.visible=T<2.5,L(this.lblB,i?`Bị kéo thành sợi mì!`:`Bị xé: dải "sợi mì"`),q(-.20000000000000018+Math.min(T,2)*1*.8,c,l,this.lblB.position).add(J.set(0,.3,0)),this.lblC.visible=T>1.2,L(this.lblC,E>.25?i?`Đĩa khí nóng sáng rực`:`Đĩa bồi tụ nóng phát sáng`:i?`Một nửa bay mất`:`Nửa không liên kết bay mất`),E>.25?this.lblC.position.set(c*1.2,.35,0):q(-.20000000000000018+Math.min(T,5)*1*1.4,c,l,this.lblC.position).add(J.set(0,.3,0))),this.frameR=s?3.2:3.9}updMerge(e,t,n){let r=this.opts,i=this.kid,a=r.a||`star`,o=r.b||`rock`,s=a===`star`&&o===`star`,c=a===`star`,l=s?.7:c?1:.5,u=s?.5:o===`gas`?c?.24:.4:c?.12:.16,d=s?.55:c?.001:o===`gas`?.6:.01,f=1+d,p=s?2.4:c?3:2.3,m=6*(1-((l+u)*(s?.85:.95)/p)**4),h=p*Math.max(1-Math.min(e,m)/6,0)**.25,v=this.phiT(Math.min(e,m),6,.9),y=Math.cos(v),x=-Math.sin(v),S=e-m,C=W(S,0,.9),w=new b(y*h*(d/f),0,x*h*(d/f)).multiplyScalar(1-C),T=new b(-y*h/f,0,-x*h/f).lerp(w,C),E=new b(y,0,x).multiplyScalar(d/f*h-l),D=Math.cbrt(l**3+u**3),O=S>0?1+.07*Math.exp(-S*1.5)*Math.sin(S*14):1,k=g.lerp(l,D,C)*O;if(c){let e=s?W(S,.5,3):0,r=c&&!s&&S>0?.5*Math.exp(-S*.8)*W(S,0,.3):s&&S>0?.8*Math.exp(-S*.9)*W(S,0,.3):0;this.star.visible=this.starGlow.visible=!0,this.star.position.copy(w),this.star.scale.setScalar(k),this.starMat.uniforms.uColor.value.setRGB(1,.78,.45).lerp(X.setRGB(.72,.84,1),e),this.starMat.uniforms.uGain.value=(.62+.15*e)*(1+.5*r),this.starMat.uniforms.uSpots.value=1,this.starMat.uniforms.uTime.value=t,this.starGlow.position.copy(w),this.faceCam(this.starGlow,n),this.starGlow.scale.setScalar(k*2.8),this.starGlow.material.uniforms.uColor.value.setRGB(1,.65,.35).lerp(X.setRGB(.6,.75,1),e),this.starGlow.material.uniforms.uIntensity.value=(s?.09:.14)*(1+r),this.starGlow.material.uniforms.uTime.value=t}else{if(this.setPlanet(this.planets[0],a,S>0?.5*Math.exp(-S*.5)*W(S,0,.4):0),this.planets[0].position.copy(w),o===`gas`){let t=S<0?.2*W(e,m-2.2,m):(.2+.38*C)*Math.exp(-Math.max(0,S-.7)*.75);rt(this.planets[0],k,t,v+(S>0?3.2*(1-Math.exp(-.7*S))+.15*S:0))}else this.planets[0].scale.setScalar(k),this.planets[0].rotation.set(.25,t*.15,0);let n=this.planets[0].material.uniforms;n.uHitT.value=S>0?S:-1,S>0&&n.uHitDir.value.copy(E).sub(w).normalize()}let A=u*(1-C);if(A>.004){if(s)this.star2.visible=this.star2Glow.visible=!0,this.star2.position.copy(T),this.star2.scale.setScalar(A),this.star2Mat.uniforms.uColor.value.setRGB(1,.55,.28),this.star2Mat.uniforms.uGain.value=.6,this.star2Mat.uniforms.uSpots.value=1,this.star2Mat.uniforms.uTime.value=t,this.star2Glow.position.copy(T),this.faceCam(this.star2Glow,n),this.star2Glow.scale.setScalar(A*2.8),this.star2Glow.material.uniforms.uColor.value.setRGB(1,.5,.25),this.star2Glow.material.uniforms.uIntensity.value=.13,this.star2Glow.material.uniforms.uTime.value=t;else{let t=this.planets[1];this.setPlanet(t,o,.9*W(e,m-(c?1.2:.4),m),c?w:null),t.position.copy(T),rt(t,A,(o===`gas`?.45:.22)*W(e,m-2.2,m),v)}}if(s&&S<.55){this.star.visible=this.star2.visible=!1;let e=W(S,0,.55),t=g.lerp(h,.6,e),n=this.rocheAt(J.copy(w).multiplyScalar(1-.2*e),v+Math.PI,t,d,l,u,{cen:1-e,lim:e>0?.8+1.2*e:0,heat:.5*W(S,-1.2,.3)});if(e>0){let r=1/n.xl+d/(1-n.xl),i=(1+d)*t/D,a=g.lerp(Math.min(n.a,r),Math.min(i,r*.93),e);this.rocheMat.uniforms.uLevel.value.set(a,a)}let r=this.rocheMat.uniforms;r.uColA.value.setRGB(1,.78,.45),r.uColB.value.setRGB(1,.52,.25),r.uGain.value=.8+.3*e}if(c&&S>.15){let e=o===`gas`,t=k+(s?.95:e?.4:.22)*(S-.15)+.12;this.ejecta(w,t,{kind:3,tau:(s?14:e?5:2.4)/(1+.6*S)**2+.35,hot:s?.75*Math.exp(-S*.7):.4*Math.exp(-S),hotCol:[1,.55,.28],gain:(s?.8:e?.5:.3)*W(S,.15,.6)*Math.exp(-S/(s?6:8)),cols:s?[new _(1,.42,.16),new _(.75,.12,.05)]:[new _(.7,.3,.12),new _(.35,.11,.05)],occ:{pos:w,r:k*.99},seed:.62})}if(!c&&S>.02){let e=o===`gas`?1:.7;this.ejecta(Y.copy(E).sub(w).multiplyScalar(.55*Math.exp(-S*.5)).add(w),D*(.95+.25*e)+.75*e*S,{kind:3,tau:9*e/(1+.9*S)**2+.12,hot:.95*Math.exp(-S*.8),hotCol:[1,.6,.28],gain:.7*W(S,.02,.35)*Math.exp(-S/2.6),cols:[new _(1,.4,.14),new _(.4,.17,.09)],occ:{pos:w,r:k*.98},seed:.37})}let j=S>0?(s?.5:.35)*Math.exp(-S*2.2):0;this.flash.visible=j>.01,s||this.flash.material.color.setRGB(3,1.7,.7),this.flash.position.copy(E),this.flash.scale.setScalar((s?2.2:1.2)+S),this.flash.material.opacity=j;let{pos:M,col:N,alpha:P,dir:F,spd:I,grp:ee,ph:R}=this,te=E.clone().sub(w).normalize();if(!c&&S>0){let t=.9,n=Math.sqrt(2*t/D);if(this.ballT===null){let{vel:e,fl:t}=this,r=new b(-Math.sin(v),0,-Math.cos(v)).negate();for(let i=0;i<this.N;i++){if(ee[i]!==18)continue;let a=i*3,o=R[i]<.35;Y.set(F[a],F[a+1],F[a+2]),J.copy(te).multiplyScalar(D*1.02).addScaledVector(Y,u*.45);let s=J.length();s<D*1.01&&J.multiplyScalar(D*1.01/s),M[a]=J.x,M[a+1]=J.y,M[a+2]=J.z;let c=n*(o?.84+.12*Math.random():.25+.85*Math.random()**1.3);Y.multiplyScalar(o?.22:.65).addScaledVector(te,o?.45:.85).addScaledVector(r,o?1:.45).normalize(),e[a]=Y.x*c,e[a+1]=Y.y*c,e[a+2]=Y.z*c,t[i]=0}this.ballT=m}this.ballStep((e-this.ballT)*1.25,{GM:t,rIn:D*.985,rDisk:D*2.7,circ:e=>R[e]<.35,only:18}),this.ballT=e}for(let e=0;e<this.N;e++){let n=ee[e],r=0;if(n===19){let n=(R[e]+t*.25)%1,i=T.clone().sub(w),a=i.length();i.normalize(),J.copy(w).addScaledVector(i,k*.9+(a-k*.9-A*.9)*n),J.x+=F[e*3]*.07,J.y+=F[e*3+1]*.07+Math.sin(n*Math.PI)*.08,J.z+=F[e*3+2]*.07,r=0}else if(n===20){if(S>0){let t=k+I[e]*S*(c&&!s?.55:.9);J.set(F[e*3]*t,F[e*3+1]*t,F[e*3+2]*t),r=e%4==0?.16*W(S,.2,.8)*Math.exp(-S/(s?4:6)):0,s?X.setRGB(1,.45,.2).lerp(K.nu,Math.exp(-S*1.5)*.5):X.setRGB(.85,.38,.16)}}else if(n===18){let t=e*3;if(S>0&&this.fl[e]!==3){J.set(M[t],M[t+1],M[t+2]);let n=J.length();r=.42*W(S,0,.08)*(1-W(n,5,8))*(this.fl[e]===2?.75:1);let[,i]=at[o]||at.rock;X.copy(i).multiplyScalar(.85).lerp(ut.setRGB(1,.42,.1),Math.exp(-S*.55)).lerp(ut.setRGB(1,.85,.6),.8*Math.exp(-S*2.2))}}P[e]=r,r>0&&(M[e*3]=J.x,M[e*3+1]=J.y,M[e*3+2]=J.z,N[e*3]=X.r,N[e*3+1]=X.g,N[e*3+2]=X.b)}let ne={star:`Ngôi sao`,rock:`Hành tinh đá`,gas:`Hành tinh khí`};this.lblA.visible=!0,this.lblA.position.copy(w).add(J.set(0,k+.3,0)),S<=0?(L(this.lblA,s?i?`Ngôi sao to`:`Sao ~1,2 M☉`:ne[a]),this.lblB.visible=!0,L(this.lblB,s?i?`Ngôi sao nhỏ`:`Sao ~0,7 M☉`:ne[o]),this.lblB.position.copy(T).add(J.set(0,u+.25,0))):(L(this.lblA,s?i?`Ngôi sao mới: to hơn, xanh hơn`:`Sao lạc xanh: nặng hơn, nóng hơn`:c?i?`Ngôi sao (đã nuốt hành tinh)`:`Ngôi sao — gần như không đổi`:i?`Hành tinh mới to hơn`:`Hành tinh mới: to hơn, nóng hơn`),this.lblC.visible=S>.6&&S<7,L(this.lblC,s?i?`Vỏ khí bùng sáng`:`Vỏ khí bị thổi ra (tân tinh đỏ)`:c?i?`Mây bụi bay ra`:`Vỏ bụi thổi ra (sáng hồng ngoại)`:i?`Mảnh vỡ thành vành đai`:`Mảnh văng ra → vành đai`),this.lblC.position.set(D*1.9,-.25,D*.6)),this.frameR=(s?2.4:c?2.8:2.2)+(S>0?.25*Math.min(S,4):0)}updIADD(e,t,n){let r=this.kid,i=e<8,a=Math.max(1-e/8,0),o=Math.max(1.8*a**.25,.22),s=this.knPhi(Math.min(e,8));this.gw.visible=!0;let c=this.gw.material.uniforms;c.uT.value=e,c.uAmt.value=.6*(1-W(e,8,9.5));let l=[1,.9],u=W(e,7.44,8),d=[];for(let e=0;e<2;e++){let t=e?-1:1;d.push(new b(Math.cos(s)*o*(l[1-e]/1.9)*t,0,-Math.sin(s)*o*(l[1-e]/1.9)*t))}for(let e=0;e<2;e++){let r=this.small[e];if(r.m.visible=r.gl.visible=i,!i)continue;let a=e?.115:.1;r.m.position.copy(d[e]),r.m.lookAt(d[1-e]);let o=e?u:.3*u;r.m.scale.set(a*(1-.3*o),a*(1-.3*o),a*(1+1.6*o)),r.gl.position.copy(d[e]),this.faceCam(r.gl,n),r.gl.scale.setScalar(.45+.4*u),r.gl.material.uniforms.uIntensity.value=.45+.5*u,r.gl.material.uniforms.uTime.value=t}this.smallMat.uniforms.uTime.value=t;let f=Math.max(0,e-8),p=i?0:Math.exp(-f*1.6);this.flash.visible=p>.01,this.flash.position.set(0,0,0),this.flash.scale.setScalar(3.5+f*2),this.flash.material.opacity=Math.min(.75,p);let m=this.iaDays(e),h=Math.exp(-G*m),g=G/($e-G)*(Math.exp(-G*m)-Math.exp(-$e*m)),v=Math.max(0,1-h-g);this.decay={days:m,fNi:h,fCo:g,fFe:v};let y=(1-Math.exp(-m/9))*(.35+.65*Math.exp(-Math.max(m-18,0)/30))+.15,x=this.expand(f,.15);if(i)this.wells(d[0],.32,d[1],.3);else{let e=new _(K.Ni.r*h+K.Co.r*g+K.Fe.r*v,K.Ni.g*h+K.Co.g*g+K.Fe.g*v,K.Ni.b*h+K.Co.b*g+K.Fe.b*v);this.ejecta(J.set(0,0,0),.12+1.42*x,{kind:1,tau:2+60/(1+.9*f)**2.2,hot:1-W(f,.6,3.4),gain:.35+.5*y,rt:.45,shock:.25*W(f,2,5),cols:[e,e,K.Si,K.Si,K.CO],b:[.3,.56,.7,.86],seed:.83})}let{pos:S,col:C,alpha:w,dir:T,spd:E,grp:D,ph:O}=this;for(let e=0;e<this.N;e++){let n=D[e];if(!n)continue;let r=E[e]*x;S[e*3]=T[e*3]*r,S[e*3+1]=T[e*3+1]*r,S[e*3+2]=T[e*3+2]*r,n===8?X.setRGB(K.Ni.r*h+K.Co.r*g+K.Fe.r*v,K.Ni.g*h+K.Co.g*g+K.Fe.g*v,K.Ni.b*h+K.Co.b*g+K.Fe.b*v):X.copy(n===9?K.Si:K.CO),X.lerp(K.nu,Math.exp(-f*1.2)*.6),w[e]=f>0&&e%4==0?W(f,1.5,4)*y*(.2+.1*Math.sin(O[e]*37+t*.5)):0,C[e*3]=X.r,C[e*3+1]=X.g,C[e*3+2]=X.b}if(this.lblA.visible=!0,i?(L(this.lblA,r?`Hai sao lùn trắng`:`Hai sao lùn trắng ~1,0 + ~0,9 M☉`),this.lblA.position.set(0,.55,0)):(L(this.lblA,r?`Nổ tung, không còn lại gì!`:`Không để lại gì · siêu tân tinh loại Ia`),this.lblA.position.set(0,-.5,0)),this.gwNote(J.set(3.6,0,3.6),9),this.frameR=i?2.3:2.6+2.2*x,i){let t=this.knOmega(e)/1.3;this.sndF=Math.min(110*t**1.2,800),this.sndG=.05+.12*Math.min(1,(t-1)/4)}}setSound(e){if(this.soundOn=e,e&&!this.ac){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ac=new e,this.osc=this.ac.createOscillator(),this.osc.type=`sine`,this.gain=this.ac.createGain(),this.gain.gain.value=0,this.osc.connect(this.gain).connect(this.ac.destination),this.osc.start()}this.ac&&this.ac.state===`suspended`&&this.ac.resume(),!e&&this.gain&&this.gain.gain.setTargetAtTime(0,this.ac.currentTime,.05)}updSound(){if(!this.ac||!this.soundOn)return;let e=this.ac.currentTime,t=0,n=0;this.group.visible&&this.playing&&this.kind===`kn`?this.chirp>0?(t=Math.min(90*this.chirp,1100),n=.05+.13*Math.min(1,(this.chirp-1)/6)):this.ring>.01&&(t=1150,n=.18*this.ring):this.group.visible&&this.playing&&this.sndF>0&&(t=this.sndF,n=this.sndG),t&&this.osc.frequency.setTargetAtTime(t,e,.02),this.gain.gain.setTargetAtTime(n,e,.03)}blip(){if(!this.ac||!this.soundOn||!this.group.visible)return;let e=this.ac.createOscillator(),t=this.ac.createGain();e.frequency.value=1400,t.gain.setValueAtTime(.22,this.ac.currentTime),t.gain.exponentialRampToValueAtTime(.001,this.ac.currentTime+.08),e.connect(t).connect(this.ac.destination),e.start(),e.stop(this.ac.currentTime+.1)}stopSound(){this.gain&&this.gain.gain.setTargetAtTime(0,this.ac.currentTime,.03)}frameRadius(){return this.frameR||4}readout(){let e=this.kind,t=this.t,n=this.stageList()[this.stage||0],r={kind:e,t,stage:this.stage||0,st:n};return e===`ns`&&(r.pulses=this.pulses||0),e===`ia`&&(r.wdMass=this.wdMass(t),r.boom=t>=8,r.decay=this.decay),e===`kn`&&(r.boom=t>=8,r.chirp=t<8?this.knOmega(t)/1.3:0,r.days=this.knDays||0),e===`cc`&&(r.boom=t>=4.4),(e===`bbh`||e===`nsbh`||e===`ia`&&this.opts.dd)&&(r.boom=t>=8,r.chirp=t<8?this.knOmega(t)/1.3:0,r.fHz=this.fHz||0),r.last=(this.stage||0)>=this.stageList().length-1,r}},ft=149597870.7,pt=1e-9,mt=25,ht=1e4,gt=.2109,_t=6,Z=g.smoothstep,Q=g.clamp;function $(e){let[t,n,r]=ie(Q(e,1200,4e4));if([t,n,r]=[t,n*.92,r*.75],e<4800){let i=1+(4800-Math.max(e,1500))/1500;[t,n,r]=[t,n**+i,r**+i]}e>12e3&&([t,n,r]=[t*.85,n*.92,r]);let i=1+.85*Q((5600-e)/2200,0,1);return[t**+i,n**+i,r**+i]}function vt(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.2,`rgba(255,255,255,0.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new m(e);return r.colorSpace=S,r}function yt(e,t=.5,n=!1){let r=[];for(let e=0;e<=256;e++)r.push(new b(Math.cos(e/256*Math.PI*2),0,Math.sin(e/256*Math.PI*2)));let i=new p().setFromPoints(r),a=n?new w({color:e,transparent:!0,opacity:t,dashSize:.025,gapSize:.02,depthWrite:!1}):new D({color:e,transparent:!0,opacity:t,depthWrite:!1}),o=new h(i,a);return n&&o.computeLineDistances(),o.frustumCulled=!1,o}var bt=new b;function*xt(){yield*se(),yield*Ae()}var St=class{constructor(e,t=`high`){this.assets=e,this.quality=t,this.scene=new x,this.scene.background=e.sky(),this.scene.backgroundIntensity=.16,this.bg=ee(6.5),this.scene.add(this.bg),this.bloom=.7,this.listeners=new Set,this.glowT=vt(),this.tab=`sun`,this.M=1,this.u=0,this.playing=!1,this.speed=1/80,this.view=`auto`,this.tides=!0,this.show={orbits:!0,hz:!0,wind:!0,compare:!0},this.orbitYears=0,this.onionK=0,this.snAnim=-1,this.frameR=3,this.tmp=new b,this.build(),this.setTab(`sun`,1)}on(e){this.listeners.add(e)}emit(e){this.listeners.forEach(t=>t(e))}build(){let t=this.scene;this.star=new l,t.add(this.star),this.starMat=z(),this.starMesh=new y(new n(1,128,64),this.starMat),this.star.add(this.starMesh),this.glow=new y(new a(2,2),B()),this.glow.renderOrder=5,t.add(this.glow),this.starLabel=I(`Mặt Trời`,`#ffb547`,null,`sun`),t.add(this.starLabel);let r=1600,i=new p,s=new Float32Array(r*3),c=new Float32Array(r),u=new Float32Array(r),d=new Float32Array(r);for(let e=0;e<r;e++){let t=new b().randomDirection();s.set([t.x,t.y,t.z],e*3),c[e]=Math.random(),u[e]=.05+Math.random()*.07,d[e]=2.5+Math.random()*3.5}i.setAttribute(`position`,new E(new Float32Array(r*3),3)),i.setAttribute(`aDir`,new E(s,3)),i.setAttribute(`aPhase`,new E(c,1)),i.setAttribute(`aSpeed`,new E(u,1)),i.setAttribute(`aSize`,new E(d,1)),i.setAttribute(`aCol`,new E(new Float32Array(r*3).fill(1),3)),this.wind=new e(i,Fe({wind:!0})),this.wind.frustumCulled=!1,this.wind.renderOrder=3,t.add(this.wind);let f=this.quality===`low`?30:this.quality===`medium`?44:60;this.pn=Pe(`pn`,{steps:f}),this.pn.rotation.set(.95,0,.35),this.snr=Pe(`snr`,{steps:f}),t.add(this.pn,this.snr),this.pnLabel=I(`Tinh vân hành tinh`,`#6fe0d0`,null,`ruler`),this.snrLabel=I(`Tàn dư siêu tân tinh`,`#ff9a6a`,null,`ruler`),t.add(this.pnLabel,this.snrLabel);let m=7e3,h=new p,g=new Float32Array(m*3),v=new Float32Array(m),x=new Float32Array(m),S=new Float32Array(m*3),C=[.34,.2,.12,.08,.12,.08,.06],w=[1,.8,.66,.56,.46,.36,.26],T=0,D=C[0];for(let e=0;e<m;e++){for(;e/m>D&&T<6;)D+=C[++T];let t=new b().randomDirection();g.set([t.x,t.y,t.z],e*3),v[e]=w[T]*(.82+Math.random()*.36)*(1+.12*Math.sin(t.x*7+t.y*5)*Math.cos(t.z*6)),x[e]=1.4+Math.random()*2.4;let n=new _(_e[T].c);S.set([n.r,n.g,n.b],e*3)}h.setAttribute(`position`,new E(new Float32Array(m*3),3)),h.setAttribute(`aDir`,new E(g,3)),h.setAttribute(`aPhase`,new E(new Float32Array(m),1)),h.setAttribute(`aSpeed`,new E(v,1)),h.setAttribute(`aSize`,new E(x,1)),h.setAttribute(`aCol`,new E(S,3)),this.ejecta=new e(h,Fe()),this.ejecta.frustumCulled=!1,this.ejecta.renderOrder=4,t.add(this.ejecta),this.flash=new o(new A({map:this.glowT,color:new _(5,4.4,3.6),blending:2,depthWrite:!1,depthTest:!1,transparent:!0})),this.flash.renderOrder=9,this.flash.visible=!1,t.add(this.flash),this.flashes=[],this.ns=new l,this.nsMat=z();let j=$(4e4);this.nsMat.uniforms.uColor.value.setRGB(j[0],j[1],j[2]),this.nsMat.uniforms.uGain.value=2.4,this.nsMat.uniforms.uSpots.value=0,this.nsMesh=new y(new n(1,48,24),this.nsMat),this.ns.add(this.nsMesh),this.beams=new l;for(let e of[1,-1]){let t=new y(new O(.9,9,40,1,!0),Le());t.position.y=e*4.5,t.rotation.x=e>0?Math.PI:0,t.renderOrder=6,this.beams.add(t)}this.beams.rotation.z=.45,this.spin=new l,this.spin.add(this.beams),this.ns.add(this.spin),this.nsGlow=new y(new a(2,2),B()),this.nsGlow.material.uniforms.uColor.value.setRGB(.55,.75,1),this.nsGlow.renderOrder=5,this.ns.add(this.nsGlow),t.add(this.ns),this.bh=new l,this.bhRing=new y(new a(32,32),ue(this.assets.sky(),.16,{steps:this.quality===`low`?80:140})),this.bhRing.renderOrder=6,this.bh.add(this.bhRing),t.add(this.bh),this.remLabel=I(``,`#9fd8ff`,null,`ruler`),t.add(this.remLabel),this.cmpSunMat=z();let M=$(5772);this.cmpSunMat.uniforms.uColor.value.setRGB(M[0],M[1],M[2]),this.cmpSunMat.uniforms.uGain.value=1.2,this.cmpEarthMat=le({map:this.assets.tex(`earth_day${this.quality===`high`?``:`_2k`}.webp`),atmo:[.35,.6,1]}),this.cmpEarthMat.uniforms.uLit1.value=1,this.cmp=new y(new n(1,64,32),this.cmpSunMat),t.add(this.cmp),this.cmpLabel=I(`Mặt Trời hôm nay (để so sánh)`,`#ffb547`,null,`ruler`),t.add(this.cmpLabel),this.refOrbits=new l;for(let[e,t,n]of[[1,`Quỹ đạo Trái Đất`,`#4aa3ff`],[5.2,`Quỹ đạo Sao Mộc`,`#d8a46a`]]){let r=yt(n,.55,!0);r.scale.setScalar(e);let i=I(`${t} (để so sánh)`,n,null,`ruler`);i.position.set(-e*.71,0,e*.71),r.add(i),r.userData.a=e,this.refOrbits.add(r)}t.add(this.refOrbits);let N=te(Date.now()),P={};this.planets=ge.map(e=>{let r=de[e.id],i=re.find(t=>t.id===e.id),a=this.quality===`high`?``:`_2k`,o=e.id===`earth`?le({map:this.assets.tex(`earth_day${a}.webp`),night:this.assets.tex(`earth_night${a}.webp`),atmo:[.35,.6,1]}):le({map:this.assets.tex(r.tex,{lazy:!0}),gas:!!i.gas,atmo:i.atmo?i.atmo.color:null});o.uniforms.uRimC.value.set(r.color).multiplyScalar(.7);let s=new l,c=new l;c.rotation.x=-i.tiltDeg*ne;let u=new y(new n(1,48,24),o);c.add(u),s.add(c);let d=null;if(i.ring){d=oe({map:this.assets.tex(i.ring.tex,{lazy:!0}),inner:i.ring.inner,outer:i.ring.outer});let e=new y(new k(i.ring.inner,i.ring.outer,160,1),d);e.rotation.x=-Math.PI/2,c.add(e)}let f=I(r.name,r.color,null,``);s.add(f);let p=yt(r.color,.32);return t.add(s,p),R(i.el,N,P),{...e,info:r,node:s,body:c,mesh:u,mat:o,ringMat:d,label:f,orbit:p,ang0:Math.atan2(P.y,P.x),ang:Math.atan2(P.y,P.x),rKm:r.rKm,rotH:Math.abs(i.rotHours||24)}}),this.hz=new y(new k(.5,2,256,1),Re()),this.hz.rotation.x=-Math.PI/2,this.hz.renderOrder=1,t.add(this.hz),this.hzLabel=I(`Vùng ở được (nước lỏng)`,`#6fe0a8`,null,`ruler`),t.add(this.hzLabel),this.onion=null}buildOnion(){let e=new l,t=[1,.64,.47,.36,.27,.19,.115];this.onionMat=Ie(_e.map(e=>e.c),t),this.onionMesh=new y(new n(1.02,64,32),this.onionMat),e.add(this.onionMesh),this.onionLayers=_e.map((n,r)=>{let i=t[r],a=t[r+1]||0,o=(i+a)/2,s=I(n.el,n.c,null,`layer`);return s.position.set(0,r===6?0:r%2?-o:o,0),e.add(s),{label:s,r:i,rin:a,data:n}}),this.coreGlow=new o(new A({map:this.glowT,color:new _(3,2.4,1.6),blending:2,depthWrite:!1,transparent:!0})),this.coreGlow.renderOrder=7,e.add(this.coreGlow),this.onionNote=I(`Minh họa, không theo tỉ lệ`,`#9fb7ff`,null,`ruler`),this.onionNote.position.set(0,-1.18,0),e.add(this.onionNote),this.onion=e,this.scene.add(e)}isBlast(e=this.tab){return e===`boom`||e===`collide`}setTab(e,t){if(this.isBlast()&&!this.isBlast(e)&&this.leaveBoom(),this.tab=e,this.isBlast(e)){if(this.blasts||(this.blasts=new dt({assets:this.assets,quality:this.quality}),this.scene.add(this.blasts.group)),!this._hid){this._hid=this.scene.children.filter(e=>e!==this.bg&&e!==this.blasts.group&&e.visible);for(let e of this._hid)e.visible=!1}t&&typeof t==`object`?this.blasts.setKind(t.kind,t.opts):this.blasts.setKind(typeof t==`string`?t:this.blasts.kind),this.playing=!1}else e===`onion`?(this.onion||this.buildOnion(),this.M=25,this.track=ye(25),this.onionK=0,this.snAnim=-1,this.playing=!1):this.setMass(e===`sun`?1:t||this.M||1,!0);this.manual=!1,this.camInit=!1,this.emit({key:`tab`})}leaveBoom(){if(this.blasts){if(this.blasts.group.visible=!1,this.blasts.stopSound(),this._hid)for(let e of this._hid)e.visible=!0;this._hid=null}}setMass(e,t=!1){!t&&this.tab===`sun`&&(this.tab=`star`),this.M=e,this.track=ye(e,this.pop3),this.segs=ve(this.track);for(let e of this.segs)e.pow=e.ph===`sn`?2.2:1;this.computeEngulf();let n=this.tab===`sun`?4.57:0;this.u=Te(this.track,this.segs,n),this.lastT=this.ageNow(),this.fired=new Set(this.track.events.filter(e=>e.t<=this.lastT+1e-12).map(e=>e.key)),this.playing=!1,this.flashes.length=0,this.manual=!1,this.emit({key:`track`})}computeEngulf(){let e=this.track;if(this.engulf={},e.sun)for(let t of this.planets){let n=null,r=e.frames;for(let i=0;i<r.length-1&&n===null;i++)if(!(r[i+1].R*.004650467260962158<.2))for(let a=0;a<=400;a++){let o=r[i].t+(r[i+1].t-r[i].t)*a/400,s=V(e,o);if(s.R*.004650467260962158>=De(t,o,s.M,this.tides)){n=o;break}}this.engulf[t.id]=n}}setTides(e){this.tides=e,this.computeEngulf()}ageNow(){return Ee(this.track,this.segs,this.u)}setU(e){this.u=Q(e,0,1)}jumpTo(e){this.u=Te(this.track,this.segs,e),this.lastT=this.ageNow()-1e-15,this.fired=new Set(this.track.events.filter(e=>e.t<this.lastT).map(e=>e.key))}setView(e){this.view=e,this.manual=!1}onionStep(e){this.onionK=Q(e,0,7),this.onionK===7?(this.snAnim=0,this.flashes.push({t:0,pos:new b,size:6})):this.snAnim=-1,this.manual=!1}update(e,t,n,r,i=.016){if(i=Math.min(i,.1),this.kid=r,this.time=t,this.isBlast()){let e=this.blasts;e.group.visible=!0,e.kid=r,e.update(i,t,n),this.bg.position.copy(n.position),this.bg.material.uniforms.uTime.value=t,this.camera(n,i)}else{if(this.tab!==`onion`){if(this.playing){let e=this.state,t=e&&(e.ph===`sn`||e.ph===`flash`||e.ph===`pn`)?.6:1;this.u+=i*this.speed*t,this.u>=1&&(this.u=1,this.playing=!1,this.emit({key:`end`}))}let e=this.ageNow();this.state=V(this.track,e),this.fireEvents(e),this.lastT=e}else this.snAnim>=0&&(this.snAnim+=i);this.orbitYears+=i/_t,this.layout(n,t,i),this.camera(n,i)}}fireEvents(e){if(e<this.lastT-1e-15)for(let t of this.track.events)t.t>e&&this.fired.delete(t.key);else for(let t of this.track.events)if(!(this.fired.has(t.key)||t.t>e)){if(this.fired.add(t.key),t.planet===`earth`&&!this.tides){let e=V(this.track,Oe),n=De({id:`earth`,a0:1},Oe,e.M,!1);this.emit({key:`earth-escape`,t:t.t,text:`Không tính lực thủy triều: quỹ đạo Trái Đất nở ra ~${n.toFixed(2).replace(`.`,`,`)} AU, ngoài tầm Mặt Trời phình to (~1,2 AU). Trái Đất thoát nhưng bề mặt nóng ~${Math.round(me(e.L,n)).toLocaleString(`vi-VN`)} K, đá chảy thành dung nham. Còn tranh luận.`,kid:`Nếu không bị kéo vào, Trái Đất thoát được, nhưng nóng chảy như dung nham!`,debated:!0,speak:!0})}else{if(t.planet){let e=this.planets.find(e=>e.id===t.planet);e&&this.flashes.push({t:0,pos:e.node.position.clone(),size:Math.max(.15,this.state.R*H*.5)})}this.emit({...t,speak:!0})}}}nebulae(){let e=this.track,t=this.state,n={pnR:0,pnB:0,snR:0,snB:0,snT:-1,flash:0};if(this.tab===`onion`){if(this.snAnim>=0){let e=this.snAnim;n.snT=e,n.snR=1.2+e*.9,n.snB=Z(e,.2,1.6)*(1-.4*Z(e,8,16)),n.flash=e<.15?e/.15:Math.exp(-(e-.15)*1.6),n.ejR=.6+e*.85}return n}let r=e.frames.find(e=>e.eject);if(r&&t.t>=r.t){let e=(t.t-r.t)/pt;n.pnR=Math.max(.5,mt*gt*e),n.pnIon=Z(t.T||0,18e3,6e4),n.pnB=Z(e,300,4e3)*(1-Z(e,3e4,6e4))*(.35+.65*n.pnIon)}let i=e.frames.find(e=>e.sn);if(i&&t.t>=i.t){let e=(t.t-i.t)/pt;n.snT=e,n.ejR=e<300?ht*gt*e:ht*gt*300*(e/300)**.4,n.snR=Math.max(1,n.ejR*1.05),n.snB=Z(e,2,80)*(1-Z(e,2e4,8e4)),n.flash=e<.05?1:Math.exp(-(e-.05)/.35)}return n}layout(e,t,n){let r=e.position,i=this.state||V(this.track,0),a=this.tab===`onion`,o=this.nebulae();this.neb=o;let s=!a&&(i.ph===`ns`||i.ph===`bh`),c=this.tab===`sun`,l=i.R*H,u=Math.max(r.length(),1e-12),d=c?u*.0045:u*.0012,f=!a&&!s&&i.R>0&&!(i.ph===`sn`&&o.snT>.02);this.star.visible=f,this.glow.visible=f,this.starLabel.visible=f||a&&this.onionK<7,this.enlarged=f&&d>l*1.5;let p=Math.max(l,d);if(this.starR=p,f){this.star.scale.setScalar(p);let n=i.T,[r,a,o]=$(n),s=this.starMat.uniforms;s.uColor.value.setRGB(r,a,o);let c=Z(Math.log10(Math.max(i.R,.001)),.5,2.3);s.uScale.value=g.lerp(1,.28,c),s.uSpots.value=+(i.ph===`ms`),s.uBands.value=i.ph===`bd`?.8:0;let l=Z(p/u,.01,.12),d=Q(.85+.12*Math.log10(Math.max(i.L,1e-6)),.45,1.6),f=n<4800?.42+.58*Q((n-2200)/2600,0,1):1;s.uGain.value=1.35*d*f*g.lerp(1,n<4500?.42:.55,l),s.uTime.value=t,this.glow.material.uniforms.uColor.value.setRGB(r,a*.85,o*.7),this.glow.material.uniforms.uIntensity.value=g.lerp(1,.25,l)*Q(.5+.2*Math.log10(Math.max(i.L,1e-6)+1),.3,1.4),this.glow.quaternion.copy(e.quaternion),this.glow.scale.setScalar(p*(c>.5?3.2:5.5)),this.glow.material.uniforms.uTime.value=t,this.bloom=g.lerp(.75,.2,l),this.starLabel.position.set(0,p*1.25,0)}let m=this.starLabel.element.querySelector(`span`),h=a?`Ngôi sao 25 M☉ trước khi nổ`:c?`Mặt Trời`:`Ngôi sao ${Ce(this.M)} M☉`;m&&m.textContent!==h&&(m.textContent=h),a&&this.starLabel.position.set(0,1.25,0);let _=!a&&f&&this.show.wind?Ct(i):0;if(this.wind.visible=_>.01,this.wind.visible){let e=this.wind.material.uniforms;e.uTime.value=t,e.uR0.value=p,e.uSpan.value=p*2.6,e.uAmt.value=_;let[n,r,a]=$(i.T);e.uColor.value.setRGB(n*1.2,r*.7,a*.55)}if(this.pn.visible=o.pnB>.002,this.pnLabel.visible=this.pn.visible&&o.pnB>.2,this.pn.visible){this.pn.scale.setScalar(o.pnR);let n=this.pn.material.uniforms;n.uBright.value=o.pnB*g.lerp(.22,1,Z(r.length()/o.pnR,.35,1.3)),n.uIon.value=o.pnIon,n.uTime.value=t,this.pnLabel.position.set(o.pnR*.62,o.pnR*.62,0).applyQuaternion(e.quaternion)}if(this.snr.visible=o.snB>.002,this.snrLabel.visible=this.snr.visible&&o.snB>.25,this.snr.visible&&(this.snr.scale.setScalar(o.snR),this.snr.material.uniforms.uBright.value=o.snB*g.lerp(.25,1,Z(r.length()/o.snR,.35,1.3)),this.snr.material.uniforms.uTime.value=t,this.snrLabel.position.set(o.snR*.66,o.snR*.6,0).applyQuaternion(e.quaternion)),this.ejecta.visible=o.snT>=0&&o.ejR>0,this.ejecta.visible){let e=this.ejecta.material.uniforms;e.uR.value=o.ejR,e.uAmt.value=a?1-.7*Z(o.snT,6,16):1-.75*Z(o.snT,300,2e4)}let v=o.flash>.001,y=this.flashes;for(let e of y)e.t+=n;for(;y.length&&y[0].t>2.5;)y.shift();if(this.flash.visible=v||y.length>0,v){let e=Math.max(this.starR*10,(o.ejR||0)*2.2,a?5:0);this.flash.position.set(0,0,0),this.flash.scale.setScalar(e*(.6+o.flash*.8)),this.flash.material.opacity=Math.min(1,o.flash)}else if(y.length){let e=y[y.length-1];this.flash.position.copy(e.pos),this.flash.scale.setScalar(e.size*(.4+e.t)),this.flash.material.opacity=Math.max(0,1-e.t/2.5)**1.6}let b=s&&i.ph===`ns`||a&&this.onionK===7&&this.snAnim>.4,x=s&&i.ph===`bh`;this.ns.visible=b,this.bh.visible=x;let S=a?.03:Math.max(u*.006,1e-7);if(this.remR=S,b&&(this.nsMesh.scale.setScalar(S),this.beams.scale.setScalar(S*6),this.spin.rotation.y=t*2.6,this.nsMat.uniforms.uTime.value=t,this.nsGlow.quaternion.copy(e.quaternion),this.nsGlow.scale.setScalar(S*9),this.nsGlow.material.uniforms.uTime.value=t,this.nsGlow.material.uniforms.uIntensity.value=.9),x){this.bh.scale.setScalar(S),this.bhRing.quaternion.copy(e.quaternion),this.bhRing.scale.setScalar(1);let n=this.bhRing.material.uniforms;n.uTime.value=t,this.bh.getWorldPosition(n.uCenter.value),n.uRs.value=this.bh.getWorldScale(bt).x}if(this.remLabel.visible=b||x,this.remLabel.visible){let e=b?`Sao neutron (phóng to; thật ra rộng ~24 km)`:`Hố đen ${Ce(i.M)} M☉ (phóng to; chân trời rộng ~${Math.round(be(i.M)*2)} km)`,t=this.remLabel.element.querySelector(`span`);t.textContent!==e&&(t.textContent=e),this.remLabel.position.set(0,S*(x?3.2:2.2),0)}let C=this.tab===`star`&&this.show.compare&&!o.snR;if(this.cmp.visible=this.cmpLabel.visible=C,C){let n=i.ph===`wd`||i.ph===`hewd`||s;this.cmp.material=n?this.cmpEarthMat:this.cmpSunMat;let r=n?6371/ft:H,a=s?S:p,o=Math.max(r,u*.0012),c=this.tmp.set(1,0,0).applyQuaternion(e.quaternion);this.cmp.position.copy(c).multiplyScalar(a*1.12+o*1.6+u*.012),this.cmp.scale.setScalar(o),n?(this.cmpEarthMat.uniforms.uL1.value.copy(e.position),this.cmpEarthMat.uniforms.uTint.value.setRGB(1,1,1)):this.cmpSunMat.uniforms.uTime.value=t,this.cmpLabel.position.copy(this.cmp.position).add(this.tmp.set(0,o*1.4+u*.01,0));let l=this.cmpLabel.element.querySelector(`span`),d=n?`Trái Đất (để so sánh)`:`Mặt Trời hôm nay (để so sánh)`;l.textContent!==d&&(l.textContent=d)}this.refOrbits.visible=this.tab===`star`&&f&&l>.12;let w=i.L||1e-6,[T,E,D]=$(i.T||5772);for(let e of this.planets){let a=this.engulf[e.id],o=c&&(a==null||i.t<a);if(e.node.visible=o,e.orbit.visible=o&&this.show.orbits,!o)continue;let s=De(e,i.t,i.M,this.tides);e.a=s;let l=2*Math.PI*Math.sqrt(Math.max(i.M,.05)/(s*s*s));e.ang+=n/_t*l,e.node.position.set(s*Math.cos(e.ang),0,-s*Math.sin(e.ang)),e.orbit.scale.setScalar(s);let u=r.distanceTo(e.node.position),d=Math.max(e.rKm/ft,u*(e.id===`jupiter`||e.id===`saturn`?.007:.0055));e.body.scale.setScalar(d),e.node.visible=s>p+d*1.5,e.mesh.rotation.y=t/Math.max(e.rotH,1)*2;let f=e.mat.uniforms;f.uL1.value.set(0,0,0),f.uC1.value.setRGB(T,E,D);let m=pe(w,s);if(f.uLit1.value=Q(m**.22,.12,1.9),f.uAmb.value=.05,e.id===`earth`){let e=me(w,s),t=Z(m,1.08,1.6),n=Z(e,900,1500);f.uTint.value.setRGB(1-.05*t+.5*n,1-.28*t-.3*n,1-.5*t-.5*n),f.uAtmoK.value=1-t,f.uHasNight.value=+(Math.abs(i.t-4.57)<.02),this.earthT=e}e.ringMat&&(e.ringMat.uniforms.uSun.value.set(0,0,0),e.ringMat.uniforms.uCenter.value.copy(e.node.position),e.ringMat.uniforms.uR.value=d),e.label.position.set(0,d*1.6,0),e.label.visible=s>this.frameR*.05}let O=c&&this.show.hz&&i.L>.001&&f;if(this.hz.visible=O,this.hzLabel.visible=O&&fe(w)[1]>this.frameR*.08,O){let[e,t]=fe(w);this.hz.scale.setScalar(t/2),this.hz.material.uniforms.uIn.value=e/t*2,this.hz.material.uniforms.uOut.value=2,this.hzLabel.position.set(-((e+t)/2)*.71,0,(e+t)/2*.71),this.hz.userData.inner=e,this.hz.userData.outer=t}if(this.onion&&(this.onion.visible=a&&this.onionK<7,this.onion.visible)){let e=this.onionK;this.onionLayers.forEach((t,n)=>t.label.visible=n<=e);let n=this.onionMat.uniforms;n.uK.value=e,n.uTime.value=t,n.uBurn.value=e<6?.8+.2*Math.sin(t*3.2):0,n.uIron.value=+(e===6);let r=this.onionLayers[e].r;this.coreGlow.visible=e<6,this.coreGlow.scale.setScalar(r*2.4),this.coreGlow.material.opacity=.07+.02*Math.sin(t*3.2)}this.bg.position.copy(r),this.bg.material.uniforms.uTime.value=t}frameRadius(){let e=this.state||V(this.track,0),t=this.neb||{};if(this.isBlast())return this.blasts.frameRadius();if(this.tab===`onion`)return this.onionK===7&&t.snR?Math.max(1.6,t.snR*1.15):1.45;let n=Math.max(e.R*H,0),r=Math.max(t.pnB>.08?t.pnR*1.2:0,t.snB>.05||t.flash>.05?(t.ejR||t.snR)*1.25:0);if(this.tab===`sun`){let e=this.planets.find(e=>e.id===`mars`),t=this.planets.find(e=>e.id===`saturn`),i=(e.a||1.52)*1.15,a=(t.a||9.5)*1.1;return this.view===`close`?Math.max(n*2.4,2e-5):this.view===`inner`?Math.max(i,n*1.3):this.view===`outer`?Math.max(a,r):Math.max(i,n*1.35,r)}if(e.ph===`ns`||e.ph===`bh`)return Math.max(r,4e-6);let i=0;if(this.show.compare&&!r){let t=e.ph===`wd`||e.ph===`hewd`?6371/ft:H;i=(n*1.12+t*2.8)*1.15}return Math.max(n*2.6,r,i,1e-5)}enter(e,t){this.controls=t,this.cam=e,t.enabled=!0,t.minDistance=1e-7,t.maxDistance=1e8,this._bound||(t.addEventListener(`start`,()=>this.manual=!0),this._bound=!0),e.fov=45,e.near=1e-7,e.updateProjectionMatrix(),t.target.set(0,0,0),e.position.set(-1.2,1.1,3.4),this.camInit=!1}leave(){this.cam&&(this.cam.near=.001,this.cam.updateProjectionMatrix()),this.controls.minDistance=0,this.controls.maxDistance=1/0,this.playing=!1,this.blasts&&this.blasts.stopSound()}camera(e,t){let n=this.controls;if(!n)return;let r=this.frameRadius();this.frameR=r;let i=r/Math.tan(e.fov*ne/2)*(e.aspect<1?1.9:1.15);n.target.lerp(this.tmp.set(0,0,0),Math.min(1,t*3));let a=e.position.clone().sub(n.target);if(!this.camInit){let t=this.isBlast()?new b(-.42,.5,1).normalize():this.tab===`onion`?new b(-1,.62,-.6).normalize():this.tab===`sun`?new b(-.35,.62,1).normalize():new b(-.5,.28,1).normalize();e.position.copy(t.multiplyScalar(i)),this.camInit=!0}else if(!this.manual){let r=Math.abs(Math.log(Math.max(a.length(),1e-9)/i))>2.5?5.5:2.2,o=Math.exp(g.lerp(Math.log(Math.max(a.length(),1e-9)),Math.log(i),1-Math.exp(-t*r)));e.position.copy(n.target).addScaledVector(a.normalize(),o)}n.update()}readout(){let e=this.state||V(this.track,0),t={tab:this.tab,M0:this.M,st:e,phase:e.frame&&e.frame.pisn&&Se.pisn||Se[e.ph]||Se.ms,fate:this.track.fate,neb:this.neb||{},enlarged:this.enlarged};if(this.tab===`sun`){t.planets=this.planets.map(t=>({id:t.id,name:t.info.name,a:t.a,eaten:this.engulf[t.id]!==null&&this.engulf[t.id]!==void 0&&e.t>=this.engulf[t.id]}));let n=t.planets.find(e=>e.id===`earth`);n&&!n.eaten&&n.a&&(t.earthFlux=pe(e.L,n.a),t.earthT=me(e.L,n.a),t.earthA=n.a),t.hz=fe(e.L)}return t.events=this.track.events,t.next=this.track.events.find(t=>t.t>e.t+1e-12&&!(t.planet===`earth`&&!this.tides&&0)),t}};function Ct(e){let t=e.ph;return t===`rgb`?Z(Math.log10(e.L),1.6,3):t===`flash`?.6:t===`agb`?.5+.5*Z(Math.log10(e.L),2.5,3.3):t===`pagb`?.9*(1-e.f):t===`rsg`?Z(Math.log10(e.R),1.5,2.5)*.8:t===`wr`||t===`c`||t===`ne`||t===`o`||t===`si`?e.T>2e4?.7:.6:0}export{St as StarLab,Ee as ageAtPow,Ce as fmtM,xt as prepare,Te as uAtPow};