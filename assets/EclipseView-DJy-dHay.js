import{At as e,Fn as t,Mn as n,O as r,Ot as i,Sn as a,T as o,V as s,W as c,Wn as l,ar as u,bn as d,c as f,ht as p,ir as m,jn as h,m as g,mt as _,pt as v,rr as y,s as b,v as x}from"./three.core-DEqBeNVe.js";import{c as S,l as C,n as w,r as T}from"./chunks-D9KyNNbz.js";import{h as ee,n as te}from"./common-D-UEzRo8.js";import{f as E}from"./astro--tPh60Oy.js";import{r as D}from"./bodies-DRhVsKrX.js";import{F as O}from"./index-uXGQtYv7.js";import{a as k,i as A,l as ne,n as re,o as ie,t as j}from"./eclipse-DzY-TfHD.js";import{c as ae,i as oe,r as se,t as M}from"./eclipses-DKF3xPYj.js";import{c as ce,d as le,l as N,n as P,r as ue,s as F,t as de,u as I}from"./kit-XU4wLYpB.js";var L=(e,t,n)=>new m(e,t,n),R=9,z=L(-5,0,8),B=`
uniform vec3 uLs, uLx, uLy; uniform vec2 uSepN; uniform float uK, uRs;
float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float hole(vec2 q, float L, float soft){
vec2 p = -vec2(dot(q, uLx.xz), dot(q, uLy.xz)) / (L * uRs);
return (1.0 - smoothstep(1.0 - soft, 1.0 + soft, length(p))) * smoothstep(uK - soft, uK + soft, length(p - uSepN));
}
float dapple(vec3 p){
float L = ${R.toFixed(1)} / uLs.y, s = 0.0; vec2 g = p.xz - uLs.xz / uLs.y * p.y;
for (int k = 0; k < 2; k++){
float fk = float(k), c = 0.19 + 0.07 * fk; vec2 u = g / vec2(c, c / max(uLs.y, 0.5)) + fk * 7.3, b = floor(u);
for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++){
vec2 id = b + vec2(float(i), float(j)); float r = hh(id + fk * 31.0), clump = hh(floor(id / 3.0) + 5.0 + fk);
if (r < 0.30 + 0.45 * clump) continue;
vec2 o = vec2(hh(id + 11.0), hh(id + 23.0));
s += hole((u - id - 0.15 - 0.7 * o) * vec2(c, c / max(uLs.y, 0.5)), L, 0.10 + 0.22 * hh(id + 3.0)) * (0.35 + 0.65 * hh(id + 17.0));
}
}
return min(s, 1.6);
}`,fe=class{constructor(e){let t=this.u=ce();this.d={uLs:{value:L(0,1,0)},uLx:{value:L(1,0,0)},uLy:{value:L(0,0,1)},uSepN:{value:new y(9,0)},uK:{value:1},uRs:{value:.00465},uShade:{value:new u(0,0,1,1)},uKid:{value:new y},uDesert:{value:0}},this.group=new c,this.sand=new p(new g(70,96).rotateX(-Math.PI/2),new n({uniforms:{...t,...this.d},transparent:!0,vertexShader:S+`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+C+`}`,fragmentShader:T+ue+B+`
varying vec3 vP; uniform vec3 uEye; uniform vec4 uShade; uniform vec2 uKid; uniform float uDesert, uTime;
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++){ s += a * vn(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
void main(){
vec2 g = vP.xz; float D = distance(uEye, vP), k = 1.0 / (1.0 + D * 0.12);
float sh = -10.5 + 0.9 * sin(g.x * 0.16) + 0.5 * sin(g.x * 0.41 + 1.0), sw = 0.55 * sin(uTime * 0.55 + 0.5 * sin(g.x * 0.13)) + 0.18 * vn(vec2(g.x * 1.3, uTime * 0.3));
float land = uDesert > 0.5 ? smoothstep(62.0, 30.0, length(g)) : smoothstep(-0.25, 0.25, g.y - sh - sw), wet = uDesert > 0.5 ? 0.0 : smoothstep(2.2, 0.2, g.y - sh);
float foam = uDesert > 0.5 ? 0.0 : exp(-sq((g.y - sh - sw) / 0.16)) * (0.45 + 0.55 * vn(g * 7.0)) + 0.35 * exp(-sq((g.y - sh - sw + 0.9) / 0.35)) * vn(g * vec2(2.0, 6.0) + uTime * 0.2);
float n = fbm(g * 0.9), m = vn(g * 38.0), e = 0.05;
vec3 N = normalize(vec3((vn(g * 3.1 + vec2(e, 0)) - vn(g * 3.1 - vec2(e, 0))) * -1.4 * k, 1.0, (vn(g * 3.1 + vec2(0, e)) - vn(g * 3.1 - vec2(0, e))) * -1.4 * k));
vec3 alb = mix(vec3(0.44, 0.35, 0.25), vec3(0.60, 0.50, 0.37), n) * (0.86 + 0.28 * m * k);
alb *= mix(1.0, 0.52, wet);
vec2 q = g - uKid - vec2(0.12, 0.05); q = vec2(q.x * 0.995 - q.y * 0.1, q.x * 0.1 + q.y * 0.995);
float cloth = smoothstep(0.012, -0.012, max(abs(q.x) - 1.15, abs(q.y) - 0.85)); alb = mix(alb, vec3(0.80, 0.79, 0.75) * (0.93 + 0.09 * vn(q * 5.0)), cloth);
vec2 s = (g - uShade.xy) / uShade.zw; float edge = length(s) + 0.42 * (fbm(g * 1.1) - 0.5) + 0.12 * (vn(g * 6.0) - 0.5), in1 = smoothstep(1.02, 0.86, edge);
float sun = in1 > 0.0 ? mix(shade(vP + vec3(0, 0.02, 0)), dapple(vP), in1) : shade(vP + vec3(0, 0.02, 0));
float ao = 1.0 - 0.45 * exp(-dot(g - uKid - vec2(0.85, -0.55), g - uKid - vec2(0.85, -0.55)) * 7.0);
vec3 c = alb * (uLight * max(dot(N, uDir), 0.0) * sun + uAmb * mix(1.0, 0.62, in1) * ao);
c = mix(c, (uLight * 0.7 + uAmb) * 0.85, clamp(foam, 0.0, 1.0) * 0.8);
gl_FragColor = vec4(c, max(land, clamp(foam, 0.0, 1.0)));
`+w+`}`})),this.sand.renderOrder=-4;let r=I(t,{uBack:{value:.45}});this.mesh=e=>{let t=new p(e,r);return t.frustumCulled=!1,this.group.add(t),t},this.trees=this.mesh(pe()),this.boat=this.mesh(me()),this.watch=this.mesh(V(!1)),this.awe=this.mesh(V(!0)),this.shadow=new de(t,e===`low`?1024:2048).add(this.trees.geometry).add(this.boat.geometry).add(this.watch.geometry).add(this.awe.geometry);let i=I(t,{...this.d,uBack:{value:.1}});i.fragmentShader=i.fragmentShader.replace(`varying vec3 vC`,B+`varying vec3 vC`).replace(`shade(vP + N * 0.03)`,`dapple(vP)`).replace(`vec3 c = vC * vC * l`,`vec3 c = vC * vC * l * 0.9`),this.kids=new p(he(),i),this.kids.frustumCulled=!1,this.group.add(this.sand,this.kids)}place(e){let t=Math.max(e.y,.35),n=Math.hypot(e.x,e.z),r=Math.sqrt(1-t*t)/Math.max(n,.001)/t,i=L(z.x+.6-e.x*r*R,0,z.z-e.z*r*R);this.d.uShade.value.set(i.x,i.z,4.6,4.6/Math.sqrt(t)),this.d.uKid.value.set(i.x+.2,i.z+.2),this.kids.position.set(0,0,0),this.at=i;let a=this.kids.geometry,o=this.o||L(0,0,0),s=L(i.x+.2,0,i.z+.2);a.translate(s.x-o.x,0,s.z-o.z),this.o=s}total(e){this.awe.visible=e,this.watch.visible=!e,this.shadow.scene.children[2].visible=!e,this.shadow.scene.children[3].visible=e}desert(e){this.d.uDesert.value=+!!e,this.boat.visible=!e,this.shadow.scene.children[1].visible=!e}};function pe(){let e=new P,t=le(19);e.put(F(8.2,2,7),L(-6.4,0,-4.8),.15).put(F(6.8,1.5,13),L(-8.6,0,-7.4),-.35).put(F(7.6,-1.8,29),L(8.4,0,-6.2),.2).put(F(9,-1.2,37),L(11.2,0,-3),-.6);let n=`#6e5c4a`,r=z,i=r.clone();for(let t=1;t<=6;t++){let a=L(r.x+.1*t,t*1.35,r.z-.05*t);e.limb(i,a,.36-.035*t,.33-.035*t,n,{n:12}),i=a}for(let i=0;i<3;i++)for(let a=0;a<9;a++){let o=a*.698+i*.4,s=4.3-i*.9,c=L(r.x+.5,6.4+i*1.15,r.z-.2),l=c.clone().add(L(Math.cos(o)*s,.7,Math.sin(o)*s));e.limb(c,l,.09,.03,n,{cap:!1,n:5});let u=[];for(let e=0;e<62;e++){let e=.28+.78*t(),n=c.clone().lerp(l,e).add(L((t()-.5)*1.7,(t()-.35)*.7,(t()-.5)*1.7)),r=t()*6.28,i=L(Math.cos(r),.25*(t()-.5),Math.sin(r)).multiplyScalar(.17),a=L(-Math.sin(r),0,Math.cos(r)).multiplyScalar(.1),o=n.clone().sub(i),s=n.clone().add(i),d=n.clone().add(a),f=n.clone().sub(a);u.push(o,d,s,o,s,f)}e.tris(u,[`#4c7d35`,`#5d8f3c`,`#3f6e30`][(a+i)%3],{sway:.4})}return e.build()}function me(){let e=new P,n=(n,r)=>{let i=new P,a=new t(1,26,8,0,6.2832,Math.PI*.5,Math.PI*.36).scale(1.05,.62,1.05);i.add(a,`#7a5a34`,{at:L(0,.6,0)}).add(a.clone().scale(.93,.93,.93),`#a1814f`,{at:L(0,.6,0)}).add(new l(1.03,.055,7,30).rotateX(Math.PI/2),`#b89a62`,{at:L(0,.6,0)}),i.limb(L(-.7,.62,.2),L(1.3,.8,-.5),.025,.025,`#8d6f45`,{n:6}).box(L(1.42,.81,-.54),.36,.03,.16,`#8d6f45`,{ry:.35}),e.put(i,n,r)};n(L(4.7,0,-5.6),.4),n(L(6.6,0,-6.8),2.2);let r=e=>.95*Math.sin(Math.PI*Math.min(.985,.1+e*.9))**.55,i=e=>1.05+.75*(Math.abs(e-.42)*1.7)**2.6,a=(e,t,n)=>L((e-.5)*6.2,n,t),o=new P;for(let e of[-1,1])for(let t=0;t<16;t++){let n=t/16,s=(t+1)/16,c=[[.12,.05,`#2c4f78`],[.7,.45,`#2f6ea0`],[1,1,`#d9d4c6`]],l=[a(n,0,0),a(s,0,0)];for(let[t,u,d]of c){let c=[a(n,e*r(n)*t,i(n)*u),a(s,e*r(s)*t,i(s)*u)];o.tris([l[0],c[0],c[1],l[0],c[1],l[1]],d),l=c}o.limb(a(n,e*r(n),i(n)),a(s,e*r(s),i(s)),.045,.045,`#a83a2c`,{cap:!1,n:5})}for(let e of[-1,1])o.ball(a(.9,e*r(.9)*.84,i(.9)*.72),.12,`#f1efe6`,{s:[1,.7,.3]}).ball(a(.905,e*r(.905)*.88,i(.905)*.72),.06,`#121212`,{s:[1,1,.3]});return o.box(L(0,.75,0),1.6,.05,1.7,`#8d6f45`).limb(L(-.6,.7,0),L(-.6,3.1,0),.05,.035,`#8d6f45`),o.tris([L(-.6,3.05,0),L(-.6,2.6,0),L(-1.35,2.82,.08)],`#d2392c`,{sway:1}),e.put(o,L(-4.7,0,-8.2),.35),e.build()}function V(e){let t=new P,n=(n,r,i,a=0)=>t.put(N({up:.95,glass:!e,...n}),L(r,0,i),a);n({h:1.7,shirt:`#e9e5da`,pants:`#3c4658`,...e?{hug:1}:{}},-1.75,-4.7,.08),n({h:1.57,shirt:`#c8544a`,pants:`#2a2c36`,hair:`long`},-1.12,-4.75,-.05),n({h:1.16,shirt:`#e6b83a`,pants:`#35507a`,point:e?L(.05,.85,-.5).normalize():null},-.55,-5.25,0),n({h:1.3,shirt:`#4e8fae`,pants:`#e0d9c8`,hair:`long`,point:e?L(-.1,.84,-.52).normalize():null},1.1,-5.6,.05),n({h:1.63,shirt:`#6a5a8e`,pants:`#23252c`,hat:!0,up:.6},2.35,-6.5,.15),n({h:1.68,shirt:`#7c8f5a`,pants:`#2c2f38`},3,-6.3,-.1),n({h:1.72,shirt:`#ddd7ca`,pants:`#4a5160`},-3.6,-6.9,.1);let r=L(1.95,1.2,-4.9),i=L(0,.8,-.6);for(let e=0;e<3;e++)t.limb(r,L(r.x+Math.cos(e*2.094+.5)*.45,0,r.z+Math.sin(e*2.094+.5)*.45),.02,.014,`#3a3a3e`,{n:6});return t.box(r.clone().add(L(0,.07,0)),.17,.12,.1,`#1d1f24`,{rx:.9}).limb(r.clone().add(L(0,.08,0)),r.clone().add(L(0,.08,0)).addScaledVector(i,.32),.05,.06,`#2a2c31`),t.build()}function he(){let e=new P;return e.put(N({h:1.18,sit:!0,up:-.55,shirt:`#e3dccb`,pants:`#3a5a86`,point:L(-.55,-.55,-.3).normalize()}),L(1.35,.42,-.35),1.25).ball(L(1.38,.17,-.35),.24,`#8a7f70`,{s:[1.1,.75,1]}),e.put(N({h:1.05,sit:!0,up:-.5,shirt:`#d9675a`,pants:`#40404a`,hair:`long`}),L(-.15,.4,-1.42),Math.PI-.15).ball(L(-.15,.16,-1.45),.23,`#94897a`,{s:[1.1,.75,1]}),e.add(new x(.24,.17,26,1,!0),`#dccb9e`,{at:L(-1,.085,.95)}),e.build()}var H=5.2,U=.2725,ge=class{constructor(e,r){this.group=new c;let i=this.u={uDay:{value:e.tex(`earth_day.webp`)},uNight:{value:e.tex(`earth_night.webp`,{lazy:!0})},uCloud:{value:e.tex(`earth_clouds_2k.webp`,{lazy:!0})},uEcef:{value:new v},uM:{value:new m(60,0,0)},uSunD:{value:23456},uMoon:{value:new m(H,0,0)},uHit:{value:new m}},a=S+`varying vec3 vN, vW; void main(){ vN = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;`+C+`}`,s=new t(1,128,80);this.earth=new p(s,new n({uniforms:i,vertexShader:a,fragmentShader:T+`
varying vec3 vN, vW; uniform sampler2D uDay, uNight, uCloud; uniform mat3 uEcef; uniform vec3 uM; uniform float uSunD;
void main(){
vec3 n = normalize(vN), q = uEcef * n, V = normalize(cameraPosition - vW);
vec2 uv = vec2(atan(q.y, q.x) / 6.2831853 + 0.5, asin(clamp(q.z, -1.0, 1.0)) / 3.14159265 + 0.5);
vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= floor(dx.x + 0.5); dy.x -= floor(dy.x + 0.5);
float mu = n.x, nv = max(dot(n, V), 0.0), day = smoothstep(-0.02, 0.30, mu);
vec3 m = uM - n, s = vec3(uSunD, 0.0, 0.0) - n; float dm = length(m), ds = length(s), rs = 109.12 / ds, rm = ${U} / dm;
float t = clamp((length(cross(m / dm, s / ds)) - (rm - rs)) / (2.0 * rs), 0.0, 1.0), sun = t * (1.27 - 0.27 * t);
sun = pow(sun, 0.85);
vec3 a = textureGrad(uDay, uv, dx, dy).rgb; float cl = textureGrad(uCloud, uv, dx, dy).r;
vec3 c = mix(a * 1.1, vec3(0.88), cl * 0.85) * day * max(mu, 0.0) * 1.12 * (0.012 + 0.988 * sun);
c += pow(max(dot(reflect(-V, n), vec3(1.0, 0.0, 0.0)), 0.0), 60.0) * vec3(1.0, 0.9, 0.7) * 0.35 * sun * (1.0 - cl) * smoothstep(0.12, 0.03, a.r);
c += max(textureGrad(uNight, uv, dx, dy).rgb - 0.04, 0.0) * vec3(1.0, 0.72, 0.4) * 1.5 * (1.0 - smoothstep(-0.12, 0.05, mu));
c += vec3(0.16, 0.36, 0.85) * pow(1.0 - nv, 3.0) * (0.8 * smoothstep(-0.25, 0.4, mu) * (0.2 + 0.8 * sun) + 0.03);
gl_FragColor = vec4(c, 1.0);
`+w+`}`})),this.air=new p(s,new n({vertexShader:a,side:1,transparent:!0,depthWrite:!1,blending:2,fragmentShader:T+`
varying vec3 vN, vW;
void main(){ vec3 V = normalize(vW - cameraPosition); float b = length(cross(cameraPosition, V)); vec3 p = normalize(cameraPosition + V * -dot(cameraPosition, V));
float h = max((b - 1.0) / 0.05, 0.0);
gl_FragColor = vec4((vec3(0.22, 0.48, 1.0) * smoothstep(-0.15, 0.5, p.x) + vec3(1.0, 0.36, 0.10) * exp(-sq(p.x / 0.2)) * 0.5) * exp(-h * 4.2) * step(h, 1.0) * (1.0 - h), 1.0);
`+w+`}`})),this.air.scale.setScalar(1.05),this.moon=new p(new t(1,96,64),new n({uniforms:{uMap:{value:e.tex(`moon.webp`)}},vertexShader:S+`varying vec2 vUv; varying vec3 vN; void main(){ vUv = uv; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+C+`}`,fragmentShader:T+`varying vec2 vUv; varying vec3 vN; uniform sampler2D uMap; void main(){ vec3 n = normalize(vN), a = texture2D(uMap, vUv).rgb; gl_FragColor = vec4(a * (pow(max(n.x, 0.0), 0.7) * 1.5 + vec3(0.02, 0.028, 0.042) * max(-n.x, 0.0) * 2.0 + 0.004), 1.0);`+w+`}`})),this.moon.scale.setScalar(U);let l=new o(1,1,1,48,1);this.fog=new p(l,new n({uniforms:i,side:1,transparent:!0,depthWrite:!1,depthTest:!1,blending:1,defines:{STEPS:r===`low`?20:34},vertexShader:S+`varying vec3 vP; uniform vec3 uMoon, uHit; void main(){ vP = mix(uHit, uMoon, position.y * 1.04 + 0.5) + vec3(0.0, position.x, position.z) * 1.0; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);`+C+`}`,fragmentShader:T+`
varying vec3 vP; uniform vec3 uMoon, uHit;
void main(){
vec3 o = cameraPosition, d = normalize(vP - o); vec3 c = o - uMoon;
float a = dot(d.yz, d.yz) + 1e-9, b = dot(c.yz, d.yz), h = b * b - a * (dot(c.yz, c.yz) - 1.0); if (h < 0.0) discard; h = sqrt(h);
float t0 = max((-b - h) / a, 0.0), t1 = (-b + h) / a, x = abs(d.x) < 1e-5 ? 1e-5 : d.x; vec2 s = (vec2(uHit.x - 1.0, uMoon.x) - o.x) / x;
t0 = max(t0, min(s.x, s.y)); t1 = min(t1, max(s.x, s.y));
float e = dot(o, d), k = e * e - dot(o, o) + 1.0; if (k > 0.0 && -e - sqrt(k) > 0.0) t1 = min(t1, -e - sqrt(k));
e = dot(c, d); k = e * e - dot(c, c) + ${(U*U).toFixed(5)}; if (k > 0.0 && -e - sqrt(k) > 0.0) t1 = min(t1, -e - sqrt(k));
if (t1 <= t0) discard;
float dt = (t1 - t0) / float(STEPS), t = t0 + dt * fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))), glow = 0.0, um = 0.0;
for (int i = 0; i < STEPS; i++, t += dt){
vec3 p = o + d * t; float f = clamp((uMoon.x - p.x) / max(uMoon.x - uHit.x, 0.1), 0.0, 1.0), r = length(p.yz - uMoon.yz);
float ru = mix(${U}, 0.022, f), rp = mix(${U}, 0.52, f), dens = exp(-sq(r / 0.5)) * smoothstep(1.0, 0.6, r) * smoothstep(0.0, 0.22, f);
float lit = smoothstep(ru, rp + 0.03, r); glow += dens * lit * dt; um += smoothstep(ru * 1.12, ru * 0.8, r) * dt;
}
float A = 1.0 - exp(-um * 2.2);
gl_FragColor = vec4(vec3(1.0, 0.74, 0.40) * glow * 0.055 / max(A + 0.06, 0.06) * (1.0 - A) , A + 0.06 * min(glow * 1.5, 1.0));
`+w+`}`})),this.fog.frustumCulled=!1,this.fog.renderOrder=6,this.group.add(this.earth,this.air,this.moon,this.fog)}},_e=`
uniform mat4 uInvProj; uniform mat3 uCamRot;
varying vec3 vDir;
void main(){
vec4 v = uInvProj * vec4(position.xy, 0.0, 1.0);
vDir = uCamRot * (v.xyz / v.w);
gl_Position = vec4(position.xy, 0.0, 1.0);
}`,ve=T.replace(`#include <logdepthbuf_pars_fragment>`,``)+`
varying vec3 vDir;
uniform vec3 uSun, uMoon, uEx, uEy, uCen, uAmb;
uniform vec2 uSep;
uniform float uRs, uRm, uDm;
uniform vec4 uLens;
uniform float uGlow, uMag;
uniform float uVis, uExp, uCor, uCyc, uTilt, uFilter, uFilter2, uTime, uLand, uPix, uSpin;
uniform sampler2D uLimb, uMoonMap;
float gMag = 1.0;
float gPix;
const float PI = 3.14159265;
float h1(float n){ return fract(sin(n) * 43758.5453); }
float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
float visible(float s){
float t = clamp((s - (uRm - uRs)) / (2.0 * uRs), 0.0, 1.0);
return t * (1.27 - 0.27 * t);
}
const vec3 BR = vec3(0.0058, 0.0135, 0.0331);
const vec3 BO = vec3(0.0007, 0.0019, 0.0001);
const float BM = 0.012;
vec3 sky(vec3 d, int N){
float mu = dot(d, uSun), el = max(d.y, 0.004);
float pr = 0.75 * (1.0 + mu * mu), pm = 0.11 / pow(max(1.36 - 1.2 * mu, 0.02), 1.5);
vec3 sum = vec3(0.0), tau = vec3(0.0);
float far = min(26.0 / el, 420.0), prev = 0.0;
for (int i = 1; i <= 12; i++) {
if (i > N) break;
float q = float(i) / float(N), t = far * q * q, dt = t - prev, tm = 0.5 * (t + prev);
prev = t;
float h = tm * el + tm * tm / 12742.0;
float dr = exp(-h / 8.0), da = exp(-h / 1.5);
vec3 ext = BR * dr + BM * da * 1.1 + BO * exp(-abs(h - 22.0) / 8.0);
vec3 P = d * tm; P.y = h;
vec2 off = vec2(dot(P, uEx), dot(P, uEy)) / uDm;
float v = visible(length(uSep - off));
vec3 sunT = exp(-(BR * 8.0 * dr + BM * 1.5 * da) / max(uSun.y + 0.06, 0.1));
vec3 T = exp(-(tau + ext * dt * 0.5));
vec3 single = (BR * dr * pr + BM * da * pm) * sunT;
vec3 multi = (BR * dr + BM * da * 0.8) * 0.30 * (0.35 + 0.65 * vec3(0.75, 0.9, 1.0));
sum += T * (single * v + multi * (v * 0.75 + uAmb)) * dt;
tau += ext * dt;
}
return sum * 1.7;
}
float limb(float a){ return texture2D(uLimb, vec2(a / (2.0 * PI) + 0.5, 0.5)).r; }
vec3 corona(float r, vec2 q){
float lat = asin(clamp(q.y, -1.0, 1.0)), side = q.x < 0.0 ? 1.7 : 0.0;
float b = 2.565 * pow(r, -17.0) + 1.425 * pow(r, -7.0) + 0.0532 * pow(r, -2.5);
float base = pow(b, 0.5);
float out1 = clamp((r - 1.0) / 1.6, 0.0, 1.0);
float bend = lat * (1.0 + (1.0 - uCyc) * 0.55 * out1);
float ang = atan(q.y, q.x) + (bend - lat) * (q.x < 0.0 ? -1.0 : 1.0);
vec2 c = vec2(cos(ang), sin(ang));
float st = 0.0;
for (int i = 0; i < 7; i++) {
float fi = float(i), L = (h1(fi * 7.3 + uSpin) - 0.5) * mix(0.75, 2.7, uCyc);
float sx = mod(fi, 2.0) < 0.5 ? 1.0 : -1.0;
vec2 a = vec2(cos(L) * sx, sin(L));
float w = mix(0.34, 0.085, sqrt(out1)) * (0.7 + 0.7 * h1(fi * 3.1 + uSpin));
float dd = acos(clamp(dot(a, q), -1.0, 1.0));
st += exp(-sq(dd / w)) * (0.55 + 0.6 * h1(fi * 5.7 + uSpin));
}
float pol = smoothstep(0.95, 1.35, abs(lat)) * (1.0 - uCyc * 0.8);
float plume = sq(vn(c * 26.0 + uSpin)) * exp(-(r - 1.0) * 2.2);
float f1 = vn(c * 21.0 + vec2(r * 0.7, uSpin)), f2 = vn(c * 58.0 + vec2(uSpin, r * 1.1)), f3 = vn(c * 130.0 + vec2(r * 1.7, 3.0));
float fil = 0.62 + 0.75 * f1 * f2 + 0.14 * f3;
float eq = mix(1.0 - 0.72 * smoothstep(0.5, 1.2, abs(lat)), 1.0, uCyc);
float shape = mix(1.0, eq * (0.42 + 1.25 * st), smoothstep(0.02, 0.5, r - 1.0)) + pol * plume * 0.9;
float fade = exp(-max(r - 1.0, 0.0) * 0.42);
return vec3(0.93, 0.965, 1.0) * base * shape * mix(1.0, fil, smoothstep(0.0, 0.25, r - 1.0)) * fade;
}
vec3 sunDisc(vec2 p, float r, vec2 m, float rm, float aa){
float inS = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
float outM = smoothstep(rm - aa, rm + aa, length(m));
float mu = sqrt(max(1.0 - r * r, 0.0));
return vec3(1.0, 0.93, 0.84) * (0.42 + 0.58 * mu) * inS * outM;
}
vec3 heaven(vec3 d, int N, bool detail){
vec3 col = sky(d, N) * uExp;
float cs = dot(d, uSun);
if (cs < 0.0) return col;
vec2 p = vec2(dot(d, uEx), dot(d, uEy)) / (cs * uRs * gMag);
float r = length(p);
float dc = length(p - uCen.xy) * gMag;
float g = sqrt(uVis * uExp);
if (detail && uGlow > 0.0) {
vec2 q = p - uCen.xy; dc /= gMag;
float an = atan(q.y + 1e-5, q.x), sp = pow(abs(cos(an * 3.0 + 0.4)), 40.0);
col += vec3(1.0, 0.97, 0.92) * uGlow * (0.05 / (0.006 + dc * dc) + sp * 0.10 / (0.03 + dc * dc * 1.6)) * exp(-dc * 0.8);
dc *= gMag;
}
col += vec3(1.0, 0.95, 0.86) * g * (0.35 / (0.12 + dc * dc) + 0.0045 / (0.02 + dc * 0.02 + dc * dc * 0.0012)) * 0.6;
if (!detail) return col;
vec2 m = p - uSep / uRs;
float ml = length(m), lr = (uRm / uRs) * (1.0 + limb(atan(m.y, m.x)));
float aa = max(gPix / (uRs * gMag), 1e-4);
float moon = 1.0 - smoothstep(lr - aa, lr + aa, ml);
if (r < 14.0 && uCor > 0.001) {
float ct = cos(uTilt), si = sin(uTilt);
vec2 q = vec2(ct * p.x + si * p.y, -si * p.x + ct * p.y) / max(r, 1e-4);
vec3 c = corona(max(r, 1.0), q) * 0.62;
float a = atan(q.y, q.x);
float n = vn(q * 7.0 + uSpin * 2.0), loop = vn(vec2(a * 34.0, r * 90.0));
float hgt = 0.006 + 0.075 * smoothstep(0.72, 0.95, n) * (0.4 + 0.6 * vn(vec2(a * 22.0, uSpin)));
float pr = (1.0 - smoothstep(hgt * 0.55, hgt, r - 1.0)) * step(0.985, r);
c += vec3(1.0, 0.16, 0.24) * pr * (0.55 + 1.1 * loop) * 1.5;
col += c * uCor * (1.0 - moon);
}
if (moon > 0.0) {
vec2 k = m / lr;
float z = sqrt(max(1.0 - dot(k, k), 0.0));
vec3 tx = texture2D(uMoonMap, vec2(0.5 + atan(k.x, z) / (2.0 * PI), 0.5 + asin(clamp(k.y, -1.0, 1.0)) / PI)).rgb;
col = mix(col, mix(col * 0.55, vec3(0.002, 0.0024, 0.003) + tx * vec3(0.010, 0.012, 0.016), uCor), moon * uCor);
}
col += sunDisc(p, r, m, lr, aa) * 26.0;
return col;
}
vec3 filtered(vec3 d){
float cs = max(dot(d, uSun), 0.0);
vec2 p = vec2(dot(d, uEx), dot(d, uEy)) / (max(cs, 1e-3) * uRs);
float r = length(p);
vec2 m = p - uSep / uRs;
float aa = max(gPix / uRs, 1e-4);
vec3 c = vec3(0.0);
if (cs > 0.0 && r < 1.2) {
c = sunDisc(p, r, m, (uRm / uRs) * (1.0 + limb(atan(m.y, m.x))), aa) * vec3(1.0, 0.50, 0.13) * (0.95 + 1.6 * (1.0 - smoothstep(0.0, 0.25, uVis)));
for (int i = 0; i < 4; i++) {
float fi = float(i);
if (fi > uCyc * 5.0) break;
vec2 s = vec2(h1(fi * 3.7 + uSpin) * 1.3 - 0.65, (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) * (0.18 + 0.2 * h1(fi + uSpin)));
float sd = length((p - s) * vec2(1.0, 1.5)), w = 0.012 + 0.018 * h1(fi * 9.1 + uSpin);
c *= 1.0 - 0.55 * (1.0 - smoothstep(w, w * 1.7, sd)) - 0.35 * (1.0 - smoothstep(w * 0.4, w * 0.7, sd));
}
c *= 0.94 + 0.1 * vn(p * 60.0);
}
return c;
}
void main(){
vec3 d = normalize(vDir);
float ring = 0.0;
gPix = uPix;
if (uLens.z > 0.0) {
vec2 q = (gl_FragCoord.xy - uLens.xy) / uLens.z;
float l = length(q), e = 1.5 / uLens.z;
ring = 1.0 - smoothstep(e, e * 2.2, abs(l - 1.0));
if (l < 1.0) {
gPix = uLens.w / uLens.z;
vec3 dl = normalize(uSun + (uEx * q.x + uEy * q.y) * uLens.w);
vec3 c = uFilter2 > 0.5 ? filtered(dl) : heaven(dl, 6, true);
gl_FragColor = vec4(mix(c, vec3(0.75, 0.82, 0.95) * 0.55, ring), 1.0);
return;
}
}
if (uFilter > 0.5) { gl_FragColor = vec4(filtered(d), 1.0); return; }
gMag = uMag;
float az = atan(d.x, -d.z);
float ridge = uLand > 0.5 ? 0.010 + 0.030 * fbm(vec2(az * 5.0 + 3.0, 1.0)) * smoothstep(0.2, 0.9, vn(vec2(az * 1.3, 4.0))) + 0.002 * vn(vec2(az * 90.0, 2.0))
: 0.034 * fbm(vec2(az * 7.0, uSpin)) * smoothstep(0.55, 0.85, vn(vec2(az * 1.1 + uSpin, 9.0))) - 0.002;
vec3 col;
float light = uVis + dot(uAmb, vec3(0.33));
if (d.y > ridge) col = heaven(d, 12, true);
else {
vec3 hor = sky(normalize(vec3(d.x, 0.006, d.z)), 9) * uExp;
if (d.y > 0.0 || (uLand > 0.5 && d.y > -0.004)) {
col = mix(vec3(0.10, 0.11, 0.10) * light * uExp * 0.5, hor, 0.45);
} else {
float dist = (uLand > 0.5 ? 7.0 : 5.0) / max(-d.y, 1e-4);
vec2 g = d.xz / max(-d.y, 1e-4) * (uLand > 0.5 ? 7.0 : 5.0);
float haze = 1.0 - exp(-dist / 9000.0);
if (uLand > 0.5) {
float e = 0.25 + dist * 0.004, k = 1.0 / (1.0 + dist * 0.004);
vec2 u = g * 0.05;
float a = fbm(u), ax = fbm(u + vec2(e * 0.05, 0.0)), ay = fbm(u + vec2(0.0, e * 0.05));
float rip = sin((g.x * 0.8 + g.y * 0.35 + a * 22.0) * 5.0) * exp(-dist * 0.02);
vec3 n = normalize(vec3((a - ax) / e * 14.0 * k + rip * 0.10, 1.0, (a - ay) / e * 14.0 * k + rip * 0.05));
vec3 alb = mix(vec3(0.42, 0.33, 0.23), vec3(0.58, 0.47, 0.34), vn(g * 0.3)) * (0.85 + 0.3 * vn(g * 9.0) * k);
vec3 amb = sky(vec3(0.0, 1.0, 0.0), 5) * 1.6 + hor / max(uExp, 1e-6) * 0.35;
float band = uCor * smoothstep(0.0, 2e-4, uVis) * 0.35 * sin(dot(g, vec2(uCen.x, uCen.y)) * 20.0 + uTime * 26.0 + 3.0 * vn(g * 2.0 + uTime));
col = alb * (vec3(1.0, 0.93, 0.82) * uVis * (1.0 + band) * max(dot(n, uSun), 0.0) * 0.62 + amb * (0.6 + 0.4 * n.y)) * uExp;
} else {
float k = 1.0 / (1.0 + dist * 0.035);
vec2 w1 = g * 0.35 + vec2(uTime * 0.35, uTime * 0.2), w2 = g * 1.1 - vec2(uTime * 0.5, -uTime * 0.3);
float e = 0.08;
vec2 gr = vec2(fbm(w1 + vec2(e, 0.0)) - fbm(w1 - vec2(e, 0.0)), fbm(w1 + vec2(0.0, e)) - fbm(w1 - vec2(0.0, e))) * 1.25
+ vec2(vn(w2 + vec2(e, 0.0)) - vn(w2 - vec2(e, 0.0)), vn(w2 + vec2(0.0, e)) - vn(w2 - vec2(0.0, e))) * 0.45;
vec3 n = normalize(vec3(-gr.x * k, 1.0, -gr.y * k));
vec3 rf = reflect(d, n); rf.y = abs(rf.y) + 0.004;
rf = normalize(rf);
float fr = 0.02 + 0.98 * pow(1.0 - clamp(dot(-d, n), 0.0, 1.0), 5.0);
fr = min(fr, 0.75);
vec3 deep = vec3(0.010, 0.060, 0.080) * light * uExp;
col = mix(deep, heaven(rf, 6, false), fr);
float gl = pow(max(dot(rf, uSun), 0.0), 260.0);
col += vec3(1.0, 0.92, 0.78) * gl * uVis * uExp * 1.2;
}
col = mix(col, hor, haze);
}
}
col = mix(col, vec3(0.75, 0.82, 0.95) * 0.55, ring);
col += (h2(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0 * 0.5;
gl_FragColor = vec4(max(col, 0.0), 1.0);
}`,W=Math.PI/180,G=1024,K=1/86400,q=1/1440,J=(e=0,t=0,n=0)=>new m(e,t,n),Y=J(0,1,0),X=(e,t,n)=>Math.max(t,Math.min(n,e)),Z=(e,t,n)=>e+(t-e)*n,Q=(e,t,n)=>{let r=X((n-e)/(t-e),0,1);return r*r*(3-2*r)},$={mercury:[`Sao Thủy`,0],venus:[`Sao Kim`,-4],mars:[`Sao Hỏa`,1.2],jupiter:[`Sao Mộc`,-2],saturn:[`Sao Thổ`,.6]};function ye(){let e=new Float32Array(G),t=7,n=()=>(t=t*16807%2147483647)/2147483647;for(let t=3;t<260;t=Math.ceil(t*1.17)){let r=.0011/t**.55,i=n()*6.283;for(let n=0;n<G;n++)e[n]+=r*Math.sin(n/G*6.283185*t+i)}return e}var be=class{constructor(t,o){this.engine=o,this.res=new y,this.scene=new h,this.bloom=.35,this.limb=ye();let c=new r(this.limb,G,1,d,s);c.wrapS=a,c.needsUpdate=!0;let l=()=>({value:new m}),g=(e=0)=>({value:e});this.u={uInvProj:{value:new _},uCamRot:{value:new v},uSun:l(),uMoon:l(),uEx:l(),uEy:l(),uCen:l(),uAmb:l(),uSep:{value:new y},uRs:g(.00465),uRm:g(.0047),uDm:g(37e4),uVis:g(1),uExp:g(1),uCor:g(),uCyc:g(),uTilt:g(),uFilter:g(),uFilter2:g(),uGlow:g(),uMag:g(1),uLens:{value:new u},uTime:g(),uLand:g(),uPix:g(.001),uSpin:g(),uLimb:{value:c},uMoonMap:{value:t.tex(`moon.webp`)}};let x=this.quad=new p(new i(2,2),new n({uniforms:this.u,vertexShader:_e,fragmentShader:ve,depthTest:!1,depthWrite:!1}));x.frustumCulled=!1,x.renderOrder=-20,this.scene.add(x),this.stars=te(5.2,1e6),this.stars.matrixAutoUpdate=!1,this.scene.add(this.stars);let S=`gl_Position = projectionMatrix * mv;`,C=this.stars.material;C.uniforms.uLow={value:.03},C.vertexShader=C.vertexShader.replace(`attribute float aSize;`,`uniform float uLow; attribute float aSize;`).replace(S,S+` if ((modelMatrix * vec4(position, 1.0)).y - modelMatrix[3].y < length(position) * uLow) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`),this.cutLens(this.stars.material);let w=new f,T=Object.keys($);this.pl=T.map(e=>({id:e,name:$[e][0],el:D.find(t=>t.id===e).el,h:{},v:new m})),w.setAttribute(`position`,new b(new Float32Array(T.length*3),3)),w.setAttribute(`color`,new b(new Float32Array(T.flatMap(e=>{let t=Math.min(5,1.4*10**(-.2*$[e][1]));return e===`mars`?[t,t*.6,t*.4]:[t,t*.95,t*.85]})),3)),w.setAttribute(`aSize`,new b(new Float32Array(T.map(e=>7-$[e][1])),1)),w.setAttribute(`aSeed`,new b(new Float32Array(T.length),1)),this.dots=new e(w,ee({attenuate:!1,maxSize:16,twinkle:0})),this.cutLens(this.dots.material),this.dots.frustumCulled=!1,this.scene.add(this.dots),this.earthEl=D.find(e=>e.id===`earth`).el,this.earthH={},this.beach=new fe(o.quality),this.space=new ge(t,o.quality),this.scene.add(this.beach.group,this.space.group),this.orb={yaw:.7,pitch:.2},this.zoomK=1,this.playing=!0,this.speed=300,this.filterMode=`auto`,this.yaw=this.pitch=0,this.fov=60,this.setSite(M[0].id)}cutLens(e){e.uniforms.uLens=this.u.uLens,e.fragmentShader=e.fragmentShader.replace(`void main(){`,`uniform vec4 uLens;
void main(){ if (length(gl_FragCoord.xy - uLens.xy) < uLens.z) discard;`)}setSite(e){let t=M.find(t=>t.id===e)||ae(...String(e).split(`:`))||M[0];this.site=t;let n=this.c=re(t.jd0,t.lat,t.lon),r=n.c1-6*q,i=n.c4+3*q,a=[];for(let e=r;e<=i;e+=q)k(e,t.lat,t.lon).alt>.6&&a.push(e);this.t0=a.length?a[0]:r,this.t1=a.length?a[a.length-1]:i;let o=[];for(let e=n.max-.17;e<n.max+.17;e+=2*q)this.axis(e).miss<.97&&o.push(e);let s=o.length>4?[o[0],o[o.length-1]]:[n.max-.05,n.max+.05],c=X(n.max,this.t0,this.t1),l=this.T={a:r,c1:n.c1,m:c,c4:n.c4,ga:s[0],gb:s[1]};l.c1x=Z(n.c1,c,.25),l.q=n.c2?Z(n.c1,n.c2,.93):c,n.c2&&Object.assign(l,{d0:n.c2-70*K,k1:n.c2+6*K,k0:n.c2-6*K,m:n.c2+Math.min(12,n.dur*.3)*K,r0:n.c3-5*K,r1:n.c3+5*K}),this.jd=X(n.c2?n.c2-75*K:c-20*q,this.t0,this.t1);let u=this.u;u.uCyc.value=t.cyc,u.uLand.value=t.land,u.uSpin.value=3+t.jd0%97*.37,this.beach.desert(t.land===1),this.view||(this.view=`wide`),this.snap=!0,this.calc(),this.setView(this.view,!0)}axis(e){let t=ie(e,this.site.lat,this.site.lon),n=J(...t.geo).divideScalar(j),r=J(...t.axis).multiplyScalar(-t.sunDist/j),i=r.clone().sub(n).normalize(),a=n.clone().addScaledVector(i,-n.dot(i));return{M:n,S:r,a:i,off:a,miss:a.length()}}setView(e,t){let n=t||!(e===`wide`&&this.view===`scope`||e===`scope`&&this.view===`wide`);e!==this.view&&(this.zoomK=1),this.view=e,this.free=!1,n&&(this.snap=!0),this.age=0,e!==`space`&&(this.jd=X(this.jd,this.t0,this.t1))}reorient(){let e=this.u.uSun.value;this.az=Math.atan2(e.x,-e.z),this.beach.group.rotation.y=-this.az,this.beach.place(this.local(e))}local(e){return e.clone().applyAxisAngle(Y,this.az)}startTour(){this.tour={i:-1,t:0,d:0,list:this.c.c2?oe:se},this.playing=!0}stopTour(){this.tour=null}stepTour(e){let t=this.tour;if(t.t+=e,t.i<0||t.t>=t.d){if(++t.i>=t.list.length){this.tour=null,this.playing=!1,this.onEnd?.();return}let e=t.list[t.i];if(t.t=0,t.d=e[1],this.onSeg?.(e,()=>this.view!==e[0]&&this.setView(e[0])),t.i===0&&this.setView(`wide`,!0),this.hold)return}let n=t.list[t.i],r=this.T[n[2]],i=this.T[n[3]];n[0]!==`space`&&(r=X(r,this.t0,this.t1),i=X(i,this.t0,this.t1)),this.jd=Z(r,i,t.t/t.d)}fit(e){let t=innerWidth/innerHeight;return t<1?e/t:e}calc(){let e=this.site,t=k(this.jd,e.lat,e.lon),n=this.u;this.e=t;let r=n.uSun.value.fromArray(t.sun),i=n.uMoon.value.fromArray(t.moon),a=A(this.jd,e.lat,e.lon),o=new m(a[0][2],a[1][2],a[2][2]),s=n.uEx.value.crossVectors(r,o).normalize().negate(),c=n.uEy.value.crossVectors(s,r).normalize();c.dot(o)<0&&(s.negate(),c.negate()),new m().crossVectors(s,c).dot(r)>0&&s.negate();let l=i.dot(s)-r.dot(s),u=i.dot(c)-r.dot(c);n.uSep.value.set(l,u),n.uRs.value=t.rs,n.uRm.value=t.rm,n.uDm.value=t.moonDist,n.uTilt.value=.05;let d=t.rm/t.rs,f=l/t.rs,p=u/t.rs,h=Math.hypot(f,p),g=1-ne(1,d,h),_=0,v=0;if(h>1e-6&&g>0){let e=Math.max(0,(1+h-d)/2);_=-f/h*(1-e),v=-p/h*(1-e)}if(h<Math.abs(d-1)+.02){let e=0,t=0,n=0;for(let r=0;r<G;r++){let i=((r+.5)/G-.5)*2*Math.PI,a=Math.cos(i),o=Math.sin(i),s=d*(1+this.limb[r]),c=f*a+p*o,l=-c+Math.sqrt(Math.max(0,c*c+1-h*h))-s;l>0&&(e+=l,t+=l*(f+a*s),n+=l*(p+o*s))}g=e*2/G*.55,e>0&&(_=t/e,v=n/e)}this.vis=g,n.uVis.value=g,n.uCen.value.set(_,v,0);let y=this.c.type===`toàn phần`?.0026:.003,b=.22*g+y;n.uAmb.value.set(b*.85,b*.95,b*1.15),this.dark=1/(1+(g/22e-5)**1.2),n.uCor.value=this.dark,n.uGlow.value=g>0&&this.dark>.005?Math.min(1.3,(g/12e-5)**.4)*Math.min(1,this.dark*3):0,this.expT=.95*(g+.0016)**-.6;let x=Math.abs(this.jd-(this.c.c2||0))*86400<14||Math.abs(this.jd-(this.c.c3||0))*86400<14||this.c.c2&&this.jd>this.c.c2&&this.jd<this.c.c3,S=this.filterMode===`on`||this.filterMode===`auto`&&!x;n.uFilter2.value=+!!S,this.filter=this.filterMode===`on`||this.filterMode===`auto`&&this.scoped&&!x,n.uFilter.value=+!!this.filter,this.stars.matrix.set(a[0][0],a[0][2],-a[0][1],0,a[1][0],a[1][2],-a[1][1],0,a[2][0],a[2][2],-a[2][1],0,0,0,0,1),this.stars.matrixWorldNeedsUpdate=!0;let C=E(this.earthEl,this.jd,this.earthH),w=this.dots.geometry.attributes.position;this.pl.forEach((e,t)=>{let n=E(e.el,this.jd,e.h),r=n.x-C.x,i=n.y-C.y,o=n.z-C.z,s=Math.hypot(r,i,o);e.v.set(...a.map(e=>(e[0]*r+e[1]*i+e[2]*o)/s)),w.setXYZ(t,e.v.x*1e5,e.v.y*1e5,e.v.z*1e5)}),w.needsUpdate=!0}phase(){let{c1:e,c2:t,c3:n,c4:r}=this.c,i=this.jd,a=1/86400;return i<e?`before`:i>r?`after`:t?i>t+a&&i<n-a?`total`:i>t-12*a&&i<n+12*a?`bead`:this.vis<.2?`deep`:`part`:this.vis<.2?`deep`:`part`}enter(e,t){this.snap=!0,this.age=0,this.cam=e,this.controls=t,t.enabled=!1,e.position.set(0,0,0),this.nf=[e.near,e.far],e.near=.05,e.far=1e7,this.exp=this.expT}leave(){this.cam&&([this.cam.near,this.cam.far]=this.nf,this.cam.up.copy(Y),this.cam.updateProjectionMatrix())}lensAt(){let e=innerWidth<760,t=e?Math.min(.14,.36*innerWidth/innerHeight):.18,n=(this._p||(this._p=new m)).copy(this.u.uSun.value).multiplyScalar(1e3).project(this.cam),r=(n.y+1)/2,i=n.z<1&&Math.abs(n.x)<.9&&r>0&&r<1;if(e&&this.sheetOpen)return{x:.5,y:this.ly=.74,r:t};let a=i?r-t-.05>(e?.42:.2)+t*.6?r-t-.05:Math.min(r+t+.05,.9-t):.55;return this.ly=this.ly===void 0?a:this.ly+(a-this.ly)*.25,{x:.5,y:this.ly,r:t}}drag(e,t){if(this.free=!0,this.view===`space`){let n=Math.sin(this.roll||0),r=Math.cos(this.roll||0);this.orb.yaw+=(e*r-t*n)*.005,this.orb.pitch=X(this.orb.pitch+(t*r+e*n)*.005,-1.3,1.3);return}let n=this.fov*W/innerHeight;this.yaw-=e*n/Math.max(.2,Math.cos(this.pitch)),this.pitch=X(this.pitch+t*n,this.view===`shade`?-1.4:-.5,1.55)}zoom(e){let[t,n]={wide:[.3,1.5],scope:[.2,20],shade:[.35,1.7],space:[.4,2.2]}[this.view];this.zoomK=X(this.zoomK*e,t,n)}update(e,t,n,r,i=.016){if(i=Math.min(i,.1),this.age=(this.age||0)+i,this.tour&&!this.hold)this.stepTour(i);else if(this.playing&&!this.tour){let e=this.view===`space`,t=e?this.T.ga:this.t0,n=e?this.T.gb:this.t1;this.jd=Math.max(this.jd+i*this.speed*K,t),this.jd>n&&(this.jd=n,this.playing=!1)}this.scoped=this.view===`scope`&&(this.fov||0)<20,this.calc();let a=this.u,o=this.view,s=this.snap,c=o===`space`;this.snap=!1,(s||this.fov<6||this.az===void 0)&&this.reorient(),this.engine.renderer.getDrawingBufferSize(this.res),this.quad.visible=!c,c&&(this.beach.group.visible=!1),this.space.group.visible=c;let l=s?this.expT:this.exp||this.expT;this.exp=Math.exp(Math.log(l)+(Math.log(this.expT)-Math.log(l))*(1-Math.exp(-i*3))),a.uExp.value=this.exp,a.uTime.value=t%1e3,c?this.upSpace(n,i):this.upGround(n,i,s);let u=c?.9:this.filter?0:this.dark;this.stars.visible=u>.02,this.stars.material.uniforms.uOpacity.value=u*.5,this.stars.material.uniforms.uLow.value=c?-2:.03,this.dots.visible=!c&&!this.filter&&this.vis<.04,this.dots.material.uniforms.uOpacity.value=Math.max(u,.35*Math.max(0,1-this.vis/.04)),this.starsUp=c?0:u,this.stars.matrix.setPosition(n.position),this.stars.matrixWorldNeedsUpdate=!0}upGround(e,t,n){let r=this.u,i=r.uSun.value,a=e.aspect,o=this.beach,s=this.view===`shade`,c=this.view===`scope`,l=Math.asin(X(i.y,-1,1)),u=l/W,d=n?1:1-Math.exp(-t*8),f=X(u+(a<1?22:32),a<1?92:70,104);this.fovT=X((c?this.fit(this.dark>.3?3.4:1.5):s?a<1?64:52:f)*this.zoomK,.4,105),this.fov=n||!this.fov?this.fovT:this.fov*(this.fovT/this.fov)**(1-Math.exp(-t*(this.tour?1.3:2.4)));let p=this.fov*W/2,m=1-Q(4,34,this.fov),h=Q(35,65,u),g=s?J(o.at.x+.15,1.42,o.at.z+(a<1?2.35:2.15)):J(.3,Z(1.6,.55,h),Z(1.4,.2,h));if(!this.free){let e,t;if(s)e=a<1?-.56:-.47,t=this.az+0;else{e=Math.max(p*.6,l-p*Z(a<1?.42:.56,.74,Q(45,80,u)));let n=this.tour&&this.tour.i===0&&!O()?1-Q(.5,6,this.tour.t):0;e=Z(Z(e,l,m),p*.4,n*(1-m)),t=Math.atan2(i.x,-i.z)}let n=t-this.yaw;n-=Math.round(n/6.283185)*6.283185;let r=m>.6?1:d;this.yaw+=n*r,this.pitch+=(e-this.pitch)*r}if(e.position.set(0,0,0),e.up.copy(Y),e.fov=this.fov,e.rotation.set(this.pitch,-this.yaw,0,`YXZ`),e.updateProjectionMatrix(),e.updateMatrixWorld(),r.uInvProj.value.copy(e.projectionMatrixInverse),r.uCamRot.value.setFromMatrix4(e.matrixWorld),r.uPix.value=this.fov*W/this.res.y,r.uMag.value=Z(5,1,Q(20,4,this.fov)),this.lens!==!1&&!this.tour&&!s&&this.fov>20&&this.dark<.5){let e=this.lensAt();r.uLens.value.set(e.x*this.res.x,e.y*this.res.y,e.r*this.res.y,.0085)}else r.uLens.value.set(0,0,0,1);if(o.group.visible=this.fov>5&&!this.filter,this.bloom=s?.03:Z(.35,.02+.33*this.dark,Q(20,45,this.fov)),!o.group.visible)return;o.group.position.copy(g.clone().negate().applyAxisAngle(Y,-this.az));let _=o.u,v=o.d,y=this.local(i),b=this.exp,x=r.uAmb.value,S=Math.max(i.y+.06,.1);_.uDir.value.copy(y),_.uEye.value.copy(g),_.uTime.value=r.uTime.value,_.uWind.value=1+.6*this.dark;let C=this.vis*b*.95*Q(-.01,.04,i.y);_.uLight.value.setRGB(C*1.1*Math.exp(-.064/S),C*1.08*Math.exp(-.126/S),C*1.06*Math.exp(-.283/S)),_.uAmb.value.setRGB(x.x*b*2.6+.012*this.dark,x.y*b*2.7+.004*this.dark,x.z*b*2.7),v.uLs.value.copy(y),v.uLs.value.y<.35&&v.uLs.value.setY(0).setLength(Math.sqrt(1-.35**2)).setY(.35),v.uLx.value.copy(this.local(r.uEx.value)),v.uLy.value.copy(this.local(r.uEy.value)),v.uSepN.value.copy(r.uSep.value).divideScalar(r.uRs.value),v.uK.value=r.uRm.value/r.uRs.value,v.uRs.value=r.uRs.value,o.total(!!this.c.c2&&this.jd>this.c.c2+2*K&&this.jd<this.c.c3),i.y>.04&&!s?o.shadow.render(this.engine.renderer,y,J(0,1,-5),13):_.uSmOn.value=0}upSpace(e,t){let n=this.axis(this.jd),r=this.space,i=A(this.jd,this.site.lat,this.site.lon),a=J(i[0][2],i[1][2],i[2][2]),o=n.a,s=a.addScaledVector(o,-a.dot(o)).normalize(),c=o.clone().cross(s),l=e=>J(e.dot(o),e.dot(s),e.dot(c)),u=l(n.M),d=l(n.off),f=this.site.lat*W,p=this.site.lon*W;r.u.uM.value.copy(u),r.u.uSunD.value=n.S.dot(o),r.u.uMoon.value.set(H,d.y,d.z);let m=d.y*d.y+d.z*d.z;r.u.uHit.value.set(m<1?Math.sqrt(1-m):0,d.y,d.z),r.moon.position.copy(r.u.uMoon.value),r.moon.quaternion.setFromRotationMatrix(new _().makeBasis(J(-1,0,0),J(0,1,0),J(0,0,-1)));let h=[J(-Math.sin(p),Math.cos(f)*Math.cos(p),Math.sin(f)*Math.cos(p)),J(Math.cos(p),Math.cos(f)*Math.sin(p),Math.sin(f)*Math.sin(p)),J(0,Math.sin(f),-Math.cos(f))].map(l);r.u.uEcef.value.set(h[0].x,h[0].y,h[0].z,h[1].x,h[1].y,h[1].z,h[2].x,h[2].y,h[2].z);let g=this.orb,v=e.aspect<1;this.age<=t*1.5&&!this.free?(g.yaw=v?.62:.6,g.pitch=.26):!this.free&&!O()&&(g.yaw-=t*.008),this.fov=40;let y=J(v?2.35:2.2,0,0),b=(v?11.4:7.6)*this.zoomK;e.position.set(y.x+b*Math.cos(g.pitch)*Math.cos(g.yaw),b*Math.sin(g.pitch),b*Math.cos(g.pitch)*Math.sin(g.yaw)),e.up.copy(Y),e.fov=this.fov,e.lookAt(y),v?e.rotateZ(this.roll=-1.05):this.roll=0,e.updateProjectionMatrix(),e.updateMatrixWorld(),this.bloom=.16,this.stars.matrix.set(-1,0,0,0,0,1,0,0,0,0,-1,0,0,0,0,1);let x=r.u.uHit.value,S=l(J(0,1,0));this.anchors={moon:J(H,d.y+.34,d.z),spot:x.clone().multiplyScalar(1.02).add(J(0,.3,0)),home:S.clone().multiplyScalar(1.01)},this.homeSeen=S.dot(e.position.clone().normalize())>.15&&this.anchors.home.distanceTo(x)>.45}};export{be as EclipseView};