import{An as e,Dt as t,T as n,W as r,ar as i,c as a,it as o,jn as s,mt as c,nr as l,pt as u,s as d,tr as f,u as p,yn as m}from"./three.core-BJW1tNk1.js";import{c as h,l as g,n as _,r as v,t as y}from"./chunks-D9KyNNbz.js";var b=`varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;function x(e,t){let r=new n(e,t,t,t);return r.format=m,r.minFilter=r.magFilter=o,r.unpackAlignment=1,r.needsUpdate=!0,r}function S({meta:e,density:t,basin:n},r){return new s({depthTest:!1,depthWrite:!1,uniforms:{uD:{value:x(t,e.nd)},uB:{value:x(n,e.nb)},uInv:{value:new u},uCam:{value:new l},uLo:{value:e.lo},uHi:{value:e.hi},uShell:{value:1},uNb:{value:1},uDet:y},vertexShader:b,fragmentShader:`
precision highp sampler3D;
uniform sampler3D uD, uB; uniform mat4 uInv; uniform vec3 uCam; uniform float uLo, uHi, uShell, uNb, uDet;
varying vec2 vUv;
float bas(vec3 p){ return textureLod(uB, p * 0.5 + 0.5, 0.0).r; }
void main(){
vec4 h = uInv * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
vec3 rd = normalize(h.xyz * 1e6), ro = uCam;
float b = dot(ro, rd), disc = b * b - dot(ro, ro) + 1.0;
gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
if (disc <= 0.0) return;
float s = sqrt(disc), t0 = max(-b - s, 0.0), t1 = -b + s;
if (t1 <= t0) return;
int n = int(float(${r}) * mix(0.55, 1.0, uDet));
float dt = (t1 - t0) / float(n);
float t = t0 + dt * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
vec3 col = vec3(0.0);
float T = 1.0;
for (int i = 0; i < n; i++) {
vec3 p = ro + rd * t;
float r = length(p);
float w = 1.0 - smoothstep(0.7, 1.0, r);
if (w > 0.0) {
float x = clamp((uLo + textureLod(uD, p * 0.5 + 0.5, 0.0).r * (uHi - uLo)) * 0.2, 0.0, 1.0);
float home = bas(p), k = smoothstep(0.35, 0.65, home);
float e = (x * x * 1.2 + x * x * x * x * 70.0) * w * mix(0.6 * uNb, 1.0, k);
vec3 warm = mix(vec3(0.95, 0.26, 0.05), vec3(1.0, 0.80, 0.48), smoothstep(0.1, 0.55, x));
vec3 cool = mix(vec3(0.05, 0.13, 0.62), vec3(0.34, 0.52, 1.0), smoothstep(0.15, 0.8, x));
vec3 em = mix(cool, warm, k) * e;
float sh = (home - 0.5) / 0.16;
if (uShell > 0.0 && abs(sh) < 1.6) {
const vec2 q = vec2(0.025, 0.0);
vec3 g = vec3(bas(p + q.xyy) - bas(p - q.xyy), bas(p + q.yxy) - bas(p - q.yxy), bas(p + q.yyx) - bas(p - q.yyx));
float rim = 1.0 - abs(dot(g, rd)) / (length(g) + 1e-4);
em += vec3(1.0, 0.50, 0.20) * exp(-sh * sh) * (0.05 + 1.5 * rim * rim * rim) * uShell * w;
}
col += T * em * dt;
T *= exp(-e * 0.9 * dt);
}
t += dt;
}
gl_FragColor = vec4(col, 1.0);
}`})}var C=class{constructor(n,a,o){this.toBox=a.clone().invert().premultiply(new u().makeScale(1/n.meta.box,1/n.meta.box,1/n.meta.box)),this.mat=S(n,o===`low`?32:o===`medium`?40:50),this.rows=o===`low`?150:o===`medium`?180:216,this.rt=new i(16,16,{type:r,depthBuffer:!1}),this.cam=new p,this.inner=new e;let l=new t(2,2),d=new c(l,this.mat);d.frustumCulled=!1,this.inner.add(d),this.box=n.meta.box,this.key=``,this.last=[],this.out=new s({transparent:!0,depthTest:!1,depthWrite:!1,blending:2,uniforms:{uT:{value:this.rt.texture},uOpacity:{value:0}},vertexShader:b,fragmentShader:`uniform sampler2D uT; uniform float uOpacity; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(uT, vUv).rgb * uOpacity, 1.0); }`}),this.mesh=new c(l,this.out),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-4,this.mesh.onBeforeRender=(e,t,n)=>this.march(e,n),this.inv=new u}march(e,t){this.inv.copy(t.matrixWorld).setPosition(0,0,0).multiply(t.projectionMatrixInverse);let n=new u().copy(this.toBox).setPosition(0,0,0);this.inv.premultiply(n);let r=this.mat.uniforms;r.uCam.value.setFromMatrixPosition(t.matrixWorld).applyMatrix4(this.toBox);let i=this.rows,a=Math.max(16,Math.round(i*window.innerWidth/window.innerHeight)),o=`${a} ${r.uShell.value} ${r.uNb.value} ${r.uDet.value}`,s=[...this.inv.elements.filter((e,t)=>t%4!=3).map(e=>e*this.box),...r.uCam.value.toArray().map(e=>e*.7)];if(o===this.key&&s.every((e,t)=>Math.abs(e-this.last[t])<.001))return;this.key=o,this.last=s,r.uInv.value.copy(this.inv),(this.rt.width!==a||this.rt.height!==i)&&this.rt.setSize(a,i);let c=e.getRenderTarget();e.setRenderTarget(this.rt),e.render(this.inner,this.cam),e.setRenderTarget(c)}};function w({meta:e,lines:t,home:n,mw:r}){let i=e.pts,o=e.lines+1,l=e.unit,u=i*o*2,p=new Float32Array(u*3),m=new Float32Array(u*3),y=new Float32Array(u*4),b=new Uint32Array((i-1)*o*6),x=0,S=0;for(let a=0;a<o;a++){let o=a<e.lines?t:r,s=a<e.lines?a*i*3:0,c=a<e.lines?n[a]:2,u=Math.random();for(let e=0;e<i;e++){let t=s+Math.max(e-1,0)*3,n=s+Math.min(e+1,i-1)*3,r=s+e*3;for(let a=-1;a<=1;a+=2,x++){for(let e=0;e<3;e++)p[x*3+e]=o[r+e]*l,m[x*3+e]=(o[n+e]-o[t+e])*l;y.set([e/(i-1),a,c,u],x*4)}e<i-1&&(b.set([x-2,x-1,x,x-1,x+1,x],S),S+=6)}}let C=new a;C.setAttribute(`position`,new d(p,3)),C.setAttribute(`aDir`,new d(m,3)),C.setAttribute(`aDat`,new d(y,4)),C.setIndex(new d(b,1));let w=new s({uniforms:{uOpacity:{value:0},uTime:{value:0},uNb:{value:1},uRes:{value:new f(1,1)}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:h+`
attribute vec3 aDir; attribute vec4 aDat;
uniform vec2 uRes;
varying vec4 vD;
void main(){
vD = aDat;
vec4 a = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
vec4 b = projectionMatrix * modelViewMatrix * vec4(position + aDir * 0.02, 1.0);
vec2 t = (b.xy / max(b.w, 1e-3) - a.xy / max(a.w, 1e-3)) * uRes;
t = dot(t, t) > 1e-9 ? normalize(t) : vec2(1.0, 0.0);
float px = aDat.z > 1.5 ? 2.6 : mix(1.1, 1.9, aDat.x);
a.xy += vec2(-t.y, t.x) * aDat.y * px * 2.0 / uRes * a.w;
gl_Position = a;
`+g+`}`,fragmentShader:v+`
uniform float uOpacity; uniform float uTime; uniform float uNb;
varying vec4 vD;
void main(){
float t = vD.x, soft = 1.0 - sq(vD.y);
float ph = fract(t * 1.6 - uTime * 0.10 + vD.w * 7.0);
float pulse = pow(ph, 9.0);
bool mw = vD.z > 1.5;
vec3 warm = mix(vec3(1.0, 0.40, 0.12), vec3(1.0, 0.86, 0.62), t);
vec3 c = mw ? vec3(1.0, 0.9, 0.3) : mix(vec3(0.34, 0.55, 1.0), warm, vD.z);
float a = uOpacity * soft * (mw ? 1.1 : (0.09 + 0.8 * pulse) * mix(0.75 * uNb, 1.0, vD.z)) * smoothstep(0.0, 0.12, t) * (1.0 - 0.94 * smoothstep(0.5, 0.97, t));
if (a < 0.003) discard;
gl_FragColor = vec4(c * a, 1.0);
`+_+`}`}),T=new c(C,w);return T.frustumCulled=!1,T}export{C as FlowVolume,w as flowRibbons};