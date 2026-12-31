import{Fn as e,Mn as t,Ot as n,T as r,W as i,c as a,et as o,ht as s,ir as c,nt as l,pt as u,s as d}from"./three.core-DEqBeNVe.js";import{c as f,l as p,n as m,r as h}from"./chunks-D9KyNNbz.js";import{o as g}from"./yard--luRCy9S.js";var _=.2725;function v(n){let r={uDay:{value:n.tex(`earth_day.webp`)},uNight:{value:n.tex(`earth_night.webp`,{lazy:!0})},uCloud:{value:n.tex(`earth_clouds_2k.webp`,{lazy:!0})},uEcef:{value:new u},uDusk:{value:1}},i=f+`varying vec3 vN, vW; void main(){ vN = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;`+p+`}`,a=new e(1,128,80),o=new s(a,new t({uniforms:r,vertexShader:i,fragmentShader:h+`
varying vec3 vN, vW; uniform sampler2D uDay, uNight, uCloud; uniform mat3 uEcef; uniform float uDusk;
void main(){
vec3 n = normalize(vN), q = uEcef * n, V = normalize(cameraPosition - vW);
vec2 uv = vec2(atan(q.y, q.x) / 6.2831853 + 0.5, asin(clamp(q.z, -1.0, 1.0)) / 3.14159265 + 0.5);
vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= floor(dx.x + 0.5); dy.x -= floor(dy.x + 0.5);
float mu = -n.x, nv = max(dot(n, V), 0.0), day = smoothstep(-0.02, 0.35, mu), dusk = exp(-sq(mu / 0.10));
vec3 a = textureGrad(uDay, uv, dx, dy).rgb; float cl = textureGrad(uCloud, uv, dx, dy).r;
vec3 c = mix(a, vec3(0.85), cl * 0.85) * day * max(mu, 0.0) * 1.5;
c += max(textureGrad(uNight, uv, dx, dy).rgb - 0.04, 0.0) * vec3(1.0, 0.72, 0.4) * 1.5 * (1.0 - smoothstep(-0.12, 0.05, mu)) * (1.0 - 0.6 * cl);
c += a * vec3(0.010, 0.015, 0.028);
c += vec3(0.95, 0.30, 0.08) * dusk * uDusk * 0.30 * (0.4 + 0.6 * (1.0 - nv));
c += vec3(0.16, 0.36, 0.85) * pow(1.0 - nv, 3.0) * (0.9 * smoothstep(-0.25, 0.4, mu) + 0.05);
gl_FragColor = vec4(c, 1.0);
`+m+`}`})),c=new s(a,new t({uniforms:{},vertexShader:i,side:1,transparent:!0,depthWrite:!1,blending:2,fragmentShader:h+`
varying vec3 vN, vW;
void main(){
vec3 V = normalize(vW - cameraPosition); float b = length(cross(cameraPosition, V)); vec3 p = normalize(cameraPosition + V * -dot(cameraPosition, V));
float h = max((b - 1.0) / 0.055, 0.0), mu = -p.x, back = pow(max(dot(V, vec3(-1.0, 0.0, 0.0)), 0.0), 3.0);
vec3 c = vec3(0.22, 0.48, 1.0) * smoothstep(-0.15, 0.5, mu) * 1.0 + vec3(1.0, 0.36, 0.10) * exp(-sq(mu / 0.22)) * (1.3 + 3.2 * back);
gl_FragColor = vec4(c * exp(-h * 4.2) * step(h, 1.0) * (1.0 - h), 1.0);
`+m+`}`}));return c.scale.setScalar(1.055),{earth:o,air:c,eu:r}}function y(){let e=new s(new n(1,1),new t({transparent:!0,depthWrite:!1,blending:2,vertexShader:f+`varying vec2 vQ; void main(){ vQ = uv * 2.0 - 1.0; vec4 mv = viewMatrix * vec4(-4000.0, 0.0, 0.0, 1.0); mv.xy += position.xy * 2600.0; gl_Position = projectionMatrix * mv;`+p+`}`,fragmentShader:h+`varying vec2 vQ; void main(){ float r = length(vQ); gl_FragColor = vec4(vec3(1.0, 0.93, 0.8) * (40.0 * smoothstep(0.018, 0.014, r) + 0.0022 / (r * r + 0.0006) * smoothstep(1.0, 0.3, r)), 1.0);`+m+`}`}));return e.frustumCulled=!1,e}var b=class{constructor(n,u,b){this.group=new i;let x=this.u={uUmb:{value:.73},uPen:{value:1.28},uMoon:{value:new c(11,0,0)},uTime:{value:0},uK:{value:1}},S=v(n);this.eu=S.eu,this.earth=S.earth,this.air=S.air,this.group.add(this.earth,this.air),this.moon=new s(new e(1,96,64),new t({uniforms:{...u,uMap:{value:n.tex(`moon.webp`)}},vertexShader:f+`varying vec2 vUv; varying vec3 vN, vW; void main(){ vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;`+p+`}`,fragmentShader:h+g+`
varying vec2 vUv; varying vec3 vN, vW; uniform sampler2D uMap;
void main(){ vec3 n = normalize(vN), a = texture2D(uMap, vUv).rgb; a = mix(vec3(dot(a, vec3(0.333))), a, 0.5);
float mu = max(dot(n, -uA), 0.0);
gl_FragColor = vec4(a * (eclLight(n) * pow(mu, 0.6) * 1.9 + 0.012), 1.0);`+m+`}`})),this.moon.scale.setScalar(_),this.group.add(this.moon);let C=new r(3.6,3.6,20,48,1).rotateZ(-Math.PI/2).translate(11/2-.5,0,0);this.fog=new s(C,new t({uniforms:{...x,...u},side:1,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,defines:{STEPS:b===`low`?22:b===`high`?48:32},vertexShader:f+`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);`+p+`}`,fragmentShader:h+g+`
varying vec3 vP; uniform float uUmb, uPen, uTime, uK; uniform vec3 uMoon;
const float X0 = ${(11/2-.5-10).toFixed(2)}, X1 = ${15 .toFixed(2)};
vec2 sph(vec3 o, vec3 d, vec3 c, float r){ vec3 q = o - c; float b = dot(q, d), h = b * b - dot(q, q) + r * r; if (h < 0.0) return vec2(1e9, -1e9); h = sqrt(h); return vec2(-b - h, -b + h); }
void main(){
vec3 o = cameraPosition, d = normalize(vP - o);
float a = dot(d.yz, d.yz) + 1e-9, b = dot(o.yz, d.yz), h = b * b - a * (dot(o.yz, o.yz) - 12.96); if (h < 0.0) discard; h = sqrt(h);
float t0 = max((-b - h) / a, 0.0), t1 = (-b + h) / a; float dx = abs(d.x) < 1e-5 ? 1e-5 : d.x;
vec2 s = vec2(X0 - o.x, X1 - o.x) / dx; t0 = max(t0, min(s.x, s.y)); t1 = min(t1, max(s.x, s.y));
vec2 e = sph(o, d, vec3(0.0), 1.0), m = sph(o, d, uMoon, ${_}); if (e.x > 0.0) t1 = min(t1, e.x); if (m.x > 0.0) t1 = min(t1, m.x);
if (t1 <= t0) discard;
float dt = (t1 - t0) / float(STEPS), t = t0 + dt * fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))); vec3 c = vec3(0.0);
for (int i = 0; i < STEPS; i++, t += dt){
vec3 p = o + d * t; float r = length(p.yz), k = p.x / ${11 .toFixed(1)}, dens = exp(-sq(r / 1.9)) * smoothstep(3.6, 2.4, r) * smoothstep(X0, X0 + 3.0, p.x) * smoothstep(X1, X1 - 4.0, p.x);
float lit = 1.0; vec3 red = vec3(0.0);
if (p.x > 0.0){
float um = max(mix(1.0, uUmb, k), 0.02), pe = mix(1.0, uPen, k); lit = sunSeen((r - um) / max(pe - um, 0.02));
red = mix(vec3(0.55, 0.075, 0.018), vec3(0.95, 0.24, 0.05), sq(min(r / um, 1.0))) * (1.0 - smoothstep(um * 0.96, um * 1.02, r)) * (0.10 + 0.32 * min(k, 1.2));
}
c += (vec3(1.0, 0.70, 0.34) * lit * 0.036 + red * 0.15) * dens * dt;
}
float ph = 0.55 + 0.45 * sq(max(dot(d, vec3(-1.0, 0.0, 0.0)), 0.0));
gl_FragColor = vec4(c * uK * ph, 1.0);
`+m+`}`})),this.fog.frustumCulled=!1,this.fog.renderOrder=6,this.group.add(this.fog),this.path=new o(new a().setAttribute(`position`,new d(new Float32Array(360),3)),new l({color:`#a9c4ff`,transparent:!0,opacity:.5,dashSize:.09,gapSize:.07})),this.path.frustumCulled=!1,this.group.add(this.path),this.sun=y(),this.group.add(this.sun)}setPath(e){let t=this.path.geometry.attributes.position;e.forEach((e,n)=>t.setXYZ(n,e.x,e.y,e.z)),t.needsUpdate=!0,this.path.computeLineDistances()}};export{y as i,b as n,v as r,_ as t};