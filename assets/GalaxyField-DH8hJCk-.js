import{At as e,B as t,Mn as n,W as r,c as i,ft as a,ir as o,s}from"./three.core-DEqBeNVe.js";import{c,l,n as u,r as d}from"./chunks-D9KyNNbz.js";var f=e=>({uScale:{value:window.innerHeight},uOpacity:{value:0},uTime:{value:0},uMax:{value:e}});function p(e=1){return new n({uniforms:{...f(110),uBoost:{value:e},uView:{value:0xe8d4a51000}},transparent:!0,depthWrite:!1,blending:2,vertexShader:c+`
attribute float aSize; attribute float aType; attribute vec3 aAxis; attribute float aSeed;
uniform float uScale; uniform float uOpacity; uniform float uMax; uniform float uBoost; uniform float uView;
varying float vA; varying float vType; varying float vSeed; varying float vPx; varying vec3 vN;
void main(){
vec4 mv = modelViewMatrix * vec4(position, 1.0);
float d = max(-mv.z, 1e-3);
float s = aSize * 1.5 * uScale * projectionMatrix[1][1] * 0.5 / d;
vPx = clamp(s, 1.6, uMax);
float far = uBoost * clamp(0.30 + 0.55 * aSize / 150.0, 0.2, 1.5) / (1.0 + pow(d / 1.6e6, 1.5)) * mix(1.0, clamp(s * 1.4, 0.1, 1.0), smoothstep(1.8, 5.0, d / uView));
vA = uOpacity * mix(far, 1.1, smoothstep(1.5, 9.0, s)) * (1.0 - smoothstep(uMax, uMax * 4.0, s));
vType = aType; vSeed = aSeed;
vN = normalize(mat3(modelViewMatrix) * aAxis);
gl_PointSize = vPx;
gl_Position = projectionMatrix * mv;
if (vA < 0.003 || mv.z > 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
`+l+`}`,fragmentShader:d+`
varying float vA; varying float vType; varying float vSeed; varying float vPx; varying vec3 vN;
void main(){
vec2 p = (gl_PointCoord - 0.5) * vec2(2.0, -2.0);
float r2 = dot(p, p);
if (r2 > 1.0) discard;
vec3 warm = vec3(1.0, 0.74, 0.47), cool = vec3(0.50, 0.66, 1.0), col;
float edge = 1.0 - smoothstep(0.7, 1.0, r2);
if (vPx < 5.0) {
col = mix(warm, mix(cool, vec3(0.9, 0.86, 0.9), 0.35), vType) * exp(-r2 * 3.0);
} else {
float ci = abs(vN.z);
vec2 ax = length(vN.xy) > 1e-3 ? normalize(vN.xy) : vec2(0.0, 1.0);
float q = mix(0.62 + 0.38 * ci, max(ci, 0.13), vType);
vec2 e = vec2(dot(p, vec2(ax.y, -ax.x)), dot(p, ax) / q);
float r = length(e);
if (vType < 0.5) {
col = warm * (1.1 * exp(-7.0 * sqrt(r) + 0.9) + 0.22 * exp(-r * r * 9.0));
} else {
float th = atan(e.y, e.x + 1e-5) + 3.3 * log(max(r, 0.03)) * (vN.z > 0.0 ? 1.0 : -1.0) + vSeed * 6.283;
float arm = 0.5 + 0.5 * cos(th * 2.0);
float disk = exp(-r * 3.4) * smoothstep(1.05, 0.6, r);
float k = smoothstep(0.08, 0.3, r);
col = mix(vec3(0.95, 0.82, 0.68), cool, k) * disk * mix(1.0, 0.35 + 1.5 * arm * arm, k) * 1.25;
col += warm * 1.3 * exp(-dot(p, p) * 90.0);
}
}
gl_FragColor = vec4(col * edge * vA, 1.0);
`+u+`}`})}function m(e,t){return new n({uniforms:{...f(e),uMin:{value:t}},transparent:!0,depthWrite:!1,blending:2,vertexColors:!0,vertexShader:c+`
attribute float aSize;
uniform float uScale; uniform float uOpacity; uniform float uMax; uniform float uMin;
varying vec3 vC;
void main(){
vec4 mv = modelViewMatrix * vec4(position, 1.0);
float s = aSize * uScale * projectionMatrix[1][1] * 0.5 / max(-mv.z, 1e-3);
float a = uOpacity * (1.0 - smoothstep(uMax * 0.35, uMax * 1.1, s) * 0.9) * (1.0 - smoothstep(uMax, uMax * 5.0, s));
vC = color * a;
gl_PointSize = clamp(s, uMin, uMax);
gl_Position = projectionMatrix * mv;
if (a < 0.002 || mv.z > 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
`+l+`}`,fragmentShader:d+`
varying vec3 vC;
void main(){
vec2 d = gl_PointCoord - 0.5;
float r2 = dot(d, d) * 4.0;
if (r2 > 1.0) discard;
gl_FragColor = vec4(vC * exp(-r2 * 3.5) * (1.0 - r2), 1.0);
`+u+`}`})}function h(n,r){let a=r.length,c=new Float32Array(a),l=new Float32Array(a),u=new Float32Array(a*3),d=new Float32Array(a),f=new o;for(let e=0;e<a;e++)c[e]=Math.min(10*(Math.random()+.002)**-.46,170)*(r[e]<.12?1.25:1),l[e]=Math.random()<.88-.55*Math.min(r[e],1)?0:1,f.randomDirection().toArray(u,e*3),d[e]=Math.random();let m=new i;m.setAttribute(`position`,new t(n,3));for(let[e,t,n]of[[`aSize`,c,1],[`aType`,l,1],[`aAxis`,u,3],[`aSeed`,d,1]])m.setAttribute(e,new s(t,n));let h=new e(m,p(2.6));return h.frustumCulled=!1,h}var g=class{constructor({data:e,basis:t,q:n}){this.group=new r,this.group.applyMatrix4(t),this.count=e.manifest.near.count;let c=this.count,l=new Float32Array(e.near),u=new Uint8Array(e.near),d=new Float32Array(c*3),f=new Float32Array(c),h=new Float32Array(c),g=new Float32Array(c*3),_=new Float32Array(c),v=new Float32Array(c),y=new Float32Array(c*3),b=new o;for(let e=0;e<c;e++){d.set(l.subarray(e*4,e*4+3),e*3),f[e]=4*1.03**u[e*16+12],h[e]=u[e*16+13],b.randomDirection().toArray(g,e*3),_[e]=Math.random();let t=u[e*16+14],n=Math.min(Math.log2(t+1)/6,1);v[e]=5200+2600*n,y.set([.03+.055*n,.036+.02*n,.075-.03*n],e*3)}let x=(e,t)=>new s(e,t),S=new i;S.setAttribute(`position`,x(d,3)),S.setAttribute(`aSize`,x(f,1)),S.setAttribute(`aType`,x(h,1)),S.setAttribute(`aAxis`,x(g,3)),S.setAttribute(`aSeed`,x(_,1)),this.nearMat=p();let C=new i;if(C.setAttribute(`position`,S.getAttribute(`position`)),C.setAttribute(`aSize`,x(v,1)),C.setAttribute(`color`,x(y,3)),this.glowMat=m(n<.6?14:22,1),this.mats=[this.glowMat,this.nearMat],this.glow=this.add(C,this.glowMat),this.add(S,this.nearMat),e.deep){let t=Math.floor(e.manifest.deep.count*n),r=e.manifest.deep.unit,o=new Float32Array(t*3),s=new Float32Array(t*3),c=new Float32Array(t);for(let n=0;n<t;n++){let t=e.deep[n*3]*r,i=e.deep[n*3+1]*r,l=e.deep[n*3+2]*r;o.set([t,i,l],n*3);let u=Math.max(a.smoothstep(Math.hypot(t,i,l),22e5,5e6),Math.random()<.45?.8:0),d=.55+.6*Math.random();s.set([(.45+.55*u)*d,(.58-.12*u)*d,(.95-.68*u)*d],n*3),c[n]=5e3}let l=new i;l.setAttribute(`position`,x(o,3)),l.setAttribute(`color`,x(s,3)),l.setAttribute(`aSize`,x(c,1)),this.deepMat=m(3,1.5),this.mats.push(this.deepMat),this.add(l,this.deepMat)}}add(t,n){let r=new e(t,n);return r.frustumCulled=!1,this.group.add(r),r}update(e,t=0){let n=a.smoothstep;this.nearMat.uniforms.uOpacity.value=(.5+.5*n(e,4e3,4e4))*(1-.3*n(e,15e4,5e5))*(1-.988*n(e,4e6,6e7)),this.glowMat.uniforms.uOpacity.value=n(e,12e4,6e5)*(1-n(e,16e5,7e6))*(1-t),this.glow.visible=this.glowMat.uniforms.uOpacity.value>.01,this.deepMat&&(this.deepMat.uniforms.uOpacity.value=.95*n(e,8e5,32e5)*(1-.965*n(e,8e6,8e7)))}};export{g as GalaxyField,h as clusterMembers};