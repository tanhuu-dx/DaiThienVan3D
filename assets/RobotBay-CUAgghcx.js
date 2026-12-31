import{Et as e,Fn as t,G as n,Mn as r,Ot as i,P as a,T as o,W as s,Wn as c,ar as l,g as u,gt as d,ht as f,ir as p,jn as m,k as h,rr as g,sr as ee,yn as _,yt as v}from"./three.core-DEqBeNVe.js";import{c as y,l as b,n as x,r as S}from"./chunks-D9KyNNbz.js";import{F as te,_t as C,bt as w,gt as ne}from"./index-uXGQtYv7.js";import{a as T,c as E,d as D,f as O,i as k,l as A,o as re,r as j,s as M,t as N,u as P}from"./designs-DK2wpc_v.js";var{sin:F,cos:ie,max:I,min:L,PI:R}=Math,z=(e,t,n)=>{let r=L(1,I(0,(n-e)/(t-e)));return r*r*(3-2*r)},B=(e,t,n,r,i=.5)=>{let a=e%t;return z(n,n+i,a)*(1-z(r,r+i,a))},V=[[`L`,1],[`R`,-1]],H=M.wristL.at,U=M.elbowL.at,W=new p(H[0]-U[0],H[1]-U[1],0).normalize(),ae={L:W,R:new p(-W.x,W.y,0)},G=({B:e,t,wob:n},r=1)=>e.head.rotation.set(.03*F(t*.83)*n,.13*r*F(t*.47)*F(t*.21)*n,.04*r*F(t*.6)*n);function K({B:e,t,wob:n},r,i=5,a=.1){for(let[o,s]of V){let c=r(s);e[`shoulder`+o].rotation.z=s*(.42*c+.025*F(t*1.9+.6)*n),e[`elbow`+o].rotation.z=s*(1.62*c+F(t*i+(s>0?0:.8))*a*c*n),e[`wrist`+o].quaternion.setFromAxisAngle(ae[o],s*-1.45*c)}}var q={tron(e){let{B:t,t:n,wob:r,hi:i,scare:a}=e,o=B(n,13,6,8.6)*r,s=B(n,17,11,14)*r;G(e),t.head.rotation.z+=.16*s+.1*F(a*20)*a,t.head.rotation.y+=.25*s,K(e,e=>I(i,e<0?o:0))},meo(e){let{B:t,t:n,wob:r,hi:i,scare:a,stand:o}=e,s=i>.5?n%1.5+0:n%9-5,c=r*o,l=(z(0,.25,s)-z(.25,.4,s)+.7*(z(.95,1.02,s)-z(1.02,1.3,s)))*c,u=L(1,I(0,(s-.38)/.6)),d=(4*u*(1-u)*.62+0)*c+.5*F(a*R)*o*(a>0),f=L(1,d*3);t.root.position.y+=d,oe(t,e.design,l*.16+f*.1,f),G(e,1.3),t.head.rotation.x-=.12*f,t.chest.rotation.x=.1*l-.06*f,K(e,e=>I(e<0?i:.25*i,.12*f),7,.16),[`tail1`,`tail2`,`tail3`].forEach((e,a)=>{t[e].rotation.set((.08*F(n*1.3-a*.7)-.18*f)*r,0,(.16+.16*a)*F(n*(2.3+1.2*i)-a*.9)*r)})},cu(e){let{B:t,t:n,wob:r,hi:i,scare:a,fly:o}=e,s=2.1+5*I(i,a),c=(.1+.22*I(i,a))*r;t.root.position.y+=o*(.42+.09*F(n*1.4)*r+.25*F(a*R)),t.root.rotation.x=.05*o;let l=(B(n,12,3,5.2,.8)-B(n,12,7,9.4,.9))*r;t.head.rotation.set(.03*F(n*.8)*r,1.75*l*(1-i),.22*i*F(n*2.4)*r+.12*B(n,12,10.4,11.2,.3)*r);for(let[e,r]of V){let a=F(n*s),l=F(n*s-.9);t[`shoulder`+e].rotation.set(0,r*-.12,r*(.1+.25*o+.3*i+c*a)),t[`elbow`+e].rotation.z=r*(.08+.2*o+.2*i+c*.8*l),t[`wrist`+e].rotation.z=r*(.06+.15*o+c*l)}t.legL.rotation.x=t.legR.rotation.x=.16*o*(1+.3*F(n*1.4)*r)},rua(e){let{B:t,t:n,wob:r,hi:i,scare:a,stand:o}=e,s=I(B(n,16,9,10.6,.35)*r,z(0,.45,a))*o*(1-i);t.root.rotation.z=.025*F(n*.8)*r*o,G(e,.8),t.head.rotation.x+=.1*s,t.head.position.y-=.62*s,t.head.position.z-=.34*s,K(e,e=>e<0?i:.15*i,3,.14);for(let[e,n]of V)t[`shoulder`+e].rotation.z-=n*.3*s,t[`shoulder`+e].position.x-=n*.12*s}},J=new Map;function oe(e,t,n,r){if(!J.has(t)){let e=P(t.form);J.set(t,[-e.kneeL.home[1],-e.wheelL.home[1]])}let[i,a]=J.get(t);if(n<1e-4)return;let o=i+a-n,s=Math.acos(L(1,(i*i+o*o-a*a)/(2*i*o))),c=Math.acos(L(1,(a*a+o*o-i*i)/(2*a*o)));for(let t of[`L`,`R`])e[`leg`+t].rotation.x=-s,e[`knee`+t].rotation.x=s+c;e.root.position.y-=n*(1-r)}var Y=12,se=[[.4,0],[.38,.05],[.42,.35],[.36,.75],[.27,1],[.62,.3],[.2,.25],[.15,0],[.12,0],[.5,.3],[.2,0],[.4,.5]],X=`
float hexEdge(vec2 q) {
const vec2 r = vec2(1.732, 1.0); q /= 0.8;
vec2 a = mod(q, r) - r * 0.5, b = mod(q - r * 0.5, r) - r * 0.5, g = abs(dot(a, a) < dot(b, b) ? a : b);
return (0.5 - max(g.y, dot(g, vec2(0.866, 0.5)))) * 0.8;
}
float scute(vec3 p) { vec2 q = vec2(p.x * 1.32, (p.y - 2.51) * 0.8); return min(hexEdge(q), (0.94 - length(q / vec2(1.6, 1.35))) * 1.4); }
bool cutAway(int k, vec3 p) {
float x = abs(p.x);
if (k == 14) return scute(p) < 0.04;
if (k == 2 || k == 12) return (x > 0.4 && length(vec2((p.z + 0.09) / 0.35, (p.y - 2.91) / 0.32)) < 1.0) || (p.z > 0.4 && length(vec2(x, p.y - 2.642)) < 0.22);
if (k == 3) return p.y < 1.37 + 0.79 * (x - 0.25);
if (k == 4) return p.y > 1.32 + 0.66 * (x - 0.33);
return false;
}`,ce=`
float ln(float d, float w) { float a = max(fwidth(d), 1e-5); return (1.0 - smoothstep(w - a * 0.5, w + a, abs(d))) * min(1.0, w * 2.4 / a); }
vec2 marks(int k, vec3 p) {
float x = abs(p.x); vec2 o = vec2(0.0);
if (k == 13) { float s = scute(p); o.y = 1.0 - smoothstep(0.036, 0.04 + fwidth(s), s); }
else if (k == 1) {
float d = length(vec2(p.y - 4.19, p.z + 0.03));
float off = step(0.385, d + (1.0 - step(0.8, x)));
o.x = max(ln(p.y - 4.19, 0.006) * off, ln(x - 0.555, 0.006) * step(4.19, p.y));
o.x = max(o.x, ln(p.z + 0.03, 0.006) * off * max(step(p.y, 4.19), step(0.555, x)));
} else if (k == 2 || k == 12) {
float s = p.z < -0.05 ? 1.0 : smoothstep(0.37, 0.75, x), f = 2.64 - 0.37 * s;
float g = 0.37 * 6.0 * s * (1.0 - s) / 0.38;
float hole = length(vec2((p.z + 0.09) / 0.35, (p.y - 2.91) / 0.32));
if (p.z > -0.62 || k == 12) o.y = ln((p.y - f) / sqrt(1.0 + g * g), 0.02);
if (p.z > 0.0) o.x = max(ln(p.x, 0.005) * step(2.8, p.y), max(ln(length(p.xy - vec2(0.375, 2.945)) - 0.05, 0.006), ln(length(p.xy - vec2(0.375, 2.945)) - 0.024, 0.006)));
o.x = max(o.x, ln(p.z + 0.09, 0.005) * step(1.0, hole));
} else if (k == 6) {
o.x = ln(x - 0.585, 0.005) * step(0.1, abs(p.z));
} else if (k == 7) {
float d = max(x - (0.145 + 0.2 * (p.y - 1.61)), 1.61 - p.y);
if (p.z < -1.0) o.y = ln(d, 0.017);
o.x = max(ln(length(vec2(x - 0.1, p.y - 1.49)) - 0.014, 0.006), ln(p.y - 1.2, 0.004));
} else if (k == 8) {
o.x = max(ln(x - 0.25, 0.005), ln(p.z + 0.86, 0.005));
}
return o;
}`,le=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function Z(){let e={uPal:{value:Array.from({length:Y},()=>new u)},uRM:{value:se.map(e=>new g(e[0],e[1]))},uGlow:{value:1},uEye:{value:1},uFlash:{value:0},uTime:{value:0},uOcc:{value:[new l,new l,new l]},uBlink:{value:1},uLift:{value:0}},t=new v({side:2});t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aM; attribute vec2 aU; varying vec2 vM; varying vec2 vU; varying vec3 vP; varying float vAo;
uniform vec4 uOcc[3]; uniform float uLift;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vM = aM; vU = aU; vP = position;
{
  vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz, wn = normalize(mat3(modelMatrix) * normal);
  float sc = length(modelMatrix[1].xyz);
  float o = 1.0;
  for (int i = 0; i < 3; i++) {
    vec3 d = uOcc[i].xyz - wp; float r = uOcc[i].w, l = max(length(d), r * 0.8);
    o *= 1.0 - 0.85 * max(dot(wn, d / l) * 0.8 + 0.2, 0.0) * min(1.0, r * r / (l * l)) * step(1e-4, r);
  }
  o *= 1.0 - 0.45 * max(-wn.y, 0.0) * exp(-max(wp.y - uLift, 0.0) / sc * 0.9);
  vAo = o;
}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vM; varying vec2 vU; varying vec3 vP; varying float vAo;
uniform vec3 uPal[${Y}]; uniform vec2 uRM[${Y}]; uniform float uGlow, uEye, uFlash, uTime, uBlink;
${X}${ce}
float h3(vec3 p) { p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
uniform mat3 normalMatrix;
float foil(vec3 p) { return abs(vn(p * vec3(13.0, 11.0, 13.0)) - 0.5) + 0.45 * abs(vn(p * 27.0 + 7.0) - 0.5); } // nếp gấp của lá vàng
vec3 bump(vec3 n, float h) { // gờ nổi từ chênh lệch độ cao giữa hai điểm ảnh (Mikkelsen)
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1); vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  return normalize(abs(det) * n - g);
}`).replace(`#include <color_fragment>`,`
int mi = int(vM.x + 0.5), kd = int(vM.y + 0.5);
if (cutAway(kd, vP)) discard;
vec2 mk = marks(kd, vP);
vec3 base = uPal[mi]; vec2 rm = uRM[mi]; float hgt = 0.0; vec3 em = vec3(0.0);
if (mi == 0) { base *= 0.97 + 0.05 * vn(vP * 5.0); rm.x += 0.1 * (vn(vP * 9.0) - 0.5); }
base = mix(base, uPal[1], mk.y); hgt += mk.y * 0.006;
base = mix(base, base * 0.3, mk.x * 0.85); hgt -= mk.x * 0.004;
if (mi == 4) { // lá vàng cách nhiệt nhăn
  base *= 0.8 + 0.4 * vn(vP * vec3(9.0, 16.0, 9.0));
}
if (mi == 5) base *= 0.85 + 0.3 * vn(vP * 14.0);
if (kd == 5) { // ô pin: 3 cột, 5 hàng, vạch bạc và nút bốn cánh
  vec2 q = vU * vec2(3.0, 5.0), c = abs(fract(q) - 0.5), w = vec2(0.016, 0.018), a = fwidth(q);
  vec2 l2 = smoothstep(0.5 - w - a, 0.5 - w + a * 0.3, c);
  float bar = max(l2.x, l2.y);
  bar = max(bar, smoothstep(0.86, 0.89, c.x + c.y));
  vec2 fine = abs(fract(q * vec2(5.0, 1.0)) - 0.5);
  base *= 0.8 + 0.4 * h3(vec3(floor(q), 3.0));
  base = mix(base, base * 1.9 + 0.01, smoothstep(0.45, 0.5, fine.x) * 0.5);
  base = mix(base, vec3(0.62, 0.66, 0.72), bar); rm = mix(rm, vec2(0.35, 0.4), bar);
}
if (kd == 14) { // tấm pin trên mai
  vec2 q = vec2(vP.x * 1.32, vP.y * 0.8) * 3.2, c = abs(fract(q) - 0.5), a = fwidth(q);
  float bar = max(smoothstep(0.485 - a.x, 0.485, c.x), smoothstep(0.485 - a.y, 0.485, c.y));
  base *= 0.8 + 0.4 * h3(vec3(floor(q), 5.0));
  vec2 fine = abs(fract(q * vec2(1.0, 5.0)) - 0.5); base = mix(base, base * 1.9 + 0.01, smoothstep(0.42, 0.5, fine.y) * 0.5);
  base = mix(base, vec3(0.5, 0.55, 0.62), bar * 0.8);
}
if (mi == 7) { // lõi sáng: giữa trắng xanh, quanh đậm dần
  float f = 1.0 - smoothstep(0.0, kd == 11 ? 0.2 : 0.31, length(vP.xy - vec2(0.0, 2.642)));
  em = mix(base * 0.6, mix(base / max(base.r, max(base.g, base.b)), vec3(1.0), base.r > base.b ? 0.22 : 0.55) * 1.35, f) * (0.12 + 0.88 * uGlow);
  base *= 0.15;
}
if (mi == 10) { em = base * (0.04 + 1.9 * uGlow); base *= 0.1; }
if (kd == 9) { // vòng mắt: vân ngang rất mảnh như màn hình, chớp thì khép lại
  em = uPal[10] * (0.03 + 0.7 * uEye * (0.86 + 0.14 * sin(vP.y * 420.0))) * step(abs(vP.y - 4.17), 0.34 * uBlink + 0.012);
}
bool open = kd == 1 || kd == 2 || kd == 3 || kd == 4 || kd == 6 || kd == 12;
if (!gl_FrontFacing && (!open || abs(dot(normalize(vNormal), normalize(vViewPosition))) < 0.2)) discard; // khối kín: mặt sau chỉ lòi ra thành chấm đen ở mép
if (!gl_FrontFacing) { // mặt trong của vỏ: tối, có gân
  vec3 g = abs(fract(vP * 3.4) - 0.5); float r = smoothstep(0.455, 0.48, max(g.x, g.y));
  base = uPal[0] * mix(0.2, 0.09, r); rm.x = 0.8;
}
diffuseColor.rgb = base;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(rm.x, 0.05, 1.0);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = rm.y;`).replace(`#include <normal_fragment_maps>`,`if (hgt != 0.0) normal = bump(normal, hgt);
if (mi == 4) {
  vec2 e = vec2(0.012, 0.0); float f0 = foil(vP);
  vec3 gr = vec3(foil(vP + e.xyy), foil(vP + e.yxy), foil(vP + e.yyx)) - f0;
  gr = normalMatrix * gr; normal = normalize(normal - gr * 1.5);
}`).replace(`#include <emissivemap_fragment>`,`float fr = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
totalEmissiveRadiance = em + uFlash * uPal[10] * (0.15 + 1.6 * fr * fr);`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= vAo; reflectedLight.indirectSpecular *= vAo;
reflectedLight.directDiffuse *= mix(1.0, vAo, 0.5); reflectedLight.directSpecular *= mix(1.0, vAo, 0.7);`)},t.customProgramCacheKey=()=>`robot-skin`,t.userData.U=e;let n=new v({color:659484,roughness:.07,metalness:0,transparent:!0,opacity:.93,depthWrite:!1,envMapIntensity:1.6}),i=t=>new r({transparent:!0,depthWrite:!1,blending:2,uniforms:{uC:{value:new u},uK:{value:1},uBlink:e.uBlink},vertexShader:`${y} varying vec2 q; void main() { q = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); ${b} }`,fragmentShader:`${S} varying vec2 q; uniform vec3 uC; uniform float uK, uBlink; void main() { ${x}
      float r = length(q); if (r > 1.0) discard; vec3 c;
      ${t?`// q = 1 ứng với 0,5 đơn vị; vòng sáng bán kính 0,19 tới 0,245
      float a = fwidth(r), lid = max(uBlink * 0.52, 0.035), open = 1.0 - smoothstep(lid - 0.02, lid + 0.02, abs(q.y));
      float ring = smoothstep(0.375 - a, 0.375 + a, r) * (1.0 - smoothstep(0.485 - a, 0.485 + a, r)) * open;
      float line = 0.8 + 0.2 * smoothstep(0.2, 0.8, abs(fract(q.y * 26.0) - 0.5) * 2.0);
      float d = max(abs(r - 0.43) - 0.05, 0.0);
      c = uC * (ring * line + 0.05 * open * (1.0 - smoothstep(0.02, 0.05, abs(r - 0.27))) + 0.16 * exp(-d * 11.0) * (0.3 + 0.7 * open) * (1.0 - smoothstep(0.6, 1.0, r)));
      c += vec3(0.6, 0.66, 0.68) * (1.0 - smoothstep(0.05, 0.08, length(q - vec2(0.2, 0.2)))) * open;`:`float d = max(r - 0.34, 0.0); c = uC * 0.5 * exp(-d * 7.0) * (1.0 - smoothstep(0.6, 1.0, r));`}
      gl_FragColor = vec4(c * uK, 1.0);
      ${le} }`}),a=`${y} attribute vec2 aM; varying vec2 vM; varying vec3 vP, vN, vV; void main() { vM = aM; vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; ${b} }`,o=`if (cutAway(int(vM.y + 0.5), vP)) discard;`;return{skin:t,glass:n,halo:i,veil:new r({colorWrite:!1,vertexShader:a,fragmentShader:`${S} varying vec2 vM; varying vec3 vP; ${X} void main() { ${o} ${x} gl_FragColor = vec4(0.0); }`}),ghost:new r({transparent:!0,depthWrite:!1,uniforms:{uC:{value:new u(3520752)},uA:{value:1},uTime:e.uTime},vertexShader:a,fragmentShader:`${S} varying vec2 vM; varying vec3 vP, vN, vV; uniform vec3 uC; uniform float uA, uTime; ${X}
      void main() { ${o} ${x}
        float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
        vec3 g = abs(fract(vP * 7.0) - 0.5) / max(fwidth(vP * 7.0), 1e-4); float w = 1.0 - min(min(g.x, g.y), 1.0);
        float s = 0.85 + 0.15 * sin(vP.y * 5.0 - uTime * 1.6);
        float a = (0.17 + 0.83 * smoothstep(0.35, 0.9, f) + 0.3 * w) * s;
        gl_FragColor = vec4(mix(uC, vec3(0.5, 0.95, 1.0), 0.1 + 0.75 * f * f), min(a, 1.0) * uA);
        #include <colorspace_fragment>
        }`}),U:e}}function ue(e){let n=new m,a=(e,t)=>new d({color:new u(e).multiplyScalar(t),side:2});n.add(new f(new t(20,32,16),new r({side:1,vertexShader:`varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 d; void main() { float y = normalize(d).y; gl_FragColor = vec4(mix(vec3(0.24, 0.235, 0.22), vec3(0.6, 0.6, 0.61), smoothstep(-0.4, 0.9, y)), 1.0); }`})));let o=(e,t,r,o,s,c)=>{let l=new f(new i(e,t),a(16777215,c));l.position.set(r,o,s),l.lookAt(0,0,0),n.add(l)};o(9,6,5,9,9,7),o(8,5,-8,8,5,4),o(3,9,-13,2,2,2.6),o(3,9,13,1,-2,3),o(10,5,0,8,-11,4);let s=new w(e),c=s.fromScene(n,.012).texture;return s.dispose(),n.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),c}var de=e=>{let t=e-1;return 1+2.2*t*t*t+1.2*t*t},Q=.7,fe=class{constructor(e){this.group=new s,this.skin=Z(),this.owned=new Set,this.worn=new Set,this.decos={},this.ghosts=`auto`,this.onSnap=null,this.time=0,this.nextBlink=2.5,this.mini=0,this.lift=0,this.awake=0,this.poseName=`rest`,this.poseK=0,this.bones={};for(let[e,t]of Object.entries(M)){let n=new s;this.bones[e]=n,(t.of?this.bones[t.of]:this.group).add(n)}this.setDesign(e)}setDesign(e){this.clear(),this.design=e,this.fit=P(e.form),this.fly=0,this.scare=0;for(let e of Object.values(this.decos))e.forEach(e=>this.seat(e));this.setPalette(e.palette),this.parts={};for(let t of A){let n=new D(t.endsWith(`R`));e.build(t)(n);let r={id:t,k:+!!this.owned.has(t),flash:0,real:[],shade:[],halos:[],dir:O(...E[t].from).normalize()};for(let[e,i]of Object.entries(n.done())){let n=new s;n.userData.bone=e,this.seat(n),this.bones[e].add(n);let a=t===`visor`,o=new f(i,a?this.skin.glass:this.skin.skin);o.castShadow=!0,o.receiveShadow=!a,o.userData.slot=t,a?o.renderOrder=3:o.onBeforeRender=()=>{this.skin.U.uFlash.value=r.flash,this.skin.skin.uniformsNeedUpdate=!0};let c=new f(i,this.skin.veil),l=new f(i,this.skin.ghost);c.renderOrder=4,l.renderOrder=5,c.userData.slot=t,n.add(o,c,l),r.real.push({hold:n,m:o}),r.shade.push(c,l)}this.parts[t]=r}this.halo(`core`,new i(2.1,2.1).translate(0,2.642,.65),!1,.35);for(let t of[-1,1])this.halo(`eyes`,re(t,e.eye),!0,1);this.layout(!0)}seat(e){let t=e.userData.bone,n=this.fit[t].s,r=M[t].at;e.scale.set(...n),e.position.set(-r[0]*n[0],-r[1]*n[1],-r[2]*n[2])}halo(e,t,n,r){let i=new f(t,this.skin.halo(n));i.material.uniforms.uC.value.set(n?this.design.palette[12]??this.design.palette[10]:this.design.palette[10]),i.renderOrder=n?3.5:2,i.userData.k=r,this.parts[e].real[0].hold.add(i),this.parts[e].halos.push(i)}setPalette(e){this.skin.U.uPal.value.forEach((t,n)=>t.set(e[n]));for(let t of Object.values(this.parts??{}))t.halos.forEach(n=>n.material.uniforms.uC.value.set(e[t.id===`eyes`?12:10]))}setWorn(e){this.worn=new Set(e);for(let t of e){if(this.decos[t]||!k[t])continue;if(!this.cloth){this.cloth=Z(),this.cloth.U.uPal.value.forEach((e,t)=>e.set(T[t]));for(let e of[`uOcc`,`uLift`,`uTime`])this.cloth.U[e]=this.skin.U[e]}let e=new D,n=this.decos[t]=[];k[t].build(e);for(let[r,i]of Object.entries(e.done())){let e=new f(i,this.cloth.skin);e.userData.bone=r,this.seat(e),e.castShadow=e.receiveShadow=!0,e.userData.slot=t,this.bones[r].add(e),n.push(e)}}}setOwned(e){this.owned=new Set(e);for(let e of Object.values(this.parts))e.k=+!!this.owned.has(e.id),e.flash=0;this.layout(!0)}attach(e){E[e]&&!this.owned.has(e)&&(this.owned.add(e),this.parts[e].k=0,this.layout())}detach(e){this.owned.delete(e)&&this.layout()}pose(e){this.poseName=e}poke(){this.scare=1}ghostSet(){let e=A.filter(e=>!this.owned.has(e));return this.ghosts===!0?new Set(e):this.ghosts===!1||!this.owned.size?new Set:this.small?new Set([...this.owned].map(e=>E[e].on).filter(e=>e&&!this.owned.has(e))):new Set(e)}layout(e=!1){this.small=this.ghosts!==!0&&[...this.owned].every(e=>E[e].mini);let t=e=>this.owned.has(e);this.floor=[`wheelL`,`wheelR`,`legL`,`legR`].some(t)||!this.small,this.shown=this.ghostSet(),e&&(this.mini=+!!this.small,this.lift=+!this.floor,this.awake=+!!t(`core`),this.update(0))}setGhosts(e){this.ghosts=e,this.layout()}update(e,t=!1){let n=this.time+=t?0:e,r=this.bones,i=this.skin.U,a=(t,n,r)=>t+(n-t)*(1-Math.exp(-e*r));this.mini=a(this.mini,+!!this.small,6),this.lift=a(this.lift,+!this.floor,5),this.awake=a(this.awake,+!!this.owned.has(`core`),3),this.poseK=a(this.poseK,this.poseName===`rest`?0:1,5),this.scare=t?0:Math.max(0,this.scare-e/1.8);let o=this.mini,s=this.awake*+!t,c=this.fit,l=e=>this.parts[e].k===1;for(let[e,t]of Object.entries(M)){let n=r[e],i=c[e];n.position.set(...i.home).lerp($.set(...i.mini),o),n.quaternion.identity(),t.scale&&n.scale.setScalar(t.scale+((t.miniScale??1)-t.scale)*o)}r.root.position.y+=c.drop*o*(1-this.lift)+this.lift*.07*Math.sin(n*1.5),r.chest.position.y+=.012*Math.sin(n*1.9)*s*(1-this.lift),r.core.rotation.z=this.lift*.12*Math.sin(n*.7);let u=this.design.fly&&this.owned.has(`core`)&&!this.small&&[`armL`,`armR`,`thruster`].every(t=>this.owned.has(t)&&(!e||l(t)))?1:0;this.fly=e?a(this.fly,u,3):u,q[this.design.moves]({B:r,t:n,wob:s,hi:this.poseK,scare:this.scare,fly:this.fly,stand:(1-o)*(1-this.lift),design:this.design}),!t&&n>this.nextBlink&&(this.blinkT=n,this.nextBlink=n+2.5+3*Math.abs(Math.sin(n*12.9)));let d=n-(this.blinkT??-9);i.uBlink.value=d<.18?Math.abs(d/.09-1):1,i.uTime.value=n,i.uGlow.value=this.awake*(.94+.06*Math.sin(n*2.1)),i.uEye.value=this.awake;for(let t of Object.values(this.parts)){let n=this.owned.has(t.id),r=t.k;t.k=Math.max(0,Math.min(1,t.k+(n?e:-e*1.4)/Q)),n&&r<1&&t.k===1&&(t.flash=1,this.onSnap?.(t.id)),t.flash=e?t.flash*Math.exp(-e*4):t.flash,t.flash<.01&&(t.flash=0);let i=t.k>0,a=(1-de(t.k))*1.7;for(let e of t.real)e.m.visible=i,e.m.position.copy(t.dir).multiplyScalar(a),e.m.scale.setScalar(1);let o=this.shown.has(t.id)||n&&t.k<1&&!this.small;t.shade.forEach(e=>{e.visible=o}),t.halos.forEach(e=>{e.visible=i&&t.k===1&&!(t.id===`core`&&this.parts.chest.k>.5),e.material.uniforms.uK.value=e.userData.k*this.awake})}for(let[e,t]of Object.entries(this.decos)){let n=this.worn.has(e)&&k[e].on.some(e=>this.parts[e].k===1)&&!(this.small&&e===`scarf`);t.forEach(e=>{e.visible=n})}r.heli.position.y+=.09*Math.sin(n*1.3),r.heli.position.x+=.05*Math.sin(n*.9),r.heli.rotation.set(.05*Math.sin(n*1.1),.35*Math.sin(n*.4),.06*Math.cos(n*.9)),r.rotorA.rotation.y=t?.4:n*17,r.rotorB.rotation.y=t?1.6:-n*17,this.group.updateMatrixWorld(!0);let f=this.group.scale.x,p=i.uOcc.value,m=(e,t,n,r,i,a,o)=>{$.set(n,r,i),t.localToWorld($),p[e].set($.x,$.y,$.z,o?a*f:0)},h=e=>this.parts[e].k>.9,g=(e,t,n,i,a,o)=>{let s=c[t].s;m(e,r[t],0,n*s[1],i*s[2],a*Math.min(s[0],s[1]*1.15),o)};g(0,`head`,1.02,.08,.98,h(`head`)),g(1,`chest`,.62,-.03,.78,h(`chest`)||h(`back`)),g(2,`root`,1.78,0,.6,h(`hip`)),i.uLift.value=this.group.getWorldPosition($).y}pick(e){let t=[];for(let e of Object.values(this.parts))for(let n of e.real)n.m.visible?t.push(n.m):e.shade[0].visible&&t.push(...e.shade.filter(e=>e.userData.slot));for(let e of Object.values(this.decos))for(let n of e)n.visible&&t.push(n);return e.intersectObjects(t,!1)[0]?.object.userData.slot??null}clear(){for(let e of Object.values(this.parts??{}))e.halos.forEach(e=>{e.geometry.dispose(),e.material.dispose()}),e.real.forEach(e=>{e.m.geometry.dispose(),e.hold.removeFromParent()})}dispose(){this.clear();for(let e of Object.values(this.decos))e.forEach(e=>e.geometry.dispose());this.cloth?.skin.dispose();for(let e of[`skin`,`glass`,`veil`,`ghost`])this.skin[e].dispose();this.group.removeFromParent()}},$=O(),pe=2.75,me=class{constructor(e){this.engine=e,this.bloom=.1,this.scene=new m,this.scene.environment=ue(e.renderer),this.scene.environmentIntensity=.62;let n=new a(16774372,1.7);n.position.set(2.8,9.5,5.5),n.target.position.set(0,2.4,0),n.castShadow=!0;let i=n.shadow,s=e.quality===`low`?1024:2048;i.mapSize.set(s,s),i.radius=5,i.normalBias=.03,i.bias=-6e-4,Object.assign(i.camera,{left:-4.6,right:4.6,top:4.5,bottom:-4.5,near:1,far:22}),this.scene.add(n,n.target),this.scene.add(new f(new t(60,48,24),new r({side:1,depthWrite:!1,vertexShader:`${y} varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); ${b} }`,fragmentShader:`${S} varying vec3 d;
        float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main() { ${x} vec3 n = normalize(d); float y = n.y;
          vec3 c = mix(vec3(0.052, 0.082, 0.15), vec3(0.008, 0.013, 0.032), smoothstep(-0.05, 0.6, y));
          c = mix(vec3(0.006, 0.010, 0.024), c, smoothstep(-0.55, 0.05, y));
          vec2 q = vec2(atan(n.z, n.x) * 26.0, y * 42.0), i = floor(q), f = fract(q) - 0.5; float r = h(i);
          vec2 o = (vec2(h(i + 3.1), h(i + 7.7)) - 0.5) * 0.7;
          c += vec3(0.75, 0.85, 1.0) * step(0.9, r) * (1.0 - smoothstep(0.02, 0.07, length(f - o))) * smoothstep(0.12, 0.4, y) * (0.3 + 0.7 * h(i + 1.7));
          gl_FragColor = vec4(c, 1.0); }`})));let l=new v({color:2568780,roughness:.55,metalness:.35}),u=new f(new o(2.75,2.95,.22,96),l);u.position.y=-.11,u.receiveShadow=!0,this.rim=new f(new c(2.76,.022,8,128),new d({color:5232870})),this.rim.rotation.x=Math.PI/2,this.rim.position.y=-.008,this.scene.add(u,this.rim),this.robot=new fe(N[0]),this.scene.add(this.robot.group),this.ray=new _,this.onPick=null,this.spin=0}show({placed:e,design:t,paintId:n,worn:r,demo:i=!1}){let a=this.robot,o=N.find(e=>e.id===t)||N[0];a.design!==o&&(a.setDesign(o),this.cam&&this.frame(!0)),a.setPalette(j(o,n)),this.rim.material.color.set(j(o,n)[10]);let s=i?Object.keys(a.parts):e.filter(e=>a.parts[e]),c=!s.length||`auto`;a.ghosts!==c&&a.setGhosts(c),(s.length!==a.owned.size||s.some(e=>!a.owned.has(e)))&&a.setOwned(s),a.setWorn(r.filter(t=>e.includes(t)))}enter(e,t){this.cam=e,this.controls=t,Object.assign(this,{old:{min:t.minPolarAngle,max:t.maxPolarAngle,pan:t.enablePan,shadow:this.engine.renderer.shadowMap.enabled,type:this.engine.renderer.shadowMap.type}}),this.engine.renderer.shadowMap.enabled=!0,this.engine.renderer.shadowMap.type=1,Object.assign(t,{enabled:!0,enablePan:!1,minDistance:5,maxDistance:26,minPolarAngle:.5,maxPolarAngle:1.62}),e.up.set(0,1,0),e.fov=26,e.near=.1,e.updateProjectionMatrix(),this.frame();let n=this.engine.renderer.domElement;this.down=e=>{this.p=[e.clientX,e.clientY,e.timeStamp],this.idle=0},this.up=t=>{if(!this.p||Math.hypot(t.clientX-this.p[0],t.clientY-this.p[1])>8||t.timeStamp-this.p[2]>700)return;let r=n.getBoundingClientRect();this.ray.setFromCamera(new g((t.clientX-r.left)/r.width*2-1,1-(t.clientY-r.top)/r.height*2),e);let i=this.robot.pick(this.ray);i&&(this.robot.poke(),this.onPick?.(i))},n.addEventListener(`pointerdown`,this.down),n.addEventListener(`pointerup`,this.up)}frame(e=!1){let t=this.robot.design.span,n=Math.tan(this.cam.fov*Math.PI/360),r=ne()?innerWidth*.52:C()?innerWidth:Math.max(360,innerWidth-700),i=Math.max(3.55/n/(C()?.6:.86),t/(n*r/innerHeight));this.controls.maxDistance=Math.max(26,i*1.3),this.controls.target.set(0,pe,0),(e?this.cam.position.sub(this.controls.target):this.cam.position.set(.34,.1,1)).normalize().multiplyScalar(i).add(this.controls.target),this.cam.lookAt(this.controls.target)}leave(){let e=this.engine.renderer.domElement,t=this.old,n=this.cam;this.cam=null,e.removeEventListener(`pointerdown`,this.down),e.removeEventListener(`pointerup`,this.up),this.engine.renderer.shadowMap.enabled=t.shadow,this.engine.renderer.shadowMap.type=t.type,Object.assign(this.controls,{minDistance:0,maxDistance:1/0,minPolarAngle:t.min,maxPolarAngle:t.max,enablePan:t.pan}),n.near=.001,n.updateProjectionMatrix()}update(e,t,n,r,i){let a=te();this.robot.update(Math.min(i,.05),a),this.hail=Math.max(0,(this.hail||0)-i),this.robot.pose(this.hail>0?`hello`:`rest`),this.controls.update()}hello(e=4){this.hail=e}portrait(t,r){let i=this.engine.renderer,a=new ee(t,r,{samples:4,type:n}),o=new e(20,t/r,.5,100),s=Math.max(1,this.robot.design.span/2.55);o.position.set(1.6*s,3.4,19.5*s),o.lookAt(0,2.95,0);let c=this.scene.children.filter(e=>e.isMesh),l=new Uint16Array(t*r*4),d=h.fromHalfFloat,f=new u,p=i.getClearAlpha();i.getClearColor(f),c.forEach(e=>{e.visible=!1}),this.robot.pose(`hello`),this.robot.poseK=1,this.robot.update(.001,!0),i.setRenderTarget(a),i.setClearColor(0,0),i.clear(),i.render(this.scene,o),i.readRenderTargetPixels(a,0,0,t,r,l),i.setRenderTarget(null),i.setClearColor(f,p),c.forEach(e=>{e.visible=!0}),a.dispose();let m=document.createElement(`canvas`),g=m.getContext(`2d`),_=new ImageData(t,r);m.width=t,m.height=r;for(let e=0;e<r;e++)for(let n=0;n<t;n++){let i=((r-1-e)*t+n)*4,a=(e*t+n)*4,o=Math.min(1,d(l[i+3]));for(let e=0;e<3;e++)_.data[a+e]=o?he(d(l[i+e])/o)*255:0;_.data[a+3]=o*255}return g.putImageData(_,0,0),m}},he=e=>{let t=e*.8,n=Math.min(1,t*(2.51*t+.03)/(t*(2.43*t+.59)+.14));return n<=.0031308?n*12.92:1.055*n**(1/2.4)-.055};export{me as RobotBay};