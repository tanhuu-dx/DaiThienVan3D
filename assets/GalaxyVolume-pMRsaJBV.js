import{An as e,Dt as t,W as n,ar as r,at as i,dt as a,g as o,it as s,jn as c,jt as l,mt as u,nr as d,o as f,pt as p,rr as m,tr as h,u as g}from"./three.core-BJW1tNk1.js";import{a as _,c as v,i as y,l as b,n as x,r as S,t as C}from"./chunks-D9KyNNbz.js";import{M as w,N as T,P as E}from"./index-D6gIo2Th.js";function D(e){let t=[];for(let n=0;n<8;n++)for(let r=0;r<6;r++){let i=e.arms[n],a=i&&i.knots[Math.min(r,i.knots.length-1)];t.push(new h(a?a[0]:0,a?Math.log(a[1]):0))}return new c({uniforms:{uKnots:{value:t},uArm:{value:Array.from({length:8},(t,n)=>new m(...e.arms[n]?[e.arms[n].w,e.arms[n].width,e.arms[n].dust??1,1]:[0,.01,0,0]))},uSeed:{value:e.seed??1},uPitch:{value:Math.tan((e.pitch??14)*Math.PI/180)},uWind:{value:e.winding??-1},uFloc:{value:e.floc??.35},uRing:{value:new m(...e.ring||[0,.05,0,0])},uBar:{value:new m(...e.bar||[0,.1,0,0])},uHii:{value:e.hii??1},uDustR:{value:new h(...e.dustR||[.08,.75])},uIrr:{value:e.irr??0}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:_+`float sq(float x) { return x * x; }
uniform vec2 uKnots[48]; uniform vec4 uArm[8];
uniform float uSeed; uniform float uPitch; uniform float uWind; uniform float uFloc; uniform vec4 uRing; uniform vec4 uBar;
uniform float uHii; uniform vec2 uDustR; uniform float uIrr;
varying vec2 vP;
float ridged(vec3 p){ float s = 0.0, a = 0.55; for (int i = 0; i < 5; i++){ float n = 1.0 - abs(snoise(p)); s += a * n * n; p = p * 2.07 + 11.3; a *= 0.5; } return s; }
vec2 h2(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
float knotsN(vec2 p, float dens){
vec2 i = floor(p), f = fract(p); float s = 0.0;
for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++){
vec2 g = vec2(float(x), float(y)); vec2 h = h2(i + g + uSeed);
if (h.x * h.y * 1.7 > dens) continue;
vec2 q = g + h2(i + g + 7.7) - f; float r = 0.10 + 0.22 * h.y;
s += exp(-dot(q, q) / (r * r)) * (0.5 + h.x);
}
return s;
}
void main(){
float r0 = length(vP);
if (r0 > 1.0) { gl_FragColor = vec4(0.0); return; }
vec2 wv = vec2(snoise(vec3(vP * 3.1, uSeed)), snoise(vec3(vP * 3.1, uSeed + 9.0))) * 0.018
+ vec2(snoise(vec3(vP * 9.0, uSeed + 3.0)), snoise(vec3(vP * 9.0, uSeed + 5.0))) * 0.007;
vec2 p = vP + wv * (0.4 + r0) * (1.0 + 2.5 * uIrr);
float r = max(length(p), 1e-4), th = atan(p.y, p.x), lr = log(r);
float arm = 0.0, lane = 0.0, wide = 0.0;
for (int a = 0; a < 8; a++){
if (uArm[a].w < 0.5) continue;
float bMin = uKnots[a * 6].x, bMax = uKnots[a * 6 + 5].x;
for (int n = -2; n <= 2; n++){
float b = th + float(n) * 6.28318530718;
if (b < bMin - 0.35 || b > bMax + 0.35) continue;
float la = uKnots[a * 6].y;
for (int k = 0; k < 5; k++){
vec2 A = uKnots[a * 6 + k], B = uKnots[a * 6 + k + 1];
if (B.x > A.x) la = b > A.x ? mix(A.y, B.y, min((b - A.x) / (B.x - A.x), 1.0)) : la;
}
float end = smoothstep(bMin - 0.35, bMin + 0.25, b) * (1.0 - smoothstep(bMax - 0.25, bMax + 0.35, b));
float ra = exp(la), w = uArm[a].y * (0.55 + 0.9 * ra);
float d = r - ra;
arm += uArm[a].x * end * exp(-d * d / (w * w));
wide += uArm[a].x * end * exp(-d * d / (w * w * 6.0));
float dl = d + w * 0.85; lane += uArm[a].z * end * exp(-dl * dl / (w * w * 0.16));
}
}
float un = uWind * lr / uPitch; float cu = cos(un), su = sin(un);
vec2 q = mat2(cu, -su, su, cu) * p;
float sp1 = fbm(vec3(q * 5.0, uSeed + 2.0)), sp2 = ridged(vec3(q * 6.5, uSeed + 21.0));
float fine = fbm(vec3(p * 15.0, uSeed + 4.0)), web = ridged(vec3(p * 9.0, uSeed + 14.0));
float ring = exp(-sq((r - uRing.x) / uRing.y));
float ringD = exp(-sq((r - uRing.x * 1.02) / (uRing.y * 0.55)));
float cb = cos(uBar.x), sb = sin(uBar.x);
vec2 bp = vec2(cb * p.x + sb * p.y, -sb * p.x + cb * p.y);
float bar = uBar.w * exp(-pow(abs(bp.x) / max(uBar.y, 1e-3), 4.0) - sq(bp.y / max(uBar.z, 1e-3)));
float floc = smoothstep(0.05, 0.75, sp1 * 0.9 + 0.35) * uFloc;
float irr = uIrr * smoothstep(-0.15, 0.7, fbm(vec3(vP * 2.6, uSeed + 31.0)) + 0.25);
float act = arm + floc * smoothstep(0.05, 0.2, r) + uRing.z * ring + irr;
float clump = smoothstep(-0.35, 0.9, fine + 0.5 * sp1);
float young = act * (0.35 + 1.15 * clump * clump);
float cl = knotsN(p * 46.0, 0.30) * 0.5 + knotsN(p * 90.0 + 3.0, 0.35) * 0.35;
young += act * act * cl * 0.8;
float hii = uHii * smoothstep(0.35, 1.0, act) * (knotsN(p * 30.0 + 11.0, 0.16) + 0.6 * knotsN(p * 62.0 + 5.0, 0.2));
float dr = smoothstep(uDustR.x * 0.4, uDustR.x, r) * (1.0 - smoothstep(uDustR.y * 0.75, uDustR.y * 1.2, r));
float dust = (lane * (0.35 + 1.3 * web * web) + uRing.w * ringD * (0.6 + 0.7 * web)
+ (0.10 + 0.55 * wide + 0.35 * uFloc) * smoothstep(0.55, 1.15, sp2) * 0.8 + 0.10 * web) * dr;
dust += uBar.w * exp(-sq((bp.y - sign(bp.x) * uWind * uBar.z * 0.55) / (uBar.z * 0.28))) * smoothstep(uBar.y, uBar.y * 0.6, abs(bp.x)) * smoothstep(0.0, 0.25 * uBar.y, abs(bp.x)) * 0.5;
float old = 0.55 + 0.35 * min(wide, 1.3) + 0.12 * sp1 + bar * 1.2;
float rag = mix(1.0, 1.0 - smoothstep(0.45, 0.85, r0 + 0.55 * fbm(vec3(vP * 1.7, uSeed + 50.0))), min(uIrr * 1.4, 1.0));
old *= rag; young *= rag; hii *= rag * rag; dust *= rag;
gl_FragColor = vec4(clamp(old * 0.5, 0.0, 1.0), clamp(young * 0.36, 0.0, 1.0), clamp(dust * 0.6, 0.0, 1.0), clamp(hii * 0.7, 0.0, 1.0));
}`})}var O=`
uniform sampler2D uMap; uniform float uHz; uniform float uDust; uniform float uRd;
float dustTau(vec3 a, vec3 b){
vec3 d = b - a; float hd = uHz * 0.42;
if (abs(d.y) > 1e-5){
float t0 = (-4.0 * hd - a.y) / d.y, t1 = (4.0 * hd - a.y) / d.y;
float lo = clamp(min(t0, t1), 0.0, 1.0), hi = clamp(max(t0, t1), 0.0, 1.0);
a += d * lo; d *= hi - lo;
} else if (abs(a.y) > 4.0 * hd) return 0.0;
float L = length(d) / 5.0, s = 0.0;
for (int i = 0; i < 5; i++){ vec3 p = a + d * (float(i) + 0.5) / 5.0;
s += textureLod(uMap, p.xz * 0.5 + 0.5, 2.0).b * exp(-abs(p.y) / hd); }
return s * L * uDust;
}
`;function k(e,{steps:t=40,mapSize:n=1024}={}){let r=e=>new d(...e);return new c({uniforms:{uMap:{value:null},uCam:{value:new d},uPix:{value:.001},uGain:{value:1},uFade:{value:1},uHz:{value:e.hz??.012},uRd:{value:e.rd??.24},uDust:{value:e.dust??60},uI:{value:new m(e.old??1,e.young??1,e.hiiI??1,e.bulge??1)},uBa:{value:r(e.bulgeA||[.05,.035,.05])},uBb:{value:r(e.barA||[.05,.03,.05])},uBarI:{value:new h(e.barI??0,e.barAng??0)},uHalo:{value:new m(...e.halo||[.3,.3,.3,0])},uOldC:{value:r(e.oldC||[1,.74,.5])},uYoungC:{value:r(e.youngC||[.3,.52,1])},uBulC:{value:r(e.bulgeC||[1,.7,.42])},uSW:{value:e.superwind??0},uJet:{value:new m(...e.jets??[0,1,0,0])},uWarp:{value:new h(...e.warp||[0,0])},uSize:{value:n},uTime:{value:0}},transparent:!0,depthWrite:!1,side:1,blending:5,blendSrc:201,blendDst:205,blendEquation:100,vertexShader:v+`
varying vec3 vL;
void main(){ vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+b+`}`,fragmentShader:S+(e.superwind||e.jets?_:``)+O+`
uniform vec3 uCam; uniform float uPix; uniform float uGain; uniform float uFade; uniform vec4 uI; uniform vec3 uBa; uniform vec3 uBb;
uniform vec2 uBarI; uniform vec4 uHalo; uniform vec3 uOldC; uniform vec3 uYoungC; uniform vec3 uBulC; uniform float uSW; uniform vec4 uJet; uniform vec2 uWarp; uniform float uSize; uniform float uTime; uniform float uDet;
varying vec3 vL;
struct Bul { float b; float c; float k; };
Bul mk(vec3 o, vec3 d, vec3 a){ o /= a; d /= a; Bul B; float dd = dot(d, d); B.b = dot(o, d) / dd; B.c = max((1.0 + dot(o, o)) / dd - B.b * B.b, 1e-9); B.k = 1.0 / (dd * dd); return B; }
float F(Bul B, float t){ float x = t + B.b, s = sqrt(B.c); return B.k * (x / (2.0 * B.c * (B.c + x * x)) + atan(x / s) / (2.0 * B.c * s)); }
void main(){
vec3 o = uCam, d = normalize(vL - uCam);
float tEnd = length(vL - uCam);
Bul b1 = mk(o, d, uBa);
float ca = cos(uBarI.y), sa = sin(uBarI.y);
vec3 ob = vec3(ca * o.x + sa * o.z, o.y, -sa * o.x + ca * o.z), db = vec3(ca * d.x + sa * d.z, d.y, -sa * d.x + ca * d.z);
Bul b2 = mk(ob, db, uBb), b3 = mk(o, d, uHalo.xyz);
#define BUL(t) (uI.w / uBa.x * F(b1, t) + uBarI.x / uBb.x * F(b2, t) + uHalo.w / uHalo.x * F(b3, t))
float H = uHz * 5.0 + uWarp.x;
float dy = abs(d.y) < 1e-5 ? 1e-5 : d.y;
float y0 = (-H - o.y) / dy, y1 = (H - o.y) / dy;
float A = max(dot(d.xz, d.xz), 1e-8), B = dot(o.xz, d.xz), C = dot(o.xz, o.xz) - 0.98;
float D = B * B - A * C;
float ta = max(min(y0, y1), 0.0), tb = min(max(y0, y1), 1e3);
if (D > 0.0) { D = sqrt(D); ta = max(ta, (-B - D) / A); tb = min(tb, (-B + D) / A); } else tb = -1.0;
vec3 col = vec3(0.0), tr = vec3(1.0);
float t = 0.0, Bp = BUL(0.0);
const vec3 EXT = vec3(0.62, 1.0, 1.5);
if (tb > ta) {
float Bn = BUL(ta); col += uBulC * (Bn - Bp); Bp = Bn;
float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
float pw = ta < 1e-4 ? 2.2 : 1.0;
float prev = ta, hs = uHz, hd = uHz * 0.42;
float hor = length(d.xz);
float N = max(floor(float(${t}) * uDet * mix(0.45, 1.0, smoothstep(0.08, 0.5, (tb - ta) * hor))), 8.0);
for (int i = 0; i < ${t}; i++) {
if (float(i) >= N) break;
float nx = ta + (tb - ta) * pow((float(i) + 1.0) / N, pw);
float dt = nx - prev, ts = prev + dt * jit;
vec3 p = o + d * ts;
float r = length(p.xz);
float y = p.y - uWarp.x * sin(atan(p.z, p.x) * uWarp.y + 0.7 + r * 5.0) * smoothstep(0.1, 0.9, r);
float lod = log2(max(ts * uPix, dt * hor * 0.35) * uSize * 0.5 + 1e-4);
vec4 mp = textureLod(uMap, p.xz * 0.5 + 0.5, max(lod, 0.0));
float ed = 1.0 - smoothstep(0.72, 0.98, r);
float rad = exp(-r / uRd) * ed, ay = abs(y);
float vs = exp(-ay / hs), vy = exp(-ay / (hs * 0.55)), vd = exp(-ay / hd);
float tau = mp.b * vd * uDust * dt;
Bn = BUL(nx);
vec3 e = uOldC * uI.x * mp.r * 2.0 * rad * vs * dt / hs
+ uYoungC * uI.y * mp.g * 2.4 * (rad * 0.6 + 0.10 * ed) * vy * dt / hs
+ vec3(1.0, 0.16, 0.30) * uI.z * mp.a * 1.4 * (rad * 0.5 + 0.10 * ed) * vy * dt / hs
+ uBulC * (Bn - Bp);
vec3 a = exp(-tau * EXT);
col += tr * e * (0.5 + 0.5 * a);
tr *= a; Bp = Bn; prev = nx;
}
t = tb;
}
col += tr * uBulC * max(BUL(tEnd) - Bp, 0.0);
col *= 1.0 - smoothstep(0.72, 1.0, length(o - dot(o, d) * d));
${e.superwind?`
        // gió siêu mạnh của thiên hà bùng nổ sao: hai nón khí hydro nóng (Hα đỏ) thổi vuông góc với đĩa
        { float s0 = max(-dot(o, d) - 0.7, 0.0), s1 = -dot(o, d) + 0.7; float st = (s1 - s0) / 22.0;
          for (int i = 0; i < 22; i++){ vec3 p = o + d * (s0 + (float(i) + 0.5) * st); float h = abs(p.y), rr = length(p.xz);
            float R = 0.07 + h * 0.48, q = rr / R;
            // khí nằm chủ yếu trên vỏ nón, tan dần ra ngoài (hết hẳn trước mép hộp dò tia)
            float cone = (exp(-sq((q - 0.75) / 0.3)) + 0.3 * exp(-q * q * 3.0)) * smoothstep(0.0, 0.05, h) * exp(-h / 0.17) * smoothstep(0.62, 0.3, h);
            if (cone < 0.004) continue;
            // sợi khí kéo dài theo hướng thổi: nhiễu theo góc quanh trục, trôi chậm theo độ cao
            vec3 w = vec3(p.xz / (rr + 0.01), sign(p.y) * 2.0) * 2.1 + 0.5 * snoise(p * 7.0);
            float f = pow(clamp(1.0 - abs(snoise(vec3(w.xy * 1.6, w.z + h * 5.0))), 0.0, 1.0), 7.0) + 0.5 * pow(clamp(1.0 - abs(snoise(vec3(w.xy * 3.7, w.z + h * 11.0))), 0.0, 1.0), 6.0);
            col += mix(vec3(1.0, 0.30, 0.34), vec3(1.0, 0.10, 0.15), smoothstep(0.03, 0.2, h)) * uSW * cone * (f + 0.05) * st; } }`:``}
        ${e.jets?`
{ vec3 ax = normalize(vec3(uJet.xyz)); float b0 = -dot(o, d), s0 = max(b0 - 0.95, 0.0), st = (b0 + 0.95 - s0) / 26.0;
for (int i = 0; i < 26; i++){ vec3 p = o + d * (s0 + (float(i) + 0.5) * st); float h = abs(dot(p, ax)), rr = length(p - ax * dot(p, ax));
float wob = snoise(p * 3.2 + 11.0), jet = exp(-sq(rr / (0.010 + h * 0.035))) * smoothstep(0.5, 0.02, h) * 3.0;
float w = 0.025 + 0.12 * smoothstep(0.12, 0.6, h), q = rr / (w * (1.0 + 0.45 * wob));
float lobe = exp(-q * q * 1.4) * (0.25 + 1.0 * q) * smoothstep(0.08, 0.3, h) * smoothstep(0.92, 0.4, h + 0.12 * wob);
if (jet + lobe < 0.004) continue;
float f = 0.12 + 1.5 * pow(clamp(1.0 - abs(snoise(p * 9.0 + 0.8 * wob)), 0.0, 1.0), 4.0);
col += mix(vec3(0.38, 0.30, 0.95), vec3(0.75, 0.62, 1.0), clamp(jet, 0.0, 1.0)) * uJet.w * (jet + lobe * f) * st; } }`:``}
        col *= uGain;
        // nén dải sáng, giữ sắc màu: nhân sáng không cháy trắng mà vẫn thấy dải bụi
        float lum = max(col.r, max(col.g, col.b)); if (!(lum < 1e5)) discard;                 // chặn NaN/vô cực lan qua bloom
        col *= 1.25 / (1.0 + lum * 0.6) * uFade;
        float al = (1.0 - dot(tr, vec3(0.333))) * uFade;
        if (al + col.r + col.g + col.b < 0.002) discard;
        gl_FragColor = vec4(col, al);
      `+x+`}`})}function A(e,t){let n=e.mat.uniforms;return new c({uniforms:{uMap:n.uMap,uHz:n.uHz,uDust:n.uDust,uRd:n.uRd,uCamL:n.uCam,uInvR:{value:1/t},uPx:{value:Math.min(window.devicePixelRatio,2)},uTime:{value:0},uOpacity:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexColors:!0,vertexShader:v+O+`
attribute float aSize; attribute float aSeed; uniform vec3 uCamL; uniform float uInvR; uniform float uPx; uniform float uTime;
varying vec3 vC;
void main(){
vec4 mv = modelViewMatrix * vec4(position, 1.0);
float s = aSize * uPx * (33000.0 / max(-mv.z, 1e-3));
float mx = (1.6 + 2.6 * aSeed * aSeed * aSeed) * uPx;
float f = clamp(s / (1.2 * uPx), 0.0, 1.0);
vec3 ext = exp(-dustTau(position * uInvR, uCamL) * vec3(0.62, 1.0, 1.5));
vC = color * f * ext * (1.0 + 0.06 * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 60.0));
gl_PointSize = clamp(s, 1.2, mx);
gl_Position = projectionMatrix * mv;
if (!(max(vC.r, max(vC.g, vC.b)) > 0.003)) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
`+b+`}`,fragmentShader:S+`
uniform float uOpacity; varying vec3 vC;
void main(){
vec2 d = gl_PointCoord - 0.5; float r2 = dot(d, d) * 4.0;
if (r2 > 1.0) discard;
float a = (exp(-r2 * 8.0) + 0.25 * exp(-r2 * 2.5)) * uOpacity;
gl_FragColor = vec4(vC * a, a);
`+x+`}`})}var j=Math.PI/180;function M(e,{ro:t=.92,ri:n=.12,pitch:r=14,w:i=1,width:a=.035,dust:o=1,th0:s=0,uneven:c=0}={}){let l=Math.log(t/n)/Math.tan(r*j);return Array.from({length:e},(r,u)=>{let d=s+u/e*Math.PI*2+(u%2?c:0);return{w:i*(u%2&&c?.8:1),width:a,dust:o,knots:[[d,t],[d+l,n]]}})}var N={mw:{seed:3,winding:-1,pitch:11,floc:.4,hii:1,arms:E(Math.PI*.62),bar:[Math.PI*.62+w,15500/T,3300/T,.35],dustR:[.16,.72],hz:.0145,rd:.165,dust:120,old:.34,young:1.5,hiiI:1.1,bulge:.13,bulgeA:[.042,.027,.042],barI:.2,barA:[.15,.03,.04],barAng:Math.PI*.62+w,halo:[.45,.4,.45,.0012]},m31:{sky:{inc:77,pa:38,near:308},seed:5,winding:-1,pitch:9,floc:.3,hii:.6,arms:M(2,{ro:.95,ri:.16,pitch:9,w:.55,width:.03,dust:110}),ring:[.46,.055,.75,.9],dustR:[.1,.8],hz:.014,rd:.24,dust:110,old:.32,young:1.3,hiiI:.5,bulge:.1,bulgeA:[.06,.042,.06],halo:[.35,.28,.35,.0015],youngC:[.5,.62,1]},m33:{sky:{inc:56,pa:203,near:293},seed:9,winding:-1,pitch:32,floc:.34,irr:.22,hii:2.6,arms:[...M(2,{ro:.72,ri:.05,pitch:27,w:.95,width:.075,dust:.7,uneven:.25}),...M(3,{ro:.8,ri:.3,pitch:31,w:.3,width:.07,dust:.3,th0:.9})],dustR:[.04,.55],hz:.018,rd:.26,dust:55,old:.2,young:1.3,hiiI:1.8,bulge:.015,bulgeA:[.025,.02,.025],oldC:[1,.84,.66]},m81:{sky:{inc:59,pa:330,near:60},seed:12,winding:-1,pitch:14,floc:.12,hii:.9,arms:M(2,{ro:.95,ri:.2,pitch:14,w:.95,width:.03,dust:80}),dustR:[.1,.7],hz:.014,rd:.22,dust:80,old:.36,young:1.5,hiiI:.7,bulge:.13,bulgeA:[.075,.055,.075],halo:[.3,.24,.3,.002]},m82:{sky:{inc:80,pa:65,near:335},seed:15,winding:-1,pitch:25,floc:.8,irr:.35,hii:1.5,arms:[],bar:[.2,.35,.08,.6],dustR:[.03,.55],hz:.03,rd:.24,dust:110,old:.22,young:.6,hiiI:1.2,bulge:.015,bulgeA:[.06,.05,.06],superwind:6,box:1.5,oldC:[1,.8,.62]},cena:{sky:{inc:78,pa:302,near:212},seed:18,winding:-1,pitch:12,floc:.5,hii:.7,arms:[],ring:[.27,.1,.45,1.6],dustR:[.05,.42],hz:.03,rd:.12,dust:150,old:0,young:.05,hiiI:.8,bulge:.75,bulgeA:[.12,.13,.12],halo:[.33,.38,.33,.05],bulgeC:[1,.76,.52],warp:[.045,1],box:1.9,jets:[.3,1,.15,1.6]},n253:{sky:{inc:78,pa:232,near:322},seed:21,winding:-1,pitch:18,floc:.75,hii:1.3,arms:M(2,{ro:.92,ri:.14,pitch:18,w:.8,width:.045,dust:140}),bar:[.4,.17,.04,.5],dustR:[.05,.75],hz:.018,rd:.25,dust:140,old:.26,young:.95,hiiI:1.1,bulge:.035,bulgeA:[.04,.03,.04]},m101:{sky:{inc:18,pa:39,near:129},seed:25,winding:-1,pitch:22,floc:.55,hii:1.8,arms:[...M(2,{ro:.95,ri:.06,pitch:21,w:.9,width:.028,dust:.9,uneven:.35}),...M(3,{ro:.98,ri:.24,pitch:25,w:.55,width:.03,dust:.5,th0:.8})],dustR:[.04,.6],hz:.012,rd:.25,dust:60,old:.24,young:1.7,hiiI:1.4,bulge:.045,bulgeA:[.03,.022,.03]},m51:{sky:{inc:22,pa:170,near:80},seed:28,winding:-1,pitch:21,floc:.22,hii:2,arms:M(2,{ro:.97,ri:.075,pitch:20,w:1.25,width:.036,dust:130,uneven:.12}),dustR:[.04,.75],hz:.012,rd:.27,dust:130,old:.3,young:1.7,hiiI:1.3,bulge:.08,bulgeA:[.04,.03,.04]},m104:{sky:{inc:84,pa:90,near:180},seed:31,winding:-1,pitch:6,floc:.05,hii:.05,arms:M(2,{ro:.9,ri:.3,pitch:5,w:.08,width:.03,dust:.3}),ring:[.72,.075,.12,2.2],dustR:[.35,.95],hz:.01,rd:.34,dust:230,old:.05,young:.06,hiiI:.05,bulge:.34,bulgeA:[.13,.1,.13],halo:[.36,.3,.36,.05],bulgeC:[1,.8,.58],box:2.4},lmc:{sky:{inc:34,pa:139,near:49},seed:34,winding:-1,pitch:26,floc:.3,irr:.42,hii:2.6,arms:M(1,{ro:.8,ri:.32,pitch:22,w:.75,width:.07,dust:.3}),bar:[.5,.36,.075,1.3],dustR:[.05,.5],hz:.022,rd:.33,dust:22,old:.24,young:.7,hiiI:2.6,bulge:0,barI:.06,barA:[.2,.045,.05],barAng:.5,oldC:[1,.86,.7]},smc:{sky:{inc:60,pa:55,near:145},seed:37,winding:-1,pitch:30,floc:.2,irr:.95,hii:.8,arms:[],bar:[0,.5,.16,.6],dustR:[.05,.4],hz:.03,rd:.3,dust:6,old:.2,young:.45,hiiI:1.1,bulge:0,barI:.02,barA:[.3,.09,.1],barAng:0,oldC:[1,.86,.72]},irr:{sky:{inc:50,pa:20,near:110},seed:40,winding:-1,pitch:30,floc:.2,irr:1,hii:1,arms:[],dustR:[.05,.4],hz:.03,rd:.32,dust:6,old:.18,young:.5,hiiI:1.4,bulge:0,barI:.012,barA:[.25,.09,.12],barAng:.4,oldC:[1,.86,.72]},ell:{sky:{inc:60,pa:170,near:80},seed:43,winding:-1,floc:0,hii:0,arms:[],hz:.02,rd:.2,dust:0,old:0,young:0,hiiI:0,bulge:.75,bulgeA:[.1,.08,.1],halo:[.32,.26,.32,.1],bulgeC:[1,.78,.56],box:1.4}};N.m87={...N.ell,seed:87,bulge:.55,bulgeA:[.07,.06,.07],halo:[.34,.28,.34,.05]};var P=new p,F=new d,I=null,L=!1,R=e=>new r(e,e,{depthBuffer:!1,generateMipmaps:!0,minFilter:i,magFilter:s});function z(n){I||(I={scene:new e,cam:new g,mesh:new u(new t(2,2))},I.mesh.frustumCulled=!1,I.scene.add(I.mesh)),I.mesh.material=n}var B=null,V=!1;function H(e){return B||(B=(async()=>{let t=R(4),n=e.getRenderTarget();z(D(N.mw)),e.setRenderTarget(t);let r=e.compileAsync(I.scene,I.cam);e.setRenderTarget(n),await r.catch(()=>{}),t.dispose(),V=!0})())}function U(e,t,n){let r=R(n);z(t);let i=e.getRenderTarget();return e.setRenderTarget(r),e.render(I.scene,I.cam),e.setRenderTarget(i),r.texture}var W=null,G=new h,K=new o;function q(t,i,a,o){W||(W={scene:new e,mesh:new u,rt:new r(4,4,{type:n,depthBuffer:!1})},W.mesh.frustumCulled=W.mesh.matrixAutoUpdate=W.scene.matrixWorldAutoUpdate=!1,W.scene.add(W.mesh));let s=t.getRenderTarget(),c=t.autoClear,l=t.getClearAlpha();s?G.set(s.width,s.height):t.getDrawingBufferSize(G),W.rt.setSize(Math.ceil(G.x/2),Math.ceil(G.y/2)),W.mesh.geometry=a.mesh.geometry,W.mesh.material=a.mat,W.mesh.matrixWorld.copy(a.mesh.matrixWorld),t.getClearColor(K),t.setClearColor(0,0),t.setRenderTarget(W.rt),t.autoClear=!0,t.render(W.scene,i),t.autoClear=c,t.setClearColor(K,l),t.setRenderTarget(s),o.uniforms.tHalf.value=W.rt.texture,o.uniforms.uRes.value.copy(G)}var J=class{constructor(e,t,{quality:n=`high`,mapSize:r,steps:i}={}){this.model=typeof e==`string`?N[e]:e,this.size=r||(n===`low`?512:1024),this.mat=k(this.model,{steps:i||(n===`low`?22:n===`medium`?30:40),mapSize:this.size}),this.mesh=new u(new f(2,this.model.box??1.1,2),this.mat),this.mesh.scale.setScalar(t),this.mesh.frustumCulled=!0,this.mesh.visible=!1,this.radius=t,this.now=!1,this.mat.uniforms.uDet=C,this.minPx=0}get paste(){if(this._paste)return this._paste;let e=this.mat;return this._paste=new c({uniforms:{tHalf:{value:null},uRes:{value:new h(1,1)}},transparent:!0,depthWrite:e.depthWrite,depthTest:e.depthTest,side:e.side,blending:e.blending,blendEquation:e.blendEquation,blendSrc:e.blendSrc,blendDst:e.blendDst,blendSrcAlpha:e.blendSrcAlpha,blendDstAlpha:e.blendDstAlpha,vertexShader:v+`void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+b+`}`,fragmentShader:S+`uniform sampler2D tHalf; uniform vec2 uRes; void main(){ gl_FragColor = texture2D(tHalf, gl_FragCoord.xy / uRes); if (gl_FragColor.a + gl_FragColor.r + gl_FragColor.g + gl_FragColor.b < 0.002) discard;`+x+`}`}),this.mesh.onBeforeRender=(e,t,n)=>this.mesh.material===this._paste&&q(e,n,this,this._paste),this._paste}get map(){return this.mat.uniforms.uMap.value}prepareMap(e){this.map||(this.mat.uniforms.uMap.value=U(e,D(this.model),this.size))}update(e,t){let n=this.mesh;n.updateWorldMatrix(!0,!1);let r=Math.max(e.position.distanceTo(F.setFromMatrixPosition(n.matrixWorld)),1e-6),i=2*Math.tan(e.fov*Math.PI/360)/window.innerHeight,o=2*this.radius/r/i;if(n.visible=o>this.minPx,!n.visible)return o;if(!this.map&&t){if(!this.now){if(H(t),L||!V)return n.visible=!1,o;L=!0,requestAnimationFrame(()=>L=!1)}this.prepareMap(t)}n.material=y.on&&o>window.innerHeight*.4?this.paste:this.mat,this.mat.uniforms.uCam.value.copy(e.position).applyMatrix4(P.copy(n.matrixWorld).invert()),this.mat.uniforms.uPix.value=i;let s=this.mat.uniforms.uCam.value,c=Math.hypot(s.x,s.z),l=Math.exp(-Math.max(Math.abs(s.y)-this.mat.uniforms.uHz.value,0)/(this.mat.uniforms.uHz.value*3))*(1-a.smoothstep(c,.8,1.1)),u=Math.exp(-Math.hypot(c,s.y*1.5)/.08);return this.mat.uniforms.uGain.value=1/(1+4*l+45*u),o}};function Y(e,t,{inc:n,pa:r,near:i}){let a=Math.PI/180,o=t.clone().addScaledVector(e,-t.dot(e)).normalize(),s=new d().crossVectors(o,e).normalize(),c=e=>o.clone().multiplyScalar(Math.cos(e*a)).addScaledVector(s,Math.sin(e*a)),u=e.clone().multiplyScalar(-Math.cos(n*a)).addScaledVector(c(i),-Math.sin(n*a)).normalize(),f=((i-r)%360+360)%360>180?u.clone().negate():u,m=c(r).addScaledVector(f,-c(r).dot(f)).normalize();return new l().setFromRotationMatrix(new p().makeBasis(m,f,new d().crossVectors(m,f)))}export{N as GALAXY_MODELS,J as GalaxyVolume,A as createGalaxyStarsMaterial,H as prepareBake,Y as skyOrientation};