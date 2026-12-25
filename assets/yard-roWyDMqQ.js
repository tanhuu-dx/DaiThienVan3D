import{Dt as e,Pn as t,U as n,c as r,ft as i,g as a,jn as o,kt as s,m as c,mt as l,nr as u,pt as d,s as f}from"./three.core-BJW1tNk1.js";import{c as p,l as m,n as h,r as g}from"./chunks-D9KyNNbz.js";import{c as _,d as v,i as y,l as b,n as x,o as S,r as C,s as w,t as T,u as E}from"./kit-DyC37UNX.js";var D=()=>({uO:{value:new u},uA:{value:new u(1,0,0)},uR:{value:new u(2.7,4.6,.2)},uG:{value:1}}),O=`
uniform vec3 uO, uA, uR; uniform float uG;
float sunSeen(float t){ t = clamp(t, 0.0, 1.0); float c = 1.0 - 2.0 * t; return (acos(c) - c * 2.0 * sqrt(max(t - t * t, 0.0))) / 3.14159265; }
vec3 umbra(float k){
vec3 c = mix(vec3(0.060, 0.0085, 0.003), vec3(0.32, 0.074, 0.022), smoothstep(0.0, 0.95, k));
return c + vec3(0.02, 0.10, 0.13) * smoothstep(0.84, 1.0, k);
}
vec3 eclAt(float r){ return umbra(min(r / uR.x, 1.0)) * uR.z * (1.0 - smoothstep(uR.x, uR.x * 1.12, r)) + vec3(sunSeen((r - uR.x) / (uR.y - uR.x))) * uG; }
vec3 eclLight(vec3 n){ vec3 q = uO + n; return eclAt(length(q - uA * dot(q, uA))); }
`,k=e=>{e=Math.min(1,Math.max(0,e));let t=1-2*e;return(Math.acos(t)-t*2*Math.sqrt(Math.max(e-e*e,0)))/Math.PI},A=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function j(e,t,n){let r=Math.min(e/t,1),i=A(0,.95,r),a=1-A(t,t*1.12,e),o=A(.84,1,r);return{sun:k((e-t)/(n-t)),red:[.06+.26*i+.02*o,.0085+.0655*i+.1*o,.003+.019*i+.13*o].map(e=>e*a)}}function M(e,t,n){let r=0,i=0,a=[0,0,0];for(let o=0;o<6;o++)for(let s=0;s<12;s++){let c=Math.sqrt((o+.5)/6),l=s/12*Math.PI*2,u=j(Math.hypot(e+c*Math.cos(l),c*Math.sin(l)),t,n);r+=u.sun,a.forEach((e,t)=>a[t]+=u.red[t]),i++}return{sun:r/i,red:a.map(e=>e/i)}}var N=e=>.1+.5*A(.55,.95,e)+1.5*A(.93,1.06,e),P=(e,t,n)=>new u(e,t,n),F=`
uniform mat4 uInvProj; uniform mat3 uCamRot; varying vec3 vDir;
void main(){ vec4 v = uInvProj * vec4(position.xy, 0.0, 1.0); vDir = uCamRot * (v.xyz / v.w); gl_Position = vec4(position.xy, 0.0, 1.0); }`,I=(t,n=-20)=>{let r=new l(new e(2,2),t);return r.frustumCulled=!1,r.renderOrder=n,r},L=`
float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++){ s += a * vn(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }

uniform float uTime, uCloud; uniform vec3 uShine, uMoonD;
float ridge(float az){ return 0.030 + 0.075 * fbm(vec2(az * 2.6 + 4.0, 1.0)) * smoothstep(0.15, 0.75, vn(vec2(az * 0.9 + 1.0, 4.0))); }
float trees(float az){ return 0.012 + 0.030 * sq(vn(vec2(az * 14.0, 2.0))) + 0.014 * vn(vec2(az * 70.0, 5.0)) + 0.006 * vn(vec2(az * 260.0, 8.0)); }
float cloud(vec3 d){ if (d.y < 0.02) return 0.0; vec2 p = d.xz / (d.y + 0.16) * 1.5 + vec2(uTime * 0.006, uTime * 0.002); float f = fbm(p + 0.7 * vec2(vn(p * 2.0), vn(p * 2.0 + 9.0))); return smoothstep(0.50, 0.85, f) * uCloud * smoothstep(0.02, 0.2, d.y); }
`,R=class{constructor(e,u,y){let b=this.u={..._(),...u};this.group=new n;let x=this.sky={uInvProj:{value:new d},uCamRot:{value:new i},uShine:{value:new a},uMoonD:{value:P(0,1,0)},uCloud:{value:.8},uTime:b.uTime,uDark:{value:0},uSkyMap:{value:e.sky()},uSkyRot:{value:new i},uTwi:{value:0},uWide:{value:1},uDusk:{value:0},uSunD:{value:P(0,0,1)}};this.quad=I(new o({uniforms:x,depthTest:!1,depthWrite:!1,vertexShader:F,fragmentShader:g.replace(`#include <logdepthbuf_pars_fragment>`,``)+L+`
varying vec3 vDir; uniform float uDark, uTwi, uWide, uDusk; uniform vec3 uSunD; uniform samplerCube uSkyMap; uniform mat3 uSkyRot;
void main(){
vec3 d = normalize(vDir); float y = max(d.y, 0.0), mu = max(dot(d, uMoonD), 0.0), az = atan(d.x, -d.z + 1e-6);
float L = dot(uShine, vec3(0.3, 0.5, 0.2));
vec3 c = mix(vec3(0.0105, 0.0150, 0.0250), vec3(0.0022, 0.0038, 0.0088), pow(y, 0.55));
c += uShine * mix(vec3(0.020, 0.038, 0.074), vec3(0.008, 0.018, 0.044), pow(y, 0.5)) * (0.75 + 0.5 * mu * mu);
c += uShine * (0.0011 / (1.0006 - mu) + 0.05 * pow(mu, 24.0)) * vec3(0.55, 0.68, 0.95) * 0.22 * uWide;
c += uTwi * vec3(0.16, 0.07, 0.035) * exp(-y * 7.0) * (0.55 + 0.45 * d.z);
vec3 s = uSkyRot * d;
c += textureCube(uSkyMap, s * vec3(-1.0, 1.0, 1.0)).rgb * uDark * 1.25 * (1.0 - exp(-y * 5.0)) * uWide * uWide;
float w = sq(0.5 + 0.5 * dot(normalize(vec2(d.x, d.z) + 1e-5), normalize(uSunD.xz)));
vec3 dusk = uDusk * (mix(vec3(0.075, 0.125, 0.22), vec3(0.014, 0.034, 0.105), pow(y, 0.45)) + w * (vec3(0.62, 0.24, 0.07) * exp(-y * 9.0) + vec3(0.20, 0.11, 0.10) * exp(-y * 3.2)));
c += dusk;
float k = cloud(d);
c = mix(c, uDusk * w * vec3(0.30, 0.14, 0.10) + uDusk * vec3(0.03, 0.04, 0.07) + vec3(0.0055, 0.0075, 0.0125) + uShine * vec3(0.10, 0.125, 0.17) * (0.30 + 1.5 * pow(mu, 18.0)), k * 0.75);
float r = ridge(az), t = trees(az);
vec3 hz = vec3(0.0085, 0.0125, 0.021) + uShine * vec3(0.024, 0.040, 0.066) + uDusk * vec3(0.05, 0.07, 0.12);
c = mix(c, hz * 0.62, smoothstep(r + 0.0015, r - 0.0015, d.y));
c = mix(c, hz * 0.20, smoothstep(t + 0.001, t - 0.001, d.y));
float cell = floor(az * 46.0), hh = h2(vec2(cell, 3.0));
if (hh > 0.80){ vec2 q = vec2(az - (cell + 0.5) / 46.0, d.y - 0.0045 - 0.004 * h2(vec2(cell, 8.0))); c += vec3(1.0, 0.55, 0.2) * 2.6e-6 / (dot(q, q) + 2.5e-6) * hh; }
gl_FragColor = vec4(c * mix(0.16, 1.0, uWide), 1.0);
}`})),this.group.add(this.quad);let S=this.mu={...u,uMap:{value:e.tex(`moon.webp`)},uExt:{value:new a(1,1,1)},uGain:{value:1.6},uTime:b.uTime,uCloud:x.uCloud,uShine:x.uShine,uMoonD:x.uMoonD,uWide:x.uWide};this.moon=new l(new t(1,128,80),new o({uniforms:S,vertexShader:p+`varying vec2 vUv; varying vec3 vN, vW; void main(){ vUv = uv; vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;`+m+`}`,fragmentShader:g+O+L+`
varying vec2 vUv; varying vec3 vN, vW; uniform sampler2D uMap; uniform vec3 uExt; uniform float uGain, uWide;
void main(){
vec3 d = normalize(vW - cameraPosition); float az = atan(d.x, -d.z + 1e-6);
if (d.y < max(ridge(az), trees(az))) discard;
vec3 n = normalize(vN); float nv = max(dot(n, -d), 0.0);
vec3 a = texture2D(uMap, vUv).rgb; float g = dot(a, vec3(0.3, 0.59, 0.11));
a = mix(vec3(g) * vec3(1.04, 1.0, 0.94), a, 0.45); a = pow(a, vec3(1.35)) * 1.35;
vec3 c = a * eclLight(n) * uGain * (0.72 + 0.28 * nv) * uExt;
c *= 1.0 - 0.8 * cloud(d);
gl_FragColor = vec4(c + uShine * vec3(0.012, 0.022, 0.045) * mix(0.16, 1.0, uWide), 1.0);
`+h+`}`})),this.moon.renderOrder=-5,this.group.add(this.moon);let w=new c(700,96).rotateX(-Math.PI/2);this.ground=new l(w,new o({uniforms:{...b,uShine:x.uShine,uMoonD:x.uMoonD,uCloud:x.uCloud},vertexShader:p+`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+m+`}`,fragmentShader:g+C+L+`
varying vec3 vP; uniform vec3 uEye;
void main(){
vec2 g = vP.xz; float D = distance(uEye, vP), k = 1.0 / (1.0 + D * 0.07); vec3 V = normalize(uEye - vP), N = vec3(0, 1, 0), alb;
float edge = 0.35 * (vn(g * 0.8) - 0.5);
float yard = smoothstep(0.12, -0.12, max(abs(g.x) - 6.2, max(-g.y - 11.0, g.y - 9.0)));
float water = smoothstep(-0.10, 0.10, -g.y - 15.5 + edge * 4.0 - 0.6 * sin(g.x * 0.23));
vec2 f = abs(fract(vec2(g.x / 26.0 + 0.32, (-g.y - 15.0) / 17.0)) - 0.5); float bund = smoothstep(0.482, 0.488, max(f.x, f.y * 0.99)) * step(20.0, -g.y);
water *= 1.0 - bund;
float n = fbm(g * 1.7), m = vn(g * 23.0);
alb = mix(vec3(0.050, 0.075, 0.030), vec3(0.085, 0.100, 0.045), n) * (0.7 + 0.6 * m * k);
vec2 b = vec2(g.x / 0.44 + 0.5 * step(0.5, fract(g.y / 0.44)), g.y / 0.22), q = abs(fract(b) - 0.5);
float mort = smoothstep(0.455, 0.49, max(q.x + 0.018, q.y)) * k;
vec3 tile = mix(vec3(0.27, 0.125, 0.080), vec3(0.36, 0.175, 0.110), h2(floor(b))) * (0.75 + 0.4 * n) * (1.0 - 0.55 * mort);
alb = mix(alb, tile, yard);
vec3 c = alb * (uLight * max(uDir.y, 0.0) * shade(vP + N * 0.03) * 1.25 + uAmb + lampAt(vP, N));
if (water > 0.0){
float e = 0.35 / (1.0 + D * 0.01);
vec2 w = g * 0.9 + vec2(uTime * 0.22, uTime * 0.13);
vec2 r = vec2(vn(w * 2.2 + vec2(e, 0)) - vn(w * 2.2 - vec2(e, 0)), vn(w * 2.2 + vec2(0, e)) - vn(w * 2.2 - vec2(0, e))) * 0.055 + vec2(vn(w * 0.5) - 0.5, vn(w * 0.5 + 5.0) - 0.5) * 0.02;
vec3 rn = normalize(vec3(r.x, 1.0, r.y)), rd = reflect(-V, rn); rd.y = abs(rd.y) + 0.003; rd = normalize(rd);
float mu = max(dot(rd, uMoonD), 0.0), fr = 0.03 + 0.97 * pow(1.0 - max(dot(V, rn), 0.0), 5.0), az = atan(rd.x, -rd.z + 1e-6);
vec3 s = mix(vec3(0.0105, 0.0150, 0.0250), vec3(0.0022, 0.0038, 0.0088), pow(rd.y, 0.55)) + uShine * mix(vec3(0.020, 0.038, 0.074), vec3(0.008, 0.018, 0.044), pow(rd.y, 0.5));
s = mix(s, vec3(0.002, 0.003, 0.005) + uShine * vec3(0.006, 0.010, 0.016), smoothstep(ridge(az) + 0.02, ridge(az) - 0.02, rd.y));
s += uShine * (pow(mu, 1500.0) * 26.0 + pow(mu, 90.0) * 0.35 + pow(mu, 9000.0) * 60.0);
vec3 wc = vec3(0.0015, 0.0024, 0.0030) * (1.0 + 6.0 * uShine) + s * max(fr, 0.09);
vec2 rp = g / vec2(0.42, 0.55); vec2 rc = fract(rp) - 0.5; float sp = smoothstep(0.22, 0.05, length(rc + 0.22 * (vec2(h2(floor(rp)), h2(floor(rp) + 7.0)) - 0.5))) * smoothstep(60.0, 18.0, D) * step(20.5, -g.y);
wc = mix(wc, vec3(0.03, 0.06, 0.018) * (uLight * 0.8 + uAmb * 1.4), sp * 0.8);
c = mix(c, wc, water);
}
vec3 hz = (vec3(0.0085, 0.0125, 0.021) + uShine * vec3(0.024, 0.040, 0.066)) * 0.3;
c = mix(hz, c, exp(-D / 260.0));
gl_FragColor = vec4(c, 1.0);
`+h+`}`})),this.group.add(this.ground),this.props=new l(B(),E(b)),this.props.frustumCulled=!1,this.group.add(this.props),this.shadow=new T(b,y===`low`?768:1536).add(this.props.geometry),b.uLampP.value.set(5.1,2.55,-5.2);let D=new Float32Array(138),k=new Float32Array(46),A=v(77);for(let e=0;e<46;e++)D.set([(A()-.5)*26,.3+A()*1.7,-11-A()*9],e*3),k[e]=A()*50;let j=new r;j.setAttribute(`position`,new f(D,3)),j.setAttribute(`aS`,new f(k,1)),this.flies=new s(j,new o({uniforms:{uTime:b.uTime,uPx:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:p+`attribute float aS; uniform float uTime, uPx; varying float vK; void main(){ float t = uTime * 0.35 + aS; vec3 p = position + vec3(sin(t * 1.3) * 0.9, sin(t * 2.1) * 0.35, cos(t) * 0.8);
vK = pow(max(sin(uTime * (1.1 + fract(aS) * 0.7) + aS * 7.0), 0.0), 5.0); vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(uPx * 0.075 / -mv.z, 2.0, 40.0);`+m+`}`,fragmentShader:g+`varying float vK; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vec3(0.62, 1.0, 0.22) * vK * (exp(-r * r * 14.0) * 2.2 + exp(-r * r * 3.5) * 0.22) * step(r, 1.0), 1.0);`+h+`}`})),this.flies.frustumCulled=!1,this.group.add(this.flies)}light(e,t){let n=this.u,r=e.sun,i=[.62,.8,1.12],a=Math.max(0,Math.min(1,(t.y+.01)/.12));n.uDir.value.copy(t);let o=r**.55,s=e.red,c=Math.max(0,1-o)*.8;this.sky.uShine.value.setRGB(i[0]*o+s[0]*c*1.4,i[1]*o+s[1]*c*1.4,i[2]*o+s[2]*c*1.4).multiplyScalar(.25+.75*a),n.uLight.value.copy(this.sky.uShine.value).multiplyScalar(.78*a),n.uAmb.value.setRGB(.1+.024*o+s[0]*c*.25,.112+.054*o,.165+.09*o),n.uLampC.value.setRGB(2.6,1.25,.42).multiplyScalar(.62),this.sky.uDark.value=(1-o)**1.5}};function z(e){let t=`#c9b48a`,n=`#5a3b26`,r=[`#8a3f2a`,`#7a3524`,`#944a31`],i=new x;i.box(P(0,.15,0),5.6,.3,9.6,`#8d8478`).box(P(.6,1.55,0),3.4,2.6,8.6,t);for(let e of[-4.1,-1.4,1.4,4.1])i.limb(P(-2.3,.3,e),P(-2.3,2.75,e),.09,.09,n);i.box(P(-2.3,2.75,0),.14,.16,8.8,n);for(let e of[-2.75,0,2.75]){i.box(P(-1.12,1.3,e),.06,2,1.5,n);let t=e===0?11:5.5;for(let n of[-.34,.34])i.box(P(-1.17,1.35,e+n),.05,1.7,.56,`#ffb45c`,{emit:t});for(let t of[-.34,.34])for(let r of[.95,1.4,1.85])i.box(P(-1.2,r,e+t),.04,.04,.58,n)}for(let t of[-1,1])for(let n=0;n<13;n++){let a=(n+.5)/13;for(let n=0;n<21;n++)i.box(P(t*(3.2-3.2*a),2.72+2.05*a,-4.9+n*.49),.35,.05,.44,r[Math.floor(e()*3)],{rz:-t*.57})}i.box(P(0,4.86,0),.24,.2,10.2,`#6b3324`);for(let e of[-4.28,4.28])i.tris([P(-3,2.72,e),P(3,2.72,e),P(0,4.72,e)],t);return i.limb(P(-2.6,2.7,.2),P(-2.6,2.5,.2),.008,.008,`#222`,{cap:!1}).ball(P(-2.6,2.44,.2),.07,`#ffd08a`,{emit:30}),i}function B(){let e=new x,t=v(5);e.put(z(t),P(8.6,0,-5.4)),e.put(w(9.4,1.7,11),P(-6.6,0,-10.6),.35).put(w(7.6,-1.3,23),P(-9.4,0,-13.6),-.5).put(w(8.4,1.2,31),P(9.6,0,-17.2),2.2);for(let[t,n,r,i]of[[4.6,-12.8,7.8,3],[6.3,-13.5,8.8,9],[2.9,-13.6,7,15]])e.put(y(r,i),P(t,0,n),i);e.put(S(41),P(-8,0,-6.4)).put(S(47),P(-7.4,0,-8.6),1.2);for(let n=0;n<300;n++){let r=-13+t()*9+(n%2?14:0),i=.08+t()*.62;e.ball(P(r,i,-12.6-t()*.7),.1+t()*.1,t()>.93?`#b83a34`:[`#2f4f2a`,`#3b6233`,`#284424`][n%3],{n:5,sway:.15})}let n=P(-1.25,0,-4.6);for(let t=0;t<17;t++)e.box(P(n.x-1+t*.125,.43,n.z),.1,.03,1.05,t%2?`#b08d4e`:`#a07f44`);for(let[t,r]of[[-.95,-.45],[.95,-.45],[-.95,.45],[.95,.45]])e.limb(P(n.x+t,0,n.z+r),P(n.x+t,.42,n.z+r),.04,.04,`#8f7038`);for(let t of[-.48,.48])e.limb(P(n.x-1.05,.38,n.z+t),P(n.x+1.05,.38,n.z+t),.035,.035,`#8f7038`);e.ball(P(n.x+.02,.52,n.z+.22),.075,`#3d6a78`).limb(P(n.x+.08,.52,n.z+.22),P(n.x+.17,.57,n.z+.2),.018,.012,`#3d6a78`),e.put(b({h:1.56,sit:!0,up:.55,shirt:`#9b5a72`,pants:`#262630`,hair:`long`,hug:1}),P(n.x-.62,.44,n.z-.2),.05),e.put(b({h:1,sit:!0,up:.6,shirt:`#d8b23c`,pants:`#3c4a6a`}),P(n.x-.12,.44,n.z-.24),-.05),e.put(b({h:1.7,sit:!0,up:.5,shirt:`#6f8fae`,pants:`#2c2f38`}),P(n.x+.55,.44,n.z-.18),-.1),e.put(b({h:1.32,up:.5,shirt:`#e6e2d6`,pants:`#31406a`,hair:`long`,point:P(.12,.72,-.68).normalize()}),P(.85,0,-6.3),.08),e.put(b({h:1.18,up:.4,shirt:`#c2573f`,pants:`#3a3a3a`}),P(2.45,0,-6.2),.55);let r=P(2.05,1.12,-6.9),i=P(0,.62,-.78);for(let t=0;t<3;t++)e.limb(r.clone().add(P(0,-.08,0)),P(r.x+Math.cos(t*2.094+.5)*.48,0,r.z+Math.sin(t*2.094+.5)*.48),.022,.016,`#4a4a4a`,{n:6});e.limb(r.clone().addScaledVector(i,-.38),r.clone().addScaledVector(i,.5),.05,.06,`#d9dde2`).limb(r.clone().addScaledVector(i,.5),r.clone().addScaledVector(i,.62),.07,.07,`#23262c`).limb(r.clone().addScaledVector(i,-.38),r.clone().addScaledVector(i,-.48),.026,.026,`#23262c`);let a=P(-2.95,0,-5.3),o=`#a9763c`;e.limb(a.clone().add(P(0,.15,.26)),a.clone().add(P(.02,.16,-.2)),.12,.115,o).limb(a.clone().add(P(.02,.22,-.24)),a.clone().add(P(.03,.36,-.34)),.075,.07,o).ball(a.clone().add(P(.03,.41,-.37)),.085,o).limb(a.clone().add(P(.03,.4,-.42)),a.clone().add(P(.04,.39,-.53)),.045,.03,o);for(let t of[-.05,.05])e.limb(a.clone().add(P(.03+t,.46,-.35)),a.clone().add(P(.03+t*1.5,.53,-.35)),.028,.008,`#8a5c2c`).limb(a.clone().add(P(t*1.6,.06,-.2)),a.clone().add(P(t*1.8,.035,-.46)),.035,.03,o);e.limb(a.clone().add(P(0,.14,.34)),a.clone().add(P(.22,.05,.42)),.035,.015,o);for(let[t,n,r]of[[5.55,-9.2,1],[5.5,-8.3,.8]])e.ball(P(t,.42*r,n),.4*r,`#6d4630`,{s:[1,1.05,1],n:14}).limb(P(t,.8*r,n),P(t,.86*r,n),.24*r,.26*r,`#5b3a28`,{cap:!1,n:14});return e.build()}export{I as a,j as c,z as i,M as l,L as n,O as o,R as r,D as s,F as t,N as u};