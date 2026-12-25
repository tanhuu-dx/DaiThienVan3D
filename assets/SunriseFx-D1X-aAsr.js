import{Dt as e,dt as t,jn as n,mt as r,nr as i,tr as a}from"./three.core-BJW1tNk1.js";var o=class{constructor(){this.u={uCam:{value:new i(0,0,2)},uSun:{value:new i(1,0,0)},uX:{value:new i},uY:{value:new i},uZ:{value:new i},uS:{value:new a},uT:{value:0},uUp:{value:0},uVis:{value:0},uBurst:{value:0},uK:{value:1},uAsp:{value:1}},this.mesh=new r(new e(2,2),new n({name:`BinhMinh`,uniforms:this.u,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`varying vec2 vP; void main(){ vP = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
uniform vec3 uCam, uSun, uX, uY, uZ; uniform vec2 uS; uniform float uT, uUp, uVis, uBurst, uK, uAsp; varying vec2 vP;
float h1(float n){ return fract(sin(n * 91.345) * 47453.5453); }
float n1(float x){ float i = floor(x), f = x - i; return mix(h1(i), h1(i + 1.0), f * f * (3.0 - 2.0 * f)); }
float g(float x, float w){ return exp(-x * x / (w * w)); }
void main(){
vec3 rd = normalize(uZ + vP.x * uX + vP.y * uY), col = vec3(0.0);
float tc = -dot(uCam, rd); vec3 c = uCam + rd * tc;
float b = length(c), h = (b - 1.0) * 6371.0;
vec3 cn = c / b, sp = normalize(uSun - uCam * dot(uSun, uCam) / dot(uCam, uCam));
vec3 e = normalize(cn - uCam * dot(cn, uCam) / dot(uCam, uCam));
float az = acos(clamp(dot(e, sp), -1.0, 1.0));
float px = max(fwidth(h), 1.0);
if (h > -4.0 * px && h < 420.0 && tc > 0.0) {
float edge = smoothstep(-px, px, h);
float lit = smoothstep(-0.30, 0.01, uUp), w = mix(0.16, 0.62, lit * lit);
float a = (g(az, w) * 0.75 + 0.3 * exp(-az / (w * 0.5))) * lit * lit * (0.55 + 0.45 * smoothstep(-0.03, 0.03, uUp));
vec3 lay = vec3(2.6, 0.55, 0.10) * exp(-h / 11.0) + vec3(1.35, 0.80, 0.42) * g(h - 24.0, 16.0) * 0.8
+ vec3(0.12, 0.36, 1.0) * exp(-max(h - 16.0, 0.0) / 44.0) * smoothstep(4.0, 44.0, h) * 0.95;
col += lay * a * edge * 1.5;
float glow = g(h - 175.0, 11.0) + 0.10 * smoothstep(0.0, 160.0, h) * exp(-max(h - 160.0, 0.0) / 30.0);
col += vec3(0.16, 0.42, 0.20) * glow * 0.085 * (0.75 + 0.5 * n1(az * 9.0 + uT * 0.05)) * (1.0 - 0.7 * uVis);
}
if (h < 0.0) col += vec3(1.0, 0.36, 0.10) * exp(h / 150.0) * g(az, 0.34) * smoothstep(-0.05, 0.05, uUp) * 0.55;
vec2 d = vec2((vP.x - uS.x) * uAsp, vP.y - uS.y); float r = length(d) + 1e-4, th = atan(d.y, d.x);
float free = smoothstep(-px, px, h);
float ang = acos(clamp(dot(rd, uSun), -1.0, 1.0));
col += vec3(1.0, 0.93, 0.80) * 30.0 * smoothstep(0.0098, 0.0078, ang) * free * smoothstep(-0.03, 0.0, uUp);
if (uVis > 0.001) {
float I = uVis * (1.0 + 2.2 * uBurst);
vec3 hal = vec3(1.0, 0.72, 0.42) * (0.020 / (r * r + 0.010)) * 0.10 + vec3(1.0, 0.52, 0.24) * exp(-r * 3.2) * 0.20;
float q = th + 0.22 + uT * 0.012, f = 0.0;
float st = pow(abs(cos(q * 4.0)), 240.0) * exp(-r * 2.4) + pow(abs(cos(q * 4.0 + 1.5708)), 340.0) * exp(-r * 5.0) * 0.7;
float hair = pow(n1(th * 26.0 + 40.0 + uT * 0.05), 5.0) * n1(th * 61.0 + 90.0);
f = st * (0.45 + 0.8 * uBurst) + hair * exp(-r * 4.2) * (0.25 + 0.6 * uBurst);
f *= mix(0.45, 1.0, free);
hal += vec3(1.0, 0.86, 0.66) * f * (0.05 / (r + 0.05) + 0.22);
float ray = smoothstep(0.42, 0.95, n1(th * 7.0 + 12.0 + uT * 0.03) * 0.65 + n1(th * 17.0 + 3.0 - uT * 0.04) * 0.35);
hal += vec3(1.0, 0.62, 0.32) * ray * exp(-r * 1.9) * 0.16 * free * (0.25 + 1.1 * uBurst);
float ay = abs(d.y), ax = abs(d.x);
hal += (vec3(0.30, 0.56, 1.0) * g(ay, 0.0045 + 0.003 * exp(-ax * 3.0)) * exp(-ax * 1.7) * (0.75 + 0.5 * uBurst) + vec3(0.55, 0.72, 1.0) * g(ay, 0.026) * exp(-ax * 2.0) * 0.16);
for (int i = 0; i < 5; i++) {
float k = float(i), s = i == 0 ? -0.32 : i == 1 ? 0.28 : i == 2 ? 0.62 : i == 3 ? 1.05 : 1.45, R = i == 3 ? 0.17 : 0.035 + 0.028 * k;
vec2 o = vec2((vP.x + uS.x * s) * uAsp, vP.y + uS.y * s); float m = length(o);
float ring = smoothstep(R, R * 0.82, m) * (0.35 + 0.65 * smoothstep(R * 0.45, R, m));
hal += (i == 1 ? vec3(0.35, 0.8, 1.0) : i == 3 ? vec3(0.55, 0.45, 1.0) : vec3(1.0, 0.62, 0.35)) * ring * 0.016;
}
col += hal * I;
}
col *= uK;
if (max(col.r, max(col.g, col.b)) < 0.0006) discard;
gl_FragColor = vec4(min(col, 40.0), 1.0);
}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=60,this.v=new i}update(e,n,r,{up:i,burst:a,k:o,t:s}){let c=this.u,l=e.matrixWorld.elements,u=Math.tan(e.fov*Math.PI/360);e.updateMatrixWorld();let d=e.projectionMatrix.elements,f=d[8]/d[0],p=d[9]/d[5];c.uX.value.set(l[0],l[1],l[2]).multiplyScalar(u*e.aspect),c.uY.value.set(l[4],l[5],l[6]).multiplyScalar(u),c.uZ.value.set(-l[8],-l[9],-l[10]).addScaledVector(this.v.set(l[0],l[1],l[2]),f).addScaledVector(this.v.set(l[4],l[5],l[6]),p),c.uCam.value.copy(e.position).sub(n),c.uSun.value.copy(r).sub(e.position).normalize(),this.v.copy(e.position).add(c.uSun.value).project(e),c.uS.value.set(this.v.x,this.v.y),c.uAsp.value=e.aspect,c.uUp.value=i,c.uVis.value=t.smoothstep(i,-.006,.012),c.uBurst.value=a,c.uT.value=s,c.uK.value=o,this.mesh.visible=o>.002}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};export{o as SunriseFx};