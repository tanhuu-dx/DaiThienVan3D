import{$ as e,K as t,Pn as n,S as r,Sn as i,Un as a,d as o,f as s,ln as c,nt as l,sn as u,vn as d,yn as f}from"./three.core-BUPaVTbj.js";import{a as p,c as m,i as h,l as g,r as _}from"./CSS2DRenderer-BUfqY7Wx.js";import{a as v}from"./bodies-ALuQo7mh.js";import{i as y,n as b}from"./common-pmbaa34g.js";import{I as x}from"./index-DSgk-Dj6.js";import{r as S,s as C}from"./earthHistory-D1EgpEEL.js";var w={file:`paleodem_atlas.webp`,w:360,h:181,cols:10,count:109,hMax:1e4},T=[0,5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95,100,105,110,115,120,125,130,135,140,145,150,155,160,165,170,175,180,185,190,195,200,205,210,215,220,225,230,235,240,245,250,255,260,265,270,275,280,285,290,295,300,305,310,315,320,325,330,335,340,345,350,355,360,365,370,375,380,385.2,390.5,395,400,405,410,415,420,425,430,435,440,445,450,455,460,465,470,475,480,485,490,495,500,505,510,515,520,525,530,535,540],E=Math.PI/180,D=6371e3;function O(e,t){let n=Math.cos(e*E);return new a(n*Math.cos(t*E),Math.sin(e*E),-n*Math.sin(t*E))}var k=`
  uniform highp sampler2DArray uDem;
  uniform float uL0, uL1, uMix, uProc, uMa, uThresh, uCluster, uIslands;
  uniform vec3 uClusterDir;
  float decodeH(float v){ float s = (v * 255.0 - 127.5) / 127.5; return sign(s) * s * s * ${w.hMax.toFixed(1)}; }
  vec2 uvOf(vec3 n){
    float lat = asin(clamp(n.y, -1.0, 1.0));
    float lon = atan(-n.z, n.x);
    return vec2(lon / 6.2831853 + 0.5 + 0.5 / ${w.w.toFixed(1)}, (1.5707963 - lat) / 3.1415927 * (180.0 / ${w.h.toFixed(1)}) + 0.5 / ${w.h.toFixed(1)});
  }
  // địa hình minh họa trước 540 triệu năm: lục địa từ nhiễu, có lực "gom" về một siêu lục địa
  float procH(vec3 n){
    float a = uMa * 0.0021;
    vec3 p = vec3(cos(a) * n.x - sin(a) * n.z, n.y, sin(a) * n.x + cos(a) * n.z);
    float c = fbm(p * 1.55 + vec3(3.1, 1.7, -2.3)) + uCluster * 0.6 * (dot(n, uClusterDir) - 0.35);
    float land = c - uThresh;
    float isl = smoothstep(0.62, 0.8, snoise(p * 9.0 + 4.0)) * uIslands;
    float h = land > 0.0 ? 150.0 + land * 5200.0 : -3800.0 + max(land + 0.18, 0.0) * 18000.0;
    return max(h, isl > 0.01 ? mix(h, 600.0, isl) : h);
  }
  // lấy mẫu bậc ba B-spline bằng 4 lần lấy mẫu song tuyến: bờ biển cong mượt thay vì bậc thang theo ô 1°
  vec4 cubicW(float v){
    vec4 m = vec4(1.0, 2.0, 3.0, 4.0) - v;
    vec4 s = m * m * m;
    float x = s.x, y = s.y - 4.0 * s.x, z = s.z - 4.0 * s.y + 6.0 * s.x;
    return vec4(x, y, z, 6.0 - x - y - z) / 6.0;
  }
  float bicubic(vec2 uv, float layer){
    vec2 size = vec2(${w.w.toFixed(1)}, ${w.h.toFixed(1)});
    vec2 st = uv * size - 0.5;
    vec2 f = fract(st);
    st -= f;
    vec4 xc = cubicW(f.x), yc = cubicW(f.y);
    vec4 c = st.xxyy + vec2(-0.5, 1.5).xyxy;
    vec4 sm = vec4(xc.xz + xc.yw, yc.xz + yc.yw);
    vec4 o = (c + vec4(xc.yw, yc.yw) / sm) / size.xxyy;
    float s0 = texture(uDem, vec3(o.xz, layer)).r, s1 = texture(uDem, vec3(o.yz, layer)).r;
    float s2 = texture(uDem, vec3(o.xw, layer)).r, s3 = texture(uDem, vec3(o.yw, layer)).r;
    float sx = sm.x / (sm.x + sm.y), sy = sm.z / (sm.z + sm.w);
    return mix(mix(s3, s2, sx), mix(s1, s0, sx), sy);
  }
  float elevHQ(vec3 n){
    float h = 0.0;
    if (uProc < 0.999){
      vec2 uv = uvOf(n);
      h = mix(decodeH(bicubic(uv, uL0)), decodeH(bicubic(uv, uL1)), uMix);
    }
    if (uProc > 0.001) h = mix(h, procH(n), uProc);
    return h;
  }
  float elevAt(vec3 n){
    float h = 0.0;
    if (uProc < 0.999){
      vec2 uv = uvOf(n);
      float h0 = decodeH(texture(uDem, vec3(uv, uL0)).r);
      float h1 = decodeH(texture(uDem, vec3(uv, uL1)).r);
      h = mix(h0, h1, uMix);
    }
    if (uProc > 0.001) h = mix(h, procH(n), uProc);
    return h;
  }
`;function A(e){return new f({uniforms:{uDem:{value:e},uL0:{value:0},uL1:{value:0},uMix:{value:0},uProc:{value:0},uMa:{value:0},uThresh:{value:.2},uCluster:{value:0},uIslands:{value:0},uClusterDir:{value:new a(1,0,0)},uSea:{value:0},uExag:{value:25},uIceN:{value:90},uIceS:{value:90},uSnowball:{value:0},uVeg:{value:1},uMagma:{value:0},uSunDir:{value:new a(.3,.5,.8).normalize()},uTime:{value:0},uOceanTint:{value:new s(1,1,1)}},vertexShader:m+p+k+`
      uniform float uSea, uExag;
      varying vec3 vN; varying vec3 vPw;
      void main(){
        vec3 n = normalize(position);
        float hs = elevAt(n) - uSea;
        float r = 1.0 + max(hs, 0.0) / ${D.toFixed(1)} * uExag;
        vec4 wp = modelMatrix * vec4(n * r, 1.0);
        vN = n; vPw = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      `+g+`}`,fragmentShader:h+p+k+`
      uniform float uSea, uExag, uIceN, uIceS, uSnowball, uVeg, uMagma, uTime;
      uniform vec3 uSunDir, uOceanTint;
      varying vec3 vN; varying vec3 vPw;
      void main(){
        vec3 n = normalize(vN);
        float h = elevHQ(n);
        float hs = h - uSea;
        float latD = degrees(asin(clamp(n.y, -1.0, 1.0)));
        // pháp tuyến nổi khối từ độ dốc địa hình (sai phân theo hướng đông và bắc, bước ~0,7°)
        vec3 east = normalize(cross(vec3(0.0, 1.0, 0.0), n) + vec3(1e-5, 0.0, 0.0));
        vec3 north = normalize(cross(n, east));
        float e = 0.012;
        float hE = elevAt(normalize(n + east * e)) - uSea, hN = elevAt(normalize(n + north * e)) - uSea;
        float k = uExag * 1.0 / (${D.toFixed(1)} * e) * 6.0;
        vec3 N = hs > 0.0 ? normalize(n - east * (max(hE, 0.0) - hs) * k - north * (max(hN, 0.0) - hs) * k) : n;
        vec3 V = normalize(cameraPosition - vPw);
        float diff = max(dot(N, uSunDir), 0.0);
        float grain = fbm(n * 38.0) * 0.5 + 0.5;
        vec3 col;
        bool sea = hs <= 0.0;
        if (sea){
          float d = -hs;
          vec3 shallow = vec3(0.16, 0.56, 0.62), mid = vec3(0.05, 0.22, 0.46), deep = vec3(0.012, 0.06, 0.2);
          col = mix(shallow, mid, smoothstep(0.0, 250.0, d));
          col = mix(col, deep, smoothstep(250.0, 4500.0, d)) * uOceanTint;
          // bờ biển: viền sáng mảnh nơi nước nông sát bờ
          col += vec3(0.08, 0.12, 0.1) * (1.0 - smoothstep(0.0, 40.0, d));
        } else {
          float hi = smoothstep(200.0, 1500.0, hs), mt = smoothstep(1500.0, 3800.0, hs);
          vec3 rock = mix(vec3(0.42, 0.36, 0.31), vec3(0.56, 0.47, 0.39), grain);
          vec3 green = mix(vec3(0.16, 0.33, 0.12), vec3(0.26, 0.4, 0.17), grain);
          float al = abs(latD);
          // dải sa mạc cận nhiệt đới (~15–32°) và lãnh nguyên vĩ độ cao — khí hậu theo vĩ độ, gần đúng
          float desert = smoothstep(12.0, 18.0, al) * (1.0 - smoothstep(30.0, 36.0, al));
          vec3 sand = mix(vec3(0.72, 0.6, 0.42), vec3(0.8, 0.7, 0.5), grain);
          vec3 tundra = vec3(0.45, 0.43, 0.36);
          vec3 veg = mix(green, sand, desert * 0.75);
          veg = mix(veg, tundra, smoothstep(55.0, 68.0, al));
          col = mix(rock, veg, uVeg * (1.0 - hi * 0.6));
          col = mix(col, vec3(0.5, 0.42, 0.34), hi * 0.5);
          col = mix(col, vec3(0.62, 0.58, 0.55), mt);
          // tuyết trên núi cao (đường tuyết thấp dần về phía cực)
          float snowLine = 5200.0 * cos(radians(al)) + 300.0;
          col = mix(col, vec3(0.93, 0.95, 0.98), smoothstep(snowLine - 400.0, snowLine + 300.0, hs));
        }
        // băng hà theo vĩ độ của thời kỳ; biển đóng băng mỏng hơn, ở xa cực hơn một chút
        float iceLat = latD > 0.0 ? uIceN : uIceS;
        float ice = smoothstep(iceLat - 1.5, iceLat + 2.0, abs(latD) + (sea ? -4.0 : 0.0) + (grain - 0.5) * 6.0);
        // quả cầu tuyết: băng phủ gần hết, còn vệt nước mở ở xích đạo khi chưa đóng kín
        float sb = smoothstep(0.0, 1.0, uSnowball * (0.75 + 0.5 * smoothstep(0.0, 25.0, abs(latD) + grain * 8.0)));
        ice = max(ice, sb);
        col = mix(col, mix(vec3(0.86, 0.92, 0.98), vec3(0.95, 0.97, 1.0), grain), ice);
        // ánh sáng: khuếch tán + bầu trời + phản chiếu mặt biển
        vec3 lit = col * (0.16 + 1.05 * diff);
        if (sea && ice < 0.5){
          vec3 Hh = normalize(uSunDir + V);
          lit += vec3(1.0, 0.95, 0.85) * pow(max(dot(n, Hh), 0.0), 60.0) * 0.35;
        }
        // đại dương magma: tự phát sáng, nứt vỏ
        if (uMagma > 0.001){
          float cr = pow(1.0 - abs(snoise(n * 7.0 + vec3(uTime * 0.03, 0.0, 0.0))), 6.0);
          float cr2 = pow(1.0 - abs(snoise(n * 19.0 - vec3(0.0, uTime * 0.05, 0.0))), 8.0);
          vec3 crust = vec3(0.09, 0.05, 0.04) * (0.4 + diff);
          vec3 glow = vec3(1.6, 0.45, 0.08) * (cr * 1.3 + cr2 * 0.7) + vec3(0.25, 0.05, 0.0);
          lit = mix(lit, crust + glow, uMagma);
        }
        gl_FragColor = vec4(lit, 1.0);
      `+_+`}`})}function j(e){e=Math.min(.6,Math.max(.002,e));let t=1-e,n=Math.sqrt(-2*Math.log(Math.min(t,1-t))),r=n-(2.515517+.802853*n+.010328*n*n)/(1+1.432788*n+.189269*n*n+.001308*n*n*n);return t<.5&&(r=-r),r*.22}var M=class{constructor(e,t=`high`){this.assets=e,this.scene=new d,this.scene.background=new s(`#010205`),this.bg=b(5e3),this.bg.material.uniforms.uOpacity.value=.6,this.scene.add(this.bg),this.bloom=.35,this.ma=0,this.seaUser=0,this.exag=25,this.iceOn=!0,this.spin=!0,this.ready=!1,this.layers=T.length;let n=new r(new Uint8Array([127]),1,1,1);n.format=u,n.needsUpdate=!0,this.mat=A(n);let o=t===`low`?[256,128]:t===`medium`?[320,160]:[420,210];this.globe=new l(new i(1,o[0],o[1]),this.mat),this.scene.add(this.globe),this.atmo=new l(new i(1.025,96,48),x(1.025)),this.scene.add(this.atmo),this.superLabel=y(`Pangaea`,`#ffd36a`,null,`region`),this.scene.add(this.superLabel),this.vnPin=y(`Việt Nam`,`#ff6a6a`,null,``),this.vnPin.position.copy(O(16,106).multiplyScalar(1.03)),this.scene.add(this.vnPin),this.sunDir=new a,this.loadDem()}loadDem(){let e=new Image;e.decoding=`async`,e.onload=()=>{let{w:i,h:a,cols:s,count:l}=w,d=document.createElement(`canvas`);d.width=e.width,d.height=e.height;let f=d.getContext(`2d`,{willReadFrequently:!0});f.drawImage(e,0,0);let p=f.getImageData(0,0,e.width,e.height).data,m=new Uint8Array(i*a*l);for(let t=0;t<l;t++){let n=Math.floor(t/s),r=t%s;for(let o=0;o<a;o++){let s=((n*a+o)*e.width+r*i)*4,c=(t*a+o)*i;for(let e=0;e<i;e++)m[c+e]=p[s+e*4]}}let h=new r(m,i,a,l);h.format=u,h.type=n,h.minFilter=t,h.magFilter=t,h.wrapS=c,h.wrapT=o,h.unpackAlignment=1,h.needsUpdate=!0,this.mat.uniforms.uDem.value=h,this.dem=m,this.ready=!0,this.statsKey=``,this.onReady&&this.onReady()},e.onerror=()=>console.warn(`Không tải được ảnh địa hình cổ`,w.file),e.src=v(w.file)}frameAt(e){let t=T;if(e<=t[0])return[0,0,0];if(e>=t[t.length-1])return[t.length-1,t.length-1,0];let n=0;for(;n<t.length-2&&e>t[n+1];)n++;return[n,n+1,(e-t[n])/(t[n+1]-t[n])]}decode(e){let t=(e-127.5)/127.5;return Math.sign(t)*t*t*w.hMax}stats(){if(!this.ready||this.ma>540)return null;let[e,t,n]=this.frameAt(this.ma),r=this.sea,i=`${e}|${t}|${n.toFixed(2)}|${r.toFixed(0)}`;if(i===this.statsKey)return this.lastStats;let{w:o,h:s}=w,c=0,l=0,u=new a;for(let i=0;i<s;i++){let a=90-i,d=Math.cos(a*E);for(let f=0;f<o;f++){let p=i*o+f,m=this.decode(this.dem[e*o*s+p])*(1-n)+this.decode(this.dem[t*o*s+p])*n;if(l+=d,m>r){c+=d;let e=f-180;u.x+=d*Math.cos(a*E)*Math.cos(e*E),u.y+=d*Math.sin(a*E),u.z+=-d*Math.cos(a*E)*Math.sin(e*E)}}}return this.statsKey=i,this.lastStats={land:c/l,centroid:u.lengthSq()>0?u.normalize():null,spread:u.length()},this.lastStats}get sea(){return this.seaUser}enter(e,t){this.controls=t,this.cam=e,t.enabled=!0,t.minDistance=1.25,t.maxDistance=9,this._auto={on:t.autoRotate,speed:t.autoRotateSpeed},e.fov=40,e.near=.01,e.updateProjectionMatrix(),t.target.set(0,0,0),e.position.copy(O(18,30).multiplyScalar(e.aspect<1?7.6:4.4)),this.lookAt=null}leave(){this.controls&&(this.controls.autoRotate=this._auto?this._auto.on:!1,this.controls.autoRotateSpeed=this._auto?this._auto.speed:2,this.controls.minDistance=0,this.controls.maxDistance=1/0),this.cam&&(this.cam.near=.001,this.cam.updateProjectionMatrix())}look(e,t,n){this.lookAt={dir:O(e,t),dist:n||null,t:0}}update(t,n,r,i,o=.016){o=Math.min(o,.1),this.kid=i;let s=this.mat.uniforms,c=this.ma,[l,u,d]=this.frameAt(Math.min(c,540));s.uL0.value=l,s.uL1.value=u,s.uMix.value=d;let f=this.ready?e.smoothstep(c,540,575):1;s.uProc.value=f,s.uMa.value=c;let p=c>4300?.004:c>3800?.02:c>2500?e.lerp(.18,.04,(c-2500)/1300):.24;s.uThresh.value=j(p);let m=(e,t)=>Math.max(0,1-Math.abs(c-e)/t);s.uCluster.value=Math.max(m(1800,260),m(1e3,280),m(620,60)*.4);let h=c>1400?O(-10,40):O(5,-20);s.uClusterDir.value.copy(h),s.uIslands.value=+(c>3800&&c<4450),s.uMagma.value=e.smoothstep(c,4430,4500),s.uTime.value=n,s.uSea.value=this.sea,s.uExag.value=this.exag;let g=S(c);s.uIceN.value=this.iceOn?g.n:90,s.uIceS.value=this.iceOn?g.s:90,s.uSnowball.value=this.iceOn?g.snowball:0,s.uVeg.value=C(c);let _=e.smoothstep(c,2300,2700)*(1-e.smoothstep(c,4300,4450));s.uOceanTint.value.setRGB(1-.1*_,1+.08*_,1-.15*_);let v=r.position.clone().normalize(),y=new a(0,1,0).applyQuaternion(r.quaternion),b=new a(1,0,0).applyQuaternion(r.quaternion);this.sunDir.copy(v).multiplyScalar(.72).addScaledVector(y,.42).addScaledVector(b,-.55).normalize(),s.uSunDir.value.copy(this.sunDir);let x=this.atmo.material.uniforms;x.uSun.value.copy(this.sunDir).multiplyScalar(100),x.uCenter.value.set(0,0,0),x.uPower.value=s.uMagma.value>.5?.6:1,x.uColor.value.setRGB(...s.uMagma.value>.5?[1,.45,.2]:_>.5?[.85,.6,.35]:[.32,.6,1]);let w=this.stats(),T=c>=175&&c<=335?`Siêu lục địa Pangaea`:c>335&&c<=540?`Gondwana và các lục địa khác`:null,E=!!(w&&w.centroid&&T&&c<=335);if(this.superLabel.visible=E,E){this.superLabel.position.copy(w.centroid).multiplyScalar(1.06);let e=this.superLabel.element.querySelector(`span`);e.textContent!==T&&(e.textContent=T)}this.vnPin.visible=c<=3;let D=this.controls;if(D){if(D.autoRotate=this.spin&&!this.lookAt,D.autoRotateSpeed=.35,this.lookAt){let t=this.lookAt;t.t+=o;let n=1-Math.exp(-o*2.4),i=r.position.clone(),a=e.lerp(i.length(),t.dist||i.length(),n),s=i.normalize().lerp(t.dir,n).normalize();r.position.copy(s.multiplyScalar(a)),t.t>2.5&&(this.lookAt=null)}D.update()}this.bg.position.copy(r.position),this.bg.material.uniforms.uTime.value=n,this.bloom=s.uMagma.value>.3?.7:.32}};export{M as EarthHistory,O as dirOf};