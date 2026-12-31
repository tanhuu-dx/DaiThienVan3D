import{Mn as e,Mt as t,Ot as n,Rn as r,W as i,c as a,d as o,et as s,ft as c,ht as l,ir as u,kn as d,s as f,zn as p}from"./three.core-DEqBeNVe.js";import{c as m,l as h,n as g,r as _}from"./chunks-D9KyNNbz.js";import{a as v,m as y,s as b}from"./common-D-UEzRo8.js";import{x}from"./astro--tPh60Oy.js";var S=Math.PI/180,C=[[`S2`,.1251,.8843,133.91,228.07,66.25,2018.379,16.05],[`S1`,.595,.556,119.14,342.04,122.3,2001.8,166],[`S4`,.357,.3905,80.33,258.84,290.8,1957.4,77],[`S8`,.4047,.8031,74.37,315.43,346.7,1983.64,92.9],[`S9`,.2724,.644,82.41,156.6,150.6,1976.71,51.3],[`S12`,.2987,.8883,33.56,230.1,317.9,1995.59,58.9],[`S13`,.2641,.425,24.7,74.5,245.2,2004.86,49],[`S14`,.2863,.9761,100.59,226.38,334.59,2000.12,55.3],[`S17`,.3559,.397,96.83,191.62,326,1991.19,76.6],[`S18`,.2379,.471,110.67,49.11,349.46,1993.86,41.9],[`S21`,.219,.764,58.8,259.64,166.4,2027.4,37],[`S29`,.428,.728,105.8,161.96,346.5,2025.96,101],[`S31`,.449,.5497,109.03,137.16,308,2018.07,108],[`S38`,.1416,.8201,171.1,101.06,17.99,2003.19,19.2],[`S55`,.1078,.7209,150.1,325.5,331.5,2009.34,12.8]].map(([e,t,n,r,i,a,o,s])=>({name:e,a:t*8178,e:n,i:r*S,O:i*S,w:a*S,tp:o,P:s})),w=.0849,T=1e3/C[0].a,E=9,D=e=>3*Math.PI*w/(e.a*(1-e.e*e.e));function O(e,t,n=[0,0,0],r){let i=(t-e.tp)/e.P*2*Math.PI,a=r??x(i-2*Math.PI*Math.round(i/(2*Math.PI)),e.e),o=e.w+D(e)*((t-e.tp)/e.P),s=e.a*(Math.cos(a)-e.e),c=e.a*Math.sqrt(1-e.e*e.e)*Math.sin(a),l=Math.hypot(s,c),u=Math.atan2(c,s)+o;return n[0]=l*(Math.cos(e.O)*Math.cos(u)-Math.sin(e.O)*Math.sin(u)*Math.cos(e.i)),n[1]=l*(Math.sin(e.O)*Math.cos(u)+Math.cos(e.O)*Math.sin(u)*Math.cos(e.i)),n[2]=l*Math.sin(u)*Math.sin(e.i),n}function k(e,t){let n=O(e,t),r=Math.hypot(...n),i=2*Math.PI/e.P;return Math.sqrt(i*i*e.a**3*(2/r-1/e.a))*4.74047}function A(t,n){return new e({uniforms:{uSky:{value:t},uCenter:{value:new u},uRs:{value:E},uN:{value:new u(0,1,0)},uTime:{value:0},uK:{value:1}},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:m+`varying vec3 vW; varying vec2 vQ;
void main(){ vQ = position.xy; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;`+h+`}`,fragmentShader:_+`
uniform samplerCube uSky; uniform vec3 uCenter; uniform float uRs; uniform vec3 uN; uniform float uTime; uniform float uK;
varying vec3 vW; varying vec2 vQ;
float h1(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
return mix(mix(mix(h1(i), h1(i + vec3(1,0,0)), f.x), mix(h1(i + vec3(0,1,0)), h1(i + vec3(1,1,0)), f.x), f.y),
mix(mix(h1(i + vec3(0,0,1)), h1(i + vec3(1,0,1)), f.x), mix(h1(i + vec3(0,1,1)), h1(i + vec3(1,1,1)), f.x), f.y), f.z); }
void main(){
float q = length(vQ);
if (q > 20.0) discard;
vec3 dir = normalize(vW - cameraPosition);
vec3 x = (cameraPosition - uCenter) / uRs;
float b = dot(x, dir), c = dot(x, x) - 900.0, disc = b * b - c;
if (c > 0.0) { if (disc < 0.0 || b > 0.0) discard; x += dir * (-b - sqrt(disc)); }
vec3 v = dir; float h2 = dot(cross(x, v), cross(x, v));
vec3 e1 = normalize(cross(uN, vec3(0.31, 0.2, 0.93))), e2 = cross(uN, e1);
float I = 0.0, hot = 0.0; bool cap = false;
for (int i = 0; i < ${n}; i++) {
float r = length(x);
if (r < 1.02) { cap = true; break; }
if (r > 31.0 && dot(x, v) > 0.0) break;
float dl = clamp(0.07 * r, 0.03, 1.6);
v += -1.5 * h2 * x / pow(r, 5.0) * dl * 0.5;
x += v * dl; r = length(x);
v += -1.5 * h2 * x / pow(r, 5.0) * dl * 0.5;
if (r < 15.0) {
float z = dot(x, uN), H = 0.42 * r;
float vert = exp(-z * z / (H * H));
if (vert > 0.02) {
vec3 ph = normalize(cross(uN, x) + 1e-5);
float beta = min(sqrt(0.5 / max(r - 1.0, 0.6)), 0.62);
float g = sqrt(max(1.0 - 1.0 / r, 0.02)) * sqrt(1.0 - beta * beta) / (1.0 - beta * dot(ph, -normalize(v)));
float an = atan(dot(x, e2), dot(x, e1)), om = 2.4 / pow(r, 1.5), s = 0.0;
for (int k = 0; k < 2; k++) { float ph2 = fract(uTime * 0.05 + float(k) * 0.5), T = (ph2 - 0.5) * 20.0, A = an - om * T;
s += (1.0 - abs(2.0 * ph2 - 1.0)) * n3(vec3(cos(A) * r * 1.1, sin(A) * r * 1.1, z * 0.9 + float(k) * 9.0) + 20.0); }
float turb = 0.18 + 2.6 * s * s * s;
float j = vert * pow(r, -2.35) * smoothstep(1.0, 2.0, r) * (1.0 - smoothstep(4.0, 14.0, r)) * turb * g * g * g * dl;
I += j; hot += j * smoothstep(5.0, 1.5, r);
}
}
}
I *= 5.0 * uK; hot *= 5.0 * uK;
vec3 col = vec3(1.0, 0.34, 0.07) * I + vec3(0.9, 0.62, 0.35) * hot * hot * 0.35;
col = col * 1.7 / (1.0 + 0.45 * max(col.r, max(col.g, col.b)));
float bend = 1.0 - smoothstep(5.0, 11.0, q);
vec3 bg = cap ? vec3(0.0) : textureCube(uSky, normalize(v) * vec3(-1.0, 1.0, 1.0)).rgb * 0.35;
float edge = 1.0 - smoothstep(13.0, 20.0, q);
gl_FragColor = vec4(col * edge + bg * bend, max(bend, 0.0));
`+g+`}`})}function j(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);[[0,`rgba(255,255,255,1)`],[.12,`rgba(215,230,255,0.95)`],[.3,`rgba(120,165,255,0.28)`],[1,`rgba(0,0,0,0)`]].forEach(([e,t])=>n.addColorStop(e,t)),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new o(e);return r.colorSpace=d,r}var M=class{constructor(e,t,{sunPos:o,north:c,quality:d}){this.host=e;let m=o.clone().negate().normalize();this.N=c.clone().addScaledVector(m,-c.dot(m)).normalize(),this.E=new u().crossVectors(this.N,m).normalize(),this.los=m,this.mesh=new l(new n(40,40),A(t.sky(),d===`low`?80:130)),this.mesh.scale.setScalar(E),this.mesh.renderOrder=6,this.mesh.frustumCulled=!1,e.hole.add(this.mesh),this.axis=m.clone().negate().multiplyScalar(Math.cos(30*S)).addScaledVector(this.N,Math.sin(30*S)).normalize(),this.root=new i,e.hole.add(this.root),this.year=2e3+(Date.now()-Date.UTC(2e3,0,1,12))/315576e5;let h=j();this.stars=C.map((e,t)=>{let n=new Float32Array(2163),i=new Float32Array(721),o=new a;o.setAttribute(`position`,new f(n,3)),o.setAttribute(`aPhase`,new f(i,1));let c=new s(o,y(t?`#6f9cf0`:`#bfe0ff`));c.material.uniforms.uOpacity.value=t?.8:1.6,c.frustumCulled=!1;let l=new r(new p({map:h,transparent:!0,blending:2,depthWrite:!1}));this.root.add(c,l);let u={s:e,line:c,spr:l,n:720};return[`S2`,`S55`,`S14`,`S29`].includes(e.name)&&(u.label=v(e.name,`#9fd0ff`,null,`ruler`),this.root.add(u.label)),this.trace(u),u}),this.yearLabel=v(``,`#ffcf9a`,null,`ruler`),this.root.add(this.yearLabel),this._t=0}put(e,t){return t.set(0,0,0).addScaledVector(this.N,e[0]*T).addScaledVector(this.E,e[1]*T).addScaledVector(this.los,e[2]*T)}trace(e){let{s:t,line:n,n:r}=e,i=n.geometry.attributes.position,a=n.geometry.attributes.aPhase,o=[0,0,0],s=new u;for(let e=0;e<=r;e++){let n=e/r*2*Math.PI;O(t,this.year,o,n),this.put(o,s),i.setXYZ(e,s.x,s.y,s.z),a.setX(e,(n-t.e*Math.sin(n))/(2*Math.PI))}i.needsUpdate=a.needsUpdate=!0,e.tr=this.year}update(e,n,r,i,a){let o=new u().setFromMatrixPosition(this.host.hole.matrixWorld),s=i.position.distanceTo(o),l=s<26e3;if(this.mesh.visible=s<6e4,this.root.visible=l,this.root.traverse(e=>{e.isCSS2DObject&&(e.visible=l&&a&&s<9e3)}),!this.mesh.visible)return;let d=this.host.hole.getWorldQuaternion(new t);this.mesh.quaternion.copy(d.clone().invert().multiply(i.quaternion));let f=this.mesh.material.uniforms;if(f.uCenter.value.copy(o),f.uN.value.copy(this.axis).applyQuaternion(d),f.uTime.value=n,!l)return;r&&(this.year+=Math.min(e,.1)*1);let p=[0,0,0],m=1-c.smoothstep(s,12e3,26e3);for(let e of this.stars){Math.abs(this.year-e.tr)>e.s.P*.5&&this.trace(e),O(e.s,this.year,p),this.put(p,e.spr.position);let t=(this.year-e.s.tp)/e.s.P;e.line.material.uniforms.uPhase.value=t-Math.floor(t),e.line.material.uniforms.uOpacity.value=(e.s.name===`S2`?1.6:.8)*m,e.spr.scale.setScalar(Math.min(s,6e3)*(e.s.name===`S2`?.03:.02)),e.label&&e.label.position.copy(e.spr.position)}if(this._t+=e,this._t>.2){this._t=0;let e=Math.round(k(C[0],this.year)/10)*10;b(this.yearLabel,`Năm ${Math.floor(this.year)} · sao S2 bay ${e.toLocaleString(`vi-VN`)} km/s`,``),this.yearLabel.position.set(0,-81,0)}}};export{M as SgrA};