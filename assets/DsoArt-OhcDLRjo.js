import{An as e,Dt as t,On as n,Tt as r,W as i,ar as a,at as o,d as s,g as c,it as l,jn as u,mt as d,nr as f,rr as p,u as m}from"./three.core-BJW1tNk1.js";import{a as h}from"./chunks-D9KyNNbz.js";import{n as g}from"./stars-BdA6GiCd.js";import{GALAXY_MODELS as _,GalaxyVolume as v,skyOrientation as y}from"./GalaxyVolume-pMRsaJBV.js";var b={};b.m42=`
vec2 q = p + 0.05 * vec2(fbm3(vec3(p * 3.0, 1.0)), fbm3(vec3(p * 3.0, 7.0)));
vec2 c = q - vec2(0.02, -0.36);
float r = length(c * vec2(1.0, 0.86)), a = atan(c.x, c.y);
float rim = exp(-sq((r - 0.40 - 0.05 * sin(a * 2.0 + 0.6)) / 0.10)) * smoothstep(2.75, 1.0, abs(a));
float fill = smoothstep(0.47, 0.05, r) * 0.30 + exp(-dot(q - vec2(0.0, -0.18), q - vec2(0.0, -0.18)) * 9.0) * 0.55;
float core = exp(-dot(q, q) * 95.0) * 2.6 + exp(-length(q - vec2(0.03, -0.02)) * 9.0) * 1.7;
float w1 = rid(vec3(q * 4.2, 3.0)), w2 = rid(vec3(q * 11.0, 9.0));
float gas = (rim * 0.85 + fill) * (0.35 + 1.0 * w1 * w1) * (0.7 + 0.5 * w2) + core * (0.75 + 0.35 * w2);
vec2 b = q - vec2(-0.05, 0.05); float along = dot(b, normalize(vec2(-0.55, 0.83))), across = dot(b, normalize(vec2(0.83, 0.55)));
float bay = smoothstep(-0.02, 0.05, along) * exp(-sq(across / (0.035 + 0.55 * max(along, 0.0)))) * smoothstep(0.42, 0.1, along);
gas *= 1.0 - 0.93 * clamp(bay * (0.8 + 0.5 * w1), 0.0, 1.0);
vec2 o = q - vec2(-0.035, -0.055); float bar = exp(-sq(dot(o, normalize(vec2(0.72, -0.69))) / 0.007) - sq(dot(o, normalize(vec2(0.69, 0.72))) / 0.055));
vec2 m = q - vec2(-0.07, 0.265); float m43 = exp(-dot(m, m) * 160.0) * (0.55 + 0.7 * w2) * smoothstep(-0.055, -0.005, m.x + 0.03 + 0.02 * w1);
vec3 col = mix(vec3(0.75, 0.10, 0.17), vec3(0.95, 0.42, 0.44), smoothstep(0.15, 0.8, gas)) * gas;
col += vec3(0.72, 0.95, 0.80) * core * 0.35 + vec3(1.0, 0.62, 0.42) * bar * 0.9 + vec3(0.95, 0.26, 0.32) * m43 * 0.8;
col += vec3(0.16, 0.20, 0.36) * smoothstep(0.5, 0.0, r) * (0.3 + 0.6 * w1) * 0.5;
vec2 n = q - vec2(-0.03, 0.93); col += vec3(0.22, 0.36, 0.75) * exp(-dot(n * vec2(0.8, 1.7), n * vec2(0.8, 1.7)) * 22.0) * (0.25 + 1.1 * w1 * w1);
col += vec3(0.30, 0.05, 0.08) * exp(-dot(q, q) * 2.2) * w1 * 0.35;`,b.m8=`
vec2 q = p + 0.07 * vec2(fbm3(vec3(p * 2.6, 2.0)), fbm3(vec3(p * 2.6, 5.0)));
float w1 = rid(vec3(q * 3.6, 13.0)), w2 = rid(vec3(q * 10.0, 3.0));
float body = exp(-dot(q * vec2(1.35, 2.25), q * vec2(1.35, 2.25)));
float west = exp(-dot(q - vec2(0.16, 0.02), q - vec2(0.16, 0.02)) * 22.0), hour = exp(-dot(q - vec2(0.14, -0.01), q - vec2(0.14, -0.01)) * 900.0);
float east = exp(-dot(q - vec2(-0.13, 0.0), q - vec2(-0.13, 0.0)) * 26.0);
float gas = body * (0.25 + 1.1 * w1 * w1) * (0.7 + 0.6 * w2) * 0.8 + west * (0.6 + 0.6 * w2) + east * (0.35 + 0.5 * w2);
float lane = q.x - 0.03 + 0.42 * q.y + 0.35 * q.y * q.y - 0.03 * fbm3(vec3(q * 6.0, 4.0));
gas *= 1.0 - 0.85 * exp(-sq(lane / (0.035 + 0.03 * w1))) * smoothstep(-0.55, -0.1, q.y) * smoothstep(0.7, 0.2, abs(q.y));
gas *= 1.0 - 0.7 * smoothstep(0.62, 0.95, rid(vec3(q * 5.5, 41.0))) * smoothstep(0.05, 0.35, length(q));
vec3 col = mix(vec3(0.80, 0.09, 0.17), vec3(1.0, 0.46, 0.50), smoothstep(0.35, 1.3, gas)) * gas + vec3(1.0, 0.9, 0.8) * hour * 1.4;
col += vec3(0.25, 0.20, 0.42) * west * 0.35;`,b.rosette=`
vec2 q = p + 0.08 * vec2(fbm3(vec3(p * 2.4, 12.0)), fbm3(vec3(p * 2.4, 25.0)));
float r = length(q), a = atan(q.y, q.x);
float w1 = rid(vec3(q * 3.4, 23.0)), w2 = rid(vec3(q * 9.0, 8.0));
float hole = smoothstep(0.16, 0.42, r + 0.06 * sin(a * 3.0 + 1.0)), out1 = 1.0 - smoothstep(0.55, 1.12, r + 0.16 * fbm3(vec3(q * 2.0, 3.0)));
float gas = hole * out1 * (0.28 + 1.05 * w1 * w1) * (0.65 + 0.7 * w2) * (1.0 + 0.6 * exp(-sq((r - 0.45) / 0.16)));
gas += 0.07 * out1;
float gl = smoothstep(0.55, 0.9, rid(vec3(q * vec2(7.5, 5.0), 61.0))) * exp(-sq((r - 0.5) / 0.2)) * smoothstep(-0.6, 0.5, dot(q, vec2(0.7, 0.7)));
gas *= 1.0 - 0.75 * gl;
vec3 col = mix(vec3(0.78, 0.07, 0.12), vec3(1.0, 0.36, 0.36), smoothstep(0.3, 1.2, gas)) * gas * 1.05;
col += vec3(0.10, 0.34, 0.32) * exp(-sq((r - 0.36) / 0.13)) * (0.3 + 0.7 * w1) * 0.6; `,b.carina=`
vec2 q = p + 0.09 * vec2(fbm3(vec3(p * 2.2, 31.0)), fbm3(vec3(p * 2.2, 37.0)));
float w1 = rid(vec3(q * 3.2, 43.0)), w2 = rid(vec3(q * 9.5, 47.0));
float body = exp(-dot(q - vec2(0.05, 0.05), q - vec2(0.05, 0.05)) * 2.1), core = exp(-dot(q, q) * 26.0);
float gas = body * (0.3 + 1.2 * w1 * w1) * (0.6 + 0.8 * w2) * 0.95 + core * (0.8 + 0.6 * w2);
float v1 = dot(q - vec2(-0.02, -0.16), normalize(vec2(0.86, 0.5))) + 0.05 * fbm3(vec3(q * 5.0, 2.0));
float v2 = dot(q - vec2(-0.02, -0.16), normalize(vec2(-0.5, 0.86))) + 0.05 * fbm3(vec3(q * 5.0, 6.0));
float s1 = smoothstep(-0.05, 0.1, dot(q - vec2(-0.02, -0.16), vec2(-0.5, 0.86))), s2 = smoothstep(-0.05, 0.1, dot(q - vec2(-0.02, -0.16), vec2(0.86, 0.5)));
float lane = exp(-sq(v1 / (0.05 + 0.05 * w1))) * s1 + exp(-sq(v2 / (0.045 + 0.05 * w1))) * s2;
gas *= 1.0 - 0.88 * clamp(lane, 0.0, 1.0);
vec2 k = q - vec2(0.03, 0.0); gas *= 1.0 - 0.8 * exp(-dot(k * vec2(1.6, 1.0), k * vec2(1.6, 1.0)) * 900.0);
vec3 col = mix(vec3(0.72, 0.09, 0.16), vec3(1.0, 0.50, 0.46), smoothstep(0.3, 1.4, gas)) * gas + vec3(0.18, 0.40, 0.46) * core * 0.6;
col += vec3(1.0, 0.72, 0.42) * exp(-dot(q + vec2(0.012, 0.0), q + vec2(0.012, 0.0)) * 9000.0) * 2.5;`,b.eagle=`
vec2 q = p + 0.08 * vec2(fbm3(vec3(p * 2.8, 51.0)), fbm3(vec3(p * 2.8, 57.0)));
float w1 = rid(vec3(q * 3.8, 53.0)), w2 = rid(vec3(q * 10.0, 59.0));
float body = exp(-dot(q * vec2(2.3, 1.7), q * vec2(2.3, 1.7))), wing = exp(-sq((q.y - 0.22 + 0.5 * q.x * q.x) / 0.22) - sq(q.x / 0.75));
float gas = (body * 1.0 + wing * 0.55) * (0.3 + 1.0 * w1 * w1) * (0.65 + 0.7 * w2) + 0.7 * exp(-dot(q - vec2(-0.03, -0.02), q - vec2(-0.03, -0.02)) * 30.0);
gas *= 1.0 - 0.8 * smoothstep(0.1, 0.5, q.y) * exp(-sq((q.x + 0.12 - 0.1 * w1) / 0.10));
float pil = 0.0;
for (int i = 0; i < 3; i++) { float f = float(i); vec2 b = vec2(-0.075 + 0.045 * f, -0.13 - 0.012 * f); vec2 t = b + vec2(0.055, 0.155 - 0.035 * f);
vec2 pa = p + 0.012 * vec2(fbm3(vec3(p * 22.0, f)), fbm3(vec3(p * 22.0, f + 5.0))) * 1.6 - b, ba = t - b; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); pil = max(pil, smoothstep(0.017, 0.004, length(pa - ba * h) - 0.008 * (1.0 - h))); }
gas *= 1.0 - 0.72 * pil * (0.6 + 0.5 * w2);
vec3 col = mix(vec3(0.76, 0.09, 0.14), vec3(1.0, 0.50, 0.42), smoothstep(0.3, 1.2, gas)) * gas + vec3(0.10, 0.28, 0.28) * body * 0.35 * (1.0 - pil);`,b.m45=`
vec3 col = vec3(0.0);
float st = 0.5 + 0.5 * snoise(vec3(dot(p, vec2(0.9, 0.42)) * 3.0, dot(p, vec2(-0.42, 0.9)) * 42.0, 1.0));
float w = rid(vec3(p * 4.0, 71.0)), w2 = rid(vec3(p * 9.0, 73.0));
for (int i = 0; i < 6; i++) {
vec4 s = uS[i]; vec2 v = p - s.xy; v.y += 0.35 * s.w; float r2 = dot(v, v);
float k = s.z * (exp(-r2 * 45.0) * 0.55 + exp(-r2 * 260.0) * 0.6);
col += vec3(0.20, 0.38, 0.95) * k * (0.35 + 0.65 * w * w + 0.4 * st * w2);
}
col += vec3(0.05, 0.09, 0.22) * exp(-dot(p, p) * 3.0) * w * 0.7;`;function x(e,t,n){return new u({uniforms:{uS:{value:n||Array.from({length:6},()=>new p)}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vP; void main(){ vP = position.xy * ${t.toFixed(2)}; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:h+`float sq(float x) { return x * x; }
varying vec2 vP; uniform vec4 uS[6];
float fbm3(vec3 q){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * snoise(q); q = q * 2.03 + 3.7; a *= 0.5; } return s; }
float rid(vec3 q){ q += 0.35 * vec3(snoise(q * 0.7), snoise(q * 0.7 + 9.0), 0.0); float s = 0.0, a = 0.5; for (int i = 0; i < 6; i++) { float n = 1.0 - abs(snoise(q)); s += a * n * n; q = q * 2.09 + 5.1; a *= 0.52; } return clamp(s, 0.0, 1.4); }
void main(){ vec2 p = vP;
${b[e]}
vec2 e = abs(vP) / ${t.toFixed(2)}; float edge = (1.0 - smoothstep(0.72, 1.0, length(e)));
col = max(col, 0.0) * 0.62; float L = max(col.r, max(col.g, col.b)); col *= 1.0 / (1.0 + 0.75 * L);
gl_FragColor = vec4(col * edge, 1.0);
}`})}var S={scene:new e,cam:new m,mesh:new d(new t(2,2))};S.mesh.frustumCulled=!1,S.scene.add(S.mesh);function C(e,t){return new a(e,e,{type:t,generateMipmaps:!0,minFilter:o,magFilter:l})}function w(e,t,n,r){let i=e.getRenderTarget(),a=e.getClearColor(new c),o=e.getClearAlpha();e.setRenderTarget(r),e.setClearColor(0,1),e.clear(),e.render(t,n),e.setRenderTarget(i),e.setClearColor(a,o)}function T(n,a,o){let s=new e,c=new r(2*Math.atan(o/40)*180/Math.PI,1,1,100),l=new v(`m31`,1,{quality:`high`});l.now=!0,c.position.set(0,0,40),c.updateMatrixWorld(),l.mesh.quaternion.copy(y(new f(0,0,-1),new f(0,1,0),_.m31.sky)),s.add(l.mesh);for(let[e,n,r,i,a]of[[0,-.25,.045,.8,.8],[.276,.26,.12,.35,.55]]){let o=new d(new t(2,2),new u({transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 v; void main(){ float r = length(v); if (r > 1.0) discard; gl_FragColor = vec4(vec3(1.0, 0.84, 0.66) * ${i.toFixed(2)} * (exp(-r * 6.0) - 0.0025), 1.0); }`}));o.position.set(e,n,.5),o.scale.set(r*a,r,1),o.rotation.z=a<.7?.17:0,s.add(o)}l.mesh.updateMatrixWorld(),l.update(c,n);let p=C(a,i);return w(n,s,c,p),p.texture}function E(e,{n:t,rc:n,flat:r,seed:i}){let a=document.createElement(`canvas`);a.width=a.height=e;let o=a.getContext(`2d`);o.fillStyle=`#000`,o.fillRect(0,0,e,e),o.globalCompositeOperation=`lighter`;let s=i,c=()=>(s=s*16807%2147483647)/2147483647,l=e/2,u=(e,t)=>{let[n,r,i]=g(e),a=e=>Math.round(255*Math.min(1,e)**(1/2.2));return`rgba(${a(n)},${a(r)},${a(i)},${t})`},d=o.createRadialGradient(l,l,0,l,l,l);for(let e=0;e<=24;e++){let t=(e/24)**2,r=1/Math.sqrt(1+(t/n)**2)-1/Math.sqrt(1+(1/n)**2);d.addColorStop(t,`rgba(255,226,186,${Math.max(0,.62*r*r).toFixed(4)})`)}o.save(),o.translate(0,l*(1-r)),o.scale(1,r),o.fillStyle=d,o.fillRect(0,0,e,e),o.restore();for(let i=0;i<t;i++){let t=c(),i=n*Math.sqrt((1+1/(n*n))**t-1);if(c()<i*i)continue;let a=c()*2*Math.PI,s=c()**.42,d=s>.35&&s<.6&&c()<.4?9e3+5e3*c():4100+2100*s+300*c(),f=l+Math.cos(a)*i*l,p=l+Math.sin(a)*i*l*r,m=e/1024*(.75+1.9*(1-s)**2.2),h=.25+.75*(1-s)**1.1,g=o.createRadialGradient(f,p,0,f,p,m*2.2);g.addColorStop(0,u(d,h)),g.addColorStop(.35,u(d,h*.55)),g.addColorStop(1,`rgba(0,0,0,0)`),o.fillStyle=g,o.fillRect(f-m*2.2,p-m*2.2,m*4.4,m*4.4)}return k(a)}function D(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=e;let i=r.getContext(`2d`),a=i.createImageData(e,e),o=e/2,s=35/3600/(t/2)/n*o,c=54*Math.PI/180,l=[[0,0,g(4100),1.5],[-Math.sin(c)*s,-Math.cos(c)*s,g(13200),.55]].map(([e,t,n,r])=>[o+e+.35*Math.sin(c)*s,o+t+.35*Math.cos(c)*s,n.map(e=>e**1.6),r]);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=(t*e+n)*4,i=[0,0,0];for(let[r,a,o,s]of l){let c=Math.hypot(n-r,t-a)/e*64,l=Math.max(c*1.5,.001),u=l<.05?1:(2*O(l)/l)**2;for(let e=0;e<3;e++)i[e]+=s*(u*2.4*(.4+.6*o[e])*(c<1.2?1:o[e])+.1*o[e]*Math.exp(-c/2.6))}for(let e=0;e<3;e++)a.data[r+e]=255*Math.min(1,i[e])**(1/2.2);a.data[r+3]=255}return i.putImageData(a,0,0),k(r)}function O(e){if(e<3){let t=(e/3)**2;return e*(.5+t*(-.56249985+t*(.21093573+t*(-.03954289+t*(.00443319-t*31761e-8)))))}let t=3/e,n=.79788456+t*(156e-8+t*(.01659667+t*17105e-8)),r=e-2.35619449+t*(.12499612+t*(565e-7-t*.00637879));return n*Math.cos(r)/Math.sqrt(e)}function k(e){let t=new s(e);return t.colorSpace=n,t.anisotropy=4,t}async function A(e,t,{crop:n=[0,0,1,1],rot:r=0,feather:i=.25}){let a=new Image;a.src=e,await a.decode();let o=document.createElement(`canvas`);o.width=o.height=t;let s=o.getContext(`2d`),c=(n[2]-n[0])*a.width,l=(n[3]-n[1])*a.height,u=t/Math.max(c,l);if(s.translate(t/2,t/2),s.rotate(-r*Math.PI/180),s.drawImage(a,n[0]*a.width,n[1]*a.height,c,l,-c*u/2,-l*u/2,c*u,l*u),i){s.globalCompositeOperation=`destination-in`,s.scale(c*u/t,l*u/t);let e=s.createRadialGradient(0,0,t/2*(1-i)*.8,0,0,t/2);e.addColorStop(0,`#000`),e.addColorStop(1,`rgba(0,0,0,0)`),s.fillStyle=e,s.fillRect(-t/2,-t/2,t,t)}return k(o)}var j={m42:{sh:`m42`,pad:1.6},m8:{sh:`m8`,pad:1.5},ngc2237:{sh:`rosette`,pad:1.5},ngc3372:{sh:`carina`,pad:1.6},m16:{sh:`eagle`,pad:1.6},b33:{img:`horsehead.webp`,pad:.75,rot:-90,feather:.3},m45:{sh:`m45`,pad:1.4},m44:{none:!0},m31:{m31:!0,pad:1.05},albireo:{dbl:!0,pad:2},m13:{glob:{n:9e3,rc:.075,flat:.95,seed:4211},pad:1.25},omegacen:{glob:{n:2e4,rc:.12,flat:.85,seed:977},pad:1.25},ngc2070:{img:`tarantula.webp`,pad:1.6,crop:[.1,0,.75,1]},m1:{img:`crab.webp`,pad:1.2,feather:.12},ngc7293:{img:`helix.webp`,pad:3.4,feather:.05},ngc3132:{img:`southern-ring.webp`,pad:1.7,crop:[0,0,.49,1]},m57:{img:`art-ring.webp`,pad:2.5,crop:[.1875,0,.8125,1]},ngc6543:{img:`art-cats-eye.webp`,pad:3.2,crop:[.1875,0,.8125,1]},ngc6992:{img:`art-veil.webp`,pad:1.05,crop:[.1875,0,.8125,1],feather:.02}},M=e=>j[e]&&j[e].pad||1;async function N(e,t,{small:n=!1,base:r=`./`,bright:a=null}={}){let o=j[t.id];if(!o||o.none)return null;let s=n?512:1024;if(o.m31)return T(e,s*2>2048?2048:s*2,o.pad);if(o.glob)return E(s,o.glob);if(o.dbl)return D(256,t.size,o.pad);if(o.img)return A(`${r}nebulae/${o.img}`,s,o);let c=x(o.sh,o.pad,a),l=C(s,i);return S.mesh.material=c,w(e,S.scene,S.cam,l),c.dispose(),l.texture}export{M as artPad,N as paintDso};