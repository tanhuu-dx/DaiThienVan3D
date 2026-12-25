import{B as e,D as t,J as n,Lt as r,U as i,jn as a,mt as o,nr as s,q as c,rr as l,s as u,tr as d}from"./three.core-BJW1tNk1.js";import{c as f,l as p,n as m,r as h}from"./chunks-D9KyNNbz.js";var g=`
vec3 heat(float t){
vec3 c = mix(vec3(0.16, 0.13, 0.85), vec3(0.03, 0.36, 1.0), smoothstep(-1.5, 6.0, t));
c = mix(c, vec3(0.03, 0.75, 0.75), smoothstep(6.0, 14.0, t));
c = mix(c, vec3(0.95, 0.72, 0.14), smoothstep(14.0, 21.5, t));
c = mix(c, vec3(1.0, 0.27, 0.05), smoothstep(21.5, 27.0, t));
return mix(c, vec3(1.0, 0.07, 0.05), smoothstep(27.0, 31.0, t));
}
vec3 pace(float v){
vec3 c = mix(vec3(0.05, 0.22, 0.75), vec3(0.05, 0.75, 0.80), smoothstep(0.03, 0.3, v));
c = mix(c, vec3(0.90, 0.85, 0.25), smoothstep(0.3, 0.75, v));
return mix(c, vec3(1.0, 0.30, 0.55), smoothstep(0.75, 1.5, v));
}
vec4 warmer(float d){
float m = abs(d);
vec3 hot = mix(vec3(1.0, 0.42, 0.06), vec3(1.0, 0.07, 0.03), smoothstep(0.8, 2.4, m));
hot = mix(hot, vec3(1.0, 0.16, 0.42), smoothstep(2.8, 5.0, m));
vec3 cold = mix(vec3(0.05, 0.55, 0.95), vec3(0.10, 0.12, 1.0), smoothstep(0.8, 3.0, m));
return vec4(d > 0.0 ? hot : cold, smoothstep(0.25, 1.6, m));
}
`,_=Math.PI/180,v=6371e3,y=40,b=.6,x=.62;function S(){return new a({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uPath:{value:null},uAge:{value:0},uStep:{value:1},uRes:{value:new d(1,1)},uPx:{value:1.5},uK:{value:0},uSpeed:{value:0},uGain:{value:1},uR:{value:1.0022},uInk:{value:new l(1,1,1,0)},uEye:{value:new s},uGale:{value:0}},vertexShader:f+`
precision highp sampler2D;
attribute vec2 aId; uniform sampler2D uPath; uniform float uAge, uStep, uPx, uGain, uR; uniform vec2 uRes; uniform vec3 uEye;
varying float vX, vSide, vT, vV, vFace;
vec4 at(float k){ return texelFetch(uPath, ivec2(int(clamp(k, 0.0, 39.0)), int(aId.x)), 0); }
void main(){
vec4 p = at(position.x), a = at(position.x - 1.0), b = at(position.x + 1.0);
float s = position.x / 39.0, head = (uAge - aId.y * ${.38.toFixed(3)}) / ${x.toFixed(3)} * ${1.6.toFixed(3)};
vX = (head - s) / ${b.toFixed(3)}; vSide = position.y; vT = p.w;
vV = length(b.xyz - a.xyz) / (uStep * min(2.0, min(position.x + 1.0, ${y}.0 - position.x))) * ${(v/86400).toFixed(3)} * uGain;
vec3 w = p.xyz * uR;
vFace = dot(normalize(uEye - w), p.xyz);
mat4 M = projectionMatrix * modelViewMatrix;
gl_Position = M * vec4(w, 1.0);
vec4 ca = M * vec4(a.xyz * uR, 1.0), cb = M * vec4(b.xyz * uR, 1.0);
vec2 d = (cb.xy / cb.w - ca.xy / ca.w) * uRes; float l = length(d);
d = l > 1e-4 ? d / l : vec2(1.0, 0.0);
float px = uPx * (0.95 + 0.8 * smoothstep(0.05, 0.9, vV)) * (0.35 + 0.65 * clamp(1.0 - vX, 0.0, 1.0));
gl_Position.xy += vec2(-d.y, d.x) * position.y * px * 2.0 / uRes * gl_Position.w;`+p+`}`,fragmentShader:h+g+`
uniform float uK, uSpeed, uGale; uniform vec4 uInk; varying float vX, vSide, vT, vV, vFace;
vec3 gale(float v){
vec3 c = mix(vec3(0.22, 0.50, 1.0), vec3(0.95), smoothstep(0.08, 0.36, v));
return mix(mix(c, vec3(1.0, 0.74, 0.14), smoothstep(0.36, 0.62, v)), vec3(1.0, 0.08, 0.03), smoothstep(0.66, 1.0, v));
}
void main(){
if (vX < 0.0 || vX > 1.0 || uK < 0.004) discard;`+m+`
float a = pow(1.0 - vX, 1.4) * smoothstep(0.0, 0.05, vX) * (1.0 - sq(vSide) * 0.75) * smoothstep(0.02, 0.22, vFace);
vec3 c = mix(mix(heat(vT), pace(vV), uSpeed), uInk.rgb, uInk.a);
c = mix(c, gale(vT), uGale);
float g = 0.34 + 1.6 * smoothstep(0.02, 0.6, vV);
gl_FragColor = vec4((c + 0.10 * smoothstep(0.5, 1.3, vV)) * g * a * uK, 1.0);
}`})}function C(e){let t=new n,r=new Float32Array(240),i=[];for(let e=0;e<y;e++)r.set([e,-1,0,e,1,0],e*6),e&&i.push(e*2-2,e*2-1,e*2,e*2,e*2-1,e*2+1);let a=new Float32Array(e*2);for(let t=0;t<e;t++)a.set([t,t*.618034%1],t*2);return t.setAttribute(`position`,new u(r,3)),t.setAttribute(`aId`,new c(a,2)),t.setIndex(i),t.instanceCount=e,t}var w=class{constructor(n,a,{days:c,gain:l=1,r:u=1.0022,ink:d=null,tol:f=.25,density:p=1,gale:m=0}){this.sea=n,this.days=c,this.tol=f,this.gain=l,this.k=0,this.on=!1,this.group=new i,this.dir=new s(0,0,1);let h=Math.round((a===`high`?460:a===`low`?170:320)*p);this.geo=C(h),this.base=S(),this.sets=Array.from({length:28},(n,i)=>{let a=new Float32Array(y*h*4),s=new t(a,y,h,r,e),c=this.base.clone(),f=new o(this.geo,c);return c.uniforms.uPath.value=s,c.uniforms.uGain.value=l,c.uniforms.uR.value=u,c.uniforms.uGale.value=m,d&&c.uniforms.uInk.value.set(...d,1),f.frustumCulled=!1,f.renderOrder=4,this.group.add(f),{data:a,tex:s,m:f,n:h,age:i/28,fresh:!1,z:1,s:0}})}move(e,t,n,r){let i=t*86400/v/_,a=Math.max(.05,Math.cos(e[0]*_));if(!this.at(e[0],e[1],n,r))return!1;let o=e[0]+r[1]*i*.5,s=e[1]+r[0]*i*.5/a;return this.at(o,s,n,r)?(e[0]=Math.max(-85,Math.min(89,e[0]+r[1]*i)),e[1]+=r[0]*i/a,!0):!1}seed(e){let{data:t,n}=e,r=this.dir,i=new s(0,1,0).cross(r).normalize(),a=r.clone().cross(i),o=new s,c=[0,0],l=[0,0,0],u=this.days*this.zoom/39,d=this.days>20&&u>.45?2:1;for(let e=0;e<n;e++){for(let e=0;e<14;e++){let t=this.cap*Math.random()**(.5+.5*Math.min(1,(1-this.zoom)*1.8)),n=Math.cos(t),s=Math.sin(t),u=Math.random()*6.2832;if(o.copy(r).multiplyScalar(n).addScaledVector(i,s*Math.cos(u)).addScaledVector(a,s*Math.sin(u)),c[0]=Math.asin(Math.max(-1,Math.min(1,o.y)))/_,c[1]=Math.atan2(-o.z,o.x)/_,this.at(c[0],c[1],this.season,l)&&(e>11||Math.random()<.22+Math.hypot(l[0],l[1])*2.2*this.gain))break;c[0]=100}let n=c[0]<90,s=l[2];for(let r=0;r<y;r++){let i=(e*y+r)*4,a=(n||r?c[0]:90)*_,o=c[1]*_,f=Math.cos(a);t[i]=f*Math.cos(o),t[i+1]=Math.sin(a),t[i+2]=-f*Math.sin(o),t[i+3]=s;for(let e=0;e<d&&n;e++)n=this.move(c,u/d,this.season,l);n&&(s=l[2])}}e.step=u,e.z=this.zoom,e.s=this.season,e.m.material.uniforms.uStep.value=u,e.tex.needsUpdate=!0,e.fresh=!0}flowFrame(e,t,n,r,i,a=!0){let o=this.sea.held||e.position,s=o.length();this.dir.copy(o).divideScalar(s),this.cap=Math.min(1.5,Math.acos(Math.min(1,1/s))*1.08+.05),this.zoom=Math.max(.2,Math.min(1,((s-1)/1.9)**.65));let c=1,l=Math.max(1,innerHeight/760)*(innerWidth<760?.9:1);for(let o of this.sets){let s=o.m.material.uniforms;if(n){let e=!o.fresh||Math.abs(o.s-this.season)>this.tol||o.z>this.zoom*1.8||o.z<this.zoom/1.8;if(o.age+=t/13*(e&&a?4:1),o.age>=1||!o.fresh){if(c>0){c--;let e=!o.fresh;this.seed(o),o.age=e?o.age%1:0}else o.age>=1&&(o.age=1)}}o.m.visible=o.fresh&&r>.004,s.uAge.value=o.age,s.uEye.value.copy(e.position),s.uK.value=r,s.uSpeed.value=i,s.uRes.value.set(innerWidth,innerHeight),s.uPx.value=l}return s}};export{g as i,x as n,b as r,w as t};