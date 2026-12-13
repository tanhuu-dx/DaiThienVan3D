import{$ as e,I as t,On as n,Un as r,f as i,gn as a,ht as o,nt as s,yn as c}from"./three.core-BUPaVTbj.js";import{c as l,i as u,l as d,r as f}from"./CSS2DRenderer-BUfqY7Wx.js";import{i as p}from"./common-pmbaa34g.js";import{E as m,n as h,w as g}from"./index-DSgk-Dj6.js";import{r as _,t as v}from"./nebulae-C2gaUdKm.js";var y=`./nebulae/`,b=new r,x=.018;function S(e){return new c({uniforms:{map:{value:null},uKind:{value:1},uColor:{value:new i(e)},uOpacity:{value:1},uAspect:{value:1}},vertexShader:`
      ${l}
      uniform float uAspect;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        // billboard: tâm theo modelView, góc đặt theo trục màn hình; cỡ lấy từ scale của vật
        vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float s = length(modelMatrix[0].xyz);
        // cạnh dài = cỡ thật: ảnh ngang thu chiều cao, ảnh dọc thu chiều ngang
        vec2 k = uAspect >= 1.0 ? vec2(1.0, 1.0 / uAspect) : vec2(uAspect, 1.0);
        mv.xy += position.xy * k * s;
        gl_Position = projectionMatrix * mv;
        ${d}
      }`,fragmentShader:`
      ${u}
      uniform sampler2D map;
      uniform float uKind, uOpacity;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        ${f}
        vec2 q = vUv * 2.0 - 1.0;
        float r = length(q);
        vec3 c;
        if (uKind < 0.5) {
          float e = 1.0 - smoothstep(0.72, 1.0, r); // mép mềm hình bầu dục: không lộ khung ảnh trên nền sao
          c = texture2D(map, vUv).rgb * e;
        } else {
          c = uColor * (exp(-r * r * 9.0) * 1.4 + exp(-r * 3.2) * 0.25) * (1.0 - smoothstep(0.85, 1.0, r));
        }
        c *= uOpacity;
        if (max(c.r, max(c.g, c.b)) < 0.002) discard;
        gl_FragColor = vec4(c, 1.0);
      }`,transparent:!0,depthWrite:!1,blending:2})}async function C(){if(h())return null;try{let e=await fetch(y+`manifest.json`,{cache:`no-cache`});if(!e.ok)return null;let t=await e.json();return t&&Array.isArray(t.nebulae)?t.nebulae:null}catch{return null}}var w=e=>Math.round(e).toLocaleString(`vi-VN`).replace(/\./g,`\xA0`)+`\xA0ly`,T=class{constructor(e,r,i=`galaxy`){this.host=e,this.onPick=r,this.realm=i,this.unit=i===`galaxy`?1:1e3,this.items=[],this.loader=new n,this.root=new t,this.root.name=`nebula-layer`,(i===`galaxy`?e.group:e.scene).add(this.root);let a=i===`galaxy`?e.sun.position.y:0,c=this.unit;for(let n of v){if(n.photo||!n.outside!=(i===`galaxy`))continue;let{l:r,b:l}=m(n.ra,n.dec),u=`neb-`+n.id,d=new t;d.name=u,d.position.copy(g(r,l,n.dist/1e3)).multiplyScalar(1e3/c),d.position.y+=a;let f=2*n.dist*Math.tan(n.size/2*Math.PI/180)/c,h=_[n.type]&&_[n.type].color||`#ff9fb8`,v=new s(new o(1,1),S(h));v.renderOrder=3,v.frustumCulled=!1,d.add(v),this.root.add(d);let y=Math.max(f*3.2,14/c),b={id:u,node:d,kind:`nebula`,focus:y,radius:()=>y/4};b.fit=(e,t)=>Math.max(f*1.25*Math.max(1,1/e)/(2*Math.tan(t*Math.PI/360)),3/c);let x={id:u,n,l:r,b:l,node:d,mesh:v,label:null,size:f,color:h,level:0,photo:null};if(this.items.push(x),i===`galaxy`)x.label=p(n.name.replace(/^Tinh vân /,`TV `),h,()=>this.onPick(u),`star`),d.add(x.label),e.bodies.set(u,b);else{e.addBody(u,d,n.name.replace(/^Tinh vân /,`TV `),h,`small`,{focus:y,labelMax:400,labelMin:f*.3,info:{},d:n.dist/1e3});let t=e.bodies.get(u);t.fit=b.fit,t.info={...this.info(u)},t.label.element.addEventListener(`click`,()=>this.onPick(u))}}this.ready=C().then(e=>{for(let t of e||[]){let e=this.items.find(e=>e.n.id===t.id);e&&(e.photo=t)}if(this.realm!==`galaxy`)for(let e of this.items)this.host.bodies.get(e.id).info={...this.info(e.id)};return this})}has(e){return this.items.some(t=>t.id===e)}item(e){return this.items.find(t=>t.id===e)}setVisible(e){this.root.visible=!!e}listItems(e){return this.items.map(t=>({id:t.id,name:e?t.n.name:t.n.name+(t.photo?``:` (chưa có ảnh)`),color:t.color,meta:w(t.n.dist),sub:!0}))}info(e){let t=this.item(e);if(!t)return null;let{n}=t,r=_[n.type]||{};return{name:n.name,type:(r.vi||`Tinh vân`)+(this.realm===`galaxy`?` · trong mô hình Ngân Hà`:` · trong Mây Magellan Lớn`),color:t.color,lead:n.adult,kidHello:n.kid,kidFacts:[n.wow,`Ánh sáng từ đây đi khoảng ${w(n.dist).replace(`\xA0ly`,``)} năm mới tới mắt bé.`].filter(Boolean),stats:[[`Khoảng cách`,n.distTxt],[`Bề ngang`,n.across],[`Tọa độ thiên hà`,`l = ${t.l.toFixed(1).replace(`.`,`,`)}°, b = ${t.b.toFixed(1).replace(`.`,`,`)}°`],[`Chòm sao`,n.con],[`Hình trong mô hình`,t.photo?`ảnh thật (${t.photo.credit}); vị trí và khoảng cách đúng, cỡ và hướng xoay tấm ảnh gần đúng; ở xa được phóng to thành dấu cho dễ thấy`:`đốm sáng đánh dấu vị trí (chưa tải ảnh thật — scripts/prepare-nebulae.py)`]]}}viewDir(e){let t=this.item(e);if(!t)return null;let n=t.node.getWorldPosition(new r);return this.host.sun.getWorldPosition(new r).sub(n).normalize().add(new r(0,.25,0)).normalize()}want(e,t){!e.photo||e.level>=t||e.loading>=t||(e.loading=t,this.loader.load(y+(t===1&&e.photo.thumb||e.photo.file),n=>{n.colorSpace=a;let r=e.mesh.material.uniforms;if(e.level>=t)return n.dispose();r.map.value&&r.map.value.dispose(),r.map.value=n,r.uKind.value=0,r.uAspect.value=n.image&&n.image.height?n.image.width/n.image.height:1,e.level=t},void 0,()=>e.loading=e.level))}update(t,n=!0){if(this.root.visible)for(let r of this.items){let i=t.position.distanceTo(r.node.getWorldPosition(b)),a=Math.max(r.size,i*x);r.node.scale.setScalar(a),i*this.unit<6e4&&this.want(r,1),i<r.size*12&&this.want(r,2);let o=this.realm===`galaxy`?[3e4,7e4]:[60,300];r.mesh.material.uniforms.uOpacity.value=1-e.smoothstep(i,o[0],o[1]),r.label&&(r.label.position.set(0,.55,0),r.label.visible=n&&i<26e3&&i>r.size*.4)}}};export{T as NebulaLayer};