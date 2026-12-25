import{Pn as e,U as t,Y as n,g as r,ht as i,jn as a,jt as o,mt as s,nr as c,pt as l,v as u,w as d}from"./three.core-BJW1tNk1.js";import{c as f,l as p,n as m,r as h}from"./chunks-D9KyNNbz.js";import{a as g,s as _}from"./common-lN0xVg9P.js";import{t as v}from"./noise3D-CaZTtCQx.js";var y=.36,b=1.006,x=16,S=22;function C(){return new a({uniforms:{uMoonDir:{value:new c(1,0,0)},uSunDir:{value:new c(0,0,1)},uAm:{value:y},uAs:{value:.16},uExag:{value:.11},uGrow:{value:1},uTime:{value:0},uNoise:{value:v()}},transparent:!0,depthWrite:!1,vertexShader:f+`
uniform vec3 uMoonDir, uSunDir; uniform float uAm, uAs, uExag, uGrow;
varying vec3 vN; varying vec3 vP; varying vec3 vO; varying float vH; varying float vThick;
void main(){
vec3 n = normalize(position);
float xm = dot(n, uMoonDir), xs = dot(n, uSunDir), k = uExag / ${y};
float h = uAm * (1.5 * xm * xm - 0.5) + uAs * (1.5 * xs * xs - 0.5);
float r = ${b} + k * (h * uGrow + 0.5 * (uAm + uAs));
vec3 g = k * uGrow * 3.0 * (uAm * xm * (uMoonDir - xm * n) + uAs * xs * (uSunDir - xs * n));
vN = normalize(mat3(modelMatrix) * (n - g / r));
vO = n; vH = h * uGrow / (uAm + uAs); vThick = r - 1.0;
vec4 wp = modelMatrix * vec4(n * r, 1.0);
vP = cameraPosition - wp.xyz;
gl_Position = projectionMatrix * modelViewMatrix * vec4(n * r, 1.0);
`+p+`}`,fragmentShader:h+`
precision highp sampler3D;
uniform sampler3D uNoise; uniform vec3 uSunDir; uniform float uTime, uGrow;
varying vec3 vN; varying vec3 vP; varying vec3 vO; varying float vH; varying float vThick;
void main(){
vec3 N = normalize(vN), V = normalize(vP), L = normalize(uSunDir);
vec3 q = vO * 2.3;
vec3 w = texture(uNoise, q + uTime * 0.006).rgb + texture(uNoise, q.yzx * 1.7 - uTime * 0.008).gbr - 1.0;
vec3 Nw = normalize(N + (w - N * dot(w, N)) * 0.14);
float nv = max(dot(N, V), 0.0), day = smoothstep(-0.2, 0.35, dot(N, L));
float path = min(vThick / max(nv, 0.05), sqrt(2.2 * vThick));
vec3 T = exp(-path * vec3(6.5, 2.1, 1.25));
float a = 1.0 - dot(T, vec3(0.45, 0.35, 0.2));
float hi = smoothstep(0.0, 0.9, vH);
vec3 col = mix(vec3(0.004, 0.045, 0.16), vec3(0.02, 0.34, 0.52), smoothstep(-0.4, 0.95, vH));
col *= 0.3 + 0.95 * day;
float fr = 0.02 + 0.98 * pow(1.0 - nv, 5.0);
vec3 H = normalize(L + V);
float glint = pow(max(dot(Nw, H), 0.0), 220.0) * 2.4 + pow(max(dot(Nw, H), 0.0), 28.0) * 0.16;
col += (vec3(0.16, 0.4, 0.62) * fr + vec3(1.0, 0.93, 0.8) * glint) * (0.25 + 0.75 * day);
col += vec3(0.05, 0.55, 0.75) * hi * (0.10 + 0.5 * pow(1.0 - nv, 3.0));
float ln = (1.0 - smoothstep(0.6, 1.7, abs(vH) / max(fwidth(vH), 1e-5))) * smoothstep(0.3, 1.0, uGrow);
col = mix(col, vec3(0.45, 0.75, 0.9), ln * 0.22);
a = max(a, max(ln * 0.2, clamp(glint, 0.0, 0.9)));
gl_FragColor = vec4(col, clamp(a, 0.0, 0.94));
`+m+`}`})}var w=e=>`${e>=0?`+`:`−`}${Math.abs(e*100).toFixed(0)} cm`,T=class{constructor(a){this.earth=a,this.group=new t,this.group.name=`tide`,a.root.add(this.group),this.water=new s(new e(1,192,96),C()),this.water.renderOrder=5,this.water.frustumCulled=!1,this.group.add(this.water);let f=new i({depthTest:!1,transparent:!0}),p=new d(1,1,1,10).translate(0,.5,0),m=new u(1,1,18).translate(0,.5,0);this.shafts=new n(p,f,S),this.heads=new n(m,f,S);for(let e of[this.shafts,this.heads]){e.frustumCulled=!1,e.renderOrder=8;for(let t=0;t<S;t++)e.setColorAt(t,new r(1,1,1));this.group.add(e)}this.bar=new s(p,new i({color:new r(2.2,.5,.3)})),this.bead=new s(new e(.022,20,12),this.bar.material),this.bar.renderOrder=this.bead.renderOrder=6,this.group.add(this.bar,this.bead);let h=(e,t,n=`tide`)=>{let r=g(e,t,null,n);return this.group.add(r),r};this.lab={vn:h(`Việt Nam`,`#ff6a5c`),near:h(`Nước dâng`,`#7fe3ff`),far:h(`Nước dâng`,`#7fe3ff`),mid:h(`Tâm Trái Đất`,`#ffffff`),low:h(`Nước rút`,`#6f8fd8`),sun:h(`Về phía Mặt Trời`,`#ffb547`)},this.step=-1,this.k={pull:1,ghost:0,arrows:0,grow:1,turn:1},this.last=0,this.v=Array.from({length:6},()=>new c),this.q=new o,this.m4=new l,this.col=new r,this.vn=0}height(e){let t=this.water.material.uniforms,n=e.dot(t.uMoonDir.value),r=e.dot(t.uSunDir.value);return t.uAm.value*(1.5*n*n-.5)+t.uAs.value*(1.5*r*r-.5)}radius(e){let t=this.water.material.uniforms;return b+t.uExag.value/y*(this.height(e)*t.uGrow.value+.5*(t.uAm.value+t.uAs.value))}arrow(e,t,n,r,i,a,o){let s=n.length(),c=Math.min(r*6,s*.55),l=r>1e-4&&s>.02;this.q.setFromUnitVectors(this.v[5].set(0,1,0),this.v[4].copy(n).divideScalar(s||1));let u=this.v[3];this.m4.compose(t,this.q,u.set(l?r:0,l?s-c*.9:0,l?r:0)),this.shafts.setMatrixAt(e,this.m4);let d=this.v[4].multiplyScalar(s-c).add(t);this.m4.compose(d,this.q,u.set(l?r*2.7:0,l?c:0,l?r*2.7:0)),this.heads.setMatrixAt(e,this.m4),this.col.setRGB(i,a,o),this.shafts.setColorAt(e,this.col),this.heads.setColorAt(e,this.col)}update(e,t,n,r){let i=Math.min(Math.max(t-this.last,0),.1),a=document.body.classList.contains(`kid`);this.last=t;let o=this.water.material.uniforms,{moonDir:s,sunDir:c,am:l,as:u}=e;o.uMoonDir.value.copy(s),o.uSunDir.value.copy(c),o.uAm.value=l,o.uAs.value=this.step>=0?0:u,o.uExag.value=r,o.uTime.value=t;let d=this.step,f=this.k,p={pull:d>=1?0:1,ghost:+(d===1),arrows:d>=0?d===3?.55:1:0,grow:d===0||d===1?0:1};for(let e in p)f[e]+=(p[e]-f[e])*(1-Math.exp(-i*2.2));o.uGrow.value=f.grow;let[m,h,g]=this.v;h.copy(n.position).sub(this.earth.root.position).cross(s).normalize();let v=.27,y=.52,b=.0125*Math.max(0,f.arrows);for(let e=0;e<=x;e++){let t=e===x,n=e/x*Math.PI*2,r=t?0:Math.cos(n);t?m.set(0,0,0):m.copy(s).multiplyScalar(r).addScaledVector(h,Math.sin(n)),g.copy(s).multiplyScalar(y*f.pull+(t?0:1.5*r*v)).addScaledVector(m,t?0:-.5*v),t||m.multiplyScalar(this.radius(m)+.02);let i=t||e===0||e===x/2,a=b*(i?1.35:.85),o=f.pull;if(this.arrow(e,m,g,t&&o<.03?0:a,(i?.95:.5)*o+.04,(i?.95:.54)*o+.75*(1-o),(i?1:.66)*o+.95*(1-o)),i){let n=17+(t?1:e===0?0:2);m.addScaledVector(s,y+(t?0:r*v)).addScaledVector(h,.05),g.copy(s).multiplyScalar(-.52*(1-o)),this.arrow(n,m,g,.012*f.ghost,1,.36,.05)}}let S=1-f.arrows;for(let[e,t,n,r]of[[20,s,l,[.8,.84,1]],[21,c,u,[1,.55,.14]]])m.copy(t).multiplyScalar(this.radius(t)+.05),g.copy(t).multiplyScalar(.3+n*1.1),this.arrow(e,m,g,d<0?.011*S:0,...r);for(let e of[this.shafts,this.heads])e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0;this.earth.pin.getWorldPosition(m).sub(this.earth.root.position).normalize();let C=this.height(m),T=this.radius(m),D=d<0||d===3;this.vn=C,this.bar.visible=this.bead.visible=this.lab.vn.visible=D,this.bar.position.copy(m),this.bar.quaternion.setFromUnitVectors(this.v[5].set(0,1,0),m),this.bar.scale.set(.007,T-1,.007),this.bead.position.copy(m).multiplyScalar(T);let k=m.dot(g.copy(n.position).sub(this.earth.root.position).normalize())<.05;this.lab.vn.element.style.opacity=k?.3:1,this.lab.vn.position.copy(m).multiplyScalar(T+.03),_(this.lab.vn,`Việt Nam ${w(C)}`,null);let A=this.lab,j=6371/e.moonKm,M=e=>Math.abs(e*100).toFixed(1).replace(`.`,`,`)+` %`,N=d===0?[a?`Kéo mạnh nhất`:`Mặt gần: +${M(1/E(1-j)-1)}`,a?`Kéo yếu nhất`:`Mặt xa: −${M(1/E(1+j)-1)}`]:d===1?[`Dư ra`,`Thiếu đi`]:d>=2?[`Bị kéo đi trước`,`Bị bỏ lại sau`]:[`Nước dâng`,`Nước dâng`];_(A.near,N[0],null),_(A.far,N[1],null);let P=n.aspect<.8;A.near.position.copy(s).multiplyScalar(this.radius(s)+(P?.28:.2)).addScaledVector(h,P?.2:-.42),A.far.position.copy(s).multiplyScalar(-this.radius(s)-.12).addScaledVector(h,P?.2:-.42),A.low.position.copy(h).multiplyScalar(-this.radius(h)-.03),A.sun.position.copy(c).multiplyScalar(this.radius(c)+.5);for(let e of[A.near,A.far,A.sun,A.low]){let t=g.copy(e.position).add(this.earth.root.position).project(n).x,r=O(n,this.earth.root.position);e.center.x=+(t<r-.02)}A.mid.visible=d===0||d===1,A.mid.position.copy(h).multiplyScalar(.1),A.low.visible=d===-1||d===2,A.sun.visible=d<0}},E=e=>e*e,D=new c,O=(e,t)=>D.copy(t).project(e).x;export{T as TideShow};