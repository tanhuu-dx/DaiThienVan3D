import{f as e,yn as t}from"./three.core-BUPaVTbj.js";import{a as n,c as r,i,l as a,r as o}from"./CSS2DRenderer-BUfqY7Wx.js";import{_ as s,f as c}from"./astro-tzMwDune.js";import{r as l}from"./bodies-ALuQo7mh.js";var u=.01720209895,d=u*u,f=173.1446326742,p=149597870.7,m=Math.cbrt(2),h=1/(2-m),g=-m/(2-m),_=[h/2,(g+h)/2,(g+h)/2,h/2],v=[h,g,h],y=class{constructor(){this.bodies=[],this.t=0,this.eta=.012,this.maxDt=2,this.sunNews=null,this.events=[],this.steps=0}add(e){let t={alive:!0,ax:0,ay:0,az:0,...e};return this.bodies.push(t),t}get(e){return this.bodies.find(t=>t.id===e&&t.alive)}sunMassFor(e,t){let n=this.sunNews;if(!n||e===t)return t.m;let r=Math.hypot(e.x-n.x,e.y-n.y,e.z-n.z);return this.t<n.t0+r/173.1446326742?n.mOld:n.mNew}newsArrived(e){let t=this.sunNews;return!t||this.t>=t.t0+Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)/f}setSunMass(e,t=!0){let n=this.get(`sun`);n&&(this.sunNews=t?{t0:this.t,mOld:n.m,mNew:e,x:n.x,y:n.y,z:n.z}:null,n.m=e)}accel(){let e=this.bodies,t=e.length,n=this.sunNews?e.find(e=>e.id===`sun`):null;for(let n=0;n<t;n++)e[n].ax=e[n].ay=e[n].az=0;for(let r=0;r<t;r++){let i=e[r];if(i.alive)for(let a=r+1;a<t;a++){let t=e[a];if(!t.alive)continue;let r=t.x-i.x,o=t.y-i.y,s=t.z-i.z,c=r*r+o*o+s*s+1e-20,l=1/(c*Math.sqrt(c)),u=t===n?this.sunMassFor(i,n):t.m,f=i===n?this.sunMassFor(t,n):i.m,p=d*u*l,m=d*f*l;i.ax+=r*p,i.ay+=o*p,i.az+=s*p,t.ax-=r*m,t.ay-=o*m,t.az-=s*m}}}pickDt(){let e=this.bodies,t=this.maxDt;for(let n=0;n<e.length;n++){let r=e[n];if(r.alive)for(let i=n+1;i<e.length;i++){let n=e[i];if(!n.alive)continue;let a=n.x-r.x,o=n.y-r.y,s=n.z-r.z,c=a*a+o*o+s*s,l=d*(r.m+n.m);if(l<=0)continue;let u=Math.sqrt(c),f=Math.sqrt(c*u/l),p=n.vx-r.vx,m=n.vy-r.vy,h=n.vz-r.vz,g=u/(Math.sqrt(p*p+m*m+h*h)+1e-30),_=Math.min(f,g*3);t=Math.min(t,_*this.eta)}}return Math.max(t,1e-7)}step(e){let t=this.bodies;for(let n=0;n<4;n++){let r=_[n]*e;for(let e of t)e.alive&&(e.x+=e.vx*r,e.y+=e.vy*r,e.z+=e.vz*r);if(n===3)break;this.t+=_[n]*e,this.accel();let i=v[n]*e;for(let e of t)e.alive&&(e.vx+=e.ax*i,e.vy+=e.ay*i,e.vz+=e.az*i)}this.t+=_[3]*e,this.steps++,this.collide(),this.onStep&&this.onStep()}advance(e,t=4e3,n=7){let r=this.t,i=this.t+e,a=typeof performance<`u`?performance:Date,o=a.now(),s=0,c=!1;for(;this.t<i-1e-12&&s<t;){let e=Math.min(this.pickDt(),i-this.t);if(this.step(e),s++,!(s&15)&&a.now()-o>n){c=!0;break}}return this.lastSteps=s,this.lagging=s>=t||c,this.t-r}collide(){let e=this.bodies;for(let t=0;t<e.length;t++){let n=e[t];if(n.alive)for(let r=t+1;r<e.length;r++){let t=e[r];if(!t.alive)continue;let i=Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z);i<n.r+t.r&&this.merge(n,t,i)}}}merge(e,t){let n=e.m>=t.m?e:t,r=n===e?t:e,i=Math.hypot(e.vx-t.vx,e.vy-t.vy,e.vz-t.vz)*p/86400,a=e.m+t.m;a>0&&(n.x=(e.x*e.m+t.x*t.m)/a,n.y=(e.y*e.m+t.y*t.m)/a,n.z=(e.z*e.m+t.z*t.m)/a,n.vx=(e.vx*e.m+t.vx*t.m)/a,n.vy=(e.vy*e.m+t.vy*t.m)/a,n.vz=(e.vz*e.m+t.vz*t.m)/a),n.m=a,r.alive=!1,r.mergedInto=n.id,this.events.push({type:`merge`,t:this.t,big:n.id,small:r.id,v:i})}barycenter(e=this.bodies,t={x:0,y:0,z:0,m:0}){let n=0,r=0,i=0,a=0;for(let t of e)t.alive&&(n+=t.m,r+=t.x*t.m,i+=t.y*t.m,a+=t.z*t.m);return t.m=n,t.x=n?r/n:0,t.y=n?i/n:0,t.z=n?a/n:0,t}energy(){let e=0,t=this.bodies.filter(e=>e.alive);for(let n of t)e+=.5*n.m*(n.vx*n.vx+n.vy*n.vy+n.vz*n.vz);for(let n=0;n<t.length;n++)for(let r=n+1;r<t.length;r++){let i=t[n],a=t[r];e-=d*i.m*a.m/Math.hypot(a.x-i.x,a.y-i.y,a.z-i.z)}return e}orbit(e,t){let n=e.x-t.x,r=e.y-t.y,i=e.z-t.z,a=e.vx-t.vx,o=e.vy-t.vy,s=e.vz-t.vz,c=Math.hypot(n,r,i),l=a*a+o*o+s*s,u=d*(e.m+t.m),f=l/2-u/c,p=r*s-i*o,m=i*a-n*s,h=n*o-r*a,g=p*p+m*m+h*h,_=Math.sqrt(Math.max(0,1+2*f*g/(u*u)));if(f>=0||u<=0)return{bound:!1,r:c,e:_,v:Math.sqrt(l)};let v=-u/(2*f);return{bound:!0,a:v,e:_,r:c,v:Math.sqrt(l),period:2*Math.PI*Math.sqrt(v*v*v/u),peri:v*(1-_),apo:v*(1+_)}}},b={sun:{m:1,rKm:695700,name:`Mặt Trời`,color:`#ffb547`},mercury:{m:1.66012e-7,rKm:2439.7,name:`Sao Thủy`,color:`#b8b2a8`,tex:`mercurymap.webp`},venus:{m:244784e-11,rKm:6051.8,name:`Sao Kim`,color:`#e8c98a`,tex:`venusmap.webp`},earth:{m:300349e-11,rKm:6371,name:`Trái Đất`,color:`#4aa3ff`},moon:{m:3.6943e-8,rKm:1737.4,name:`Mặt Trăng`,color:`#c9ccd6`,tex:`moon.webp`},mars:{m:3.22715e-7,rKm:3389.5,name:`Sao Hỏa`,color:`#e0703f`,tex:`marsmap1k.webp`},jupiter:{m:954792e-9,rKm:69911,name:`Sao Mộc`,color:`#d8a46a`,tex:`jupitermap.webp`},saturn:{m:285886e-9,rKm:58232,name:`Sao Thổ`,color:`#e8d29a`,tex:`saturnmap.webp`},uranus:{m:436624e-10,rKm:25362,name:`Sao Thiên Vương`,color:`#9fe3ee`,tex:`uranusmap.webp`},neptune:{m:515138e-10,rKm:24622,name:`Sao Hải Vương`,color:`#5a7dff`,tex:`neptunemap.webp`}},x=[`sun`,`mercury`,`venus`,`earth`,`moon`,`mars`,`jupiter`,`saturn`,`uranus`,`neptune`];function S(e,t,n=.25){let r=e(t-n),i=e(t+n),a=e(t);return{x:a.x,y:a.y,z:a.z,vx:(i.x-r.x)/(2*n),vy:(i.y-r.y)/(2*n),vz:(i.z-r.z)/(2*n)}}function C(e){let t=[];t.push({id:`sun`,m:1,r:b.sun.rKm/p,x:0,y:0,z:0,vx:0,vy:0,vz:0});for(let n of l){if(!b[n.id])continue;let r=S(e=>c(n.el,e,{}),e);if(n.id===`earth`){let n=b.earth.m,i=b.moon.m,a=S(e=>{let t=s(e,{});return{x:t.x/p,y:t.y/p,z:t.z/p}},e,.02),o=i/(n+i),c=n/(n+i);t.push({id:`earth`,m:n,r:6371/p,x:r.x-o*a.x,y:r.y-o*a.y,z:r.z-o*a.z,vx:r.vx-o*a.vx,vy:r.vy-o*a.vy,vz:r.vz-o*a.vz}),t.push({id:`moon`,m:i,r:1737.4/p,x:r.x+c*a.x,y:r.y+c*a.y,z:r.z+c*a.z,vx:r.vx+c*a.vx,vy:r.vy+c*a.vy,vz:r.vz+c*a.vz})}else t.push({id:n.id,m:b[n.id].m,r:b[n.id].rKm/p,...r})}let n=0,r={x:0,y:0,z:0,vx:0,vy:0,vz:0};for(let e of t){n+=e.m;for(let t of Object.keys(r))r[t]+=e[t]*e.m}for(let e of t)for(let t of Object.keys(r))e[t]-=r[t]/n;return t}function w(){return new t({uniforms:{uTime:{value:0},uColor:{value:new e(1,.9,.75)},uGain:{value:1.6},uBands:{value:0},uSpots:{value:1},uScale:{value:1}},vertexShader:r+`
      varying vec3 vObj; varying vec3 vN; varying vec3 vV;
      void main(){
        vObj = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      `+a+`}`,fragmentShader:i+n+`
      uniform float uTime; uniform vec3 uColor; uniform float uGain; uniform float uBands; uniform float uSpots; uniform float uScale;
      varying vec3 vObj; varying vec3 vN; varying vec3 vV;
      void main(){
        vec3 p = normalize(vObj);
        float t = uTime;
        float large = fbm(p * 2.0 * uScale + vec3(t * 0.012, 0.0, -t * 0.009));
        float cells = snoise(p * 24.0 * uScale + vec3(0.0, t * 0.07, t * 0.035));
        float fine = snoise(p * 64.0 * uScale - vec3(t * 0.12));
        float gran = 0.5 + 0.5 * (0.7 * cells + 0.3 * fine);
        // dải mây (sao lùn nâu): nhiễu kéo dài theo vĩ độ
        float band = snoise(vec3(p.y * 9.0, p.y * 3.0 + large, t * 0.01)) * 0.5 + 0.5;
        float spotN = fbm(p * 1.4 + vec3(-t * 0.002, 3.1, 0.0));
        float spots = smoothstep(0.45, 0.6, spotN) * smoothstep(0.85, 0.35, abs(p.y)) * uSpots;
        float mu = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
        float limb = pow(mu, 0.5);
        float h = 0.6 + 0.28 * large + 0.24 * (gran - 0.5);
        h = mix(h, 0.35 + 0.65 * band, uBands);
        vec3 cool = uColor * vec3(0.75, 0.42, 0.25);
        vec3 hot = uColor * 1.25 + vec3(0.12);
        vec3 col = mix(cool, uColor, smoothstep(0.2, 0.6, h));
        col = mix(col, hot, smoothstep(0.62, 0.95, h));
        col *= mix(1.0, 0.18, spots);
        col *= mix(0.32, 1.0, limb) * uGain;
        gl_FragColor = vec4(col, 1.0);
      `+o+`}`})}function T(){return new t({uniforms:{uTime:{value:0},uColor:{value:new e(1,.7,.35)},uIntensity:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:r+`
      varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+a+`}`,fragmentShader:i+n+`
      uniform float uTime; uniform vec3 uColor; uniform float uIntensity;
      varying vec2 vUv;
      void main(){
        vec2 q = (vUv - 0.5) * 2.0;
        float r = length(q);
        float a = atan(q.y, q.x);
        float k = 0.2 / max(r, 0.2);
        float rays = snoise(vec3(cos(a) * 3.0, sin(a) * 3.0, uTime * 0.03)) * 0.5 + 0.5;
        float rays2 = snoise(vec3(cos(a) * 11.0, sin(a) * 11.0, uTime * 0.05 + 4.0)) * 0.5 + 0.5;
        float streak = mix(0.55, 1.35, rays) * mix(0.8, 1.2, rays2);
        float glow = pow(k, 2.4) * 1.5 + pow(k, 1.2) * 0.2 * streak + pow(k, 6.0) * 2.2;
        glow *= smoothstep(1.0, 0.55, r);
        vec3 col = mix(uColor, vec3(1.0, 0.95, 0.88), pow(k, 3.0) * 0.6);
        gl_FragColor = vec4(col * glow * uIntensity, 1.0);
      `+o+`}`})}export{C as a,d as c,x as i,y as l,w as n,p as o,b as r,f as s,T as t};