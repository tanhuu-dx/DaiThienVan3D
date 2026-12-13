const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./NebulaLayer-Cj21-2Ke.js","./three.core-BUPaVTbj.js","./CSS2DRenderer-BUfqY7Wx.js","./common-pmbaa34g.js","./astro-tzMwDune.js","./bodies-ALuQo7mh.js","./stars-BdA6GiCd.js","./names-lAyoI1wP.js","./nebulae-C2gaUdKm.js","./GaiaBHCloseup-C19A2Gqx.js","./LabShaders-D-Is3pW4.js","./SkyDome-uxUsNBnj.js","./Genesis-DUSZa8E6.js","./genesis-1vGUBDX0.js","./GravityLab-CUy8JgBt.js","./StarSurface-BsmJ1W0N.js","./BodyModels-B4a6aGDP.js","./StarLab-BPIzWSa1.js","./starTimeline-CwRqJuek.js","./EarthHistory-ry51AQZg.js","./earthHistory-D1EgpEEL.js","./HypothesisLab-C9IRcCT8.js","./exoBundle-DZ72x9dS.js","./Habitability-DngiuH6c.js","./starColor-eDgiIg8p.js","./Landing-BnpV1CSB.js","./atmosphere-Bze8kElS.js","./SolarZenith-DEC5HAA4.js","./WeatherLayer-DM-AF0XN.js","./GenesisUI-D-loGlZJ.js","./GravityPanel-BGZ-kDAJ.js","./labSheet-DhW-AXiH.js","./StarPanel-D-Q0dzsa.js","./EarthHistoryUI-o1JRkzKv.js","./ZenithPanel-D-dGSSTG.js","./PhenomenaPanel-BP8IV55I.js","./ExoPanel-DhzGlI3L.js","./Exo3DPanel-B0SFKnt2.js","./HypoPanel-DvLDLOot.js","./NebulaPanel-UWZM4nGS.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,A as n,B as r,Bn as i,C as a,Cn as o,D as s,Dn as c,E as l,En as u,Et as d,G as f,Gn as p,H as m,Hn as h,I as g,In as _,J as v,Jn as y,K as b,Kn as x,L as S,M as C,Mn as w,N as T,Nn as E,On as D,P as O,Pn as k,Q as A,Qn as j,R as M,Rn as N,S as P,Sn as F,T as I,Tn as ee,Tt as te,U as ne,Un as L,V as R,Vn as re,W as ie,Wn as ae,X as z,Xn as oe,Y as se,Yn as ce,Zn as le,_ as ue,_n as de,_t as fe,a as pe,an as me,at as he,b as ge,cn as _e,ct as ve,d as ye,dn as be,dt as xe,er as Se,et as B,f as V,ft as Ce,g as we,gn as Te,gt as Ee,h as De,ht as Oe,i as ke,in as Ae,ir as je,it as Me,j as Ne,jn as H,kn as Pe,l as Fe,ln as Ie,lt as U,m as Le,mt as W,n as G,nn as Re,nr as ze,nt as K,o as Be,on as Ve,ot as He,p as Ue,pt as We,q as Ge,qn as Ke,r as qe,rn as Je,rr as Ye,rt as Xe,s as q,st as Ze,tr as Qe,tt as $e,un as et,ut as tt,v as nt,vn as rt,vt as it,w as at,wn as ot,x as st,xn as ct,xt as lt,yn as J,yt as ut,zn as dt}from"./three.core-BUPaVTbj.js";import{a as ft,c as pt,i as mt,l as ht,n as gt,o as _t,r as vt,s as yt,t as bt}from"./CSS2DRenderer-BUfqY7Wx.js";import{n as xt,t as St}from"./atmosphere-Bze8kElS.js";import{S as Ct,_ as wt,b as Tt,c as Et,d as Dt,f as Ot,g as kt,h as At,i as jt,l as Mt,m as Nt,n as Pt,o as Ft,p as It,r as Y,s as Lt,t as Rt,u as zt,v as Bt,x as Vt,y as Ht}from"./astro-tzMwDune.js";import{a as Ut,i as Wt,n as Gt,r as Kt,t as qt}from"./bodies-ALuQo7mh.js";import{a as Jt,c as Yt,d as Xt,f as Zt,i as Qt,l as $t,n as en,p as tn,r as nn,s as rn,t as an,u as on}from"./common-pmbaa34g.js";import{n as sn,t as cn}from"./stars-BdA6GiCd.js";import{i as ln,n as un,r as dn,t as fn}from"./names-lAyoI1wP.js";import{t as pn}from"./preload-helper-CRzLMJPS.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function mn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Z={common:{diffuse:{value:new V(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new h(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new V(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new V(16777215)},opacity:{value:1},center:{value:new h(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},gn={basic:{uniforms:Qe([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:Qe([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:Qe([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:Qe([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:Qe([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new V(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:Qe([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:Qe([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:Qe([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:Qe([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:Qe([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:Qe([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:Qe([Z.common,Z.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:Qe([Z.lights,Z.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};gn.physical={uniforms:Qe([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new h(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new h},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new h},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var _n={r:0,b:0,g:0},vn=new $e,yn=new B;yn.set(-1,0,0,0,1,0,0,0,1);function bn(e,n,r,i,a,o){let s=new V(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let t=e.isScene===!0?e.background:null;if(t&&t.isTexture){let r=e.backgroundBlurriness>0;t=n.get(t,r)}return t}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new K(new pe(1,1,1),new J({name:`BackgroundCubeMaterial`,uniforms:y(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=r,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(vn.makeRotationFromEuler(n.backgroundRotation)).transpose(),r.isCubeTexture&&r.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(yn),u.material.toneMapped=Ue.getTransfer(r.colorSpace)!==de,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new K(new Oe(2,2),new J({name:`BackgroundMaterial`,uniforms:y(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(r.colorSpace)!==de,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(n,i){n.getRGB(_n,t(e)),r.buffers.color.setClear(_n.r,_n.g,_n.b,i,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function xn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Sn(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Cn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Ye(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&Ye(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function wn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new W,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Tn=4,En=6,Dn=20,On=256,kn=new Ce,An=new V,jn=null,Mn=0,Nn=0,Pn=!1,Fn=new L,In=new L,Ln=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Fn}=i;jn=this._renderer.getRenderTarget(),Mn=this._renderer.getActiveCubeFace(),Nn=this._renderer.getActiveMipmapLevel(),Pn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Un(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(jn,Mn,Nn),this._renderer.xr.enabled=Pn,e.scissorTest=!1,Bn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jn=this._renderer.getRenderTarget(),Mn=this._renderer.getActiveCubeFace(),Nn=this._renderer.getActiveMipmapLevel(),Pn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:b,minFilter:b,generateMipmaps:!1,type:S,format:te,colorSpace:se,depthBuffer:!1},r=zn(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zn(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Rn(r)),this._blurMaterial=Hn(r,e,t),this._ggxMaterial=Vn(r,e,t)}return r}_compileMaterial(e){let t=new K(new q,e);this._renderer.compile(t,kn)}_sceneToCubeUV(e,t,n,r,i){let a=new We(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(An),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new K(new pe,new Xe({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(An),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Bn(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wn()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Un());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Bn(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,kn)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Tn?n-d+Tn:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Bn(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,kn),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Bn(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,kn)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];Bn(t,3*l*(r>this._lodMax-Tn?r-this._lodMax+Tn:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,kn)}};function Rn(e){let t=[],n=[],r=e,i=e-Tn+1+En;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?In.set(1,r,n):e===1?In.set(-n,1,-r):e===2?In.set(-n,r,1):e===3?In.set(-1,r,-n):e===4?In.set(-n,-1,r):In.set(n,r,-1),In.toArray(l,(e*6+t)*3)}}let u=new q;u.setAttribute(`position`,new Be(c,3)),u.setAttribute(`outputDirection`,new Be(l,3)),n.push(new K(u,null)),r>Tn&&r--}return{lodMeshes:n,sizeLods:t}}function zn(e,t,n){let r=new x(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Bn(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Vn(e,t,n){return new J({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:On,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Hn(e,t,n){return new J({name:`SphericalGaussianBlur`,defines:{SAMPLES:Dn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Gn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Un(){return new J({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Gn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Wn(){return new J({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Gn(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Kn=class extends x{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nt(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new pe(5,5,5),i=new J({name:`CubemapFromEquirect`,uniforms:y(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=b),new we(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function qn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Kn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ln(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ln(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Jn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&je(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Yn(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?w:H)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Xn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Zn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:le(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Qn(e,t,n){let r=new WeakMap,i=new ae;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new P(g,p,m,u);_.type=T,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new h(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function $n(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var er={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function tr(e,t,n,r,i,a){let o=new x(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new q;l.setAttribute(`position`,new C([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new C([0,2,0,0,2,0],2));let u=new Ae({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new K(l,u),f=new Ce(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new x(t,n,{type:S,depthBuffer:!1,stencilBuffer:!1}),c=new x(t,n,{type:S,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},Ue.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=er[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var nr=new c,rr=new s(1,1),ir=new P,ar=new st,or=new nt,sr=[],cr=[],lr=new Float32Array(16),ur=new Float32Array(9),dr=new Float32Array(4);function fr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sr[i];if(a===void 0&&(a=new Float32Array(i),sr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function pr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hr(e,t){let n=cr[t];n===void 0&&(n=new Int32Array(t),cr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _r(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pr(n,t))return;e.uniform2fv(this.addr,t),mr(n,t)}}function vr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(pr(n,t))return;e.uniform3fv(this.addr,t),mr(n,t)}}function yr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pr(n,t))return;e.uniform4fv(this.addr,t),mr(n,t)}}function br(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mr(n,t)}else{if(pr(n,r))return;dr.set(r),e.uniformMatrix2fv(this.addr,!1,dr),mr(n,r)}}function xr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mr(n,t)}else{if(pr(n,r))return;ur.set(r),e.uniformMatrix3fv(this.addr,!1,ur),mr(n,r)}}function Sr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mr(n,t)}else{if(pr(n,r))return;lr.set(r),e.uniformMatrix4fv(this.addr,!1,lr),mr(n,r)}}function Cr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pr(n,t))return;e.uniform2iv(this.addr,t),mr(n,t)}}function Tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pr(n,t))return;e.uniform3iv(this.addr,t),mr(n,t)}}function Er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pr(n,t))return;e.uniform4iv(this.addr,t),mr(n,t)}}function Dr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pr(n,t))return;e.uniform2uiv(this.addr,t),mr(n,t)}}function kr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pr(n,t))return;e.uniform3uiv(this.addr,t),mr(n,t)}}function Ar(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pr(n,t))return;e.uniform4uiv(this.addr,t),mr(n,t)}}function jr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(rr.compareFunction=n.isReversedDepthBuffer()?518:515,a=rr):a=nr,n.setTexture2D(t||a,i)}function Mr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ar,i)}function Nr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||or,i)}function Pr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ir,i)}function Fr(e){switch(e){case 5126:return gr;case 35664:return _r;case 35665:return vr;case 35666:return yr;case 35674:return br;case 35675:return xr;case 35676:return Sr;case 5124:case 35670:return Cr;case 35667:case 35671:return wr;case 35668:case 35672:return Tr;case 35669:case 35673:return Er;case 5125:return Dr;case 36294:return Or;case 36295:return kr;case 36296:return Ar;case 35678:case 36198:case 36298:case 36306:case 35682:return jr;case 35679:case 36299:case 36307:return Mr;case 35680:case 36300:case 36308:case 36293:return Nr;case 36289:case 36303:case 36311:case 36292:return Pr}}function Ir(e,t){e.uniform1fv(this.addr,t)}function Lr(e,t){let n=fr(t,this.size,2);e.uniform2fv(this.addr,n)}function Rr(e,t){let n=fr(t,this.size,3);e.uniform3fv(this.addr,n)}function zr(e,t){let n=fr(t,this.size,4);e.uniform4fv(this.addr,n)}function Br(e,t){let n=fr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Vr(e,t){let n=fr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Hr(e,t){let n=fr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ur(e,t){e.uniform1iv(this.addr,t)}function Wr(e,t){e.uniform2iv(this.addr,t)}function Gr(e,t){e.uniform3iv(this.addr,t)}function Kr(e,t){e.uniform4iv(this.addr,t)}function qr(e,t){e.uniform1uiv(this.addr,t)}function Jr(e,t){e.uniform2uiv(this.addr,t)}function Yr(e,t){e.uniform3uiv(this.addr,t)}function Xr(e,t){e.uniform4uiv(this.addr,t)}function Zr(e,t,n){let r=this.cache,i=t.length,a=hr(n,i);pr(r,a)||(e.uniform1iv(this.addr,a),mr(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?rr:nr;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Qr(e,t,n){let r=this.cache,i=t.length,a=hr(n,i);pr(r,a)||(e.uniform1iv(this.addr,a),mr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ar,a[e])}function $r(e,t,n){let r=this.cache,i=t.length,a=hr(n,i);pr(r,a)||(e.uniform1iv(this.addr,a),mr(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||or,a[e])}function ei(e,t,n){let r=this.cache,i=t.length,a=hr(n,i);pr(r,a)||(e.uniform1iv(this.addr,a),mr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ir,a[e])}function ti(e){switch(e){case 5126:return Ir;case 35664:return Lr;case 35665:return Rr;case 35666:return zr;case 35674:return Br;case 35675:return Vr;case 35676:return Hr;case 5124:case 35670:return Ur;case 35667:case 35671:return Wr;case 35668:case 35672:return Gr;case 35669:case 35673:return Kr;case 5125:return qr;case 36294:return Jr;case 36295:return Yr;case 36296:return Xr;case 35678:case 36198:case 36298:case 36306:case 35682:return Zr;case 35679:case 36299:case 36307:return Qr;case 35680:case 36300:case 36308:case 36293:return $r;case 36289:case 36303:case 36311:case 36292:return ei}}var ni=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fr(t.type)}},ri=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ti(t.type)}},ii=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ai=/(\w+)(\])?(\[|\.)?/g;function oi(e,t){e.seq.push(t),e.map[t.id]=t}function si(e,t,n){let r=e.name,i=r.length;for(ai.lastIndex=0;;){let a=ai.exec(r),o=ai.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){oi(n,l===void 0?new ni(s,e,t):new ri(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ii(s),oi(n,e)),n=e}}}var ci=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);si(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function li(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ui=37297,di=0;function fi(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var pi=new B;function mi(e){Ue._getMatrix(pi,Ue.workingColorSpace,e);let t=`mat3( ${pi.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(e)){case z:return[t,`LinearTransferOETF`];case de:return[t,`sRGBTransferOETF`];default:return Ye(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function hi(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+fi(e.getShaderSource(t),r)}return i}function gi(e,t){let n=mi(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var _i={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function vi(e,t){let n=_i[t];return n===void 0?(Ye(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var yi=new L;function bi(){return Ue.getLuminanceCoefficients(yi),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${yi.x.toFixed(4)}, ${yi.y.toFixed(4)}, ${yi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function xi(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(wi).join(`
`)}function Si(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ci(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function wi(e){return e!==``}function Ti(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ei(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Di=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oi(e){return e.replace(Di,Ai)}var ki=new Map;function Ai(e,t){let n=X[t];if(n===void 0){let e=ki.get(t);if(e!==void 0)n=X[e],Ye(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Oi(n)}var ji=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mi(e){return e.replace(ji,Ni)}function Ni(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Pi(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Fi={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ii(e){return Fi[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Li={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Ri(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Li[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var zi={302:`ENVMAP_MODE_REFRACTION`};function Bi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:zi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Vi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Hi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Vi[e.combine]||`ENVMAP_BLENDING_NONE`}function Ui(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Wi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ii(n),l=Ri(n),u=Bi(n),d=Hi(n),f=Ui(n),p=xi(n),m=Si(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(wi).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(wi).join(`
`),_.length>0&&(_+=`
`)):(g=[Pi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(wi).join(`
`),_=[Pi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:vi(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,gi(`linearToOutputTexel`,n.outputColorSpace),bi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(wi).join(`
`)),o=Oi(o),o=Ti(o,n),o=Ei(o,n),s=Oi(s),s=Ti(s,n),s=Ei(s,n),o=Mi(o),s=Mi(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=li(i,i.VERTEX_SHADER,y),S=li(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=hi(i,x,`vertex`),n=hi(i,S,`fragment`);le(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Ye(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new ci(i,h),T=Ci(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,ui)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=di++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Gi=0,Ki=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qi(e),t.set(e,n)),n}},qi=class{constructor(e){this.id=Gi++,this.code=e,this.usedTimes=0}};function Ji(e){return e===1030||e===37490||e===36285}function Yi(e,t,n,i,a,o){let s=new r,c=new Ki,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(r,a,s,u,d,g){let _=u.fog,v=d.geometry,y=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?u.environment:null,b=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,x=t.get(r.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=m[r.type];r.precision!==null&&(p=i.getMaxPrecision(r.precision),p!==r.precision&&Ye(`WebGLProgram.getParameters:`,r.precision,`not supported, using`,p,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=gn[C];D=e.vertexShader,O=e.fragmentShader}else{D=r.vertexShader,O=r.fragmentShader;let e=c.getVertexShaderStage(r),t=c.getFragmentShaderStage(r);c.update(r,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=d.isInstancedMesh===!0,P=d.isBatchedMesh===!0,F=!!r.map,I=!!r.matcap,ee=!!x,te=!!r.aoMap,ne=!!r.lightMap,L=!!r.bumpMap&&r.wireframe===!1,R=!!r.normalMap,re=!!r.displacementMap,ie=!!r.emissiveMap,ae=!!r.metalnessMap,z=!!r.roughnessMap,oe=r.anisotropy>0,se=r.clearcoat>0,ce=r.dispersion>0,le=r.retroreflectivity>0,ue=r.iridescence>0,de=r.sheen>0,fe=r.transmission>0,pe=oe&&!!r.anisotropyMap,me=se&&!!r.clearcoatMap,he=se&&!!r.clearcoatNormalMap,ge=se&&!!r.clearcoatRoughnessMap,_e=ue&&!!r.iridescenceMap,ve=ue&&!!r.iridescenceThicknessMap,ye=de&&!!r.sheenColorMap,be=de&&!!r.sheenRoughnessMap,xe=!!r.specularMap,Se=!!r.specularColorMap,B=!!r.specularIntensityMap,V=fe&&!!r.transmissionMap,Ce=fe&&!!r.thicknessMap,we=!!r.gradientMap,Te=!!r.alphaMap,Ee=r.alphaTest>0,De=!!r.alphaHash,Oe=!!r.extensions,ke=0;r.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ke=e.toneMapping);let Ae={shaderID:C,shaderType:r.type,shaderName:r.name,vertexShader:D,fragmentShader:O,defines:r.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:r.isRawShaderMaterial===!0,glslVersion:r.glslVersion,precision:p,batching:P,batchingColor:P&&d._colorsTexture!==null,instancing:N,instancingColor:N&&d.instanceColor!==null,instancingMorph:N&&d.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!r.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapCubeUVHeight:S,aoMap:te,lightMap:ne,bumpMap:L,normalMap:R,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:R&&r.normalMapType===1,normalMapTangentSpace:R&&r.normalMapType===0,packedNormalMap:R&&r.normalMapType===0&&Ji(r.normalMap.format),metalnessMap:ae,roughnessMap:z,anisotropy:oe,anisotropyMap:pe,clearcoat:se,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:_e,iridescenceThicknessMap:ve,sheen:de,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:B,transmission:fe,transmissionMap:V,thicknessMap:Ce,gradientMap:we,opaque:r.transparent===!1&&r.blending===1&&r.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:De,combine:r.combine,mapUv:F&&h(r.map.channel),aoMapUv:te&&h(r.aoMap.channel),lightMapUv:ne&&h(r.lightMap.channel),bumpMapUv:L&&h(r.bumpMap.channel),normalMapUv:R&&h(r.normalMap.channel),displacementMapUv:re&&h(r.displacementMap.channel),emissiveMapUv:ie&&h(r.emissiveMap.channel),metalnessMapUv:ae&&h(r.metalnessMap.channel),roughnessMapUv:z&&h(r.roughnessMap.channel),anisotropyMapUv:pe&&h(r.anisotropyMap.channel),clearcoatMapUv:me&&h(r.clearcoatMap.channel),clearcoatNormalMapUv:he&&h(r.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&h(r.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&h(r.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&h(r.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&h(r.sheenColorMap.channel),sheenRoughnessMapUv:be&&h(r.sheenRoughnessMap.channel),specularMapUv:xe&&h(r.specularMap.channel),specularColorMapUv:Se&&h(r.specularColorMap.channel),specularIntensityMapUv:B&&h(r.specularIntensityMap.channel),transmissionMapUv:V&&h(r.transmissionMap.channel),thicknessMapUv:Ce&&h(r.thicknessMap.channel),alphaMapUv:Te&&h(r.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(R||oe),vertexNormals:!!v.attributes.normal,vertexColors:r.vertexColors,vertexAlphas:r.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:d.isPoints===!0&&!!v.attributes.uv&&(F||Te),fog:!!_,useFog:r.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:r.wireframe===!1&&(r.flatShading===!0||v.attributes.normal===void 0&&R===!1&&(r.isMeshLambertMaterial||r.isMeshPhongMaterial||r.isMeshStandardMaterial||r.isMeshPhysicalMaterial)),sizeAttenuation:r.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:M,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:a.sun.length,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numSpotLightMaps:a.spotLightMap.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numSunLightShadows:a.sunShadowMap.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numSpotLightShadowsWithMaps:a.numSpotLightShadowsWithMaps,numLightProbes:a.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:r.dithering,shadowMapEnabled:e.shadowMap.enabled&&s.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:F&&r.map.isVideoTexture===!0&&Ue.getTransfer(r.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&r.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(r.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:r.premultipliedAlpha,doubleSided:r.side===2,flipSided:r.side===1,useDepthPacking:r.depthPacking>=0,depthPacking:r.depthPacking||0,index0AttributeName:r.index0AttributeName,extensionClipCullDistance:Oe&&r.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Oe&&r.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:r.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=gn[t];n=E.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r=d.get(n);return r===void 0?(r=new Wi(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function Xi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Zi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Qi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function $i(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Zi),r.length>1&&r.sort(t||Qi),i.length>1&&i.sort(t||Qi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ea(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new $i,e.set(t,[i])):n>=r.length?(i=new $i,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ta(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new V};break;case`SpotLight`:n={position:new L,direction:new L,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}function na(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new h};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new h};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new h,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ra=0;function ia(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function aa(e){let t=new ta,n=na(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new L);let i=new L,a=new $e,o=new $e;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ia);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ra++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function oa(e){let t=new aa(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function sa(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new oa(e),t.set(n,[a])):r>=i.length?(a=new oa(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ca=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,la=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ua=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],da=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],fa=new $e,pa=new L,ma=new L;function ha(e,t,n){let r=new O,i=new h,a=new h,o=new ae,c=new Me,l=new he,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new J({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new h},radius:{value:4}},vertexShader:ca,fragmentShader:la}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new q;g.setAttribute(`position`,new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new K(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,c){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(Ye(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){Ye(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let h=f.getFrameExtents();i.multiply(h),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,f.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=g,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){Ye(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new x(i.x,i.y,{format:Re,type:S,minFilter:b,magFilter:b,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new s(i.x,i.y,T),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=I,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=ve,f.map.depthTexture.magFilter=ve}else u.isPointLight?(f.map=new Kn(i.x),f.map.depthTexture=new ue(i.x,N)):(f.map=new x(i.x,i.y),f.map.depthTexture=new s(i.x,i.y,N)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=I,this.type===1?(f.map.depthTexture.compareFunction=g?518:515,f.map.depthTexture.minFilter=b,f.map.depthTexture.magFilter=b):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=ve,f.map.depthTexture.magFilter=ve);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let _=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);for(let t=0;t<_;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),pa.setFromMatrixPosition(u.matrixWorld),e.position.copy(pa),ma.copy(e.position),ma.add(ua[t]),e.up.copy(da[t]),e.lookAt(ma),e.updateMatrixWorld(),n.makeTranslation(-pa.x,-pa.y,-pa.z),fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(fa,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),E(n,c,i,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&C(f,c),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(l,u,f)};function C(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new x(i.x,i.y,{format:Re,type:S}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)E(c[e],i,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ga(e,t){function n(){let t=!1,n=new ae,r=null,i=new ae(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),L=new ae().fromArray(te),R=new ae().fromArray(ne);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),z(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),z(e.CULL_FACE),pe(0);function z(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(oe(e.BLEND),g=!1);else if(g===!1&&(z(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:le(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:le(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:le(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:le(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?oe(e.CULL_FACE):z(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?oe(e.CULL_FACE):(z(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(z(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function ye(t){t?z(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function xe(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function Se(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function B(){try{e.compressedTexImage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function je(){try{e.texImage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function H(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))}function Pe(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ie(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function U(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:z,disable:oe,bindFramebuffer:se,drawBuffers:ce,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:B,compressedTexImage3D:Ce,texImage2D:Ae,texImage3D:je,pixelStorei:Ne,getParameter:Me,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:H,viewport:Pe,reset:U}}function _a(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new h,d=new WeakMap,f=new Set,p,m=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):oe(`canvas`)}function y(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=_(n,a));let o=t?_(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Ye(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Ye(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Ye(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||Ye(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?z:Ue.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Ye(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=e.target;t.removeEventListener(`dispose`,D),k(t),t.isVideoTexture&&d.delete(t),t.isHTMLTexture&&f.delete(t)}function O(e){let t=e.target;t.removeEventListener(`dispose`,O),M(t)}function k(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&A(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function A(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let N=0;function P(){N=0}function F(){return N}function I(e){N=e}function ee(){let e=N;return e>=i.maxTextures&&Ye(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e}function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&De(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Ye(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Ye(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function R(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[Ie]:e.REPEAT,[ye]:e.CLAMP_TO_EDGE,[Ze]:e.MIRRORED_REPEAT},ae={[ve]:e.NEAREST,[tt]:e.NEAREST_MIPMAP_NEAREST,[U]:e.NEAREST_MIPMAP_LINEAR,[b]:e.LINEAR,[v]:e.LINEAR_MIPMAP_NEAREST,[Ge]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Ye(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&A(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let u=ue(t,o),d=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let p=r.get(d);if(d.version!==p.__version||u===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Ue.getPrimaries(Ue.workingColorSpace),r=o.colorSpace===``?null:Ue.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=y(o.image,!1,i.maxTextureSize);t=Oe(o,t);let r=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=w(o.internalFormat,r,m,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,b=p.__version===void 0||u===!0,C=d.dataReady,D=E(o,t);if(o.isDepthTexture)h=T(o.format===l,o.type),b&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(o.isDataTexture){if(_.length>0){v&&b&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);o.generateMipmaps=!1}else v?(b&&n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height),C&&fe(o,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,t.depth);for(let i=0,a=_.length;i<a;i++)if(g=_[i],o.format!==1023){if(r!==null){if(v){if(C){if(o.layerUpdates.size>0){let t=j(g.width,g.height,o.format,o.type);for(let a of o.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else Ye(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&b&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],o.format===1023?v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?Ye(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,t.width,t.height,t.depth),C){if(o.layerUpdates.size>0){let i=j(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,m,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(o.isData3DTexture)v?(b&&n.texStorage3D(e.TEXTURE_3D,D,h,t.width,t.height,t.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(o.isFramebufferTexture){if(b){if(v)n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<D;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&b){let t=ke(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);o.generateMipmaps=!1}else if(v){if(b){let r=ke(t);n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);x(o)&&S(c),p.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,o,s){if(o.image.length!==6)return;let c=ue(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Ue.getPrimaries(Ue.workingColorSpace),r=o.colorSpace===``?null:Ue.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=y(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Oe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=w(o.internalFormat,g,_,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,C=u.__version===void 0||c===!0,T=l.dataReady,D=E(o,h);ce(e.TEXTURE_CUBE_MAP,o);let O;if(f){b&&C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,v,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?Ye(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,b&&C){O.length>0&&D++;let t=ke(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<O.length;r++){let i=O[r];b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}x(o)&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=w(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Te(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=w(o.internalFormat,c,l,o.normalized,o.colorSpace);Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,D)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else ne(i.depthTexture,0);let u=l.__webglTexture,d=Te(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)}function Se(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ee(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=w(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)&&S(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),x(a)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)&&S(r),n.unbindTexture()}t.depthBuffer&&be(t)}function B(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}}let V=[],Ce=[];function we(t){if(t.samples>0){if(Ee(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(V.length=0,Ce.length=0,V.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(V.push(l),Ce.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,V))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Te(e){return Math.min(i.maxSamples,e.samples)}function Ee(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function De(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function Oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ue.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Ye(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):le(`WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=ee,this.resetTextureUnits=P,this.getTextureUnits=F,this.setTextureUnits=I,this.setTexture2D=ne,this.setTexture2DArray=L,this.setTexture3D=R,this.setTextureCube=re,this.rebindTextures=xe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Ee,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function va(e,t){function n(n,r=``){let i,a=Ue.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ya=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ba=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ne(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new J({vertexShader:ya,fragmentShader:ba,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new Oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sa=class extends n{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,c=1,u=null,d=null,f=null,p=null,m=null,g=null,v=typeof XRWebGLBinding<`u`,y=new xa,b={},S=t.getContextAttributes(),C=null,w=null,T=[],E=[],D=new h,O=null,A=null,j=new We;j.viewport=new ae;let M=new We;M.viewport=new ae;let P=[j,M],F=new qe,ee=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=T[e];return t===void 0&&(t=new Ke,T[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=T[e];return t===void 0&&(t=new Ke,T[e]=t),t.getGripSpace()},this.getHand=function(e){let t=T[e];return t===void 0&&(t=new Ke,T[e]=t),t.getHandSpace()};function R(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,R),r.removeEventListener(`selectstart`,R),r.removeEventListener(`selectend`,R),r.removeEventListener(`squeeze`,R),r.removeEventListener(`squeezestart`,R),r.removeEventListener(`squeezeend`,R),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<T.length;e++){let t=E[e];t!==null&&(E[e]=null,T[e].disconnect(t))}ee=null,ne=null,y.reset();for(let e in b)delete b[e];if(e.setRenderTarget(C),m=null,p=null,f=null,r=null,w=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Ye(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Ye(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(d){if(r=d,r!==null){if(C=e.getRenderTarget(),r.addEventListener(`select`,R),r.addEventListener(`selectstart`,R),r.addEventListener(`selectend`,R),r.addEventListener(`squeeze`,R),r.addEventListener(`squeezestart`,R),r.addEventListener(`squeezeend`,R),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),v&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;S.depth&&(o=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=S.stencil?l:I,a=S.stencil?_:N);let c={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),p=f.createProjectionLayer(c),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new x(p.textureWidth,p.textureHeight,{format:te,type:k,depthTexture:new s(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new x(m.framebufferWidth,m.framebufferHeight,{format:te,type:k,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}let z=new L,oe=new L;function se(e,t,n){z.setFromMatrixPosition(t.matrixWorld),oe.setFromMatrixPosition(n.matrixWorld);let r=z.distanceTo(oe),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;y.texture!==null&&(y.depthNear>0&&(t=y.depthNear),y.depthFar>0&&(n=y.depthFar)),F.near=M.near=j.near=t,F.far=M.far=j.far=n,(ee!==F.near||ne!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),ee=F.near,ne=F.far),F.layers.mask=e.layers.mask|6,j.layers.mask=F.layers.mask&-5,M.layers.mask=F.layers.mask&-3;let i=e.parent,a=F.cameras;ce(F,i);for(let e=0;e<a.length;e++)ce(a[e],i);a.length===2?se(F,j,M):F.projectionMatrix.copy(j.projectionMatrix),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),le(e,F,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=lt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(p!==null||m!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(F)},this.getCameraTexture=function(e){return b[e]};let ue=null;function de(t,i){if(d=i.getViewerPose(u||a),g=i,d!==null){let t=d.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let i=!1;t.length!==F.cameras.length&&(F.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(w,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(w))}let o=P[n];o===void 0&&(o=new We,o.layers.enable(n),o.viewport=new ae,P[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(F.matrix.copy(o.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),i===!0&&F.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&v){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&y.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&v){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=b[n];e||(e=new Ne,b[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<T.length;e++){let t=E[e],n=T[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),g=null}let fe=new mn;fe.setAnimationLoop(de),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},Ca=new $e,wa=new B;wa.set(-1,0,0,0,1,0,0,0,1);function Ta(e,n){function r(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function i(n,r){r.color.getRGB(n.fogColor.value,t(e)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)}function a(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?o(e,t):t.isMeshLambertMaterial?(o(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(o(e,t),f(e,t)):t.isMeshPhongMaterial?(o(e,t),d(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(o(e,t),p(e,t),t.isMeshPhysicalMaterial&&m(e,t,i)):t.isMeshMatcapMaterial?(o(e,t),h(e,t)):t.isMeshDepthMaterial?o(e,t):t.isMeshDistanceMaterial?(o(e,t),g(e,t)):t.isMeshNormalMaterial?o(e,t):t.isLineBasicMaterial?(s(e,t),t.isLineDashedMaterial&&c(e,t)):t.isPointsMaterial?l(e,t,n,r):t.isSpriteMaterial?u(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function o(e,t){e.opacity.value=t.opacity,t.color&&e.diffuse.value.copy(t.color),t.emissive&&e.emissive.value.copy(t.emissive).multiplyScalar(t.emissiveIntensity),t.map&&(e.map.value=t.map,r(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,r(t.alphaMap,e.alphaMapTransform)),t.bumpMap&&(e.bumpMap.value=t.bumpMap,r(t.bumpMap,e.bumpMapTransform),e.bumpScale.value=t.bumpScale,t.side===1&&(e.bumpScale.value*=-1)),t.normalMap&&(e.normalMap.value=t.normalMap,r(t.normalMap,e.normalMapTransform),e.normalScale.value.copy(t.normalScale),t.side===1&&e.normalScale.value.negate()),t.displacementMap&&(e.displacementMap.value=t.displacementMap,r(t.displacementMap,e.displacementMapTransform),e.displacementScale.value=t.displacementScale,e.displacementBias.value=t.displacementBias),t.emissiveMap&&(e.emissiveMap.value=t.emissiveMap,r(t.emissiveMap,e.emissiveMapTransform)),t.specularMap&&(e.specularMap.value=t.specularMap,r(t.specularMap,e.specularMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest);let i=n.get(t),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ca.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(wa),e.reflectivity.value=t.reflectivity,e.ior.value=t.ior,e.refractionRatio.value=t.refractionRatio),t.lightMap&&(e.lightMap.value=t.lightMap,e.lightMapIntensity.value=t.lightMapIntensity,r(t.lightMap,e.lightMapTransform)),t.aoMap&&(e.aoMap.value=t.aoMap,e.aoMapIntensity.value=t.aoMapIntensity,r(t.aoMap,e.aoMapTransform))}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,r(t.map,e.mapTransform))}function c(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function l(e,t,n,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*n,e.scale.value=i*.5,t.map&&(e.map.value=t.map,r(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,r(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,r(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,r(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function d(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function f(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function p(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,r(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,r(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function m(e,t,n){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,r(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,r(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,r(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,r(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,r(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,r(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,r(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=n.texture,e.transmissionSamplerSize.value.set(n.width,n.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,r(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,r(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,r(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,r(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,r(t.specularIntensityMap,e.specularIntensityMapTransform))}function h(e,t){t.matcap&&(e.matcap.value=t.matcap)}function g(e,t){let r=n.get(t).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Ea(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return le(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?Ye(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):Ye(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Da=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oa=null;function ka(){return Oa===null&&(Oa=new a(Da,16,16,Re,S),Oa.name=`DFG_LUT`,Oa.minFilter=b,Oa.magFilter=b,Oa.wrapS=ye,Oa.wrapT=ye,Oa.generateMipmaps=!1,Oa.needsUpdate=!0),Oa}var Aa=class{constructor(e={}){let{canvas:t=ce(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:h=k}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=o;let v=h,y=new Set([d,Je,_e]),b=new Set([k,N,re,_,dt,i]),C=new Uint32Array(4),w=new Int32Array(4),T=new L,E=null,D=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,I=null,ee=null,te=null,ne=null;this._outputColorSpace=Te;let R=0,ie=0,z=null,oe=-1,se=null,ue=new ae,de=new ae,fe=null,pe=new V(0),me=0,he=t.width,ge=t.height,ve=1,ye=null,be=null,xe=new ae(0,0,he,ge),B=new ae(0,0,he,ge),Ce=!1,we=new O,Ee=!1,De=!1,Oe=new $e,ke=new L,Ae=new ae,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return z===null?ve:1}let H=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,U,Le,W,G,Re,K,Be,Ve,He,We,Ke,qe,Xe,q,Ze,Qe,et,tt,nt,rt,it;try{let e={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),H===null){let t=`webgl2`;if(H=Pe(t,e),H===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),le(`WebGLRenderer: `+e.message),e}function at(){Fe=new Jn(H),Fe.init(),nt=new va(H,Fe),Ie=new Cn(H,Fe,e,nt),U=new ga(H,Fe),Ie.reversedDepthBuffer&&m&&U.buffers.depth.setReversed(!0),ee=H.createFramebuffer(),te=H.createFramebuffer(),ne=H.createFramebuffer(),Le=new Zn(H),W=new Xi,G=new _a(H,Fe,U,W,Ie,nt,Le),Re=new qn(P),K=new hn(H),rt=new xn(H,K),Be=new Yn(H,K,Le,rt),Ve=new $n(H,Be,K,rt,Le),Qe=new Qn(H,Ie,G),Xe=new wn(W),He=new Yi(P,Re,Fe,Ie,rt,Xe),We=new Ta(P,W),Ke=new ea,qe=new sa(Fe),Ze=new bn(P,Re,U,Ve,g,c),q=new ha(P,Ve,Ie),it=new Ea(H,Le,Ie,U),et=new Sn(H,Fe,Le),tt=new Xn(H,Fe,Le),Le.programs=He.programs,P.capabilities=Ie,P.extensions=Fe,P.properties=W,P.renderLists=Ke,P.shadowMap=q,P.state=U,P.info=Le}v!==1009&&(M=new tr(v,t.width,t.height,s,r,a));let ot=new Sa(P,H);this.xr=ot,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){ot.isPresenting?Ye(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*ve,ge*ve).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)le(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Ye(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),U.viewport(ue.copy(xe).multiplyScalar(ve).round())},this.getScissor=function(e){return e.copy(B)},this.setScissor=function(e,t,n,r){e.isVector4?B.set(e.x,e.y,e.z,e.w):B.set(e,t,n,r),U.scissor(de.copy(B).multiplyScalar(ve).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){U.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(z!==null){let t=z.texture.format;e=y.has(t)}if(e){let e=z.texture.type,t=b.has(e),n=Ze.getClearColor(),r=Ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(C[0]=i,C[1]=a,C[2]=o,C[3]=r,H.clearBufferuiv(H.COLOR,0,C)):(w[0]=i,w[1]=a,w[2]=o,w[3]=r,H.clearBufferiv(H.COLOR,0,w))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Ze.dispose(),Ke.dispose(),qe.dispose(),W.dispose(),Re.dispose(),Ve.dispose(),rt.dispose(),it.dispose(),He.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,gt),ot.removeEventListener(`sessionend`,_t),vt.stop()};function st(e){e.preventDefault(),Se(`WebGLRenderer: Context Lost.`),F=!0}function ct(){Se(`WebGLRenderer: Context Restored.`),F=!1;let e=Le.autoReset,t=q.enabled,n=q.autoUpdate,r=q.needsUpdate,i=q.type;at(),Le.autoReset=e,q.enabled=t,q.autoUpdate=n,q.needsUpdate=r,q.type=i}function lt(e){le(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function J(e){let t=e.target;t.removeEventListener(`dispose`,J),ut(t)}function ut(e){ft(e),W.remove(e)}function ft(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ot(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=et;if(c!==null&&(h=K.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?K.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),Ee===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),D=qe.get(n),D.init(t),j.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights(),I!==null&&I.updateLights(D.state.lightsArray),De=this.localClippingEnabled,Ee=Xe.init(this.clippingPlanes,De),Ee===!0&&Xe.setGlobalState(this.clippingPlanes,t),I!==null&&q.render(D.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),D=j.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new mn;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){mt=e,ot.setAnimationLoop(e),e===null?vt.stop():vt.start()},ot.addEventListener(`sessionstart`,gt),ot.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){le(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(F===!0)return;I!==null&&I.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=M!==null&&(z===null||n)&&M.begin(P,z);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,z),D=qe.get(e,j.length),D.init(t),D.state.textureUnits=G.getTextureUnits(),j.push(D),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),we.setFromProjectionMatrix(Oe,p,t.reversedDepth),De=this.localClippingEnabled,Ee=Xe.init(this.clippingPlanes,De),E=Ke.get(e,A.length),E.init(),A.push(E),ot.enabled===!0&&ot.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,P.sortObjects)}yt(e,t,0,P.sortObjects),E.finish(),I!==null&&I.updateLights(D.state.lightsArray),P.sortObjects===!0&&E.sort(ye,be),Me=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Me&&Ze.addToRenderList(E,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Xe.beginShadows();let i=D.state.shadowsArray;if(q.render(i,e,t),Ee===!0&&Xe.endShadows(),(r&&M.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];xt(n,r,e,a)}Me&&Ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(E,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),Me&&Ze.render(e),bt(E,e,t)}z!==null&&ie===0&&(G.updateMultisampleRenderTarget(z),G.updateRenderTargetMipmap(z)),r&&M.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),rt.resetDefaultState(),oe=-1,se=null,j.pop(),j.length>0?(D=j[j.length-1],G.setTextureUnits(D.state.textureUnits),Ee===!0&&Xe.setGlobalState(P.clippingPlanes,D.state.camera)):D=null,A.pop(),E=A.length>0?A[A.length-1]:null,I!==null&&I.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)D.pushLightProbeGrid(e);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(we)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=Ve.update(e),a=e.material;a.visible&&E.push(e,i,a,n,Ae.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(we))){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&E.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&E.push(e,i,a,n,Ae.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),Ee===!0&&Xe.setGlobalState(P.clippingPlanes,n),r&&U.viewport(ue.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[r.id]=new x(1,1,{generateMipmaps:!0,type:e?S:k,minFilter:Ge,samples:Math.max(4,Ie.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}let i=D.state.transmissionRenderTarget[r.id],o=r.viewport||ue;i.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(i),P.getClearColor(pe),me=P.getClearAlpha(),me<1&&P.setClearColor(16777215,.5),P.clear(),Me&&Ze.render(n);let u=P.toneMapping;P.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),D.setupLightsView(r),Ee===!0&&Xe.setGlobalState(P.clippingPlanes,r),St(e,n,r),G.updateMultisampleRenderTarget(i),G.updateRenderTargetMipmap(i),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(G.updateMultisampleRenderTarget(i),G.updateRenderTargetMipmap(i))}P.setRenderTarget(s,c,l),P.setClearColor(pe,me),d!==void 0&&(r.viewport=d),P.toneMapping=u}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function wt(e,t,n){t.isScene!==!0&&(t=je);let r=W.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Re.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,J),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=He.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,P),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),Et(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=D.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ci.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];T.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(T))return n}return null}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=je),G.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=z===null?P.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ue.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Re.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),y=D.state.lights;if(Ee===!0&&(De===!0||e!==se)){let t=e===se&&r.id===oe;Xe.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Xe.numPlanes||v.numIntersection!==Xe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=D.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=wt(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(U.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==oe&&(oe=r.id,C=!0),v.needsLights){let e=Dt(D.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||se!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(H,`projectionMatrix`,e.projectionMatrix),T.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(H,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&T.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(H,`sunShadowMap`,y.state.sunShadowMap,G),y.state.directionalShadowMap.length>0&&T.setValue(H,`directionalShadowMap`,y.state.directionalShadowMap,G),y.state.spotShadowMap.length>0&&T.setValue(H,`spotShadowMap`,y.state.spotShadowMap,G),y.state.pointShadowMap.length>0&&T.setValue(H,`pointShadowMap`,y.state.pointShadowMap,G)),i.isSkinnedMesh){T.setOptional(H,i,`bindMatrix`),T.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(H,`boneTexture`,e.boneTexture,G))}i.isBatchedMesh&&(T.setOptional(H,i,`batchingTexture`),T.setValue(H,`batchingTexture`,i._matricesTexture,G),T.setOptional(H,i,`batchingIdTexture`),T.setValue(H,`batchingIdTexture`,i._indirectTexture,G),T.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(H,`batchingColorTexture`,i._colorsTexture,G));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&Qe.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=ka()),C){if(T.setValue(H,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&kt(E,w),a&&r.fog===!0&&We.refreshFogUniforms(E,a),We.refreshMaterialUniforms(E,r,ve,ge,D.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}ci.upload(H,Tt(v),E,G)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ci.upload(H,Tt(v),E,G),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(H,`center`,i.center),T.setValue(H,`modelViewMatrix`,i.modelViewMatrix),T.setValue(H,`normalMatrix`,i.normalMatrix),T.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,x),it.bind(n,x)}}return x}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){z=e,R=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,U.viewport(ue),U.scissor(de),U.setScissorTest(fe),oe=-1;return}if(o.__webglFramebuffer===void 0)G.setupRenderTarget(e);else if(o.__hasExternalTextures)G.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);G.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&G.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(xe).multiplyScalar(ve).floor(),de.copy(B).multiplyScalar(ve).floor(),fe=Ce;if(n!==0&&(r=ee),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(ue),U.scissor(de),U.setScissorTest(fe),i){let r=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function jt(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){le(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){U.bindFramebuffer(H.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){le(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){le(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=z===null?null:W.get(z).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){U.bindFramebuffer(H.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let p=z===null?null:W.get(z).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,p);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ze(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(f),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;G.setTexture2D(e,0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(G.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(G.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(G.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,o,s,f,p,o,s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,te),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,o,s,f,p,o,s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&G.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?G.setTextureCube(e,0):e.isData3DTexture?G.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?G.setTexture2DArray(e,0):G.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){R=0,ie=0,z=null,U.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return p}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ue._getUnpackColorSpace()}},ja={low:{id:`low`,vi:`Thấp`,n:6,nGround:5,cloud:!1,steps:0},medium:{id:`medium`,vi:`Vừa`,n:10,nGround:7,cloud:!0,steps:28},high:{id:`high`,vi:`Cao`,n:16,nGround:10,cloud:!0,steps:48}},Ma=`dtv-atmo`;function Na(){try{let e=localStorage.getItem(Ma);return e&&(e===`auto`||ja[e])?e:`auto`}catch{return`auto`}}function Pa(e){try{localStorage.setItem(Ma,e)}catch{}}function Fa(e){return e.safe||e.quality===`low`?ja.low:e.quality===`high`&&!(e.gpu&&e.gpu.weak)?ja.high:ja.medium}function Ia(e,t=Na()){return t===`auto`?Fa(e):ja[t]}var La={space:5,low:18},Ra=.35,za=null;function Ba(){if(za)return za;let e=xt(256,64,56),t=new Uint16Array(e.length);for(let n=0;n<e.length;n++)t[n]=at.toHalfFloat(e[n]);return za=new a(t,256,64,te,S),za.magFilter=za.minFilter=b,za.wrapS=za.wrapT=ye,za.generateMipmaps=!1,za.needsUpdate=!0,za}function Va(){return{uTransLUT:{value:Ba()},uSunE:{value:La.space},uMieK:{value:1},uCamKm:{value:new L(0,0,3*St.R)},uSunDir:{value:new L(1,0,0)},uAtmo:{value:1},uAerialV:{value:1}}}var Ha=e=>Number.isInteger(e)?e.toFixed(1):String(e),Ua=`
uniform sampler2D uTransLUT; uniform float uSunE; uniform float uMieK; uniform vec3 uCamKm; uniform vec3 uSunDir; uniform float uAtmo; uniform float uAerialV;
#define A_R ${Ha(St.R)}
#define A_T ${Ha(St.RT)}
#define A_HR ${Ha(St.HR)}
#define A_HM ${Ha(St.HM)}
const vec3 A_BR = vec3(${St.BR.join(`, `)});
const float A_BM = ${St.BM};
const float A_BME = ${St.BM_EXT};
const float A_G = ${St.G};
const vec3 A_BO = vec3(${St.BO.join(`, `)});
#define A_OZH ${Ha(St.OZ_H)}
#define A_OZW ${Ha(St.OZ_W)}
// giao tia với mặt cầu tâm gốc: (t vào, t ra); không cắt → (1e9, -1e9)
vec2 aSphere(vec3 o, vec3 d, float r){
  float b = dot(o, d); float c = dot(o, o) - r * r; float h = b * b - c;
  if (h < 0.0) return vec2(1e9, -1e9);
  h = sqrt(h);
  return vec2(-b - h, -b + h);
}
// độ sâu quang học (Rayleigh, Mie, ozon) từ bán kính r theo hướng có cos góc thiên đỉnh mu tới đỉnh khí quyển (tra bảng)
vec3 aLUT(float r, float mu){
  float v = sqrt(clamp((r - A_R) / (A_T - A_R), 0.0, 1.0));
  float s = sign(mu) * sqrt(abs(mu));
  vec2 uv = vec2((0.5 + 0.5 * s) * ${Ha(255)} + 0.5, v * ${Ha(63)} + 0.5) / vec2(${Ha(256)}, ${Ha(64)});
  return texture2D(uTransLUT, uv).rgb;
}
vec3 aExt(vec3 od){ return A_BR * od.x + A_BME * od.y + A_BO * od.z; }
// độ truyền qua của ánh nắng tới điểm p (km, so với tâm Trái Đất)
vec3 aSunT(vec3 p, vec3 L){ float r = length(p); return exp(-aExt(aLUT(r, dot(p, L) / r))); }
float aPhR(float c){ return 0.05968310 * (1.0 + c * c); }
float aPhM(float c){
  float g2 = A_G * A_G;
  return 0.11936621 * (1.0 - g2) * (1.0 + c * c) / ((2.0 + g2) * pow(max(1.0 + g2 - 2.0 * A_G * c, 1e-4), 1.5));
}
// Tán xạ đơn dọc ro + rd·t, t ∈ [ta, tb]. Trả về bức xạ tới mắt; T = độ truyền qua của cả đoạn.
vec3 aScatterN(vec3 ro, vec3 rd, float ta, float tb, vec3 L, int N, out vec3 T){
  float len = max(tb - ta, 0.0);
  bool dense = ta < 1e-3; // máy quay ở trong khí quyển
  vec3 odV = vec3(0.0); vec3 sR = vec3(0.0), sM = vec3(0.0);
  for (int i = 0; i < 32; i++){
    if (i >= N) break;
    float x0 = float(i) / float(N), x1 = float(i + 1) / float(N);
    float a = dense ? x0 * x0 : x0, b = dense ? x1 * x1 : x1;
    float tm = ta + len * 0.5 * (a + b), ds = len * (b - a);
    vec3 p = ro + rd * tm; float r = length(p); float h = max(r - A_R, 0.0);
    vec3 d = vec3(exp(-vec2(h / A_HR, h / A_HM)), max(0.0, 1.0 - abs(h - A_OZH) / A_OZW)) * ds;
    odV += d * 0.5;
    vec3 att = exp(-aExt(odV + aLUT(r, dot(p, L) / r)));
    sR += d.x * att; sM += d.y * att;
    odV += d * 0.5;
  }
  T = exp(-aExt(odV));
  float c = dot(rd, L);
  return uSunE * (sR * A_BR * aPhR(c) + uMieK * sM * A_BM * aPhM(c));
}
// Phối cảnh khí quyển: màu col của điểm pKm nhìn từ máy quay → col × T + ánh sáng tán xạ trên đường đi.
vec3 aAerial(vec3 col, vec3 pKm, vec3 L, int N){
  vec3 d = pKm - uCamKm; float dist = length(d);
  if (dist < 1e-4) return col;
  vec3 rd = d / dist;
  vec2 s = aSphere(uCamKm, rd, A_T);
  float ta = max(s.x, 0.0), tb = min(dist, s.y);
  if (tb <= ta) return col;
  vec3 T; vec3 Ls = aScatterN(uCamKm, rd, ta, tb, L, N, T);
  return col * T + Ls;
}
// Như aAerial nhưng trả về riêng ánh sáng tán xạ (L) và độ truyền qua (T) — dùng ở shader đỉnh (tính theo đỉnh lưới khi
// máy quay ở xa: rẻ hơn hàng chục lần, nội suy giữa các đỉnh vẫn mịn vì nhìn từ vũ trụ lớp khí đổi chậm theo vị trí).
void aAerialLT(vec3 pKm, vec3 L, int N, out vec3 Ls, out vec3 T){
  Ls = vec3(0.0); T = vec3(1.0);
  vec3 d = pKm - uCamKm; float dist = length(d);
  if (dist < 1e-4) return;
  vec3 rd = d / dist;
  vec2 s = aSphere(uCamKm, rd, A_T);
  float ta = max(s.x, 0.0), tb = min(dist, s.y);
  if (tb <= ta) return;
  Ls = aScatterN(uCamKm, rd, ta, tb, L, N, T);
}
// Nắng trên mặt đất bị lọc qua khí quyển, chuẩn hóa để giữa trưa ≈ 1 (giữ độ sáng ảnh vệ tinh), hoàng hôn ngả đỏ.
const vec3 A_T0 = vec3(0.919, 0.849, 0.745);
vec3 aGroundSun(vec3 pKm, vec3 L){ return min(aSunT(pKm, L) / A_T0, vec3(1.0)); }
`,Wa=pt+`
  varying vec3 vPw; varying vec3 vRel;
  void main(){
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vPw = wp.xyz;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vRel = transpose(mat3(viewMatrix)) * mv.xyz; // so với máy quay, chính xác tới vài cm (xem EarthShader)
    gl_Position = projectionMatrix * mv;
  `+ht+`}`;function Ga(e=ja.medium){return new J({uniforms:{...Va(),uDayDim:{value:40},uSunDisk:{value:1}},defines:{ATMO_N:e.n},transparent:!0,depthWrite:!1,side:1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:Wa,fragmentShader:mt+Ua+`
      uniform float uDayDim, uSunDisk;
      varying vec3 vPw; varying vec3 vRel;
      void main(){
        vec3 rd = normalize(vRel);
        vec3 ro = uCamKm, L = uSunDir;
        vec2 at = aSphere(ro, rd, A_T);
        if (at.y <= 0.0) discard;
        float ta = max(at.x, 0.0), tb = at.y;
        vec2 g = aSphere(ro, rd, A_R);
        bool ground = g.x > 0.0 && g.x < tb;
        // Tia đâm xuống đất không xiên: chắc chắn bị mặt đất (vẽ trước, ghi độ sâu) che → bỏ ngay. Bộ đệm độ sâu logarit
        // ghi gl_FragDepth nên card đồ họa không loại sớm được điểm ảnh bị che — tự loại ở đây để khỏi tích phân vô ích.
        // Chỉ tính tiếp khi tia lướt sát chân trời (lưới mặt cầu thấp hơn mặt cầu thật một chút, có thể hở).
        if (ground && dot(normalize(ro + rd * g.x), rd) < -0.06) discard;
        if (ground) tb = g.x;
        vec3 T; vec3 Ls = aScatterN(ro, rd, ta, tb, L, ATMO_N, T);
        // đĩa Mặt Trời (≈ 0,53°, phóng to nhẹ cho dễ thấy) nhìn qua khí quyển: đỏ cam lúc sát chân trời
        float c = dot(rd, L);
        float disk = ground ? 0.0 : smoothstep(0.99997, 0.999992, c) * uSunDisk;
        Ls += disk * T * uSunE * 12.0;
        float lum = dot(Ls, vec3(0.2126, 0.7152, 0.0722));
        float a = 1.0 - dot(T, vec3(1.0 / 3.0)) * exp(-lum * uDayDim);
        gl_FragColor = vec4(Ls, clamp(a, 0.0, 1.0));
      `+vt+`}`})}var Ka={type:`change`},qa={type:`start`},Ja={type:`end`},Ya=new me,Xa=new W,Za=Math.cos(70*e.DEG2RAD),Qa=new L,$a=2*Math.PI,eo={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},to=1e-6,no=class extends De{constructor(e,t=null){super(e,t),this.state=eo.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:A.ROTATE,MIDDLE:A.DOLLY,RIGHT:A.PAN},this.touches={ONE:u.ROTATE,TWO:u.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new ut,this._lastTargetPosition=new L,this._quat=new ut().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new o,this._sphericalDelta=new o,this._scale=1,this._panOffset=new L,this._rotateStart=new h,this._rotateEnd=new h,this._rotateDelta=new h,this._panStart=new h,this._panEnd=new h,this._panDelta=new h,this._dollyStart=new h,this._dollyEnd=new h,this._dollyDelta=new h,this._dollyDirection=new L,this._mouse=new h,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=io.bind(this),this._onPointerDown=ro.bind(this),this._onPointerUp=ao.bind(this),this._onContextMenu=po.bind(this),this._onMouseWheel=co.bind(this),this._onKeyDown=lo.bind(this),this._onTouchStart=uo.bind(this),this._onTouchMove=fo.bind(this),this._onMouseDown=oo.bind(this),this._onMouseMove=so.bind(this),this._interceptControlDown=mo.bind(this),this._interceptControlUp=ho.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=eo.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),e.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ka),this.update(),this.state=eo.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Qa.copy(t).sub(this.target),Qa.applyQuaternion(this._quat),this._spherical.setFromVector3(Qa),this.autoRotate&&this.state===eo.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=$a:n>Math.PI&&(n-=$a),r<-Math.PI?r+=$a:r>Math.PI&&(r-=$a),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Qa.setFromSpherical(this._spherical),Qa.applyQuaternion(this._quatInverse),t.copy(this.target).add(Qa),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Qa.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new L(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new L(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Qa.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Ya.origin.copy(this.object.position),Ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ya.direction))<Za?this.object.lookAt(this.target):(Xa.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ya.intersectPlane(Xa,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>to||8*(1-this._lastQuaternion.dot(this.object.quaternion))>to||this._lastTargetPosition.distanceToSquared(this.target)>to?(this.dispatchEvent(Ka),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?$a/60/60*this.autoRotateSpeed:$a/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Qa.setFromMatrixColumn(t,0),Qa.multiplyScalar(-e),this._panOffset.add(Qa)}_panUp(e,t){this.screenSpacePanning===!0?Qa.setFromMatrixColumn(t,1):(Qa.setFromMatrixColumn(t,0),Qa.crossVectors(this.object.up,Qa)),Qa.multiplyScalar(e),this._panOffset.add(Qa)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Qa.copy(r).sub(this.target);let i=Qa.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($a*this._rotateDelta.x/t.clientHeight),this._rotateUp($a*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($a*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$a*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($a*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$a*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($a*this._rotateDelta.x/t.clientHeight),this._rotateUp($a*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new h,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ro(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function io(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function ao(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Ja),this.state=eo.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function oo(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case A.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=eo.DOLLY;break;case A.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=eo.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=eo.ROTATE}break;case A.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=eo.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=eo.PAN}break;default:this.state=eo.NONE}this.state!==eo.NONE&&this.dispatchEvent(qa)}function so(e){switch(this.state){case eo.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case eo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case eo.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function co(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===eo.NONE&&(e.preventDefault(),this.dispatchEvent(qa),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ja))}function lo(e){this.enabled!==!1&&this._handleKeyDown(e)}function uo(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case u.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=eo.TOUCH_ROTATE;break;case u.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=eo.TOUCH_PAN;break;default:this.state=eo.NONE}break;case 2:switch(this.touches.TWO){case u.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=eo.TOUCH_DOLLY_PAN;break;case u.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=eo.TOUCH_DOLLY_ROTATE;break;default:this.state=eo.NONE}break;default:this.state=eo.NONE}this.state!==eo.NONE&&this.dispatchEvent(qa)}function fo(e){switch(this._trackPointer(e),this.state){case eo.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case eo.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case eo.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case eo.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=eo.NONE}}function po(e){this.enabled!==!1&&e.preventDefault()}function mo(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function ho(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var go={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},_o=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},vo=new Ce(-1,1,1,-1,0,1),yo=new class extends q{constructor(){super(),this.setAttribute(`position`,new C([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new C([0,2,0,0,2,0],2))}},bo=class{constructor(e){this._mesh=new K(yo,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vo)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},xo=class extends _o{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof J?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=E.clone(e.uniforms),this.material=new J({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new bo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},So=class extends _o{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Co=class extends _o{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},wo=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new h);this._width=n.width,this._height=n.height,t=new x(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:S}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xo(go),this.copyPass.material.blending=0,this.timer=new Pe}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}So!==void 0&&(r instanceof So?n=!0:r instanceof Co&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new h);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},To=class extends _o{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new V}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Eo={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Do=class e extends _o{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new h(256,256):new h(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new x(i,a,{type:S,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new x(i,a,{type:S,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new x(i,a,{type:S,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Eo;this.highPassUniforms=E.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new J({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new h(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=E.clone(go.uniforms),this.blendMaterial=new J({uniforms:this.copyUniforms,vertexShader:go.vertexShader,fragmentShader:go.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new Xe,this._fsQuad=new bo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new h(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new J({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new h(.5,.5)},direction:{value:new h(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new J({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Do.BlurDirectionX=new h(1,0),Do.BlurDirectionY=new h(0,1);var Oo={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},ko=class extends _o{constructor(){super(),this.isOutputPass=!0,this.uniforms=E.clone(Oo.uniforms),this.material=new Ae({name:Oo.name,uniforms:this.uniforms,vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader}),this._fsQuad=new bo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ue.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Ao=class e{constructor(t,n){this.container=t,this.safe=e.safeMode();let r=this.safe?e.detectQuality()===`low`?`low`:`medium`:e.detectQuality();this.quality=r,this.renderer=new Aa({antialias:r!==`low`,logarithmicDepthBuffer:!0,powerPreference:`high-performance`,alpha:!1}),this.pixelRatio=Math.min(window.devicePixelRatio,this.safe?1.25:r===`high`?2:1.5),this.maxPixelRatio=this.pixelRatio,this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=Te,t.appendChild(this.renderer.domElement),this.gpu=e.gpuInfo(this.renderer.getContext()),this.watchContext(),this.camera=new We(45,window.innerWidth/window.innerHeight,.001,2e9),this.camera.position.set(0,2,6),this.controls=new no(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.rotateSpeed=.55,this.controls.zoomSpeed=1.1,this.controls.enablePan=!1,this.controls.zoomToCursor=!1,this.labelRenderer=new gt({element:n}),this.labelRenderer.setSize(window.innerWidth,window.innerHeight),this.scene=new rt,this.overlayScene=new rt,this.overlayCamera=new Ce(-1,1,1,-1,0,10),this.composer=new wo(this.renderer),this.renderPass=new To(this.scene,this.camera),this.composer.addPass(this.renderPass);let i=new To(this.overlayScene,this.overlayCamera);i.clear=!1,i.clearDepth=!0,this.composer.addPass(i),this.bloom=new Do(new h(window.innerWidth,window.innerHeight),.85,.55,.82),e.sanitizeBloom(this.bloom),this.composer.addPass(this.bloom),this.composer.addPass(new ko),window.addEventListener(`resize`,()=>this.onResize()),this.onResize()}static detectQuality(){let e=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||window.innerWidth<700,t=navigator.hardwareConcurrency||4;return e?t>=8?`medium`:`low`:t>=6?`high`:`medium`}static sanitizeBloom(e){let t=e.materialHighPassFilter;t&&(t.fragmentShader=t.fragmentShader.replace(`vec4 texel = texture2D( tDiffuse, vUv );`,`vec4 texel = texture2D( tDiffuse, vUv );
			if ( !( texel.r == texel.r ) || !( texel.g == texel.g ) || !( texel.b == texel.b ) ) texel = vec4( 0.0 );
			texel.rgb = clamp( texel.rgb, 0.0, 64.0 );`),t.needsUpdate=!0)}static gpuInfo(e){let t=``;try{let n=e.getExtension(`WEBGL_debug_renderer_info`);t=String(n?e.getParameter(n.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)||``)}catch{}let n=/intel|uhd|iris|hd graphics|mali|adreno|powervr|apple gpu|swiftshader|llvmpipe|microsoft basic|radeon\(tm\) graphics|vega \d graphics/i.test(t);return{name:t,weak:n}}static safeMode(){try{let e=Number(localStorage.getItem(`dtv-safe`)||0);return/[?&]an-toan=0/.test(location.search)?(localStorage.removeItem(`dtv-safe`),!1):/[?&]an-toan=1/.test(location.search)||Date.now()-e<6048e5}catch{return!1}}watchContext(){let t=this.renderer.domElement;t.addEventListener(`webglcontextlost`,t=>{t.preventDefault(),this.lost=!0,console.error(`[Đài Thiên Văn 3D] Mất kết nối WebGL — card đồ họa quá tải. GPU:`,this.gpu&&this.gpu.name);try{localStorage.setItem(`dtv-safe`,String(Date.now()))}catch{}e.showLost(),this._reloadT=setTimeout(()=>location.reload(),4e3)}),t.addEventListener(`webglcontextrestored`,()=>{clearTimeout(this._reloadT),location.reload()})}static showLost(){if(document.getElementById(`gl-lost`))return;let e=document.createElement(`div`);e.id=`gl-lost`,e.setAttribute(`role`,`alert`),e.innerHTML=`<b>Card đồ họa bị quá tải</b><span>Đang tải lại ở chế độ nhẹ (giảm độ phân giải, không dựng sẵn các phòng thí nghiệm)…</span><button type="button">Tải lại ngay</button>`,e.querySelector(`button`).onclick=()=>location.reload(),document.body.appendChild(e)}setPixelRatio(e){this.pixelRatio=e,this.renderer.setPixelRatio(e),this.composer.setPixelRatio(e),this.onResize()}warm(e){if(this._warm||(this._warm=new WeakMap),this._warm.has(e))return this._warm.get(e);let t=this.renderer,n=t.getRenderTarget(),r;try{t.setRenderTarget(this.composer.readBuffer),r=t.compileAsync?t.compileAsync(e,this.camera):Promise.resolve(t.compile(e,this.camera))}catch{r=Promise.resolve()}finally{t.setRenderTarget(n)}let i=new Set,a=e=>{if(!e||!e.isTexture||i.has(e))return;i.add(e);let n=e.image;if(n&&(n.width>0||n.data||Array.isArray(n)&&n.length)&&!(n instanceof HTMLImageElement&&!n.complete))try{t.initTexture(e)}catch{}};return e.traverse(e=>{let t=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(let e of t){for(let t of[`map`,`normalMap`,`roughnessMap`,`emissiveMap`,`alphaMap`,`specularMap`,`bumpMap`])a(e[t]);if(e.uniforms)for(let t of Object.values(e.uniforms))a(t&&t.value)}}),r=r.catch(()=>{}),this._warm.set(e,r),r}setScene(e){this.scene=e,this.renderPass.scene=e}onResize(){let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.composer.setSize(e,t),this.labelRenderer.setSize(e,t),this.overlayCamera.left=-e/t,this.overlayCamera.right=e/t,this.overlayCamera.updateProjectionMatrix()}render(){this.lost||(this.composer.render(),this.labelRenderer.render(this.scene,this.camera))}},jo=[{rate:1/86400,label:`Thời gian thực`},{rate:1/24,label:`1 giờ/s`},{rate:1,label:`1 ngày/s`},{rate:30,label:`1 tháng/s`},{rate:365.25,label:`1 năm/s`}],Mo=[{rate:1/24,label:`Chậm`},{rate:1,label:`Vừa`},{rate:15,label:`Nhanh`},{rate:180,label:`Siêu nhanh`}],No=class{constructor(){this.jd=It(Date.now()),this.rate=1/24,this.playing=!0,this.reverse=!1,this.listeners=new Set}get date(){return Et(this.jd)}daysSinceJ2000(){return this.jd-2451545}tick(e){this.playing&&(this.jd+=this.rate*Math.min(e,.1),this.jd<2305448&&(this.jd=2305448),this.jd>2597641&&(this.jd=2597641))}setRate(e){this.rate=this.reverse?-Math.abs(e):Math.abs(e),this.emit()}toggleReverse(){this.reverse=!this.reverse,this.rate=this.reverse?-Math.abs(this.rate):Math.abs(this.rate),this.emit()}toggle(){this.playing=!this.playing,this.emit()}now(){this.jd=It(Date.now()),this.emit()}onChange(e){this.listeners.add(e)}emit(){this.listeners.forEach(e=>e(this))}};function Po(){return new J({uniforms:{uTime:{value:0},uGain:{value:1}},vertexShader:pt+`
      varying vec3 vObj; varying vec3 vN; varying vec3 vV;
      void main(){
        vObj = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      `+ht+`}`,fragmentShader:mt+ft+`
      uniform float uTime; uniform float uGain;
      varying vec3 vObj; varying vec3 vN; varying vec3 vV;
      void main(){
        vec3 p = normalize(vObj);
        float t = uTime;
        float large = fbm(p * 2.2 + vec3(t * 0.010, 0.0, -t * 0.008));
        float cells = snoise(p * 26.0 + vec3(0.0, t * 0.06, t * 0.03));
        float fine  = snoise(p * 70.0 - vec3(t * 0.1));
        float gran = 0.5 + 0.5 * (0.7 * cells + 0.3 * fine);
        float spotN = fbm(p * 1.3 + vec3(-t * 0.002, 3.1, 0.0));
        float spots = smoothstep(0.42, 0.58, spotN) * smoothstep(0.85, 0.35, abs(p.y));
        float pen = smoothstep(0.32, 0.46, spotN) * smoothstep(0.85, 0.35, abs(p.y));
        float mu = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
        float limb = pow(mu, 0.45);
        float h = 0.55 + 0.30 * large + 0.22 * (gran - 0.5);
        vec3 deep = vec3(0.85, 0.22, 0.03);
        vec3 mid  = vec3(1.6, 0.75, 0.22);
        vec3 hot  = vec3(2.3, 1.75, 1.05);
        vec3 col = mix(deep, mid, smoothstep(0.15, 0.6, h));
        col = mix(col, hot, smoothstep(0.55, 0.95, h));
        col *= mix(1.0, 0.55, pen);
        col *= mix(1.0, 0.12, spots);
        float fac = smoothstep(0.2, 0.6, large) * pow(1.0 - mu, 2.0);
        col += vec3(1.2, 0.8, 0.35) * fac * 0.9;
        col *= mix(0.3, 1.0, limb) * uGain;
        gl_FragColor = vec4(col, 1.0);
      `+vt+`}`})}function Fo(){return new J({uniforms:{uTime:{value:0},uIntensity:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:pt+`
      varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);`+ht+`}`,fragmentShader:mt+ft+`
      uniform float uTime; uniform float uIntensity;
      varying vec2 vUv;
      void main(){
        vec2 q = (vUv - 0.5) * 2.0;           // bán kính Mặt Trời = 0.2 trên tấm này
        float r = length(q);
        float a = atan(q.y, q.x);
        float rr = max(r, 0.2);
        float k = 0.2 / rr;
        float rays = snoise(vec3(cos(a) * 3.0, sin(a) * 3.0, uTime * 0.03)) * 0.5 + 0.5;
        float rays2 = snoise(vec3(cos(a) * 11.0, sin(a) * 11.0, uTime * 0.05 + 4.0)) * 0.5 + 0.5;
        float streak = mix(0.55, 1.35, rays) * mix(0.8, 1.2, rays2);
        float glow = pow(k, 2.4) * 1.6 + pow(k, 1.2) * 0.22 * streak + pow(k, 6.0) * 2.5;
        glow *= smoothstep(1.0, 0.55, r);
        vec3 col = mix(vec3(1.0, 0.55, 0.18), vec3(1.0, 0.9, 0.75), pow(k, 3.0));
        gl_FragColor = vec4(col * glow * uIntensity, 1.0);
      `+vt+`}`})}var Io=pt+`
  varying vec2 vUv; varying vec3 vNw; varying vec3 vPw;
  void main(){
    vUv = uv;
    vNw = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vPw = wp.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  `+ht+`}`;function Lo({map:e,atmo:t,gas:n=!1,ring:r=null,rocky:i=!1}){let a={map:{value:e},uSun:{value:new L},uAtmo:{value:new V(...t?t.color:[0,0,0])},uAtmoK:{value:t?t.strength:0},uGas:{value:+!!n},uRocky:{value:+!!i},uEclipse:{value:0},uCenter:{value:new L},uRingOn:{value:+!!r},uRingN:{value:new L(0,1,0)},uRingIn:{value:1},uRingOut:{value:2},uRingMap:{value:r?r.map:null},uRingLum:{value:r&&r.alphaFromLum?1:0},uAmbient:{value:.012}};return new J({uniforms:a,vertexShader:Io,fragmentShader:mt+yt+`
      uniform sampler2D map; uniform vec3 uSun; uniform vec3 uAtmo; uniform float uAtmoK;
      uniform float uGas; uniform float uRocky; uniform float uEclipse; uniform vec3 uCenter;
      uniform float uRingOn; uniform vec3 uRingN; uniform float uRingIn; uniform float uRingOut;
      uniform sampler2D uRingMap; uniform float uRingLum; uniform float uAmbient;
      varying vec2 vUv; varying vec3 vNw; varying vec3 vPw;
      void main(){
        vec3 N = normalize(vNw);
        vec3 L = normalize(uSun - vPw);
        vec3 V = normalize(cameraPosition - vPw);
        vec3 albedo = texture2D(map, vUv).rgb;
        float ndl = dot(N, L);
        float nv = max(dot(N, V), 0.0);
        // Lambert; hành tinh khí bọc nhẹ vì khí quyển tán xạ qua đường phân chia sáng tối
        float diff = mix(max(ndl, 0.0), clamp((ndl + 0.12) / 1.12, 0.0, 1.0), uGas);
        // Mặt Trăng/đá: thêm thành phần Lommel–Seeliger cho bề mặt bụi (sáng đều tới sát rìa)
        float ls = max(ndl, 0.0) / (max(ndl, 0.0) + nv + 1e-4) * 2.0;
        diff = mix(diff, mix(diff, ls, 0.6), uRocky);
        // Tối rìa nhẹ cho hành tinh khí
        diff *= mix(1.0, mix(0.55, 1.0, pow(nv, 0.4)), uGas);
        // Bóng vành đai lên hành tinh
        float shadow = 1.0;
        if (uRingOn > 0.5){
          float dn = dot(L, uRingN);
          if (abs(dn) > 1e-4){
            float t = dot(uCenter - vPw, uRingN) / dn;
            if (t > 0.0){
              vec3 hit = vPw + L * t;
              float rr = length(hit - uCenter);
              float u = (rr - uRingIn) / (uRingOut - uRingIn);
              if (u > 0.0 && u < 1.0){
                vec4 rc = texture2D(uRingMap, vec2(u, 0.5));
                float a = mix(rc.a, dot(rc.rgb, vec3(0.33)), uRingLum);
                shadow = 1.0 - a * 0.88;
              }
            }
          }
        }
        vec3 col = albedo * diff * shadow * 1.05;
        // Nguyệt thực: tối đi và ửng đỏ (ánh sáng lọt qua khí quyển Trái Đất)
        col = mix(col, col * vec3(0.55, 0.16, 0.08) * 0.35, uEclipse);
        // Viền khí quyển
        float rim = pow(1.0 - nv, 3.0);
        float lit = smoothstep(-0.25, 0.45, ndl);
        col += uAtmo * rim * lit * uAtmoK * 0.9;
        col += albedo * uAmbient;
        gl_FragColor = vec4(col, 1.0);
      `+vt+`}`})}function Ro({map:e,inner:t,outer:n,alphaFromLum:r}){return new J({uniforms:{map:{value:e},uIn:{value:t},uOut:{value:n},uLum:{value:+!!r},uSun:{value:new L},uCenter:{value:new L},uR:{value:1}},transparent:!0,depthWrite:!1,side:2,vertexShader:pt+`
      varying vec3 vLocal; varying vec3 vPw; varying vec3 vNw;
      void main(){
        vLocal = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPw = wp.xyz;
        vNw = normalize(mat3(modelMatrix) * vec3(0.0, 0.0, 1.0));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      `+ht+`}`,fragmentShader:mt+yt+`
      uniform sampler2D map; uniform float uIn; uniform float uOut; uniform float uLum;
      uniform vec3 uSun; uniform vec3 uCenter; uniform float uR;
      varying vec3 vLocal; varying vec3 vPw; varying vec3 vNw;
      void main(){
        float r = length(vLocal.xy);
        float u = (r - uIn) / (uOut - uIn);
        if (u < 0.0 || u > 1.0) discard;
        vec4 tc = texture2D(map, vec2(u, 0.5));
        float a = mix(tc.a, smoothstep(0.03, 0.6, dot(tc.rgb, vec3(0.33))) * 0.55, uLum);
        vec3 L = normalize(uSun - vPw);
        vec3 V = normalize(cameraPosition - vPw);
        float sh = sphereShadow(vPw, L, uCenter, uR, 0.015);
        // Mặt được chiếu sáng: sáng; mặt khuất: chỉ ánh sáng tán xạ xuyên qua (forward scattering)
        float sameSide = sign(dot(vNw, L)) * sign(dot(vNw, V));
        float back = (1.0 - a) * 0.9 * pow(max(dot(-L, V), 0.0), 2.0);
        float light = sameSide > 0.0 ? 0.25 + 0.75 * abs(dot(vNw, L)) * 2.0 : 0.18 + back * 2.0;
        light = clamp(light, 0.0, 1.2);
        vec3 col = tc.rgb * light * sh * 1.1;
        gl_FragColor = vec4(col, a * 0.95);
      `+vt+`}`})}var zo=pt+`
  varying vec2 vUv; varying vec3 vNw; varying vec3 vPw; varying vec3 vRel;
  void main(){
    vUv = uv;
    vNw = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vPw = wp.xyz;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vRel = transpose(mat3(viewMatrix)) * mv.xyz;
    gl_Position = projectionMatrix * mv;
  `+ht+`}`,Bo=pt+Ua+`
  varying vec2 vUv; varying vec3 vNw; varying vec3 vPw; varying vec3 vRel; varying vec3 vAirL; varying vec3 vAirT;
  void main(){
    vUv = uv;
    vNw = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vPw = wp.xyz;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vRel = transpose(mat3(viewMatrix)) * mv.xyz;
    gl_Position = projectionMatrix * mv;
    vAirL = vec3(0.0); vAirT = vec3(1.0);
    if (uAtmo > 0.5 && uAerialV > 0.5) aAerialLT(uCamKm + vRel * A_R, uSunDir, ATMO_N, vAirL, vAirT);
  `+ht+`}`;function Vo(e,{atmo:t=!1,quality:n=ja.medium}={}){let r=Va();return r.uAtmo.value=+!!t,new J({defines:{ATMO_N:n.nGround},uniforms:{...r,dayMap:{value:e.day},nightMap:{value:e.night},brcMap:{value:e.brc},normalMap:{value:e.normal},specMap:{value:e.spec},uSun:{value:new L},uCloudShift:{value:0},uShadowDir:{value:new L(1,0,0)},uShadowOn:{value:0},uPenCos:{value:.999},uUmbCos:{value:.9999},uCenter:{value:new L},uNightK:{value:1},idMap:{value:null},palMap:{value:null},uIdSize:{value:new h(4096,2048)},uPol:{value:0},uNightAll:{value:0},uSel:{value:-1},uHover:{value:-1},uFill:{value:0},detailMap:{value:null},uDetail:{value:0},patchMap:{value:null},uPatch:{value:0},uPatchBox:{value:new ae(0,0,1,1)}},vertexShader:Bo,fragmentShader:mt+_t+Ua+`
      varying vec3 vAirL; varying vec3 vAirT;
      uniform sampler2D dayMap, nightMap, brcMap, normalMap, specMap;
      uniform sampler2D detailMap, patchMap; uniform float uDetail, uPatch; uniform vec4 uPatchBox;
      vec3 dayColor(vec2 uv){
        vec3 c = texture2D(dayMap, uv).rgb;
        if (uDetail > 0.001) c = mix(c, texture2D(detailMap, uv).rgb, uDetail);
        if (uPatch > 0.001){
          vec2 p = (uv - uPatchBox.xy) / (uPatchBox.zw - uPatchBox.xy);
          float e = min(min(p.x, 1.0 - p.x), min(p.y, 1.0 - p.y));
          float w = smoothstep(0.0, 0.05, e) * uPatch;
          vec3 pc = texture2D(patchMap, clamp(p, 0.0, 1.0)).rgb;
          c = mix(c, pc, w);
        }
        return c;
      }
      uniform vec3 uSun; uniform float uCloudShift; uniform vec3 uShadowDir; uniform float uShadowOn;
      uniform float uPenCos; uniform float uUmbCos; uniform vec3 uCenter; uniform float uNightK;
      uniform sampler2D idMap, palMap; uniform vec2 uIdSize; uniform float uPol, uNightAll, uSel, uHover, uFill;
      varying vec2 vUv; varying vec3 vNw; varying vec3 vPw; varying vec3 vRel;
      float idAt(vec2 p){ return floor(texture2D(idMap, (p + 0.5) / uIdSize).r * 255.0 + 0.5); }
      // Mã nước tại uv: lấy 4 ô quanh điểm, cộng trọng số song tuyến theo từng mã rồi chọn mã nặng nhất
      // → bờ và biên giới chéo mượt thay vì răng cưa ô vuông. edge = trọng số của mã thắng (0,5 ở sát biên).
      float countryId(vec2 uv, out float edge){
        vec2 p = uv * uIdSize - 0.5; vec2 f = fract(p); vec2 b = floor(p);
        float a = idAt(b), bb = idAt(b + vec2(1.0, 0.0)), c = idAt(b + vec2(0.0, 1.0)), d = idAt(b + vec2(1.0, 1.0));
        float wa = (1.0 - f.x) * (1.0 - f.y), wb = f.x * (1.0 - f.y), wc = (1.0 - f.x) * f.y, wd = f.x * f.y;
        float sa = wa + (bb == a ? wb : 0.0) + (c == a ? wc : 0.0) + (d == a ? wd : 0.0);
        float sb = wb + (a == bb ? wa : 0.0) + (c == bb ? wc : 0.0) + (d == bb ? wd : 0.0);
        float sc = wc + (a == c ? wa : 0.0) + (bb == c ? wb : 0.0) + (d == c ? wd : 0.0);
        float sd = wd + (a == d ? wa : 0.0) + (bb == d ? wb : 0.0) + (c == d ? wc : 0.0);
        float best = a; edge = sa;
        if (sb > edge){ best = bb; edge = sb; }
        if (sc > edge){ best = c; edge = sc; }
        if (sd > edge){ best = d; edge = sd; }
        return best;
      }
      void main(){
        vec3 N0 = normalize(vNw);
        vec3 L = normalize(uSun - vPw);
        vec3 V = normalize(-vRel);
        float ocean = texture2D(specMap, vUv).r;
        vec3 tn = texture2D(normalMap, vUv).xyz * 2.0 - 1.0;
        tn.xy *= 1.6;
        tn = normalize(mix(tn, vec3(0.0, 0.0, 1.0), ocean));
        vec3 N = perturbNormal(vRel, N0, tn, vUv);
        float ndl0 = dot(N0, L);
        float ndl = dot(N, L);
        vec3 day = dayColor(vUv);
        vec3 night = texture2D(nightMap, vUv).rgb;
        float clouds = texture2D(brcMap, vUv + vec2(uCloudShift, 0.0)).r;
        // bóng mây: lấy mẫu dời theo hướng nắng chiếu ngang
        vec3 east = normalize(cross(vec3(0.0, 1.0, 0.0), N0) + 1e-5);
        float cs = texture2D(brcMap, vUv + vec2(uCloudShift - dot(L, east) * 0.004, 0.0)).r;
        float dayAmt = smoothstep(-0.18, 0.22, ndl0) * (1.0 - uNightAll);

        // bóng Mặt Trăng (nhật thực)
        float moonSh = 1.0;
        if (uShadowOn > 0.5){
          float c = dot(N0, uShadowDir);
          moonSh = 1.0 - 0.94 * smoothstep(uPenCos, uUmbCos, c);
        }
        float diff = max(ndl, 0.0) * 0.92 + max(ndl0, 0.0) * 0.08;
        // khí quyển thật: nắng tới mặt đất đã bị lọc (trưa ≈ trắng, hoàng hôn đỏ cam, trong bóng Trái Đất = 0)
        bool atmo = uAtmo > 0.5 && uPol < 0.999;
        // điểm trên mặt cầu (km so với tâm Trái Đất) = vị trí máy quay + vRel: chính xác cả khi ở sát mặt đất
        vec3 pKm = normalize(uCamKm + vRel * A_R) * A_R;
        vec3 sunF = atmo ? aGroundSun(pKm, uSunDir) : vec3(1.0);
        vec3 col = day * diff * 1.15 * (1.0 - uNightAll * 0.94) * sunF;
        col *= 1.0 - cs * 0.55 * dayAmt * (1.0 - uPol);

        // biển phản chiếu
        vec3 H = normalize(L + V);
        float nh = max(dot(N, H), 0.0);
        float fres = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
        float spec = (pow(nh, 140.0) * 2.4 + pow(nh, 18.0) * 0.12) * (0.4 + fres);
        col += vec3(1.0, 0.93, 0.82) * sunF * spec * ocean * smoothstep(0.0, 0.12, ndl0) * (1.0 - clouds * 0.9);
        col += vec3(0.05, 0.13, 0.25) * ocean * fres * dayAmt * 0.6 * sunF;

        // khí quyển nhìn trên bề mặt (cách ước lượng cũ — chỉ dùng khi tắt khí quyển thật)
        float nv = max(dot(N0, V), 0.0);
        float rim = pow(1.0 - nv, 2.4);
        vec3 rayleigh = vec3(0.30, 0.56, 1.0);
        if (!atmo){
          col = mix(col, rayleigh * 0.75 * dayAmt, rim * 0.6 * dayAmt);
          col += rayleigh * 0.04 * dayAmt;
          float sunset = smoothstep(-0.2, 0.0, ndl0) * smoothstep(0.32, 0.02, ndl0);
          col += vec3(1.0, 0.42, 0.12) * sunset * (0.15 + rim * 0.7) * 0.55;
        }

        // đèn thành phố
        vec3 lights = pow(night, vec3(1.6)) * vec3(1.0, 0.72, 0.42) * 4.0;
        col += lights * (1.0 - dayAmt) * (1.0 - clouds * 0.85 * (1.0 - uNightAll)) * uNightK * (1.0 + uNightAll * 0.6);
        col += day * vec3(0.5, 0.6, 0.78) * 0.5 * uFill * (1.0 - dayAmt) * (1.0 - uNightAll);
        col *= moonSh;
        // phối cảnh khí quyển: xa thì mờ xanh, nhìn xiên qua rìa thì ánh sáng tán xạ phủ dần
        if (atmo) col = uAerialV > 0.5 ? col * vAirT + vAirL : aAerial(col, pKm, uSunDir, ATMO_N);

        // Quả địa cầu chính trị: mỗi nước một màu, biển xanh nhạt, vẫn giữ nhẹ ranh giới ngày – đêm
        if (uPol > 0.001){
          float edge; float cid = countryId(vUv, edge);
          vec3 pc = cid < 0.5 ? mix(vec3(0.16, 0.36, 0.60), vec3(0.24, 0.50, 0.76), ocean) : texture2D(palMap, vec2((cid + 0.5) / 256.0, 0.5)).rgb;
          // viền sẫm sát biên khi phóng đủ gần (một ô ảnh rộng hơn ~1,5 điểm ảnh màn hình)
          float texel = max(fwidth(vUv.x) * uIdSize.x, fwidth(vUv.y) * uIdSize.y);
          float near = 1.0 - smoothstep(0.35, 0.9, texel);
          if (cid > 0.5) pc *= mix(1.0, mix(0.7, 1.0, smoothstep(0.5, 0.66, edge)), near);
          if (cid > 0.5 && abs(cid - uSel) < 0.5) pc = mix(pc, vec3(1.0, 0.86, 0.45), 0.55);
          else if (cid > 0.5 && abs(cid - uHover) < 0.5) pc = mix(pc, vec3(1.0), 0.28);
          float shade = 0.74 + 0.26 * smoothstep(-0.25, 0.3, ndl0);
          pc *= shade * (0.86 + 0.14 * max(ndl, 0.0)) * 1.5; // bù phần tối đi do tone mapping để giữ màu phấn của quả địa cầu học sinh
          pc = mix(pc, rayleigh * 0.6, rim * 0.35);
          col = mix(col, pc * moonSh, uPol);
        }
        gl_FragColor = vec4(col, 1.0);
      `+vt+`}`})}function Ho(e,{atmo:t=!1,quality:n=ja.medium}={}){let r=Va();return r.uAtmo.value=+!!t,new J({defines:{ATMO_N:n.nGround},uniforms:{...r,uCenter:{value:new L},brcMap:{value:e.brc},uSun:{value:new L},uCloudShift:{value:0},uShadowDir:{value:new L(1,0,0)},uShadowOn:{value:0},uPenCos:{value:.999},uUmbCos:{value:.9999},uOpacity:{value:1}},transparent:!0,depthWrite:!1,vertexShader:Bo,fragmentShader:mt+Ua+`
      uniform vec3 uCenter; varying vec3 vAirL; varying vec3 vAirT;
      uniform sampler2D brcMap; uniform vec3 uSun; uniform float uCloudShift;
      uniform vec3 uShadowDir; uniform float uShadowOn; uniform float uPenCos; uniform float uUmbCos; uniform float uOpacity;
      varying vec2 vUv; varying vec3 vNw; varying vec3 vPw; varying vec3 vRel;
      void main(){
        vec3 N = normalize(vNw);
        vec3 L = normalize(uSun - vPw);
        vec3 V = normalize(-vRel);
        float c = texture2D(brcMap, vUv + vec2(uCloudShift, 0.0)).r;
        c = smoothstep(0.12, 0.85, c);
        float ndl = dot(N, L);
        float lit = smoothstep(-0.15, 0.35, ndl);
        float nv = max(dot(N, V), 0.0);
        vec3 col = vec3(1.0) * (0.06 + 0.94 * clamp(ndl * 0.9 + 0.1, 0.0, 1.0)) * 1.05;
        float sunset = smoothstep(-0.15, 0.02, ndl) * smoothstep(0.3, 0.02, ndl);
        col = mix(col, vec3(1.0, 0.5, 0.25), sunset * 0.6);
        if (uShadowOn > 0.5){ col *= 1.0 - 0.94 * smoothstep(uPenCos, uUmbCos, dot(N, uShadowDir)); }
        float alpha = c * (0.25 + 0.75 * lit) * mix(0.6, 1.0, nv);
        if (uAtmo > 0.5){
          // nắng lọc qua khí quyển (thay cho dải cam ước lượng) + phối cảnh khí quyển như mặt đất
          vec3 pKm = uCamKm + vRel * A_R;
          float ndl1 = dot(N, uSunDir);
          col = vec3(1.0) * (0.04 + 0.96 * clamp(ndl1 * 0.9 + 0.1, 0.0, 1.0)) * 1.05 * aGroundSun(pKm, uSunDir);
          col = col * vAirT + vAirL; // mây phẳng chỉ dùng khi nhìn từ xa: luôn tính theo đỉnh
        }
        gl_FragColor = vec4(col, alpha * 0.95 * uOpacity);
      `+vt+`}`})}function Uo(e,t=[.32,.6,1]){let n=Math.sqrt(1-1/(e*e));return new J({uniforms:{uSun:{value:new L},uCenter:{value:new L},uK:{value:n},uColor:{value:new V(...t)},uPower:{value:1}},transparent:!0,depthWrite:!1,side:1,blending:2,vertexShader:zo,fragmentShader:mt+`
      uniform vec3 uSun; uniform vec3 uCenter; uniform float uK; uniform vec3 uColor; uniform float uPower;
      varying vec2 vUv; varying vec3 vNw; varying vec3 vPw;
      void main(){
        vec3 N = normalize(vPw - uCenter);
        vec3 V = normalize(cameraPosition - vPw);
        vec3 L = normalize(uSun - uCenter);
        float d = clamp(-dot(N, V) / uK, 0.0, 1.0);   // 0 ở mép ngoài, 1 sát mặt đất
        float g = pow(d, 2.2);
        float sunSide = dot(N, L);
        float lit = smoothstep(-0.45, 0.35, sunSide);
        float sunset = smoothstep(-0.45, -0.05, sunSide) * smoothstep(0.35, -0.05, sunSide);
        vec3 col = mix(uColor, vec3(1.0, 0.45, 0.15), sunset * 0.7);
        // Tán xạ thuận khi nhìn ngược sáng
        float fwd = pow(max(dot(-V, L), 0.0), 8.0);
        gl_FragColor = vec4(col * g * (lit * 1.6 + fwd * 1.2) * uPower, 1.0);
      `+vt+`}`})}function Wo(){return new J({uniforms:{uMoonDir:{value:new L(1,0,0)},uSunDir:{value:new L(0,0,1)},uAm:{value:.36},uAs:{value:.16},uExag:{value:.11},uSun:{value:new L},uTime:{value:0}},transparent:!0,depthWrite:!1,vertexShader:pt+`
      uniform vec3 uMoonDir; uniform vec3 uSunDir; uniform float uAm; uniform float uAs; uniform float uExag;
      varying float vH; varying vec3 vNw; varying vec3 vPw; varying vec2 vUv;
      void main(){
        vec3 n = normalize(position);
        float xm = dot(n, uMoonDir), xs = dot(n, uSunDir);
        float h = uAm * (1.5 * xm * xm - 0.5) + uAs * (1.5 * xs * xs - 0.5);
        vH = h / (uAm + uAs);
        // nâng mặt nước nền lên để cả vùng triều thấp vẫn nằm trên mặt đất
        vec3 p = n * (1.01 + uExag * 0.9 + h / 0.36 * uExag);
        vUv = uv;
        vNw = normalize(mat3(modelMatrix) * n);
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vPw = wp.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      `+ht+`}`,fragmentShader:mt+`
      uniform vec3 uSun; uniform float uTime;
      varying float vH; varying vec3 vNw; varying vec3 vPw; varying vec2 vUv;
      void main(){
        vec3 N = normalize(vNw);
        vec3 L = normalize(uSun - vPw);
        vec3 V = normalize(cameraPosition - vPw);
        float t = clamp(vH * 0.5 + 0.5, 0.0, 1.0);
        vec3 low = vec3(0.02, 0.10, 0.45);
        vec3 high = vec3(0.35, 0.95, 1.0);
        vec3 col = mix(low, high, smoothstep(0.15, 0.95, t));
        float diff = 0.35 + 0.65 * max(dot(N, L), 0.0);
        // lưới kinh vĩ để thấy rõ biến dạng
        vec2 g = abs(fract(vUv * vec2(36.0, 18.0)) - 0.5);
        float line = 1.0 - smoothstep(0.0, 0.035, min(g.x, g.y * 2.0));
        float rim = pow(1.0 - max(dot(N, V), 0.0), 2.0);
        vec3 c = col * diff + line * vec3(0.5, 0.9, 1.0) * 0.35 + rim * vec3(0.3, 0.7, 1.0) * 0.5;
        float a = 0.38 + 0.35 * smoothstep(0.5, 1.0, t) + line * 0.25 + rim * 0.2;
        gl_FragColor = vec4(c, a);
      `+vt+`}`})}function Go(){let e=(e,t)=>{let n=e*Math.PI/180,r=(t+180)/360*Math.PI*2;return new L(-Math.cos(r)*Math.cos(n),Math.sin(n),Math.sin(r)*Math.cos(n))};return new J({uniforms:{uTime:{value:0},uSun:{value:new L},uStorm:{value:0},uPoleN:{value:e(80.7,-72.7)},uPoleS:{value:e(-80.7,107.3)},uOn:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:pt+`
      varying vec3 vLocal; varying vec3 vNw; varying vec3 vPw;
      void main(){
        vLocal = normalize(position);
        vNw = normalize(mat3(modelMatrix) * normal);
        vPw = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      `+ht+`}`,fragmentShader:mt+ft+`
      uniform float uTime; uniform vec3 uSun; uniform float uStorm; uniform vec3 uPoleN; uniform vec3 uPoleS; uniform float uOn;
      varying vec3 vLocal; varying vec3 vNw; varying vec3 vPw;
      float oval(vec3 n, vec3 pole){
        float colat = acos(clamp(dot(n, pole), -1.0, 1.0));            // góc tới cực từ
        vec3 ref = normalize(cross(pole, vec3(0.0, 0.0, 1.0)));
        vec3 ref2 = cross(pole, ref);
        float az = atan(dot(n, ref2), dot(n, ref));
        float center = radians(21.0 + 9.0 * uStorm);
        float width = radians(2.0 + 2.2 * uStorm);
        float wav = snoise(vec3(az * 3.0, uTime * 0.12, 1.7)) * radians(2.5);
        float band = exp(-pow((colat - center - wav) / width, 2.0));
        float rays = 0.55 + 0.45 * smoothstep(-0.4, 0.9, snoise(vec3(az * 12.0, uTime * 0.35, colat * 5.0)));
        float flicker = 0.75 + 0.25 * snoise(vec3(az * 6.0, uTime * 1.3, 4.0));
        return band * rays * flicker;
      }
      void main(){
        vec3 L = normalize(uSun - vPw);
        float night = smoothstep(0.15, -0.25, dot(normalize(vNw), L));
        float a = (oval(vLocal, uPoleN) + oval(vLocal, uPoleS)) * night * uOn * (0.22 + 0.7 * uStorm);
        vec3 V = normalize(cameraPosition - vPw);
        float limb = 0.6 + 0.8 * pow(1.0 - max(dot(normalize(vNw), V), 0.0), 2.0);
        vec3 col = mix(vec3(0.15, 1.0, 0.45), vec3(0.9, 0.25, 0.65), smoothstep(0.55, 1.2, a) * 0.5 + 0.15 * uStorm);
        gl_FragColor = vec4(col * a * limb * 1.4, 1.0);
      `+vt+`}`})}var Ko={base:3,top:6},qo=null;function Jo(){if(qo)return qo;let t=1234567,n=()=>(t=t*1664525+1013904223>>>0)/4294967296,r=e=>{let t=new Float32Array(e*e*e);for(let e=0;e<t.length;e++)t[e]=n();return t},i=e=>e*e*(3-2*e),a=(e,t,n,r,a)=>{let o=n/32*t,s=r/32*t,c=a/32*t,l=Math.floor(o),u=Math.floor(s),d=Math.floor(c),f=i(o-l),p=i(s-u),m=i(c-d),h=(n,r,i)=>e[(i%t*t+r%t)*t+n%t],g=(e,t,n)=>e+(t-e)*n;return g(g(g(h(l,u,d),h(l+1,u,d),f),g(h(l,u+1,d),h(l+1,u+1,d),f),p),g(g(h(l,u,d+1),h(l+1,u,d+1),f),g(h(l,u+1,d+1),h(l+1,u+1,d+1),f),p),m)},o=[4,8,16,32].map(e=>({P:e,lat:r(e)})),s=new Uint8Array(65536);for(let t=0;t<32;t++)for(let n=0;n<32;n++)for(let r=0;r<32;r++){let i=.55*a(o[0].lat,4,r,n,t)+.3*a(o[1].lat,8,r,n,t)+.15*a(o[2].lat,16,r,n,t),c=.55*a(o[1].lat,8,r,n,t)+.3*a(o[2].lat,16,r,n,t)+.15*a(o[3].lat,32,r,n,t),l=((t*32+n)*32+r)*2;s[l]=Math.round(e.clamp((i-.5)*1.8+.5,0,1)*255),s[l+1]=Math.round(e.clamp((c-.5)*1.8+.5,0,1)*255)}return qo=new st(s,32,32,32),qo.format=Re,qo.type=k,qo.minFilter=qo.magFilter=b,qo.wrapS=qo.wrapT=qo.wrapR=Ie,qo.unpackAlignment=1,qo.needsUpdate=!0,qo}function Yo(e,t){return new J({uniforms:{...Va(),brcMap:{value:e},uNoise:{value:Jo()},uCloudShift:{value:0},uSpinInv:{value:new B},uOpacity:{value:0},uBase:{value:Ko.base},uTop:{value:Ko.top},uTime:{value:0}},defines:{ATMO_N:4,CLOUD_STEPS:t.steps||28},transparent:!0,depthWrite:!1,side:1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:pt+`
      varying vec3 vPw; varying vec3 vRel;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vPw = wp.xyz;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vRel = transpose(mat3(viewMatrix)) * mv.xyz; // so với máy quay, chính xác (xem EarthShader)
        gl_Position = projectionMatrix * mv;
      `+ht+`}`,fragmentShader:mt+Ua+`
      uniform sampler2D brcMap; uniform highp sampler3D uNoise; uniform float uCloudShift; uniform mat3 uSpinInv;
      uniform float uOpacity, uBase, uTop, uTime;
      varying vec3 vPw; varying vec3 vRel;
      // độ che phủ (0–1) theo ảnh mây tại hướng n (khung quay của Trái Đất, khớp UV của SphereGeometry)
      float coverage(vec3 n){
        float u = atan(n.z, -n.x) * 0.15915494 + 0.5;
        float v = 0.5 + asin(clamp(n.y, -1.0, 1.0)) * 0.31830989;
        return smoothstep(0.12, 0.8, textureLod(brcMap, vec2(fract(u + uCloudShift), v), 0.0).r);
      }
      // mật độ mây tại điểm p (km, khung thế giới quanh tâm Trái Đất); cov tính sẵn theo cột
      float dens(vec3 pl, float h, float cov){
        float hn = (h - uBase) / (uTop - uBase);
        float topN = 0.3 + 0.7 * cov; // mây càng dày đỉnh càng cao
        float prof = smoothstep(0.0, 0.1, hn) * (1.0 - smoothstep(topN * 0.55, topN, hn));
        vec3 w = vec3(uTime * 0.004, 0.0, uTime * 0.0025);
        vec2 nz = texture(uNoise, pl * (1.0 / 22.0) + w).rg;
        float fine = texture(uNoise, pl * (1.0 / 6.5) + w * 2.0).g;
        float d = cov * 1.35 - (1.0 - prof) * 1.1 - nz.r * 0.55 - fine * 0.25 + 0.22;
        return clamp(d, 0.0, 1.0);
      }
      float hg(float c, float g){ float g2 = g * g; return 0.0795775 * (1.0 - g2) / pow(max(1.0 + g2 - 2.0 * g * c, 1e-4), 1.5); }
      void main(){
        if (uOpacity < 0.003) discard;
        vec3 ro = uCamKm, L = uSunDir;
        vec3 rd = normalize(vRel);
        float rb = A_R + uBase, rt = A_R + uTop;
        vec2 st = aSphere(ro, rd, rt);
        if (st.y <= 0.0) discard;
        vec2 sb = aSphere(ro, rd, rb);
        vec2 sg = aSphere(ro, rd, A_R);
        float r0 = length(ro);
        float t0, t1;
        bool hitB = sb.x > 0.0 && sb.x < 1e8;
        if (r0 > rt){ t0 = st.x; t1 = hitB ? sb.x : st.y; }
        else if (r0 > rb){ t0 = 0.0; t1 = hitB ? sb.x : st.y; }
        else {
          if (sg.x > 0.0 && sg.x < 1e8) discard; // tia đi xuống đất trước khi tới chân mây
          t0 = sb.y; t1 = st.y;
        }
        if (sg.x > 0.0 && sg.x < t1) t1 = sg.x;
        // ở trên mây nhìn xuống: mặt ngoài vỏ mây ở trước mặt đất nên vẫn phải dò; ở dưới mây, tia đi xuống đã bị loại ở trên
        t1 = min(t1, t0 + 160.0); // xa hơn 160 km: mây đã chìm vào màu trời
        if (t1 <= t0) discard;
        float len = t1 - t0;
        float ds = len / float(CLOUD_STEPS);
        // lệch điểm bắt đầu mỗi điểm ảnh một chút (hash không dùng sin — tránh vằn sọc trên card yếu)
        vec3 p3 = fract(vec3(gl_FragCoord.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33);
        float jit = fract((p3.x + p3.y) * p3.z);
        float c = dot(rd, L);
        float ph = mix(hg(c, 0.6), hg(c, -0.25), 0.3);
        vec3 Tr = vec3(1.0); float T = 1.0; vec3 col = vec3(0.0); float tw = 0.0, wsum = 0.0;
        const float SIG = 3.2; // hệ số tắt (km⁻¹) ở mật độ 1 — minh họa
        for (int i = 0; i < CLOUD_STEPS; i++){
          float t = t0 + (float(i) + jit) * ds;
          vec3 p = ro + rd * t; float r = length(p); float h = r - A_R;
          vec3 n = uSpinInv * (p / r);
          float cov = coverage(n);
          if (cov < 0.02) continue;
          vec3 pl = n * r;
          float d = dens(pl, h, cov);
          if (d < 0.005) continue;
          // ánh nắng xuyên mây: 3 mẫu về phía Mặt Trời
          float od = 0.0;
          for (int j = 1; j <= 3; j++){
            float lt = float(j * j) * 0.45;
            vec3 q = p + L * lt; float rq = length(q);
            vec3 nq = uSpinInv * (q / rq);
            od += dens(nq * rq, rq - A_R, cov) * lt * 0.55;
          }
          float sunVis = exp(-SIG * od) + 0.35 * exp(-SIG * od * 0.25) * (1.0 - exp(-SIG * d * 2.0)); // + "powder": sáng trong lòng mây
          vec3 sunC = uSunE * aSunT(p, L);
          float up = dot(p / r, L);
          vec3 sky = uSunE * vec3(0.022, 0.034, 0.06) * smoothstep(-0.15, 0.25, up) * (0.4 + 0.6 * (h - uBase) / (uTop - uBase));
          vec3 bounce = uSunE * vec3(0.012, 0.012, 0.01) * smoothstep(-0.05, 0.3, up);
          vec3 S = sunC * ph * sunVis * 0.55 + sky + bounce;
          float a = 1.0 - exp(-SIG * d * ds);
          col += T * a * S;
          tw += T * a * t; wsum += T * a;
          T *= 1.0 - a;
          if (T < 0.02) break;
        }
        float alpha = (1.0 - T) * uOpacity;
        if (alpha < 0.002) discard;
        // phối cảnh khí quyển tới "độ sâu trung bình" của mây
        float tm = wsum > 0.0 ? tw / wsum : t0;
        vec2 sa = aSphere(ro, rd, A_T);
        vec3 Tair; vec3 Lair = aScatterN(ro, rd, max(sa.x, 0.0), tm, L, ATMO_N, Tair);
        vec3 outc = (col * Tair + Lair * (1.0 - T)) * uOpacity;
        gl_FragColor = vec4(outc, alpha);
      `+vt+`}`})}var Xo=51.64*Y,Zo=92.68,Qo=class{constructor(e,t){this.root=new g,this.root.name=`earth`,this.equator=new g,this.equator.rotation.x=-Lt,this.spin=new g,this.root.add(this.equator),this.equator.add(this.spin),this.radius=1,this.tideMode=!1,this.tideExag=.11;let n=e.quality===`high`?``:`_2k`,r={day:e.tex(`earth_day${n}.webp`),night:e.tex(`earth_night${n}.webp`),brc:e.tex(`earth_clouds${n}.webp`,{srgb:!1}),normal:e.tex(`earth_normal.webp`,{srgb:!1}),spec:e.tex(`earth_specular.webp`,{srgb:!1})};r.brc.wrapS=Ie,this.atmoQ=ja[e.atmoQuality]||ja.medium,this.surface=new K(new F(1,192,96),Vo(r,{atmo:!0,quality:this.atmoQ})),this.spin.add(this.surface),this.clouds=new K(new F(1.006,192,96),Ho(r,{atmo:!0,quality:this.atmoQ})),this.clouds.renderOrder=3,this.spin.add(this.clouds),this.atmoScale=St.RT/St.R,this.atmo=new K(new F(this.atmoScale,160,80),Ga(this.atmoQ)),this.atmo.renderOrder=2,this.atmo.frustumCulled=!1,this.root.add(this.atmo),this.cloudVol=null,this.cloudIntent=1,this.cloudVolK=0,this.ensureCloudVolume(),this.camAltKm=1e5,this.inAtmo=0,this.camSunAlt=0,this.camKm=new L,this.sunDirW=new L(1,0,0),this.tide=new K(new F(1.012,192,96),Wo()),this.tide.renderOrder=5,this.tide.visible=!1,this.root.add(this.tide),this.arrowMoon=this.makeArrow(`#cfd6ff`),this.arrowSun=this.makeArrow(`#ffb547`),this.root.add(this.arrowMoon,this.arrowSun),this.pin=new g;let i=16*Y,a=(107.5*Y/Y+180)/360*Math.PI*2;this.pin.position.set(-Math.cos(a)*Math.cos(i),Math.sin(i),Math.sin(a)*Math.cos(i)).multiplyScalar(1.004);let o=new K(new F(.012,16,8),new Xe({color:new V(3,.6,.4)}));this.pin.add(o),this.pinLabel=Qt(`Việt Nam`,`#ff6a5c`,()=>t(`earth`),`pin`),this.pin.add(this.pinLabel),this.spin.add(this.pin),this.moonRoot=new g,this.moonRoot.name=`moon`,this.moonMat=Lo({map:e.tex(`moon.webp`),rocky:!0}),this.moon=new K(new F(1,96,48),this.moonMat),this.moonRoot.add(this.moon),this.moonLabel=Qt(Gt.name,Gt.color,()=>t(`moon`)),this.moonRoot.add(this.moonLabel),this.moonOrbitMat=Xt(`#9aa6c8`),this.moonOrbit=new R(new q,this.moonOrbitMat),this.moonOrbit.frustumCulled=!1,this.moonOrbitDirty=!0,this.issRoot=new g,this.issRoot.name=`iss`,this.iss=this.buildISS(),this.issRoot.add(this.iss),this.issLabel=Qt(qt.name,`#e9eeff`,()=>t(`iss`),`small`),this.issRoot.add(this.issLabel),this.equator.add(this.issRoot),this.issFix=null,this.issRAAN=0,this.issU0=0,this.issJD0=0,this.issOrbit=new R(new q,new m({color:`#d8e2ff`,transparent:!0,opacity:.22,depthWrite:!1})),this.equator.add(this.issOrbit),this.tex=r,this.aurora=new K(new F(1.018,128,64),Go()),this.aurora.renderOrder=3,this.spin.add(this.aurora),this.seasonAids=new g,this.seasonAids.visible=!1;let s=new Xe({color:`#ffd36a`}),c=new K(new ge(.008,.008,3,8),s),l=new K(new Le(.03,.09,16),s);l.position.y=1.54,this.seasonAids.add(c,l);let u=(e,t,n)=>{let r=[],i=Math.cos(e*Y)*1.012,a=Math.sin(e*Y)*1.012;for(let e=0;e<=160;e++){let t=e/160*Math.PI*2;r.push(new L(Math.cos(t)*i,a,Math.sin(t)*i))}return new R(new q().setFromPoints(r),new m({color:t,transparent:!0,opacity:n,depthWrite:!1}))};this.seasonAids.add(u(0,`#ffffff`,.7),u(23.44,`#ff9a6a`,.75),u(-23.44,`#7fc8ff`,.75));let d=Qt(`Cực Bắc`,`#ffd36a`,null,`ruler`);d.position.set(0,1.62,0);let f=Qt(`Chí tuyến Bắc`,`#ff9a6a`,null,`ruler`);f.position.set(1.02,Math.sin(23.44*Y),0);let p=Qt(`Chí tuyến Nam`,`#7fc8ff`,null,`ruler`);p.position.set(1.02,-Math.sin(23.44*Y),0),this.seasonAids.add(d,f,p),this.equator.add(this.seasonAids),this.subsolar=new g;let h=new K(new F(.03,16,8),new Xe({color:new V(4,3,1)}));this.subsolar.add(h),this.subsolarLabel=Qt(`Nắng chiếu thẳng đứng`,`#ffd36a`,null,`ruler`),this.subsolar.add(this.subsolarLabel),this.subsolar.visible=!1,this.root.add(this.subsolar),this.flag=new g;let _=new K(new ge(.012,.012,.5,6),new Xe({color:`#e8e8e8`}));_.rotation.z=-Math.PI/2,_.position.x=1.2;let v=new K(new Oe(.28,.18),new Xe({color:new V(2.2,.25,.2),side:2}));v.position.set(1.38,.1,0),v.rotation.y=Math.PI/2,this.flag.add(_,v),this.flag.visible=!1,this.moon.add(this.flag),this.moonVec={x:0,y:0,z:0},this.sunVec={x:0,y:0,z:0},this.phase=null,this.tideInfo={am:0,as:0,spring:0},this.eclipse={solar:0,lunar:0},this.v1=new L,this.v2=new L}makeArrow(e){let t=new g,n=new Xe({color:e,transparent:!0,opacity:.85}),r=new K(new ge(.008,.008,.5,8),n);r.position.y=.25;let i=new K(new Le(.03,.09,16),n);return i.position.y=.545,t.add(r,i),t.visible=!1,t}buildISS(){let e=new g,t=new He({color:`#d9dde6`,metalness:.6,roughness:.35,emissive:`#30343c`}),n=new He({color:`#2a3f8f`,metalness:.4,roughness:.3,emissive:`#0b1640`,side:2}),r=new K(new pe(1,.04,.04),t),i=new K(new ge(.05,.05,.5,12),t);i.rotation.x=Math.PI/2,e.add(r,i);for(let t of[-.42,-.28,.28,.42])for(let r of[-1,1]){let i=new K(new Oe(.1,.34),n);i.position.set(t,0,r*.2),i.rotation.x=-Math.PI/2,e.add(i)}return e.scale.setScalar(.035),e}setISSFix(e){let t=this.issFix,n=t&&e.jd>t.jd?e.lat>=t.lat:!0;this.issFix={...e,asc:n};let r=e.lat*Y,i=e.lon*Y+Dt(e.jd),a=Math.asin(Math.max(-1,Math.min(1,Math.sin(r)/Math.sin(Xo))));n||(a=Math.PI-a),this.issRAAN=i-Math.atan2(Math.cos(Xo)*Math.sin(a),Math.cos(a)),this.issU0=a,this.issJD0=e.jd,this.issOrbitDirty=!0}issEquatorial(e,t){let n=2*Math.PI/(Zo/1440),r=this.issRAAN-5*Y*(e-this.issJD0),i=this.issU0+n*(e-this.issJD0),a=Math.cos(r),o=Math.sin(r),s=Math.cos(i),c=Math.sin(i),l=Math.cos(Xo),u=Math.sin(Xo);return t.x=a*s-o*c*l,t.y=o*s+a*c*l,t.z=c*u,t}issGeo(e){let t=this.issEquatorial(e,{}),n=Math.asin(t.z)/Y,r=(Math.atan2(t.y,t.x)-Dt(e))/Y;return r=(r+540)%360-180,{lat:n,lon:r}}setScale(e){this.scaleS=e,this.radius=kt(jt,e),this.root.scale.setScalar(1),this.moonRadius=kt(Gt.radiusKm,e),this.moon.scale.setScalar(this.moonRadius),this.moonLabel.position.set(0,this.moonRadius*1.25,0),this.issAlt=Math.exp(Math.log(1.14)*(1-e)+Math.log(1+420/jt)*e),this.iss.scale.setScalar(.035*(1-e)+2e-5*e),this.moonOrbitDirty=!0,this.issOrbitDirty=!0}rebuildMoonOrbit(e){let t=[],n=[],r={},i=new L;for(let a=0;a<=256;a++){let o=e-27.3217+a/256*27.3217;wt(o,r),Ct(r,i).normalize().multiplyScalar(At(r.dist,this.scaleS)),t.push(i.clone()),n.push(a/256)}this.moonOrbit.geometry.dispose();let a=new q().setFromPoints(t);a.setAttribute(`aPhase`,new C(n,1)),this.moonOrbit.geometry=a,this.moonOrbitJD=e,this.moonOrbitDirty=!1}rebuildISSOrbit(e){let t=[],n={},r=Zo/1440;for(let i=0;i<=128;i++)this.issEquatorial(e+i/128*r,n),t.push(new L(n.x,n.z,-n.y).multiplyScalar(this.issAlt));this.issOrbit.geometry.dispose(),this.issOrbit.geometry=new q().setFromPoints(t),this.issOrbitJD=e,this.issOrbitDirty=!1}update(e,t,n,r,i){this.root.position.copy(r),this.spin.rotation.y=Dt(e),wt(e,this.moonVec),this.sunVec.x=-n.x*149597870.7,this.sunVec.y=-n.y*149597870.7,this.sunVec.z=-n.z*149597870.7;let a=At(this.moonVec.dist,this.scaleS);Ct(this.moonVec,this.v1).normalize();let o=this.v1.clone();this.moonRoot.position.copy(r).addScaledVector(o,a),this.moonRoot.lookAt(r),this.moon.rotation.set(0,-Math.PI/2,0),(this.moonOrbitDirty||Math.abs(e-this.moonOrbitJD)>.25)&&this.rebuildMoonOrbit(e),this.moonOrbit.position.copy(r),this.moonOrbitMat.uniforms.uPhase.value=1,this.phase=Bt(this.moonVec,this.sunVec);let s=i;for(let e of[this.surface.material,this.clouds.material,this.tide.material])e.uniforms.uSun.value.copy(s);this.surface.material.uniforms.uCenter.value.copy(r),this.clouds.material.uniforms.uCenter.value.copy(r),this.sunDirW.copy(s).sub(r).normalize(),this.moonMat.uniforms.uSun.value.copy(s);let c=(e-2451545)*.004%1;this.surface.material.uniforms.uCloudShift.value=c,this.clouds.material.uniforms.uCloudShift.value=c,this.computeEclipses();let l=this.moonVec.dist,u=Math.hypot(this.sunVec.x,this.sunVec.y,this.sunVec.z),d=.0123*(jt/l)**3*6371e3,f=333e3*(jt/u)**3*6371e3,p=Ct(this.sunVec,this.v2).normalize().clone(),m=o.dot(p),h=1.5*m*m-.5;this.tideInfo={am:d,as:f,bulge:d+f*h,align:m*m};let g=this.tide.material.uniforms;g.uMoonDir.value.copy(o),g.uSunDir.value.copy(p),g.uAm.value=d,g.uAs.value=f,g.uExag.value=this.tideExag,g.uTime.value=t,this.aurora.material.uniforms.uTime.value=t,this.cloudVol&&(this.cloudVol.material.uniforms.uTime.value=t),this.aurora.material.uniforms.uSun.value.copy(s),this.subsolar.visible&&(this.subsolar.position.copy(p).multiplyScalar(1.02),this.subsolarLabel.position.copy(p).multiplyScalar(.12)),this.tide.visible=this.tideMode,this.clouds.visible=!this.tideMode,this.arrowMoon.visible=this.arrowSun.visible=this.tideMode,this.tideMode&&(this.arrowMoon.quaternion.setFromUnitVectors(new L(0,1,0),o),this.arrowMoon.position.copy(o).multiplyScalar(1.2),this.arrowSun.quaternion.setFromUnitVectors(new L(0,1,0),p),this.arrowSun.position.copy(p).multiplyScalar(1.2)),(this.issOrbitDirty||Math.abs(e-this.issOrbitJD)>.05)&&this.rebuildISSOrbit(e);let _=this.issEquatorial(e,{});this.issRoot.position.set(_.x,_.z,-_.y).multiplyScalar(this.issAlt),this.iss.lookAt(this.v2.copy(this.issRoot.position).multiplyScalar(2).applyMatrix4(this.equator.matrixWorld)),this.issLabel.position.set(0,.05,0)}ensureCloudVolume(){if(!this.atmoQ.cloud||this.cloudVol){this.cloudVol&&(this.cloudVol.material.defines.CLOUD_STEPS=this.atmoQ.steps||this.cloudVol.material.defines.CLOUD_STEPS,this.cloudVol.material.needsUpdate=!0);return}let e=Yo(this.clouds.material.uniforms.brcMap.value,this.atmoQ);this.cloudVol=new K(new F(1+Ko.top/St.R,96,48),e),this.cloudVol.renderOrder=4,this.cloudVol.frustumCulled=!1,this.cloudVol.visible=!1,this.root.add(this.cloudVol)}applyCloudLOD(t=0){let n=this.camAltKm,r=this.clouds.material.uniforms.uOpacity,i=this.cloudVol&&this.atmoQ.cloud&&!this.tideMode?1-e.smoothstep(n,70,130):0;if(this.cloudVolK=i,this.cloudVol){let e=i*this.cloudIntent*(1-t);this.cloudVol.visible=e>.003,this.cloudVol.material.uniforms.uOpacity.value=e}r.value*=1-i;let a=1-e.smoothstep(n,60,220),o=e.lerp(1,(1+5/St.R)/1.006,a);Math.abs(this.clouds.scale.x-o)>1e-7&&this.clouds.scale.setScalar(o)}atmoMaterials(){let e=[this.surface.material,this.clouds.material,this.atmo.material];if(this.cloudVol&&e.push(this.cloudVol.material),this.extraAtmo)for(let t of this.extraAtmo)e.push(t);return e}updateAtmo(t){let n=this.camKm.copy(t.position).sub(this.root.position).multiplyScalar(St.R),r=n.length();this.camAltKm=r-St.R,this.inAtmo=1-e.smoothstep(this.camAltKm,40,140),this.camSunAlt=n.dot(this.sunDirW)/Math.max(r,1e-6);let i=e.lerp(La.space,La.low,this.inAtmo),a=e.lerp(1,Ra,this.inAtmo);for(let e of this.atmoMaterials()){let t=e.uniforms;t.uCamKm.value.copy(n),t.uSunDir.value.copy(this.sunDirW),t.uSunE.value=i,t.uMieK.value=a}if(this.surface.material.uniforms.uAerialV.value=+(this.camAltKm>250),this.cloudVol){let e=this.cloudVol.material,t=e.uniforms;this.spin.updateWorldMatrix(!0,!1),t.uSpinInv.value.setFromMatrix4(this.spin.matrixWorld).transpose(),t.uCloudShift.value=this.clouds.material.uniforms.uCloudShift.value,t.brcMap.value=this.clouds.material.uniforms.brcMap.value;let n=this.camAltKm>Ko.top,r=!n&&this.camAltKm>Ko.base,i=+!n;e.side!==i&&(e.side=i),e.depthTest=!r}}setAtmoQuality(e){if(e&&e!==this.atmoQ){this.atmoQ=e;for(let t of this.atmoMaterials()){let n=t===this.atmo.material?e.n:e.nGround;t.defines&&t.defines.ATMO_N!==void 0&&t.defines.ATMO_N!==n&&(t.defines.ATMO_N=n,t.needsUpdate=!0)}this.ensureCloudVolume(),this.onQuality&&this.onQuality(e)}}computeEclipses(){let e=this.moonVec,t=this.sunVec,n=Math.hypot(t.x,t.y,t.z),r=e.dist,i=6378,a=1737.4,o=-(e.x*t.x+e.y*t.y+e.z*t.z)/(r*n),s=Math.acos(Math.max(-1,Math.min(1,o))),c=Math.asin(i/r),l=Math.asin(i/n),u=Math.asin(696e3/n),d=Math.asin(a/r),f=1.02*(c+l-u),p=1.02*(c+l+u),m=0;s<p+d&&(m=.25*(1-(s-f)/(p-f+d))),s<f+d&&(m=.35+.65*Math.min(1,(f+d-s)/(2*d))),m=Math.max(0,Math.min(1,m)),this.moonMat.uniforms.uEclipse.value=m;let h=e.x-t.x,g=e.y-t.y,_=e.z-t.z,v=Math.hypot(h,g,_),y=h/v,b=g/v,x=_/v,S=-(e.x*y+e.y*b+e.z*x),C=e.x+y*S,w=e.y+b*S,T=e.z+x*S,E=Math.hypot(C,w,T),D=a+r*Math.tan(u),O=0,k=[this.surface.material.uniforms,this.clouds.material.uniforms];if(S>0&&E<i+D){O=1-E/(i+D);let e=Math.sqrt(Math.max(0,i*i-E*E)),t=C-y*e,n=w-b*e,r=T-x*e,a=Ct({x:t,y:n,z:r},new L).normalize(),o=Math.min(1.2,D/i);for(let e of k)e.uShadowOn.value=1,e.uShadowDir.value.copy(a),e.uPenCos.value=Math.cos(o),e.uUmbCos.value=Math.cos(.01881467544684854)}else for(let e of k)e.uShadowOn.value=0;this.eclipse={solar:O,lunar:m}}},$o=class{constructor(e,t){this.group=new g,e.add(this.group);let n=t.tex(`flare0.webp`,{lazy:!0}),r=t.tex(`flare3.webp`,{lazy:!0}),i=(e,t,n,r)=>{let i=new ee({map:e,color:n,transparent:!0,opacity:r,blending:2,depthTest:!1,depthWrite:!1}),a=new ot(i);return a.scale.setScalar(t),a.userData.base=r,a.userData.size=t,this.group.add(a),a};this.main=i(n,.9,new V(1,.85,.65),.55),this.ghosts=[[.35,.06,`#6fa8ff`,.25],[.55,.11,`#ffd38a`,.18],[.8,.05,`#9cffd8`,.2],[1.15,.16,`#ff9b6a`,.12],[1.45,.08,`#8ab4ff`,.18],[1.75,.22,`#ffcf8a`,.08]].map(([e,t,n,a])=>{let o=i(r,t,new V(n),a);return o.userData.t=e,o}),this.vis=0,this.tmp=new L}update(t,n,r,i,a,o){let s=this.tmp.copy(n).project(t),c=n.clone().sub(t.position),l=c.length(),u=c.clone().normalize(),d=a&&s.z<1&&Math.abs(s.x)<1.15&&Math.abs(s.y)<1.15;if(d)for(let e of i){let n=e.pos.clone().sub(t.position),r=n.dot(u);if(!(r<=0||r>=l)&&n.lengthSq()-r*r<e.r*e.r){d=!1;break}}let f=Math.atan(r/Math.max(l,1e-6)),p=e.clamp(1-(f-.05)/.25,0,1),m=d?p:0;if(this.vis+=(m-this.vis)*Math.min(1,o*8),this.group.visible=this.vis>.01,!this.group.visible)return;let h=t.aspect,g=s.x*h,_=s.y,v=1-Math.min(1,Math.hypot(s.x,s.y)/1.4);this.main.position.set(g,_,0),this.main.material.opacity=this.main.userData.base*this.vis;for(let e of this.ghosts){let t=e.userData.t;e.position.set(g*(1-2*t),_*(1-2*t),0),e.material.opacity=e.userData.base*this.vis*(.4+.6*v)}}},es=Kt.find(e=>e.id===`earth`).el,ts=Kt.find(e=>e.id===`mars`).el,ns=696e3,rs=6378,is=1737.4;function as(e){let t=Ot(es,e,{});return{x:-t.x*Rt,y:-t.y*Rt,z:-t.z*Rt,r:t.r}}function os(e){let t=wt(e,{}),n=as(e);return((Math.atan2(t.y,t.x)-Math.atan2(n.y,n.x))/Y%360+360)%360}function ss(e,t){let n=e=>(os(e)-t+540)%360-180,r=e,i=n(r);for(let e=0;e<40;e++){let e=r+1,t=n(e);if(i<0&&t>=0&&t-i<90){let t=r,i=e;for(let e=0;e<30;e++){let e=(t+i)/2;n(e)<0?t=e:i=e}return(t+i)/2}r=e,i=t}return null}function cs(e){let t=wt(e,{}),n=as(e),r=t.x-n.x,i=t.y-n.y,a=t.z-n.z,o=Math.hypot(r,i,a),s=r/o,c=i/o,l=a/o,u=-(t.x*s+t.y*c+t.z*l),d=Math.hypot(t.x+s*u,t.y+c*u,t.z+l*u),f=Math.hypot(n.x,n.y,n.z),p=Math.asin(ns/f),m=is+t.dist*Math.tan(p),h=is-t.dist*Math.tan(p),g=p,_=Math.asin(is/t.dist),v=(t.x*n.x+t.y*n.y+t.z*n.z)/(t.dist*f);return{miss:d,pen:m,umb:h,sunAng:g,moonAng:_,sep:Math.acos(Math.min(1,v)),front:u>0}}function ls(e){let t=wt(e,{}),n=as(e),r=Math.hypot(n.x,n.y,n.z),i=-(t.x*n.x+t.y*n.y+t.z*n.z)/(t.dist*r),a=Math.acos(Math.max(-1,Math.min(1,i))),o=Math.asin(rs/t.dist),s=Math.asin(rs/r),c=Math.asin(ns/r),l=Math.asin(is/t.dist);return{sep:a,umbra:1.02*(o+s-c),penumbra:1.02*(o+s+c),sM:l}}function us(e,t,n=.5,r=1/144){let i=e,a=1/0;for(let o=e-n;o<=e+n;o+=r){let e=t(o);e<a&&(a=e,i=o)}return i}function ds(e){let t=e;for(let n=0;n<40;n++){let n=ss(t,0);if(!n)return null;t=n+5;let r=us(n,e=>cs(e).miss),i=cs(r);if(r>e&&i.miss<rs+i.pen){let e=`một phần`;return i.miss<rs+Math.abs(i.umb)&&(e=i.umb>0?`toàn phần`:`hình khuyên`),{jd:r,type:e,g:i}}}return null}function fs(e){let t=e;for(let n=0;n<50;n++){let n=ss(t,180);if(!n)return null;t=n+5;let r=us(n,e=>ls(e).sep),i=ls(r);if(r>e&&i.sep<i.umbra+i.sM)return{jd:r,type:i.sep<i.umbra-i.sM?`toàn phần`:`một phần`,g:i}}return null}function ps(e){let t=e=>{let t=Ot(es,e,{}),n=Ot(ts,e,{});return((Math.atan2(n.y,n.x)-Math.atan2(t.y,t.x))/Y+540)%360-180},n=e,r=t(n);for(let e=0;e<900;e++){let e=n+1,i=t(e);if(r>0&&i<=0&&r-i<90){let r=n,i=e;for(let e=0;e<30;e++){let e=(r+i)/2;t(e)>0?r=e:i=e}return(r+i)/2}n=e,r=i}return null}function ms(e){let t=as(e),n=Math.atan2(t.y,t.x);return Math.asin(Math.sin(Lt)*Math.sin(n))/Y}function hs(e,t){let n=ms(e)*Y,r=-Math.tan(t*Y)*Math.tan(n);return r<=-1?24:r>=1?0:2*Math.acos(r)/Y/15}function gs(e){return Ot(es,e,{}).r*Rt}var _s={a:17.834,e:.96714,I:162.26*Y,O:58.42*Y,w:111.33*Y,Tp:2446470.5,period:75.32*365.25},vs=2474033.5,ys=e=>e>2460287?vs:_s.Tp;function bs(e,t={}){let n=.9856076686/_s.a**1.5*Y*(e-ys(e))%(2*Math.PI);n<0&&(n+=2*Math.PI);let r=Vt(n,_s.e);return Ht({a:_s.a,e:_s.e,I:_s.I,O:_s.O,w:_s.w},r,t),t.r=Math.hypot(t.x,t.y,t.z),t.M=n,t}function xs(e){if(e<_s.Tp)return _s.Tp;if(e<vs)return vs;let t=vs;for(;t<e;)t+=_s.period;return t}var Ss=class{constructor(e,t){this.node=new g,this.node.name=`halley`,e.add(this.node),this.N=2600;let n=new q;this.pos=new Float32Array(this.N*3),this.col=new Float32Array(this.N*3),this.size=new Float32Array(this.N),this.seed=new Float32Array(this.N),this.rnd=Array.from({length:this.N},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);for(let e=0;e<this.N;e++)this.seed[e]=Math.random();n.setAttribute(`position`,new Be(this.pos,3)),n.setAttribute(`color`,new Be(this.col,3)),n.setAttribute(`aSize`,new Be(this.size,1)),n.setAttribute(`aSeed`,new Be(this.seed,1)),this.tail=new fe(n,tn({sizeScale:1,maxSize:14,twinkle:.1,soft:2})),this.tail.frustumCulled=!1,e.add(this.tail);let r=document.createElement(`canvas`);r.width=r.height=64;let i=r.getContext(`2d`),a=i.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,`rgba(255,255,255,1)`),a.addColorStop(.25,`rgba(190,230,255,0.6)`),a.addColorStop(1,`rgba(0,0,0,0)`),i.fillStyle=a,i.fillRect(0,0,64,64);let o=new Fe(r);this.coma=new ot(new ee({map:o,blending:2,depthWrite:!1,transparent:!0})),this.node.add(this.coma),this.label=Qt(`Sao chổi Halley`,`#9fe0ff`,()=>t(`halley`),`small`),this.node.add(this.label),this.orbitLine=new R(new q,new m({color:`#5fb8e0`,transparent:!0,opacity:.28,depthWrite:!1})),this.orbitLine.frustumCulled=!1,e.add(this.orbitLine),this.v=new L,this.h={},this.h2={},this.s=-1}buildOrbit(e){let t=[],n={};for(let r=0;r<=720;r++){let i=r/720*Math.PI*2;Ht({a:_s.a,e:_s.e,I:_s.I,O:_s.O,w:_s.w},i,n);let a=Math.hypot(n.x,n.y,n.z);t.push(Ct(n,new L).multiplyScalar(Nt(a,e)/a))}this.orbitLine.geometry.dispose(),this.orbitLine.geometry=new q().setFromPoints(t),this.s=e}mapAU(e,t,n){let r=Math.hypot(e.x,e.y,e.z);return Ct(e,n).multiplyScalar(Nt(r,t)/r)}update(e,t,n,r,i){t!==this.s&&this.buildOrbit(t),this.orbitLine.visible=i;let a=bs(e,this.h),o=bs(e+.5,this.h2);this.mapAU(a,t,this.node.position),this.rAU=a.r;let s=a.x/a.r,c=a.y/a.r,l=a.z/a.r,u=a.x-o.x,d=a.y-o.y,f=a.z-o.z,p=Math.hypot(u,d,f)||1;u/=p,d/=p,f/=p;let m=Math.min(1,(1.6/Math.max(a.r,.3))**2.2);this.activity=m;let h=.35*m,g=.22*m,_={x:0,y:0,z:0};for(let e=0;e<this.N;e++){let[n,r,i,o]=this.rnd[e],p=e%3==0,v=n**1.6,y,b,x,S,C,w,T;if(p){let e=v*h,t=.004+v*.012;y=s*e+(r-.5)*t,b=c*e+(i-.5)*t,x=l*e+(o-.5)*t,S=.45,C=.75,w=1.2,T=(1-v)*.9}else{let e=v*g,t=v*v*.9,n=.006+v*.03,a=s*(1-t*.5)+u*t,p=c*(1-t*.5)+d*t,m=l*(1-t*.5)+f*t;y=a*e+(r-.5)*n,b=p*e+(i-.5)*n,x=m*e+(o-.5)*n,S=1.1,C=.9,w=.6,T=(1-v)*.75}_.x=a.x+y,_.y=a.y+b,_.z=a.z+x,this.mapAU(_,t,this.v),this.pos[e*3]=this.v.x,this.pos[e*3+1]=this.v.y,this.pos[e*3+2]=this.v.z;let E=T*m;this.col[e*3]=S*E,this.col[e*3+1]=C*E,this.col[e*3+2]=w*E,this.size[e]=.3+(1-v)*.9}this.tail.geometry.attributes.position.needsUpdate=!0,this.tail.geometry.attributes.color.needsUpdate=!0,this.tail.geometry.attributes.size&&(this.tail.geometry.attributes.size.needsUpdate=!0),this.tail.visible=m>.01;let v=n.position.distanceTo(this.node.position);this.tail.material.uniforms.uScale.value=v/110;let y=Math.max(.15,v*.012)*(.6+m);this.coma.scale.set(y,y,1),this.label.visible=r,this.label.position.set(0,y*.6,0)}},Cs=class{constructor(e,t,n,r){this.group=new g,this.group.position.set(0,-2600,0),this.group.visible=!1,e.add(this.group),this.center=new xe,this.center.name=`lineup`,this.group.add(this.center);let i=new L(-40,120,420).add(this.group.position);this.mats=[];let a=Wt.radiusKm/6371;this.sunMat=Po(),this.sunMat.uniforms.uGain.value=.42;let o=new K(new F(a,128,64),this.sunMat);o.position.set(-a-4,0,0),this.group.add(o);let s=Qt(`Mặt Trời (bán kính gấp 109 lần Trái Đất)`,Wt.color,null,`ruler`);s.position.set(-8,-30,0),this.group.add(s),this.allLabels=[s];let c=[...Kt.map(e=>({...e})),{...Gt,id:`moon`,map:`moon.webp`}],l=[`mercury`,`venus`,`earth`,`moon`,`mars`,`jupiter`,`saturn`,`uranus`,`neptune`,`pluto`],u=4,d=[];for(let e of l){let r=c.find(t=>t.id===e),a=r.radiusKm/6371,o=Math.max(1.6,a*.35);u+=a+o;let s;s=e===`earth`?Vo(n):Lo({map:t.tex(r.map,{lazy:!0}),atmo:r.atmo,gas:!!r.gas,rocky:!r.gas&&!r.atmo,ring:r.ring?{map:t.tex(r.ring.tex,{lazy:!0}),alphaFromLum:r.ring.alphaFromLum}:null}),s.uniforms.uSun.value.copy(i);let l=new K(new F(a,96,48),s);l.position.set(u,0,0);let f=new g;if(f.position.copy(l.position),f.rotation.z=(r.tiltDeg||0)*(Math.PI/180)*.9,l.position.set(0,0,0),f.add(l),this.group.add(f),s.uniforms.uCenter&&s.uniforms.uCenter.value.copy(f.position).add(this.group.position),r.ring){let e=Ro({map:t.tex(r.ring.tex,{lazy:!0}),inner:r.ring.inner*a,outer:r.ring.outer*a,alphaFromLum:r.ring.alphaFromLum}),n=new K(new be(r.ring.inner*a,r.ring.outer*a,192,1),e);n.rotation.x=-Math.PI/2+.35,e.uniforms.uSun.value.copy(i),e.uniforms.uCenter.value.copy(f.position).add(this.group.position),e.uniforms.uR.value=a,f.add(n),s.uniforms.uRingOn.value=0}let p=Qt(r.name,r.color,null,`ruler`);p.position.set(u,-Math.max(a,1)-2.4,0),this.group.add(p),d.push(p),this.allLabels.push(p),u+=a}this.width=u,this.center.position.set(u*.42,0,0),this.labels=d,this.visible=!1}set visible(e){this.group.visible=e;for(let t of this.allLabels)t.visible=e}tick(e){this.sunMat.uniforms.uTime.value=e}get visible(){return this.group.visible}},ws=Kt.find(e=>e.id===`earth`),Ts=Math.cos(Lt),Es=Math.sin(Lt);function Ds(e){return{x:e.x,y:e.y*Ts-e.z*Es,z:e.y*Es+e.z*Ts}}function Os(e,t){let n=e*Y,r=t*Y;return{x:Math.cos(r)*Math.cos(n),y:Math.cos(r)*Math.sin(n),z:Math.sin(r)}}var ks=e=>{let t=Math.hypot(e.x,e.y,e.z);return{x:e.x/t,y:e.y/t,z:e.z/t,d:t}};function As(e,t,n){let r=Ot(ws.el,e,{}),i={};i.sun=ks(Ds({x:-r.x,y:-r.y,z:-r.z}));for(let t of Kt){if(t.id===`earth`)continue;let n=Ot(t.el,e,{}),a=ks(Ds({x:n.x-r.x,y:n.y-r.y,z:n.z-r.z}));a.r=n.r,a.helio=Ds(n),i[t.id]=a}let a=Ds(wt(e,{})),o=Dt(e)+n*Y,s=t*Y,c=6378,l={x:c*Math.cos(s)*Math.cos(o),y:c*Math.cos(s)*Math.sin(o),z:c*Math.sin(s)},u=ks({x:a.x-l.x,y:a.y-l.y,z:a.z-l.z});return i.moon={...u,d:u.d/Rt,km:u.d,geo:a},i.earthEq=Ds(r),i}function js(e,t){return Dt(e)+t*Y}function Ms(e,t,n){let r=js(e,n),i=t*Y,a=Math.cos(r),o=Math.sin(r),s=Math.cos(i),c=Math.sin(i);return[[-o,a,0],[s*a,s*o,c],[c*a,c*o,-s]]}function Ns(e){let t=e-2451545,n=e=>Math.sin(e*Y),r=e=>Math.cos(e*Y),i=172.74+.00111588*t,a=357.529+.9856003*t,o=20.02+.0830853*t+.329*n(i),s=66.115+.9025179*t-.329*n(i),c=1.915*n(a)+.02*n(2*a),l=5.555*n(o)+.168*n(2*o),u=s+c-l,d=1.00014-.01671*r(a)-14e-5*r(2*a),f=5.20872-.25208*r(o)-.00611*r(2*o),p=Math.sqrt(f*f+d*d-2*f*d*r(u)),m=Math.asin(d/p*n(u))/Y,h=t-p/173,g=163.8069+203.4058646*h+m-l,_=358.414+101.2916335*h+m-l,v=5.7176+50.234518*h+m-l,y=224.8092+21.48798*h+m-l,b=331.18+50.310482*h,x=87.45+21.569231*h;g+=.473*n(2*(g-_)),_+=1.065*n(2*(_-v)),v+=.165*n(b),y+=.843*n(x);let S=5.9057-.0244*r(2*(g-_)),C=9.3966-.0882*r(2*(_-v)),w=14.9883-.0216*r(b),T=26.3627-.1939*r(x);return[{name:`Io`,x:S*n(g),behind:r(g)<0},{name:`Europa`,x:C*n(_),behind:r(_)<0},{name:`Ganymede`,x:w*n(v),behind:r(v)<0},{name:`Callisto`,x:T*n(y),behind:r(y)<0}]}function Ps(e){return 4600*(1/(.92*e+1.7)+1/(.92*e+.62))}function Fs(e,t){let n=e*Y,r=t*Y,i=[Math.cos(r)*Math.cos(n),Math.cos(r)*Math.sin(n),Math.sin(r)],a=[[-.0548755604,-.8734370902,-.4838350155],[.4941094279,-.44482963,.7469822445],[-.867666149,-.1980763734,.4559837762]].map(e=>e[0]*i[0]+e[1]*i[1]+e[2]*i[2]);return{l:(Math.atan2(a[1],a[0])/Y+360)%360,b:Math.asin(Math.max(-1,Math.min(1,a[2])))/Y}}function Is(e,t){let n=e*Y,r=t*Y,i={x:Math.cos(r)*Math.cos(n),y:Math.cos(r)*Math.sin(n),z:Math.sin(r)},a=[[-.0548755604,-.8734370902,-.4838350155],[.4941094279,-.44482963,.7469822445],[-.867666149,-.1980763734,.4559837762]];return{x:a[0][0]*i.x+a[1][0]*i.y+a[2][0]*i.z,y:a[0][1]*i.x+a[1][1]*i.y+a[2][1]*i.z,z:a[0][2]*i.x+a[1][2]*i.y+a[2][2]*i.z}}var Ls=[{id:`phobos`,host:`mars`,name:`Phobos`,a:2.76,P:.31891,rKm:11.3,base:`#8a7f73`,style:`rock`},{id:`deimos`,host:`mars`,name:`Deimos`,a:6.92,P:1.26244,rKm:6.2,base:`#a0968a`,style:`rock`},{id:`io`,host:`jupiter`,name:`Io`,galilean:0,rKm:1821.6,base:`#e6cf72`,style:`io`},{id:`europa`,host:`jupiter`,name:`Europa`,galilean:1,rKm:1560.8,base:`#ddd0b6`,style:`europa`},{id:`ganymede`,host:`jupiter`,name:`Ganymede`,galilean:2,rKm:2634.1,base:`#a99c8a`,style:`ganymede`},{id:`callisto`,host:`jupiter`,name:`Callisto`,galilean:3,rKm:2410.3,base:`#6c6359`,style:`callisto`},{id:`titan`,host:`saturn`,name:`Titan`,a:20.27,P:15.945,rKm:2574.7,base:`#e2a24c`,style:`haze`},{id:`enceladus`,host:`saturn`,name:`Enceladus`,a:4.09,P:1.370218,rKm:252.1,base:`#f2f6ff`,style:`enceladus`},{id:`triton`,host:`neptune`,name:`Triton`,a:14.33,P:-5.876854,rKm:1353.4,base:`#d8c3b9`,style:`triton`,incl:23},{id:`charon`,host:`pluto`,name:`Charon`,a:16.49,P:6.3872,rKm:606,base:`#a7a19a`,style:`charon`,exact:!0}],Rs={mars:3389.5,jupiter:69911,saturn:58232,neptune:24622,pluto:1188.3},zs=1586e18/14616e18;function Bs(e){let t=e>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function Vs(e,t,n){let r=document.createElement(`canvas`);r.width=256,r.height=128;let i=r.getContext(`2d`),a=Bs(n);i.fillStyle=t,i.fillRect(0,0,256,128);let o=(e,t,n,r,o)=>{for(let s=0;s<e;s++){let e=a()*256,s=128*(.08+a()*.84),c=n+a()*(r-n),l=i.createRadialGradient(e,s,0,e,s,c);l.addColorStop(0,t.replace(`A`,o)),l.addColorStop(1,t.replace(`A`,0)),i.fillStyle=l,i.fillRect(e-c,s-c,c*2,c*2)}},s=(e,t,n)=>{for(let r=0;r<e;r++){let e=a()*256,r=128*(.1+a()*.8),o=1+a()*5;i.strokeStyle=n,i.lineWidth=1,i.beginPath(),i.arc(e,r,o,0,Math.PI*2),i.stroke(),i.fillStyle=t,i.beginPath(),i.arc(e+o*.2,r+o*.2,o*.8,0,Math.PI*2),i.fill()}};if(e===`io`)o(40,`rgba(240,150,40,A)`,4,16,.55),o(30,`rgba(250,245,200,A)`,4,14,.5),o(26,`rgba(40,25,15,A)`,1.5,4.5,.9),o(14,`rgba(200,60,30,A)`,3,9,.6);else if(e===`europa`){o(18,`rgba(150,110,80,A)`,10,30,.35),i.lineWidth=1.2;for(let e=0;e<46;e++){i.strokeStyle=`rgba(${120+a()*40},${70+a()*30},50,${.35+a()*.4})`,i.beginPath();let e=a()*256,t=a()*128;i.moveTo(e,t);let n=a()*Math.PI,r=30+a()*120;i.quadraticCurveTo(e+Math.cos(n)*r*.5+(a()-.5)*30,t+Math.sin(n)*r*.5,e+Math.cos(n)*r,t+Math.sin(n)*r*.6),i.stroke()}}else if(e===`ganymede`)o(26,`rgba(70,60,50,A)`,10,34,.5),o(30,`rgba(210,205,195,A)`,6,22,.35),s(30,`rgba(60,55,50,0.35)`,`rgba(240,240,235,0.5)`);else if(e===`callisto`)s(120,`rgba(30,25,20,0.4)`,`rgba(230,230,225,0.55)`),o(40,`rgba(240,240,235,A)`,1,3,.8);else if(e===`haze`)for(let e=0;e<128;e++){let t=.9+.1*Math.sin(e*.15)+(e<12?-.15:0);i.fillStyle=`rgba(${Math.round(226*t)},${Math.round(160*t)},${Math.round(76*t)},0.6)`,i.fillRect(0,e,256,1)}else if(e===`enceladus`){s(40,`rgba(180,195,215,0.3)`,`rgba(255,255,255,0.4)`),i.strokeStyle=`rgba(90,150,210,0.75)`,i.lineWidth=2;for(let e=0;e<4;e++){let t=128*(.86+e*.025);i.beginPath(),i.moveTo(25.6,t),i.bezierCurveTo(102.4,t-6,153.6,t+6,230.4,t),i.stroke()}}else if(e===`triton`)o(30,`rgba(240,210,200,A)`,6,20,.5),i.fillStyle=`rgba(245,225,215,0.5)`,i.fillRect(0,79.36,256,48.64),o(40,`rgba(60,45,40,A)`,1,3,.7);else if(e===`charon`){s(50,`rgba(60,58,55,0.35)`,`rgba(220,220,215,0.4)`);let e=i.createLinearGradient(0,0,0,32);e.addColorStop(0,`rgba(120,60,40,0.85)`),e.addColorStop(1,`rgba(120,60,40,0)`),i.fillStyle=e,i.fillRect(0,0,256,32)}else s(70,`rgba(40,35,30,0.45)`,`rgba(200,190,175,0.35)`);let c=new Fe(r);return c.colorSpace=Te,c}function Hs(e,t,n,r){let i=t.x-e.x,a=t.y-e.y,o=t.z-e.z,s=Math.hypot(i,a,o);if(s<1e-9)return!1;let c=i/s,l=a/s,u=o/s,d=e.x-n.x,f=e.y-n.y,p=e.z-n.z,m=d*c+f*l+p*u,h=d*d+f*f+p*p-r*r,g=m*m-h;if(g<=0)return!1;let _=-m-Math.sqrt(g);return _>0&&_<s*.999}var Us=class{constructor(e,t){this.solar=e,this.list=[],this.byId=new Map,this.tmp=new L,this.tmp2=new L;let n=new F(1,32,16);Ls.forEach((r,i)=>{let a=e.planets.find(e=>e.data.id===r.host);if(!a)return;let o=new g;o.name=r.id;let s=new He({map:Vs(r.style,r.base,977+i*131),roughness:1,metalness:0}),c=new K(n,s);o.add(c);let l=Qt(r.name,r.base,()=>t&&t(r.host),`moonlet`);l.position.set(0,1.6,0),c.add(l);let u=a.tilt;r.galilean===void 0?r.incl&&(u=new g,u.rotation.x=r.incl*(Math.PI/180),a.tilt.add(u)):u=a.node,u.add(o);let d={...r,p:a,root:o,mesh:c,label:l,phase0:i*2.399%(Math.PI*2)};this.list.push(d),this.byId.set(r.id,d)});let r=e.planets.find(e=>e.data.id===`pluto`);this.pluto=r,this.bary=new g;let i=new f(new q().setFromPoints([new L(-1,0,0),new L(1,0,0),new L(0,-1,0),new L(0,1,0),new L(0,0,-1),new L(0,0,1)]),new m({color:`#ffd36a`,transparent:!0,opacity:.85,depthWrite:!1}));this.bary.add(i),this.baryLabel=Qt(`Khối tâm chung`,`#ffd36a`,null,`ruler`),this.bary.add(this.baryLabel),r.tilt.add(this.bary),this.baryOrbit=new ie(new q().setFromPoints(Array.from({length:96},(e,t)=>new L(Math.cos(t/96*Math.PI*2),0,Math.sin(t/96*Math.PI*2)))),new ne({color:`#d9b896`,transparent:!0,opacity:.4,depthWrite:!1,dashSize:.06,gapSize:.05})),this.baryOrbit.computeLineDistances(),r.tilt.add(this.baryOrbit)}get(e){return this.byId.get(e)}visRadius(e){let t=e.p.radius,n=e.rKm/Rs[e.host];return t*(e.exact?n:Math.max(n*2.5,.03))}visDist(e,t){return e.p.radius*(e.exact?t:1.5+2.2*Math.log(t))}update(e,t,n){let r=e-2451545,i=t.position,a=this.solar.earth.root.position,o=null,s=1/0;for(let e of this.solar.planets){let t=i.distanceTo(e.node.position)/e.radius;t<s&&(s=t,o=e)}let c=null;for(let t of this.list){let s=t.p.radius,l=t.p.node.position,u=i.distanceTo(l),d=u<s*Math.max(60,(t.exact?t.a:10)*5);t.root.visible=d;let f=this.visRadius(t);if(t.mesh.scale.setScalar(f),t.galilean!==void 0){c=c||Ns(e);let n=this.tmp.copy(a).sub(l).setY(0).normalize(),r=this.tmp2.set(n.z,0,-n.x),i=c[t.galilean],o=[5.9057,9.3966,14.9883,26.3627][t.galilean],s=Math.asin(Math.max(-1,Math.min(1,i.x/o))),u=i.behind?-Math.cos(s):Math.cos(s),d=this.visDist(t,o);t.root.position.set((n.x*u+r.x*Math.sin(s))*d,0,(n.z*u+r.z*Math.sin(s))*d)}else if(t.id===`charon`){let e=t.p.mesh.rotation.y,n=-Math.cos(e),r=Math.sin(e),i=this.visDist(t,t.a);t.root.position.set(n*i*.8914887794198139,0,r*i*.8914887794198139),t.p.body.position.set(-n*i*zs,0,-r*i*zs),t.root.rotation.y=e,this.baryOrbit.scale.setScalar(i*zs),t.p.label.position.copy(t.p.body.position).applyQuaternion(t.p.tilt.quaternion),t.p.label.position.y+=s*1.4}else{let e=this.phase0Of(t)+r/t.P*Math.PI*2,n=this.visDist(t,t.a);t.root.position.set(Math.cos(e)*n,0,-Math.sin(e)*n)}t.label.visible=d&&n&&u<s*30&&t.p===o}let l=this.pluto,u=i.distanceTo(l.node.position),d=u<l.radius*70;this.bary.visible=this.baryOrbit.visible=d,this.bary.scale.setScalar(l.radius*.18),this.baryLabel.visible=d&&n&&u<l.radius*45}phase0Of(e){return e.phase0}worldOf(e,t){let n=this.byId.get(e);return n?(n.root.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(n.root.matrixWorld),{pos:t,r:this.visRadius(n),host:n.host}):null}},Ws=class{constructor(e,t,n){this.scene=new rt,this.scene.background=e.sky(),this.scene.backgroundIntensity=.32,this.onPick=n,this.bodies=new Map,this.scaleS=0,this.labelsOn=!0,this.orbitsOn=!0,this.kid=!1,this.stars=en(9e3),this.scene.add(this.stars),this.scene.add(new G(`#8090b0`,.04)),this.sunLight=new Ee(`#fff4e6`,3.2,0,0),this.scene.add(this.sunLight),this.sunNode=new g,this.sunNode.name=`sun`,this.sunMesh=new K(new F(1,128,64),Po()),this.sunNode.add(this.sunMesh),this.corona=new K(new Oe(2,2),Fo()),this.corona.renderOrder=5,this.sunNode.add(this.corona),this.sunLabel=Qt(Wt.name,Wt.color,()=>n(`sun`),`sun`),this.sunNode.add(this.sunLabel),this.scene.add(this.sunNode),this.bodies.set(`sun`,{id:`sun`,data:Wt,node:this.sunNode,kind:`sun`,radius:()=>this.sunR}),this.earth=new Qo(e,n),this.planets=[];for(let t of Kt){let r;if(t.id===`earth`)r={data:t,node:this.earth.root,isEarth:!0},this.scene.add(this.earth.root,this.earth.moonRoot,this.earth.moonOrbit);else{let n=new g;n.name=t.id;let i=new g;i.rotation.x=-t.tiltDeg*Y;let a=new g,o=Lo({map:e.tex(t.map,{lazy:!0}),atmo:t.atmo,gas:!!t.gas,rocky:!t.gas&&!t.atmo,ring:t.ring?{map:e.tex(t.ring.tex,{lazy:!0}),alphaFromLum:t.ring.alphaFromLum}:null}),s=new K(new F(1,96,48),o);a.add(s);let c=null;t.ring&&(c=new K(new be(t.ring.inner,t.ring.outer,256,1),Ro({map:e.tex(t.ring.tex,{lazy:!0}),inner:t.ring.inner,outer:t.ring.outer,alphaFromLum:t.ring.alphaFromLum})),c.rotation.x=-Math.PI/2,c.renderOrder=3,a.add(c)),i.add(a),n.add(i),this.scene.add(n),r={data:t,node:n,tilt:i,body:a,mesh:s,ring:c,mat:o}}r.helio={x:0,y:0,z:0},r.label=Qt(t.name,t.color,()=>n(t.id),t.dwarf?`small`:``),r.node.add(r.label),r.orbitMat=Xt(t.color),r.orbit=new R(new q,r.orbitMat),r.orbit.frustumCulled=!1,this.scene.add(r.orbit),this.planets.push(r),this.bodies.set(t.id,{id:t.id,data:t,node:r.node,kind:`planet`,radius:()=>r.radius,planet:r})}this.bodies.set(`moon`,{id:`moon`,data:Gt,node:this.earth.moonRoot,kind:`moon`,radius:()=>this.earth.moonRadius}),this.bodies.set(`iss`,{id:`iss`,data:null,node:this.earth.issRoot,kind:`iss`,radius:()=>.05}),this.moonlets=new Us(this,n),this.belts=this.createBelts(),this.regions={};let r=(e,t,r,i,a)=>{let o=new g;o.name=e,this.scene.add(o);let s=Qt(t,r,()=>n(e),`region`);this.scene.add(s),this.regions[e]={node:o,lbl:s,au:i,angle:a},this.bodies.set(e,{id:e,data:null,node:o,kind:`region`,radius:()=>Nt(i,this.scaleS)*.05})};r(`mainbelt`,`Vành đai tiểu hành tinh`,`#e2cfaf`,2.75,2.3),r(`trojans`,`Nhóm Trojan (L4)`,`#d7c09e`,5.2,0),r(`kuiper`,`Vành đai Kuiper`,`#a9c4ee`,44,3.6),this.flare=new $o(t,e),this.comet=new Ss(this.scene,n),this.bodies.set(`halley`,{id:`halley`,data:null,node:this.comet.node,kind:`comet`,radius:()=>.3}),this.voyager=new g,this.voyager.name=`voyager`,this.voyagerDir=zt(17.22,12.1);let i=new K(new F(.4,12,6),new Xe({color:new V(2,2,2.4)}));this.voyager.add(i),this.voyagerLabel=Qt(`Voyager 1`,`#cfd8ff`,()=>n(`voyager`),`small`),this.voyager.add(this.voyagerLabel),this.scene.add(this.voyager),this.bodies.set(`voyager`,{id:`voyager`,data:null,node:this.voyager,kind:`probe`,radius:()=>.4}),this.assets=e;let a=this;this.bodies.set(`lineup`,{id:`lineup`,data:null,kind:`lineup`,radius:()=>2,get node(){return a.lineup.center}}),this.orbitJD=-1e9,this.tmpV=new L,this.setScale(0)}get lineup(){return this._lineup||(this._lineup=new Cs(this.scene,this.assets,this.earth.tex,this.sunMesh.material)),this._lineup}voyagerAU(e){return 159+3.57*((e-2459945.5)/365.25)}createBelts(){let e=[],t=(t,n,r,i)=>{let a=new Float32Array(t*4),o=new Float32Array(t*4);for(let e=0;e<t;e++){let t=i(e);a.set([t.a,t.e,t.i,t.O],e*4),o.set([t.w,t.M0,t.size,t.b],e*4)}let s=new q;s.setAttribute(`position`,new Be(new Float32Array(t*3),3)),s.setAttribute(`aEl`,new Be(a,4)),s.setAttribute(`aEl2`,new Be(o,4));let c=Yt(n,r),l=new fe(s,c);return l.frustumCulled=!1,this.scene.add(l),e.push(l),l},n=Math.random,r=Math.PI*2,i=()=>Math.sqrt(-2*Math.log(n()+1e-9))*Math.cos(r*n()),a=[[2.502,.035],[2.825,.022],[2.958,.016],[3.279,.03]];this.mainBelt=t(16e3,`#d8c6a8`,1.5,()=>{let e;do e=2.1+n()**.9*1.25;while(a.some(([t,n])=>Math.abs(e-t)<n));return{a:e,e:Math.abs(i())*.08,i:Math.abs(i())*7*Y,O:n()*r,w:n()*r,M0:n()*r,size:.8+n()*1.4,b:.35+n()*.65}});let o=Mt(Kt.find(e=>e.id===`jupiter`).el,2451545);return this.trojans=t(2400,`#c9b59a`,1.3,e=>{let t=e%2?1:-1;return{a:o.a,e:Math.abs(i())*.06,i:Math.abs(i())*12*Y,O:o.O+i()*.4,w:o.w,M0:o.M+t*60*Y+i()*14*Y,size:.8+n(),b:.3+n()*.5}}),this.kuiper=t(9e3,`#a9c2e6`,1.8,e=>{let t=e%5==0;return{a:t?39.4+i()*.2:42+n()*6,e:t?.1+n()*.2:Math.abs(i())*.05,i:Math.abs(i())*(t?12:6)*Y,O:n()*r,w:n()*r,M0:n()*r,size:.8+n()*1.5,b:.25+n()*.5}}),e}setScale(e){this.scaleS=e,this.sunR=kt(Wt.radiusKm,e),this.sunMesh.scale.setScalar(this.sunR),this.corona.scale.setScalar(this.sunR*5),this.sunLabel.position.set(0,this.sunR*1.35,0),this.earth.setScale(e);for(let t of this.planets)t.radius=kt(t.data.radiusKm,e),t.isEarth||t.body.scale.setScalar(t.radius),t.label.position.set(0,t.radius*(t.ring?1.9:1.4),0);for(let t of this.belts)t.material.uniforms.uS.value=e;this.orbitJD=-1e9}rebuildOrbits(e){for(let t of this.planets){let{pts:n}=Tt(t.data.el,e,720),r=new Float32Array(n.length*3),i=new Float32Array(n.length),a=new L;n.forEach((e,t)=>{let n=Math.hypot(e.x,e.y,e.z);Ct(e,a).multiplyScalar(Nt(n,this.scaleS)/n),r.set([a.x,a.y,a.z],t*3),i[t]=e.phase}),t.orbit.geometry.dispose();let o=new q;o.setAttribute(`position`,new Be(r,3)),o.setAttribute(`aPhase`,new Be(i,1)),t.orbit.geometry=o}this.orbitJD=e}extent(){return Nt(48,this.scaleS)*4.2}update(t,n,r,i){Math.abs(t-this.orbitJD)>3650&&this.rebuildOrbits(t);let a=t-2451545,o=this.sunNode.position;this.sunMesh.material.uniforms.uTime.value=r,this.corona.material.uniforms.uTime.value=r,this.corona.quaternion.copy(i.quaternion),this.sunMesh.rotation.y=a*24/Wt.rotHours*Math.PI*2,i.position.length();for(let n of this.planets){Ot(n.data.el,t,n.helio);let r=n.helio.r;Ct(n.helio,n.node.position).multiplyScalar(Nt(r,this.scaleS)/r),n.orbitMat.uniforms.uPhase.value=n.helio.M/(Math.PI*2),n.orbit.visible=this.orbitsOn;let s=i.position.distanceTo(n.node.position)/n.radius;if(n.orbitMat.uniforms.uOpacity.value=e.smoothstep(s,8,40),n.isEarth)continue;n.mesh.rotation.y=a*24/Math.abs(n.data.rotHours)*Math.PI*2;let c=n.mat.uniforms;if(c.uSun.value.copy(o),c.uCenter.value.copy(n.node.position),n.ring){n.tilt.updateWorldMatrix(!0,!1),c.uRingN.value.set(0,1,0).transformDirection(n.tilt.matrixWorld),c.uRingIn.value=n.data.ring.inner*n.radius,c.uRingOut.value=n.data.ring.outer*n.radius;let e=n.ring.material.uniforms;e.uSun.value.copy(o),e.uCenter.value.copy(n.node.position),e.uR.value=n.radius}}this.moonlets.update(t,i,this.labelsOn&&!(this._lineup&&this._lineup.visible)),this.comet.update(t,this.scaleS,i,this.labelsOn,this.orbitsOn),this._lineup&&this._lineup.visible&&this._lineup.tick(r);let s=this.voyagerAU(t);Ct(this.voyagerDir,this.voyager.position).multiplyScalar(Nt(s,this.scaleS)),this.voyager.scale.setScalar(1+this.scaleS*400),this.voyagerLabel.visible=this.labelsOn;let c=this.planets.find(e=>e.isEarth);this.earth.update(t,r,c.helio,c.node.position,o),this.earth.updateAtmo(i);let l=this.earth.inAtmo>.35;if(this.sunMesh.visible=this.corona.visible=!l,l){for(let e of this.planets)e.orbit.visible=!1;this.comet.orbitLine.visible=!1}this.earth.moonOrbit.visible=this.orbitsOn&&!l,this.earth.issOrbit.visible=this.orbitsOn&&!l;for(let e of this.belts)e.material.uniforms.uDays.value=a;let u=this.planets.find(e=>e.data.id===`jupiter`),d=Math.atan2(-u.node.position.z,u.node.position.x);for(let[e,t]of Object.entries(this.regions)){let n=e===`trojans`?d+Math.PI/3:t.angle,r=Nt(t.au,this.scaleS);t.lbl.position.set(Math.cos(n)*r,0,-Math.sin(n)*r),e===`trojans`&&t.node.position.copy(t.lbl.position),t.lbl.visible=this.labelsOn&&!(this._lineup&&this._lineup.visible)}this.stars.position.copy(i.position),this.stars.material.uniforms.uTime.value=r,this.updateLabels(i)}updateLabels(e){let t=e.position;if(this._lineup&&this._lineup.visible){this.sunLabel.visible=!1;for(let e of this.planets)e.label.visible=!1;this.earth.moonLabel.visible=this.earth.issLabel.visible=this.earth.pinLabel.visible=!1,this.comet.label.visible=this.voyagerLabel.visible=!1;return}let n=this.earth.root.position,r=t.distanceTo(n),i=r<40*Math.max(1,this.scaleS*15),a=this.labelsOn,o=null,s=1/0;for(let e of this.planets){let n=t.distanceTo(e.node.position)/e.radius;n<s&&(s=n,o=e)}let c=t.distanceTo(this.sunNode.position)/this.sunR<12,l=s<14||c;if(l){this.comet.label.visible=!1,this.voyagerLabel.visible=!1;for(let e of Object.values(this.regions))e.lbl.visible=!1}this.sunLabel.visible=a&&(!l||c);for(let e of this.planets){let n=t.distanceTo(e.node.position),r=e===o&&!c;e.label.visible=a&&n>e.radius*3.2&&(!l||r)&&!(e.data.dwarf&&this.kid&&n>900)}this.earth.moonLabel.visible=a&&i&&r>2.2&&this.earth.moonRoot.visible;let u=Hs(t,this.earth.iss.getWorldPosition(this._issW||(this._issW=new L)),n,this.earth.radius);this.earth.issLabel.visible=a&&r<14*Math.max(1,this.scaleS*10)&&!u,this.earth.iss.visible=r<60,this.earth.issOrbit.visible=this.orbitsOn&&r<30&&this.earth.inAtmo<.35;let d=this.earth.pin.getWorldPosition(this.tmpV),f=d.clone().sub(n).normalize().dot(t.clone().sub(n).normalize()),p=Hs(t,d,this.earth.moonRoot.position,this.earth.moonRadius);this.earth.pinLabel.visible=a&&r<9&&f>.25&&!p}updateFlare(e,t,n){let r=this.planets.map(e=>({pos:e.node.position,r:e.radius}));r.push({pos:this.earth.moonRoot.position,r:this.earth.moonRadius}),this.flare.update(e,this.sunNode.position,this.sunR,r,n,t)}};function Gs(e,{cutoff:t=1/0}={}){let n=e.map(e=>({...e,a2:e.a*e.a})),r=1/t,i=(e,t,i,a)=>{let o=0,s=0,c=0;for(let a of n){let n=a.p[0]-e,l=a.p[1]-t,u=a.p[2]-i,d=n*n+l*l+u*u+a.a2,f=Math.sqrt(d),p=a.m/(d*f)*(r?Math.exp(-f*r):1);o+=n*p,s+=l*p,c+=u*p}return a[0]=o,a[1]=s,a[2]=c,a},a=(e,{maxSteps:t=400,keep:r=!0,minStep:a=800,maxStep:o=9e3}={})=>{let s=e[0],c=e[1],l=e[2],u=[0,0,0],d=r?[s,c,l]:null;for(let e=0;e<t;e++){let e=1/0;for(let t of n){let n=Math.hypot(t.p[0]-s,t.p[1]-c,t.p[2]-l);if(n<t.a*.55)return{sink:t,pts:d};n<e&&(e=n)}let t=Math.min(o,Math.max(a,e*.06));i(s,c,l,u);let f=Math.hypot(u[0],u[1],u[2])||1,p=s+u[0]/f*t*.5,m=c+u[1]/f*t*.5,h=l+u[2]/f*t*.5;i(p,m,h,u),f=Math.hypot(u[0],u[1],u[2])||1,s+=u[0]/f*t,c+=u[1]/f*t,l+=u[2]/f*t,r&&d.push(s,c,l)}return{sink:null,pts:d}},o=e=>{let t=a(e,{keep:!1,maxSteps:260,minStep:1500});return!!(t.sink&&t.sink.home)};return{acc:i,trace:a,isHome:o,basinRadius:(e,t,n,r=9)=>{let i=0,a=n;if(o([e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a]))return a;for(let n=0;n<r;n++){let n=(i+a)/2;o([e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n])?i=n:a=n}return(i+a)/2},attractors:n}}var Ks=15e4,qs=[{id:`lan-virgo`,l:283.8,b:74.5,d:53500,m:1.2,a:9e3,home:!0},{id:`lan-ga`,l:318,b:2,d:205e3,m:8,a:7e4,home:!0},{id:`lan-norma`,l:325.3,b:-7.3,d:222e3,m:2.5,a:9e3,home:!0},{id:`lan-cen`,l:302.4,b:21.6,d:17e4,m:2.4,a:9e3,home:!0},{id:`lan-hydra`,l:269.6,b:26.5,d:158e3,m:1.6,a:8e3,home:!0},{id:`lan-pavo`,l:.5,b:-38,d:211e3,m:2.2,a:14e3,home:!0},{id:`lan-south`,l:250,b:-50,d:65e3,m:.6,a:9e3,home:!0},{id:`pp`,l:140,b:-22,d:24e4,m:28,a:55e3,home:!1},{id:`coma`,l:58.1,b:88,d:321e3,m:22,a:5e4,home:!1},{id:`hercules`,l:31.5,b:44.5,d:5e5,m:32,a:8e4,home:!1},{id:`shapley`,l:311.8,b:30.7,d:65e4,m:120,a:11e4,home:!1},...[[60,-60],[180,10],[240,40],[100,5],[20,-15],[270,-30],[160,60],[330,-70],[210,-75],[80,50]].map(([e,t],n)=>({id:`far`+n,l:e,b:t,d:6e5,m:28,a:11e4,home:!1}))],Js=[[`lan-virgo-sc`,`Siêu đám Xử Nữ`,`Virgo Supercluster`,283.8,74.5,4e4,`#ffd28a`,!0],[`lan-ga-r`,`Vùng Hút Lớn`,`Great Attractor`,318,2,205e3,`#ff9f6a`,!0],[`lan-hc`,`Siêu đám Trường Xà – Bán Nhân Mã`,`Hydra–Centaurus Supercluster`,284,33,145e3,`#ffc48a`,!0],[`lan-pi`,`Siêu đám Khổng Tước – Ấn Đệ An`,`Pavo–Indus Supercluster`,.5,-38,211e3,`#ffc48a`,!0],[`lan-south-sc`,`Siêu đám Phương Nam`,`Southern Supercluster`,250,-50,65e3,`#ffd28a`,!0],[`lan-pp`,`Siêu đám Anh Tiên – Song Ngư`,`Perseus–Pisces Supercluster`,140,-22,24e4,`#9fc0ff`,!1]],Ys={stats:[[`Đường kính`,`≈ 160 Mpc ≈ 520 triệu năm ánh sáng`],[`Khối lượng`,`≈ 10¹⁷ lần Mặt Trời (≈ 100 000 lần Ngân Hà)`],[`Số thiên hà`,`≈ 100 000 thiên hà lớn, 300 – 500 đám và nhóm`],[`Tâm hút`,`Vùng Hút Lớn, gần Cụm Củ Xích (Abell 3627), cách ta ≈ 220 – 250 triệu năm ánh sáng`],[`Vị trí Ngân Hà`,`ở rìa, gần ranh giới với Siêu đám Anh Tiên – Song Ngư`],[`Công bố`,`R. Brent Tully, H. Courtois, Y. Hoffman, D. Pomarède — Nature 513, 71–73 (4/9/2014)`],[`Dữ liệu`,`vận tốc của ≈ 8 000 thiên hà (Cosmicflows-2) sau khi trừ đi phần giãn nở của vũ trụ`]]},Xs=class{constructor({scene:e,galToCosmos:t,pointsMat:n,buildPoints:r,q:i=1}){this.group=new g,this.group.name=`laniakea-layer`,e.add(this.group);let a=t,o=a(0,0,0);this.sun=o;let s=qs.map(e=>{let t=a(e.l,e.b,e.d);return{...e,p:[t.x,t.y,t.z]}});this.field=Gs(s,{cutoff:Ks});let c=a(318,2,205e3);this.ga=c,this.show={lines:!0,envelope:!0,zoa:!1,neighbors:!0},this.mats=[];let l=20141,u=()=>(l=l*1664525+1013904223>>>0)/4294967296,d=Math.round(1100*i),p=[],h=[],_=[],v=[],y=[];for(let e=0;e<d;e++){let e=u()*2-1,t=u()*Math.PI*2,n=47e4*u()**.55,r=Math.sqrt(1-e*e),i=[c.x+n*r*Math.cos(t),c.y+n*e,c.z+n*r*Math.sin(t)],{sink:a,pts:o}=this.field.trace(i,{maxSteps:220});if(!a||o.length<12)continue;let s=o.length/3,l=+!!a.home;y.push({pts:o,home:l});let d=u();for(let e=0;e<s-1;e++)p.push(o[e*3],o[e*3+1],o[e*3+2],o[e*3+3],o[e*3+4],o[e*3+5]),h.push(e/(s-1),(e+1)/(s-1)),_.push(l,l),v.push(d,d)}let b=new q;b.setAttribute(`position`,new C(p,3)),b.setAttribute(`aT`,new C(h,1)),b.setAttribute(`aHome`,new C(_,1)),b.setAttribute(`aSeed`,new C(v,1)),this.lineMat=new J({uniforms:{uOpacity:{value:0},uTime:{value:0},uNb:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:pt+`
        attribute float aT; attribute float aHome; attribute float aSeed;
        varying float vT; varying float vHome; varying float vSeed;
        void main(){
          vT = aT; vHome = aHome; vSeed = aSeed;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        `+ht+`}`,fragmentShader:mt+`
        uniform float uOpacity; uniform float uTime; uniform float uNb;
        varying float vT; varying float vHome; varying float vSeed;
        void main(){
          // xung sáng chạy dọc đường dòng về phía vùng hút: thấy được chiều trôi
          float pulse = pow(fract(vT * 2.5 - uTime * 0.12 + vSeed * 7.0), 10.0);
          vec3 warm = mix(vec3(1.0, 0.42, 0.16), vec3(1.0, 0.93, 0.8), smoothstep(0.35, 1.0, vT));
          vec3 cool = vec3(0.42, 0.62, 1.0);
          vec3 c = mix(cool, warm, vHome);
          float a = uOpacity * (0.16 + 0.22 * vT + 0.9 * pulse) * mix(0.55 * uNb, 1.0, vHome) * smoothstep(0.0, 0.08, vT);
          if (a < 0.003) discard;
          gl_FragColor = vec4(c * a, a);
        `+vt+`}`}),this.lines=new f(b,this.lineMat),this.lines.frustumCulled=!1,this.group.add(this.lines);let x=[],S=[],w=[],T=[],E=[];for(let{pts:e,home:t}of y){let n=e.length/3,r=t?9:5;for(let i=0;i<r;i++){let r=Math.min(n-2,Math.floor(u()**.6*(n-1))),i=Math.min(n-1,r+5),a=2500,o=(u()-.5)*a,s=(u()-.5)*a,c=(u()-.5)*a;x.push(e[r*3]+o,e[r*3+1]+s,e[r*3+2]+c),T.push(e[i*3]+o,e[i*3+1]+s,e[i*3+2]+c),E.push(u());let l=.5+u()*.6;t?S.push(1*l,.78*l,.55*l):S.push(.6*l,.72*l,1*l),w.push(1800+u()*2600)}}this.galMat=n,this.galMat.uniforms.uOpacity.value=0,this.mats.push(this.galMat),this.gals=r(x,S,w,this.galMat,[[`aTo`,T,3],[`aSeed`,E,1]]),this.group.add(this.gals);let D=new M(1,3).getAttribute(`position`),O=e=>`${D.getX(e).toFixed(4)},${D.getY(e).toFixed(4)},${D.getZ(e).toFixed(4)}`,k=new Map,A=[];for(let e=0;e<D.count;e++){let t=O(e);k.has(t)||k.set(t,k.size),A.push(k.get(t))}let j=[];for(let e of k.keys())j.push(e.split(`,`).map(Number));let N=j.map(e=>this.field.basinRadius([c.x,c.y,c.z],e,6e5,7)),P=j.map(()=>new Set);for(let e=0;e<A.length;e+=3){let[t,n,r]=[A[e],A[e+1],A[e+2]];P[t].add(n).add(r),P[n].add(t).add(r),P[r].add(t).add(n)}for(let e=0;e<3;e++)N=N.map((e,t)=>(e*2+[...P[t]].reduce((e,t)=>e+N[t],0)/P[t].size)/3);this.basinR={min:Math.min(...N),max:Math.max(...N),mean:N.reduce((e,t)=>e+t,0)/N.length};let F=[];j.forEach((e,t)=>F.push(c.x+e[0]*N[t],c.y+e[1]*N[t],c.z+e[2]*N[t]));let I=new q;I.setAttribute(`position`,new C(F,3)),I.setIndex(A),I.computeVertexNormals(),this.envMat=new J({uniforms:{uOpacity:{value:0},uTime:{value:0}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:pt+`
        varying vec3 vN; varying vec3 vW;
        void main(){
          vN = normalize(mat3(modelMatrix) * normal);
          vec4 w = modelMatrix * vec4(position, 1.0);
          vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        `+ht+`}`,fragmentShader:mt+`
        uniform float uOpacity; uniform float uTime;
        varying vec3 vN; varying vec3 vW;
        void main(){
          vec3 V = normalize(cameraPosition - vW);
          float rim = 1.0 - abs(dot(normalize(vN), V));
          float a = uOpacity * (0.006 + 0.2 * pow(rim, 4.0));
          if (a < 0.003) discard;
          gl_FragColor = vec4(vec3(1.0, 0.55, 0.22) * a, a);
        `+vt+`}`}),this.envelope=new K(I,this.envMat),this.envelope.frustumCulled=!1,this.group.add(this.envelope);let ee=a(0,0,1).sub(o),te=a(90,0,1).sub(o),ne=a(0,90,1).sub(o),L=[],re=[],ie=Math.tan(10*Math.PI/180),ae=(e,t,n)=>{let r=e/14*48e4,i=t/72*Math.PI*2,a=o.clone().addScaledVector(ee,r*Math.cos(i)).addScaledVector(te,r*Math.sin(i)).addScaledVector(ne,n*r*ie);return[a.x,a.y,a.z,e/14]};for(let e of[1,-1])for(let t=0;t<14;t++)for(let n=0;n<72;n++){let r=[ae(t,n,e),ae(t+1,n,e),ae(t+1,n+1,e),ae(t,n+1,e)];for(let e of[0,1,2,0,2,3])L.push(r[e][0],r[e][1],r[e][2]),re.push(r[e][3])}let z=new q;z.setAttribute(`position`,new C(L,3)),z.setAttribute(`aR`,new C(re,1)),this.zoaMat=new J({uniforms:{uOpacity:{value:0}},transparent:!0,depthWrite:!1,side:2,vertexShader:pt+`
        attribute float aR; varying float vR; varying vec3 vW;
        void main(){ vR = aR; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
        `+ht+`}`,fragmentShader:mt+`
        uniform float uOpacity; varying float vR; varying vec3 vW;
        void main(){
          // mờ đi khi nhìn xiên (tấm phẳng nhìn gần cạnh sẽ cộng dồn thành mảng xám che màn hình)
          vec3 N = normalize(cross(dFdx(vW), dFdy(vW)));
          float face = abs(dot(N, normalize(cameraPosition - vW)));
          float a = uOpacity * 0.075 * face * smoothstep(0.0, 0.08, vR) * (1.0 - smoothstep(0.75, 1.0, vR));
          if (a < 0.003) discard;
          gl_FragColor = vec4(0.55, 0.62, 0.8, a);
        `+vt+`}`}),this.zoa=new K(z,this.zoaMat),this.zoa.frustumCulled=!1,this.zoa.visible=!1,this.group.add(this.zoa);let oe=a(276,30,1).sub(o).normalize(),se=7e4;this.arrow=new ke(oe,o,se,16769162,se*.18,se*.09),this.arrow.traverse(e=>{e.material&&(e.material.transparent=!0,e.material.depthWrite=!1,e.material.opacity=0)}),this.group.add(this.arrow),this.arrowTip=o.clone().addScaledVector(oe,se*1.05);let ce=this.field.trace([o.x,o.y,o.z],{maxSteps:220}),le=new q;le.setAttribute(`position`,new C(ce.pts,3)),this.mwLineMat=new m({color:16769898,transparent:!0,opacity:0,depthWrite:!1}),this.mwLine=new R(le,this.mwLineMat),this.mwLine.frustumCulled=!1,this.group.add(this.mwLine),this.regions=Js.map(([e,t,n,r,i,o,s,c])=>({id:e,name:t,en:n,color:s,home:c,pos:a(r,i,o),d:o}))}setShow(e,t){this.show[e]=t,e===`zoa`&&(this.zoa.visible=t)}update(t,n){let r=n.position.distanceTo(this.ga),i=e.smoothstep(r,11e4,42e4)*(1-e.smoothstep(r,32e5,9e6));this.k=i,this.lineMat.uniforms.uTime.value=t,this.lineMat.uniforms.uOpacity.value=this.show.lines?i:0,this.lineMat.uniforms.uNb.value=+!!this.show.neighbors,this.galMat.uniforms.uOpacity.value=i*.9,this.envMat.uniforms.uOpacity.value=this.show.envelope?i:0,this.zoaMat.uniforms.uOpacity.value=i;let a=i*e.smoothstep(r,2e5,5e5);this.arrow.traverse(e=>e.material&&(e.material.opacity=a*.95)),this.mwLineMat.opacity=a*.85,this.group.visible=i>.002}},Zs=`./photos/`,Qs=null,$s;function ec(){return Qs||(Qs=fetch(`./photos/manifest.json`,{cache:`no-cache`}).then(e=>e.ok?e.text():``).then(e=>e.trim().startsWith(`{`)?JSON.parse(e):null).then(e=>e&&Array.isArray(e.photos)&&e.photos.length?e.photos:null).catch(()=>null).then(e=>$s=e),Qs)}function tc(){return $s}var nc=.11,rc=[{photo:`carina`,realm:`galaxy`,l:286.22,b:-.18,d:7600,rot:64,rotRef:`NGC 3293`,color:`#ff9fb8`,name:`Ảnh Roman: Thuyền Để (Carina)`,short:`Ảnh Carina`,type:`Ảnh thật · đặt theo tọa độ`,dNote:`≈ 7 600 ly (các nguồn nêu 7 500–8 500)`,lead:`Ảnh thật của kính Roman đặt đúng hướng và khoảng cách trong mô hình Ngân Hà: phức hợp tinh vân Thuyền Để nằm trên nhánh xoắn Carina–Nhân Mã, phía trong quỹ đạo Mặt Trời. Ở giữa là bong bóng khí Gum 31 do gió các sao nóng thổi rỗng.`,kidHello:`Đây là ảnh thật của tinh vân Thuyền Để, đặt đúng chỗ của nó trong Ngân Hà!`,kidFacts:[`Ánh sáng từ đây phải đi khoảng 7 600 năm mới tới Trái Đất.`,`Tấm ảnh rộng gần 200 năm ánh sáng — trong đó có hơn 2 triệu ngôi sao.`,`Bay ra xa một chút, bé sẽ thấy nó chỉ là một đốm nhỏ trên nhánh xoắn của Ngân Hà.`]},{photo:`milky-way-core`,realm:`galaxy`,l:359.64,b:.38,d:26700,rot:0,rotRef:`dải bụi của đĩa`,color:`#ffc58a`,name:`Ảnh Roman: lõi Ngân Hà`,short:`Ảnh lõi Ngân Hà`,type:`Ảnh thật · đặt theo tọa độ`,dNote:`≈ 26 000–27 000 ly (mô hình đặt đúng tâm, 26 700 ly)`,lead:`Ảnh khảm 28 trường nhìn của Roman quanh hố đen Sgr A*, khoảng 300 triệu ngôi sao, đặt đúng hướng tâm Ngân Hà. Dải màu nâu chạy ngang là bụi trong mặt phẳng đĩa — thứ che khuất ánh sáng nhìn thấy nhưng ánh sáng hồng ngoại của Roman xuyên qua được.`,kidHello:`Đây là ảnh thật trái tim của Ngân Hà — nơi có hố đen khổng lồ Sagittarius A*.`,kidFacts:[`Trong ảnh có khoảng 300 triệu ngôi sao — gấp ba số người ở Việt Nam.`,`Bụi dày che tâm Ngân Hà, nhưng kính Roman nhìn bằng ánh sáng hồng ngoại nên vẫn thấy sao phía sau.`]},{photo:`orion`,realm:`galaxy`,l:209.01,b:-19.38,d:1344,rot:-37,rotRef:`NGC 1977`,color:`#9fd0ff`,name:`Ảnh Roman: tinh vân Lạp Hộ (M42)`,short:`Ảnh tinh vân Lạp Hộ`,type:`Ảnh thật · đặt theo tọa độ`,dNote:`≈ 1 344 ly (đo bằng thị sai)`,lead:`Lò ấp sao lớn gần Mặt Trời nhất, đặt đúng chỗ: chỉ cách ta khoảng 1 344 năm ánh sáng, cùng nằm trên nhánh Lạp Hộ với Mặt Trời. Mùa đông ở Việt Nam nhìn thấy bằng mắt thường dưới ba sao thắt lưng chòm Lạp Hộ.`,kidHello:`Tinh vân Lạp Hộ ở rất gần nhà mình, ngay trong nhánh xoắn có Mặt Trời.`,kidFacts:[`Mùa đông, bé nhìn chòm Lạp Hộ: đốm mờ dưới ba ngôi sao thẳng hàng chính là nó.`,`Ở đây hàng nghìn ngôi sao con đang ra đời.`]},{photo:`lmc`,realm:`cosmos`,l:280.2,b:-33.14,d:163e3,rot:-19,rotRef:`NGC 1910, 1916, 1917, 1918, 1928, 1898`,color:`#ff9fd0`,name:`Ảnh Roman: thanh sao Magellan Lớn`,short:`Ảnh lõi Magellan Lớn`,type:`Ảnh thật · đặt theo tọa độ`,dNote:`≈ 163 000 ly`,lead:`Ảnh thật phủ thanh sao ở trung tâm Đám Mây Magellan Lớn, đặt đúng chỗ trên thiên hà vệ tinh này: vùng rộng khoảng 4 600 năm ánh sáng, 10–15 triệu ngôi sao. Roman chụp khoảng 28 giờ với cả 8 bộ lọc.`,kidHello:`Ảnh thật phần giữa của Đám Mây Magellan Lớn — thiên hà nhỏ đi theo Ngân Hà.`,kidFacts:[`Chỉ một mảnh nhỏ giữa thiên hà mà đã có hơn chục triệu ngôi sao.`,`Ở Việt Nam khó thấy nó vì nó nằm rất thấp ở bầu trời phía nam.`]},{photo:`fornax-a`,realm:`cosmos`,l:240.16,b:-56.69,d:65e6,rot:-156,rotRef:`NGC 1317`,color:`#d8c7ff`,name:`Ảnh Roman: Fornax A (NGC 1316)`,short:`Ảnh Fornax A`,type:`Ảnh thật · đặt theo tọa độ`,dNote:`≈ 65 triệu ly`,lead:`Thiên hà thấu kính NGC 1316 ở rìa cụm Lò Luyện, đặt đúng hướng và khoảng cách. Những vỏ sao mờ quanh nó là dấu vết các thiên hà nhỏ đã bị nuốt; nó cũng là nguồn sóng vô tuyến mạnh (Fornax A).`,kidHello:`Một thiên hà to đã "ăn" nhiều thiên hà nhỏ, còn để lại những vòng sáng mờ như bóng ma.`,kidFacts:[`Ánh sáng từ đây đi 65 triệu năm — lúc nó lên đường, khủng long vừa mới tuyệt chủng.`]},{photo:`abell-3128`,realm:`cosmos`,l:264.63,b:-51.06,d:8e8,color:`#ffd28a`,name:`Ảnh Roman: đám thiên hà Abell 3128`,short:`Ảnh Abell 3128`,type:`Ảnh thật · đặt theo tọa độ`,dNote:`≈ 800 triệu ly (tâm đám gần đúng)`,lead:`Đám vài trăm thiên hà thuộc siêu đám Horologium–Reticulum ở bầu trời phương nam, đặt theo tọa độ thật. Phía sau còn vô số thiên hà xa hơn. Vị trí tâm đám trong mô hình là gần đúng.`,kidHello:`Một "thành phố" có vài trăm thiên hà — mỗi chấm sáng là cả một thiên hà!`,kidFacts:[`Ánh sáng từ đây đi 800 triệu năm, từ thời trên Trái Đất mới chỉ có sinh vật rất nhỏ trong biển.`]}],ic=e=>`photo-`+e.photo;function ac(e,t){let n=e=>e*nc/3600,r=t.fullWidth||t.width,i=t.fullHeight||t.height,a=t=>2*e.d*Math.tan(t/2*Math.PI/180);return{wDeg:n(r),hDeg:n(i),w:a(n(r)),h:a(n(i))}}var oc=e=>(e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1).replace(`.`,`,`)}\u00a0triệu`:Math.round(e).toLocaleString(`vi-VN`).replace(/\./g,`\xA0`))+`\xA0ly`;function sc(e,t){let n=ac(e,t),r=e=>e.toFixed(2).replace(`.`,`,`)+`°`;return{name:e.name,type:e.type,color:e.color,lead:e.lead,kidHello:e.kidHello,kidFacts:e.kidFacts,stats:[[`Khoảng cách`,e.dNote],[`Tâm ảnh (tọa độ thiên hà)`,`l = ${e.l.toFixed(2).replace(`.`,`,`)}°, b = ${e.b.toFixed(2).replace(`.`,`,`)}°`],[`Vùng trời ảnh phủ`,`${r(n.wDeg)} × ${r(n.hDeg)}`],[`Bề rộng thật`,`≈ ${oc(n.w)} × ${oc(n.h)}`],[`Ảnh`,`${t.credit} · kính Nancy Grace Roman`],[`Hướng xoay ảnh`,e.rot===void 0?`gần đúng (chưa đo)`:`khớp theo ${e.rotRef} (±vài độ)`]]}}var cc=new L,lc=new L(0,1,0),uc=()=>lc;function dc(){return new J({uniforms:{map:{value:null},uOpacity:{value:0},uGain:{value:1}},vertexShader:`
      ${pt}
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        ${ht}
      }`,fragmentShader:`
      ${mt}
      uniform sampler2D map;
      uniform float uOpacity, uGain;
      varying vec2 vUv;
      void main() {
        ${vt}
        // mép mềm để không lộ khung chữ nhật trên nền sao của mô hình
        vec2 e = smoothstep(vec2(0.0), vec2(0.05), vUv) * smoothstep(vec2(0.0), vec2(0.05), 1.0 - vUv);
        vec3 c = texture2D(map, vUv).rgb * uGain * uOpacity * e.x * e.y; // ảnh sRGB → đã giải mã thành tuyến tính khi lấy mẫu
        if (max(c.r, max(c.g, c.b)) < 0.002) discard;
        gl_FragColor = vec4(c, 1.0);
      }`,transparent:!0,depthWrite:!1,blending:2,side:2})}var fc=class{constructor(e,t,n){this.host=e,this.realm=t,this.onPick=n,this.unit=t===`galaxy`?1:1e3,this.items=[],this.loader=new D;let r=tc();r===void 0?ec().then(e=>this.build(e)):this.build(r)}build(e){if(this.built||!e)return;this.built=!0;let t=this.host,n=new g;n.name=`roman-photos`,n.visible=!this.hidden,this.realm===`galaxy`?t.group.add(n):t.scene.add(n),this.root=n;let r=this.realm===`galaxy`?t.sun.position.clone():xc(0,0,0);for(let i of rc.filter(e=>e.realm===this.realm)){let a=e.find(e=>e.id===i.photo);if(!a)continue;let o=ic(i),s=ac(i,a),c=s.w/this.unit,l=s.h/this.unit,u=new g;u.name=o,this.realm===`galaxy`?(u.position.copy(xc(i.l,i.b,i.d/1e3)).multiplyScalar(1e3),u.position.y+=r.y):u.position.copy(xc(i.l,i.b,i.d/1e3));let d=u.position.clone().sub(r).normalize(),f=uc().clone().addScaledVector(d,-uc().dot(d)).normalize(),p=new L().crossVectors(d,f),m=new K(new Oe(c,l),dc());m.quaternion.setFromRotationMatrix(new $e().makeBasis(p,f,d.clone().negate())),i.rot&&m.rotateZ(i.rot*Math.PI/180),m.renderOrder=3,m.frustumCulled=!1,m.visible=!1,u.add(m),n.add(u);let h=Math.max(c,l)*1.35,_={id:o,place:i,photo:a,node:u,mesh:m,w:Math.max(c,l),level:0,info:sc(i,a)};this.realm===`galaxy`?(_.label=Qt(i.short,i.color,()=>this.onPick(o),`star`),_.label.position.set(0,l*.4,0),u.add(_.label),t.bodies.set(o,{id:o,node:u,kind:`photo`,focus:h,radius:()=>h/4})):t.addBody(o,u,i.short,i.color,`small`,{focus:h,labelMax:Math.max(c,l)*28,labelMin:Math.max(c,l)*.4,info:{..._.info},d:i.d/1e3}),t.bodies.get(o).fit=(e,t)=>Math.max(l,c/e)*1.12/(2*Math.tan(t*Math.PI/360)),this.items.push(_)}this.onBuilt&&this.onBuilt(this)}setVisible(e){this.hidden=!e,this.root&&(this.root.visible=!!e)}has(e){return this.items.some(t=>t.id===e)}item(e){return this.items.find(t=>t.id===e)}info(e){let t=this.item(e);return t?t.info:null}viewDir(e){let t=this.item(e);if(!t)return null;t.mesh.updateWorldMatrix(!0,!1);let n=t.mesh.matrixWorld.elements;return new L(n[8],n[9],n[10]).normalize().add(new L(n[4],n[5],n[6]).normalize().multiplyScalar(.18)).normalize()}listItems(){return this.items.map(e=>({id:e.id,name:e.place.short,color:e.place.color,meta:`ảnh thật`,sub:!0}))}want(e,t){if(e.level>=t||e.loading>=t)return;e.loading=t;let n=t===1?e.photo.thumb:e.photo.file;this.loader.load(Zs+n,n=>{n.colorSpace=Te,n.anisotropy=4;let r=e.mesh.material.uniforms;if(e.level>=t)return n.dispose();r.map.value&&r.map.value.dispose(),r.map.value=n,e.level=t,e.mesh.visible=!0},void 0,()=>e.loading=e.level)}update(t,n=!0){for(let r of this.items){let i=t.position.distanceTo(r.node.getWorldPosition(cc)),a=i/r.w;a<400&&this.want(r,1),a<8&&this.want(r,2),r.mesh.material.uniforms.uOpacity.value=1-e.smoothstep(a,250,900),r.label&&(r.label.visible=!this.hidden&&n&&i<Math.max(r.w*60,5e3)&&i>r.w*.3)}}},pc=26.7,mc=Math.PI*.62,hc=new L(Math.cos(mc)*pc,0,Math.sin(mc)*pc),gc=hc.clone().negate().normalize(),_c=new L(0,1,0),vc=new L().crossVectors(_c,gc),yc=Math.PI/180,bc=465e5;function xc(e,t,n){let r=Math.cos(e*yc),i=Math.sin(e*yc),a=Math.cos(t*yc),o=Math.sin(t*yc);return hc.clone().addScaledVector(gc,n*a*r).addScaledVector(vc,n*a*i).addScaledVector(_c,n*o)}var Sc=[[`lmc`,`Đám Mây Magellan Lớn`,`Đám Mây Magellan Lớn`,`Thiên hà vệ tinh (Magellan có thanh chắn)`,280.47,-32.89,163,32,`irr`,35,`#ff9fd0`],[`smc`,`Đám Mây Magellan Nhỏ`,`Đám Mây Magellan Nhỏ`,`Thiên hà lùn vô định hình`,302.8,-44.3,203,19,`irr`,60,`#ff9fd0`],[`sgrd`,`Thiên hà lùn Nhân Mã`,`Thiên hà lùn Nhân Mã`,`Thiên hà lùn elip đang bị xé`,5.6,-14.2,70,10,`dsph`,0,`#c9b8ff`],[`m31`,`Thiên hà Tiên Nữ (M31)`,`Thiên hà Tiên Nữ`,`Thiên hà xoắn ốc SA(s)b`,121.17,-21.57,2540,152,`spiral`,77,`#c9c0ff`],[`m33`,`Thiên hà Tam Giác (M33)`,`Thiên hà Tam Giác`,`Thiên hà xoắn ốc SA(s)cd`,133.61,-31.33,2730,61,`spiral2`,54,`#c9c0ff`],[`m32`,`M32`,`M32`,`Thiên hà elip lùn`,121.15,-21.98,2490,6.5,`ell`,0,`#b9b0e8`],[`m110`,`M110`,`M110`,`Thiên hà elip lùn`,120.72,-21.14,2690,17,`ell`,0,`#b9b0e8`],[`n6822`,`NGC 6822 (thiên hà Barnard)`,`Thiên hà Barnard`,`Thiên hà lùn vô định hình`,25.34,-18.4,1630,7,`irr`,50,`#b9b0e8`],[`ic10`,`IC 10`,`IC 10`,`Thiên hà lùn bùng nổ sao`,118.97,-3.33,2200,5,`irr`,30,`#b9b0e8`],[`ic1613`,`IC 1613`,`IC 1613`,`Thiên hà lùn vô định hình`,129.73,-60.58,2380,12,`irr`,40,`#b9b0e8`],[`wlm`,`WLM`,`WLM`,`Thiên hà lùn vô định hình`,75.86,-73.62,3040,8,`irr`,70,`#b9b0e8`],[`leo1`,`Leo I`,`Leo I`,`Thiên hà lùn cầu`,225.99,49.11,820,2,`dsph`,0,`#a59fd0`],[`leo2`,`Leo II`,`Leo II`,`Thiên hà lùn cầu`,220.17,67.23,690,1.5,`dsph`,0,`#a59fd0`],[`fornax`,`Thiên hà lùn Lò Luyện`,`Thiên hà lùn Lò Luyện`,`Thiên hà lùn cầu`,237.1,-65.7,460,3,`dsph`,0,`#a59fd0`],[`sculptor`,`Thiên hà lùn Ngọc Phu`,`Thiên hà lùn Ngọc Phu`,`Thiên hà lùn cầu`,287.53,-83.16,290,3,`dsph`,0,`#a59fd0`],[`draco`,`Thiên hà lùn Thiên Long`,`Thiên hà lùn Thiên Long`,`Thiên hà lùn cầu`,86.37,34.72,260,2,`dsph`,0,`#a59fd0`],[`umi`,`Thiên hà lùn Tiểu Hùng`,`Thiên hà lùn Tiểu Hùng`,`Thiên hà lùn cầu`,104.97,44.8,200,2,`dsph`,0,`#a59fd0`],[`carina`,`Thiên hà lùn Thuyền Để`,`Thiên hà lùn Thuyền Để`,`Thiên hà lùn cầu`,260.11,-22.22,330,1.5,`dsph`,0,`#a59fd0`],[`sextans`,`Thiên hà lùn Lục Phân Nghi`,`Thiên hà lùn Lục Phân Nghi`,`Thiên hà lùn cầu`,243.5,42.27,290,3,`dsph`,0,`#a59fd0`],[`phoenix`,`Thiên hà lùn Phượng Hoàng`,`Thiên hà lùn Phượng Hoàng`,`Thiên hà lùn chuyển tiếp`,272.16,-68.95,1440,2,`irr`,30,`#a59fd0`],[`pegdirr`,`Thiên hà lùn Phi Mã`,`Thiên hà lùn Phi Mã`,`Thiên hà lùn vô định hình`,94.77,-43.55,3e3,5,`irr`,60,`#a59fd0`],[`m81`,`Nhóm M81 (Thiên hà Bode)`,`Thiên hà Bode`,`Thiên hà xoắn ốc SA(s)ab`,142.09,40.9,11800,90,`spiral`,59,`#ffd9a8`],[`m82`,`M82 (Thiên hà Điếu Xì Gà)`,`Thiên hà Điếu Xì Gà`,`Thiên hà bùng nổ sao`,141.41,40.57,11400,37,`irr`,80,`#ffd9a8`],[`cena`,`Centaurus A (NGC 5128)`,`Thiên hà Centaurus A`,`Thiên hà elip có làn bụi, nhân hoạt động`,309.52,19.42,12e3,60,`ell`,0,`#ffd9a8`],[`n253`,`NGC 253 (Thiên hà Đồng Bạc)`,`Thiên hà Đồng Bạc`,`Thiên hà xoắn ốc bùng nổ sao`,97.37,-87.96,11400,90,`spiral2`,78,`#ffd9a8`],[`m101`,`M101 (Chong Chóng)`,`Thiên hà Chong Chóng`,`Thiên hà xoắn ốc SAB(rs)cd`,102.04,59.77,20900,170,`spiral`,20,`#ffd9a8`],[`m51`,`M51 (Xoáy Nước)`,`Thiên hà Xoáy Nước`,`Thiên hà xoắn ốc tương tác`,104.85,68.56,23e3,76,`spiral`,30,`#ffd9a8`],[`m104`,`M104 (Mũ Rộng Vành)`,`Thiên hà Mũ Rộng Vành`,`Thiên hà xoắn ốc nhìn gần cạnh`,298.46,51.15,31100,50,`spiral`,84,`#ffd9a8`]],Cc=[[`virgo`,`Cụm Xử Nữ`,`Cụm thiên hà · tâm là M87`,283.78,74.49,53500,7e3,1300,`#ffd28a`],[`fornaxc`,`Cụm Lò Luyện`,`Cụm thiên hà`,236.7,-53.6,62e3,3500,400,`#ffd28a`],[`hydra`,`Cụm Trường Xà`,`Cụm thiên hà Abell 1060`,269.6,26.5,158e3,5e3,500,`#ffc48a`],[`centaurus`,`Cụm Bán Nhân Mã`,`Cụm thiên hà Abell 3526`,302.4,21.6,17e4,6e3,600,`#ffc48a`],[`norma`,`Cụm Củ Xích`,`Cụm thiên hà Abell 3627`,325.3,-7.3,22e4,7e3,800,`#ffb38a`],[`perseus`,`Cụm Anh Tiên`,`Cụm thiên hà Abell 426`,150.6,-13.3,24e4,8e3,900,`#ffc48a`],[`coma`,`Cụm Hậu Phát`,`Cụm thiên hà Abell 1656`,58.1,88,321e3,1e4,1200,`#ffc48a`],[`leoc`,`Cụm Sư Tử`,`Cụm thiên hà Abell 1367`,234.8,73,33e4,7e3,600,`#ffc48a`],[`hercules`,`Cụm Vũ Tiên`,`Cụm thiên hà Abell 2151`,31.5,44.5,5e5,7e3,700,`#ffb38a`],[`shapley`,`Siêu đám Shapley`,`Vùng tập trung khối lượng lớn nhất vũ trụ gần`,311.8,30.7,65e4,3e4,2500,`#ffa38a`]],wc={mw:{name:`Dải Ngân Hà`,type:`Thiên hà xoắn ốc có thanh chắn · nhà của chúng ta`,color:`#ffd9a8`,stats:[[`Đường kính đĩa`,`≈ 100 000 năm ánh sáng`],[`Số sao`,`100 – 400 tỷ`],[`Thiên hà vệ tinh đã biết`,`> 60`],[`Thuộc`,`Nhóm Địa phương → Siêu đám Laniakea`]],lead:`Nhìn từ bên ngoài, Ngân Hà là một trong hai thiên hà lớn nhất Nhóm Địa phương. Quanh nó là hàng chục thiên hà lùn vệ tinh, sáng nhất là hai Đám Mây Magellan.`,kidHello:`Đây là Ngân Hà nhìn từ rất xa bên ngoài. Mặt Trời và Trái Đất của bé ở trong đó, nhỏ tới mức không thấy được.`,kidFacts:[`Quanh Ngân Hà có nhiều thiên hà nhỏ bay theo, giống như các mặt trăng quay quanh hành tinh.`,`Ngân Hà và thiên hà Tiên Nữ đang tiến lại gần nhau.`]},lmc:{stats:[[`Khoảng cách`,`≈ 163 000 năm ánh sáng`],[`Đường kính`,`≈ 32 000 năm ánh sáng`],[`Khối lượng`,`≈ 1 – 2 × 10¹¹ Mặt Trời (cả quầng vật chất tối)`],[`Nổi tiếng`,`Tinh vân Tarantula, siêu tân tinh 1987A`]],lead:`Thiên hà vệ tinh lớn nhất của Ngân Hà, nhìn rõ bằng mắt thường ở Nam bán cầu. Ở miền Nam Việt Nam nó chỉ ló lên sát chân trời phía Nam. Khối lượng lớn tới mức nó làm cong cả đĩa Ngân Hà.`,kidHello:`Đây là một thiên hà nhỏ đang bay quanh Ngân Hà của chúng ta, giống như mặt trăng của Ngân Hà.`,kidFacts:[`Người ở Nam bán cầu thấy nó như một đám mây sáng trên trời đêm.`,`Năm 1987, một ngôi sao ở đây nổ tung và người trên Trái Đất nhìn thấy bằng mắt thường.`]},smc:{stats:[[`Khoảng cách`,`≈ 203 000 năm ánh sáng`],[`Đường kính`,`≈ 19 000 năm ánh sáng`]],lead:`Cùng với Đám Mây Magellan Lớn tạo thành cặp thiên hà vệ tinh, nối với nhau bằng "Cầu Magellan" khí hydro.`,kidHello:`Em nhỏ của Đám Mây Magellan Lớn, cũng đang bay quanh Ngân Hà.`,kidFacts:[`Hai Đám Mây Magellan được đặt theo tên nhà thám hiểm Magellan, người đi thuyền vòng quanh Trái Đất.`]},m31:{stats:[[`Khoảng cách`,`≈ 2,5 triệu năm ánh sáng`],[`Đường kính`,`≈ 152 000 năm ánh sáng`],[`Số sao`,`≈ 1 nghìn tỷ`],[`Vận tốc tiến lại gần`,`≈ 110 km/s`],[`Thấy bằng mắt thường`,`có — vật thể xa nhất mắt người thấy được`]],lead:`Thiên hà lớn nhất Nhóm Địa phương. Trước đây người ta cho rằng nó chắc chắn va chạm với Ngân Hà sau ~4,5 tỷ năm; nghiên cứu năm 2025 dựa trên dữ liệu Gaia và Hubble cho thấy chỉ khoảng 50% khả năng hai thiên hà hợp nhất trong 10 tỷ năm tới.`,kidHello:`Thiên hà Tiên Nữ là chị em của Ngân Hà, cũng hình xoắn ốc và còn to hơn một chút.`,kidFacts:[`Ánh sáng từ Tiên Nữ đi 2,5 triệu năm mới tới mắt bé — lúc nó xuất phát, loài người còn chưa xuất hiện.`,`Ở nơi rất tối, bé có thể thấy nó bằng mắt thường như một vệt mờ trong chòm Tiên Nữ.`]},m33:{stats:[[`Khoảng cách`,`≈ 2,73 triệu năm ánh sáng`],[`Đường kính`,`≈ 61 000 năm ánh sáng`]],lead:`Thiên hà lớn thứ ba Nhóm Địa phương, có thể là vệ tinh của Tiên Nữ. Chứa vùng hình thành sao khổng lồ NGC 604.`,kidHello:`Thiên hà Tam Giác là thiên hà xoắn ốc thứ ba trong "khu phố" của Ngân Hà.`,kidFacts:[`Nó nhỏ hơn Ngân Hà nhưng vẫn có khoảng 40 tỷ ngôi sao.`]},localgroup:{name:`Nhóm Địa phương`,type:`Nhóm thiên hà · đường kính ≈ 10 triệu năm ánh sáng`,color:`#d0c4ff`,stats:[[`Số thiên hà`,`> 80 (phần lớn là thiên hà lùn)`],[`Thành viên lớn`,`Tiên Nữ, Ngân Hà, Tam Giác`],[`Tổng khối lượng`,`≈ 2 – 3 nghìn tỷ Mặt Trời`]],lead:`"Khu phố" của Ngân Hà. Hai thiên hà lớn Tiên Nữ và Ngân Hà như hai trung tâm, mỗi bên có một đàn thiên hà lùn vệ tinh. Cả nhóm nằm ở rìa ngoài Cụm Xử Nữ.`,kidHello:`Đây là khu phố của Ngân Hà: hơn 80 thiên hà sống gần nhau, trong đó Ngân Hà và Tiên Nữ là hai nhà to nhất.`,kidFacts:[`Phần lớn hàng xóm là thiên hà lùn, chỉ có vài triệu tới vài tỷ ngôi sao.`,`Ánh sáng đi từ đầu này sang đầu kia khu phố mất khoảng 10 triệu năm.`]},virgo:{stats:[[`Khoảng cách`,`≈ 54 triệu năm ánh sáng`],[`Số thiên hà`,`1 300 – 2 000`],[`Thiên hà trung tâm`,`M87 · hố đen 6,5 tỷ Mặt Trời`]],lead:`Cụm thiên hà lớn gần nhất, tâm của Siêu đám Xử Nữ (Siêu đám Địa phương). Năm 2019, kính EHT chụp được ảnh đầu tiên của một hố đen — chính là hố đen ở tâm M87.`,kidHello:`Một "thành phố" lớn với hơn một nghìn thiên hà tụ lại với nhau.`,kidFacts:[`Năm 2019, các nhà khoa học chụp được bức ảnh đầu tiên của một hố đen ở thiên hà M87 trong cụm này.`]},laniakea:{name:`Siêu đám Laniakea`,type:`Siêu đám thiên hà · lưu vực hút · đường kính ≈ 520 triệu năm ánh sáng`,color:`#ffb38a`,stats:Ys.stats,lead:`"Laniakea" (tiếng Hawaii: "bầu trời bao la") là siêu đám chứa Ngân Hà. Ranh giới không vẽ theo chỗ nhiều thiên hà mà theo DÒNG CHẢY: mọi thiên hà bên trong đều đang trôi về Vùng Hút Lớn, như nước trong một lưu vực sông chảy về cùng một cửa biển. Đường cam là dòng chảy vào Laniakea, đường xanh là dòng chảy sang láng giềng; mặt cam mờ là "đường phân thủy". Hình dạng trong mô phỏng là minh họa theo mô hình lực hút, không phải bản đồ từng thiên hà.`,kidHello:`Đây là "đất nước" của Ngân Hà: khoảng một trăm nghìn thiên hà cùng trôi về một chỗ, như những dòng suối cùng chảy về một con sông lớn.`,kidFacts:[`Tên Laniakea là tiếng Hawaii, nghĩa là "bầu trời bao la".`,`Ngân Hà của chúng ta ở gần rìa, như một ngôi làng ở ven biên giới.`,`Ánh sáng phải đi khoảng 520 triệu năm mới băng qua hết Laniakea — lúc đó trên Trái Đất chưa có khủng long.`]},"lan-virgo-sc":{type:`Một phần của Laniakea · đường kính ≈ 110 triệu năm ánh sáng`,stats:[[`Tâm`,`Cụm Xử Nữ, cách ta ≈ 54 triệu năm ánh sáng`],[`Thành viên`,`Nhóm Địa phương, Cụm Xử Nữ, nhóm M81, nhóm Centaurus A…`],[`Trước 2014`,`được gọi là "Siêu đám Địa phương"`]],lead:`Trước năm 2014, đây được coi là siêu đám của chúng ta. Bản đồ dòng chảy cho thấy nó chỉ là một nhánh nhỏ ở rìa Laniakea: cả Siêu đám Xử Nữ đang trôi về phía Vùng Hút Lớn.`,kidHello:`Đây là "tỉnh" nơi Ngân Hà ở, thủ phủ là Cụm Xử Nữ.`,kidFacts:[`Ngân Hà đang rơi dần về phía Cụm Xử Nữ, nhưng vũ trụ giãn nở nên ta vẫn xa nó ra.`]},"lan-ga-r":{type:`Tâm hút của Laniakea · cách ta ≈ 220 – 250 triệu năm ánh sáng`,stats:[[`Hướng`,`chòm Củ Xích (Norma), Tam Giác Nam`],[`Phát hiện`,`thập niên 1970 – 1980 qua chuyển động lạ của các thiên hà`],[`Đám nổi bật`,`Cụm Củ Xích (Abell 3627) và "Bức tường Củ Xích"`]],lead:`Vùng Hút Lớn (Great Attractor) không phải một vật thể mà là một vùng nhiều đám thiên hà và vật chất tối, nơi các dòng chảy của Laniakea đổ về. Nó nằm ngay sau mặt phẳng Ngân Hà, nơi bụi và sao che khuất, nên phải dùng tia X, sóng vô tuyến và hồng ngoại để "nhìn xuyên".`,kidHello:`Đây là "cửa biển" nơi các dòng sông thiên hà của Laniakea cùng chảy về.`,kidFacts:[`Vùng Hút Lớn bị Ngân Hà che mất, giống như bé nhìn ra cửa sổ bị rèm che.`]},"lan-hc":{type:`Một phần của Laniakea · gần Vùng Hút Lớn`,stats:[[`Đám chính`,`Cụm Trường Xà (Abell 1060, ≈ 158 triệu ly), Cụm Bán Nhân Mã (Abell 3526, ≈ 170 triệu ly)`]],lead:`Phần đông thiên hà nhất của Laniakea, nối thẳng với Vùng Hút Lớn. Còn gọi là Bức tường Antlia ở đoạn Trường Xà.`,kidHello:`Một "thành phố lớn" rất đông thiên hà, ngay cạnh cửa biển Vùng Hút Lớn.`,kidFacts:[]},"lan-pi":{type:`Một phần của Laniakea · cách ta ≈ 200 – 230 triệu năm ánh sáng`,stats:[[`Chòm sao`,`Khổng Tước, Ấn Đệ An, Viễn Vọng Kính`],[`Đám chính`,`Abell 3656, Abell 3698, Abell 3742`],[`Dạng`,`tường / sợi dài ≈ 215 triệu năm ánh sáng`]],lead:`Một bức tường thiên hà nối với Vùng Hút Lớn, cùng với đám mây Viễn Vọng Kính – Hạc tạo thành vách của Khoảng trống Địa phương.`,kidHello:`Một bức tường dài toàn thiên hà, nối vào cửa biển Vùng Hút Lớn.`,kidFacts:[]},"lan-south-sc":{type:`Một phần của Laniakea · gần Nhóm Địa phương`,stats:[[`Thành viên`,`Cụm Lò Luyện, nhóm Kiếm Ngư, đám mây Sông Ba Giang`]],lead:`Các đám và nhóm thiên hà ở bầu trời phía Nam, gần ta, cũng chảy về Vùng Hút Lớn.`,kidHello:`Những nhóm thiên hà hàng xóm ở phía Nam bầu trời.`,kidFacts:[]},"lan-pp":{type:`Siêu đám láng giềng · KHÔNG thuộc Laniakea`,stats:[[`Khoảng cách`,`≈ 230 – 250 triệu năm ánh sáng`],[`Đám chính`,`Cụm Anh Tiên (Abell 426)`],[`Dạng`,`chuỗi thiên hà dài hàng trăm triệu năm ánh sáng`]],lead:`Ở phía bên kia "đường phân thủy" so với Ngân Hà. Thiên hà ở đây chảy về phía Anh Tiên – Song Ngư chứ không về Vùng Hút Lớn. Ngân Hà nằm gần ranh giới giữa hai lưu vực.`,kidHello:`Nước láng giềng: các thiên hà ở đây chảy về một "cửa biển" khác.`,kidFacts:[`Đường xanh là các dòng chảy không thuộc Laniakea.`]},"lan-zoa":{type:`Dải trời bị Ngân Hà che (vĩ độ thiên hà |b| < khoảng 10°)`,stats:[[`Che bởi`,`bụi, khí và sao dày đặc của đĩa Ngân Hà`],[`Phần trời bị che`,`khoảng 1/5 bầu trời với ánh sáng nhìn thấy`],[`Cách nhìn xuyên`,`tia X (đám thiên hà nóng), vô tuyến 21 cm (hydro), hồng ngoại`]],lead:`Vì chúng ta ở trong đĩa Ngân Hà, nhìn dọc mặt phẳng đĩa sẽ vướng bụi và sao. Vùng Hút Lớn nằm đúng sau dải này, vì thế mãi tới những năm 1980 – 1990 người ta mới biết có gì ở đó.`,kidHello:`Ngân Hà như một tấm rèm che mất một phần bầu trời. Sau tấm rèm có cả Vùng Hút Lớn!`,kidFacts:[]},"lan-motion":{type:`Đo từ lưỡng cực bức xạ nền vi sóng (COBE, Planck)`,stats:[[`Tốc độ`,`≈ 627 ± 22 km/s (so với bức xạ nền)`],[`Hướng`,`kinh độ thiên hà 276°, vĩ độ 30° (chòm Trường Xà – Bán Nhân Mã)`],[`Mỗi năm đi được`,`≈ 20 tỷ km`],[`Nguồn`,`Kogut và cộng sự, ApJ 419 (1993)`]],lead:`Bức xạ nền vi sóng ở phía trước ta "ấm" hơn một chút, phía sau "lạnh" hơn (hiệu ứng Doppler). Từ đó đo được cả Nhóm Địa phương đang lao đi khoảng 630 km/s — do lực kéo cộng lại của Vùng Hút Lớn, Shapley và lực "đẩy" của các khoảng trống phía sau. Đường vàng là đường trôi của Ngân Hà theo mô hình trong cảnh.`,kidHello:`Ngân Hà đang bay nhanh hơn 600 km mỗi giây — nhanh hơn viên đạn súng trường khoảng 700 lần!`,kidFacts:[]},coma:{stats:[[`Khoảng cách`,`≈ 321 triệu năm ánh sáng`],[`Số thiên hà`,`> 1 000`]],lead:`Năm 1933, Fritz Zwicky đo vận tốc các thiên hà trong cụm này và nhận ra phải có rất nhiều khối lượng không nhìn thấy giữ chúng lại — bằng chứng đầu tiên về vật chất tối.`,kidHello:`Cụm thiên hà này giúp các nhà khoa học phát hiện ra "vật chất tối" bí ẩn.`,kidFacts:[`Vật chất tối không phát sáng nên không nhìn thấy, nhưng lực hấp dẫn của nó giữ các thiên hà lại với nhau.`]},shapley:{stats:[[`Khoảng cách`,`≈ 650 triệu năm ánh sáng`],[`Khối lượng`,`> 10¹⁶ Mặt Trời`]],lead:`Vùng tập trung khối lượng lớn nhất trong khoảng một tỷ năm ánh sáng quanh ta, nằm phía sau Vùng Hút Lớn và cũng kéo Nhóm Địa phương về phía nó.`,kidHello:`Một khu vực có cực kỳ nhiều thiên hà, giống như một siêu đô thị của vũ trụ.`,kidFacts:[`Lực hấp dẫn của nó kéo cả Ngân Hà của chúng ta về phía nó, dù ở rất xa.`]},web:{name:`Mạng vũ trụ`,type:`Cấu trúc lớn nhất của vũ trụ`,color:`#9fb8ff`,stats:[[`Thành phần`,`nút (đám thiên hà), sợi, tường, khoảng trống`],[`Khoảng trống lớn`,`Khoảng trống Mục Phu ≈ 330 triệu ly`],[`Vật chất tối`,`≈ 85 % tổng khối lượng vật chất`],[`Mô hình hiển thị`,`thủ tục, gieo quanh các đám thật`]],lead:`Ở thang hàng trăm triệu năm ánh sáng, các thiên hà xếp thành mạng lưới sợi như bọt xà phòng hay mạng nhện. Vật chất tối tạo nên khung sườn; khí và thiên hà chảy dọc theo sợi về các nút. Phần mạng ở đây là mô hình minh họa theo thống kê chứ không phải bản đồ thật từng thiên hà.`,kidHello:`Nếu bay thật xa, bé sẽ thấy các thiên hà xếp thành một tấm lưới khổng lồ giống mạng nhện hay bọt xà phòng.`,kidFacts:[`Mỗi chấm sáng nhỏ ở đây là cả một thiên hà với hàng tỷ ngôi sao.`,`Giữa các sợi là những khoảng trống mênh mông gần như không có gì.`]},observable:{name:`Vũ trụ quan sát được`,type:`Quả cầu bán kính ≈ 46,5 tỷ năm ánh sáng`,color:`#ffb0a0`,stats:[[`Tuổi vũ trụ`,`≈ 13,8 tỷ năm`],[`Bán kính (đồng chuyển động)`,`≈ 46,5 tỷ năm ánh sáng`],[`Số thiên hà`,`hàng trăm tỷ tới ~2 nghìn tỷ`],[`Vỏ ngoài`,`bức xạ nền vi sóng, 380 000 năm sau Vụ Nổ Lớn`],[`Nhiệt độ CMB`,`2,725 K`]],lead:`Đây là phần vũ trụ mà ánh sáng kịp tới chúng ta kể từ Vụ Nổ Lớn. Bán kính lớn hơn 13,8 tỷ năm ánh sáng vì không gian vẫn giãn nở trong lúc ánh sáng đang bay. Vỏ màu là bức xạ nền vi sóng — "ánh sáng đầu tiên" — với những dao động nhiệt độ cực nhỏ (1 phần 100 000) về sau trở thành mạng vũ trụ. Quả cầu này có tâm là người quan sát: ở thiên hà khác sẽ có quả cầu của riêng họ.`,kidHello:`Đây là tất cả những gì loài người có thể nhìn thấy trong vũ trụ. Lớp vỏ ngoài cùng là ánh sáng cổ xưa nhất, từ lúc vũ trụ mới ra đời.`,kidFacts:[`Ánh sáng ở rìa này đã đi gần 14 tỷ năm mới tới chúng ta.`,`Vũ trụ thật có thể còn lớn hơn rất nhiều, nhưng ánh sáng từ xa hơn chưa kịp tới.`,`Trong quả cầu này có hàng trăm tỷ thiên hà, mỗi thiên hà lại có hàng tỷ ngôi sao.`]}};function Tc(e){let t=e>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function Ec(e,t=1){let n=document.createElement(`canvas`);n.width=n.height=256;let r=n.getContext(`2d`),i=Tc(t*7919+e.length);r.globalCompositeOperation=`lighter`;let a=(e,t,n,i)=>{let a=r.createRadialGradient(e,t,0,e,t,n);a.addColorStop(0,i),a.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=a,r.fillRect(e-n,t-n,2*n,2*n)};if(e===`spiral`||e===`spiral2`||e===`mw`){let t=e===`spiral2`?3:2,n=e===`spiral2`?.32:.24;a(128,128,120,`rgba(120,140,255,0.10)`);for(let r=0;r<t;r++)for(let o=0;o<900;o++){let o=i()*3.6,s=10*Math.exp(n*o*3.2)+(e===`mw`?14:4);if(s>120)continue;let c=o*3.2+r/t*Math.PI*2+(i()-.5)*.5,l=128+Math.cos(c)*s,u=128+Math.sin(c)*s,d=i()<.08;a(l,u,2+i()*5,d?`rgba(255,120,170,0.5)`:`rgba(${150+i()*60},${170+i()*50},255,0.16)`)}e===`mw`&&(r.save(),r.translate(128,128),r.rotate(.45),r.scale(1,.35),a(0,0,36,`rgba(255,220,170,0.7)`),r.restore()),a(128,128,34,`rgba(255,225,180,0.65)`),a(128,128,12,`rgba(255,245,225,0.95)`)}else if(e===`ell`)for(let e=0;e<5;e++)a(128,128,120-e*22,`rgba(255,220,180,${.08+e*.07})`);else if(e===`dsph`){for(let e=0;e<260;e++){let e=i()*Math.PI*2,t=i()**.8*100;a(128+Math.cos(e)*t,128+Math.sin(e)*t,3,`rgba(255,230,200,0.25)`)}a(128,128,90,`rgba(255,225,200,0.15)`)}else{for(let e=0;e<70;e++)a(128+(i()-.5)*170,128+(i()-.5)*120,8+i()*28,i()<.2?`rgba(255,130,180,0.18)`:`rgba(170,190,255,0.14)`);a(118,128,40,`rgba(255,235,210,0.3)`)}let o=new Fe(n);return o.colorSpace=Te,o}function Dc({maxPx:e=18,flow:t=!1}={}){return new J({uniforms:{uScale:{value:window.innerHeight},uOpacity:{value:1},uTime:{value:0},uMax:{value:e}},transparent:!0,depthWrite:!1,blending:2,vertexColors:!0,vertexShader:pt+`
      attribute float aSize;
      ${t?`attribute vec3 aTo; attribute float aSeed;`:``}
      uniform float uScale; uniform float uOpacity; uniform float uTime; uniform float uMax;
      varying vec3 vC; varying float vA;
      void main(){
        vec3 p = position;
        ${t?`float ph = fract(uTime * 0.05 + aSeed); p = mix(position, aTo, ph); vA = sin(ph * 3.14159);`:`vA = 1.0;`}
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float s = aSize * uScale * projectionMatrix[1][1] * 0.5 / max(-mv.z, 1e-3);
        vA *= uOpacity * clamp(s, 0.0, 1.0) * (1.0 - smoothstep(uMax * 0.7, uMax * 3.0, s));
        vC = color;
        gl_PointSize = clamp(s, 1.0, uMax);
        gl_Position = projectionMatrix * mv;
        if (vA < 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      `+ht+`}`,fragmentShader:mt+`
      varying vec3 vC; varying float vA;
      void main(){
        vec2 d = gl_PointCoord - 0.5;
        float r2 = dot(d, d) * 4.0;
        if (r2 > 1.0) discard;
        float a = exp(-r2 * 4.0) * vA;
        gl_FragColor = vec4(vC * a, a);
      `+vt+`}`})}function Oc(e,t,n,r,i){let a=new q;if(a.setAttribute(`position`,new C(e,3)),a.setAttribute(`color`,new C(t,3)),a.setAttribute(`aSize`,new C(n,1)),i)for(let[e,t,n]of i)a.setAttribute(e,new C(t,n));let o=new fe(a,r);return o.frustumCulled=!1,o}function kc({R:e,nodes:t,points:n,width:r,blob:i,seed:a,fixed:o=[],hole:s=0}){let c=Tc(a),l=()=>Math.sqrt(-2*Math.log(c()+1e-9))*Math.cos(6.2831853*c()),u=[...o.map(e=>({p:e,m:3}))],d=e*1.15/Math.cbrt(t),f=0;for(;u.length<t&&f++<t*40;){let t=new L(c()*2-1,c()*2-1,c()*2-1);t.lengthSq()>1||(t.multiplyScalar(e),t.length()<s||u.some(e=>e.p.distanceToSquared(t)<d*d*.55)||u.push({p:t,m:.4+c()**3*2.2}))}let p=[],m=new Set;u.forEach((e,t)=>{let n=[[-1,1/0],[-1,1/0],[-1,1/0]];for(let r=0;r<u.length;r++){if(r===t)continue;let i=e.p.distanceToSquared(u[r].p);i<n[2][1]&&(n[2]=[r,i],n.sort((e,t)=>e[1]-t[1]))}for(let[e,r]of n){if(e<0)continue;let n=t<e?`${t}-${e}`:`${e}-${t}`;m.has(n)||r>d*d*6||(m.add(n),p.push([t,e,Math.sqrt(r)]))}});let h=p.reduce((e,t)=>e+t[2],0),g=[],_=[],v=[],y=Math.floor(n*.3),b=n-y,x=new L,S=new L,C=new L;for(let[e,t,n]of p){let a=Math.round(b*n/h),o=u[e].p,d=u[t].p;x.subVectors(d,o).normalize(),S.set(x.y,-x.x,.3).cross(x).normalize(),C.crossVectors(x,S);let f=new L(l(),l(),l()).multiplyScalar(n*.12);for(let e=0;e<a;e++){let e=c(),t=r*(.8+.6*(1-Math.sin(Math.PI*e))),n=o.clone().lerp(d,e).addScaledVector(f,Math.sin(Math.PI*e)).addScaledVector(S,l()*t).addScaledVector(C,l()*t);if(s&&n.length()<s)continue;g.push(n.x,n.y,n.z);let a=Math.max(1-Math.min(e,1-e)*4,0),u=.6+c()*.8;_.push((.55+.45*a)*u,(.62+.25*a)*u,(1-.3*a)*u),v.push(i*(.25+c()*.35))}}let w=u.reduce((e,t)=>e+t.m,0);for(let e of u){let t=Math.round(y*e.m/w);for(let n=0;n<t;n++){let t=Math.abs(l())*r*2.2*Math.sqrt(e.m),n=new L(l(),l(),l()).normalize().multiplyScalar(t),a=e.p.clone().add(n);if(s&&a.length()<s)continue;g.push(a.x,a.y,a.z);let o=.8+c()*.9;_.push(1*o,.82*o,.62*o),v.push(i*(.3+c()*.45))}}return{pos:g,col:_,size:v}}var Ac=class{constructor(e,t=`high`){this.scene=new rt,this.scene.background=new V(`#000003`),this.bodies=new Map,this.labelsOn=!0,this.labels=[];let n=t===`low`?.45:t===`medium`?.7:1;this.mats=[];let r=Ec(`mw`,3),i=new K(new Oe(110,110),new Xe({map:r,transparent:!0,depthWrite:!1,blending:2,side:2}));i.rotation.x=-Math.PI/2,this.mwNode=new g,this.mwNode.add(i),this.scene.add(this.mwNode),this.addBody(`mw`,this.mwNode,`Ngân Hà · bạn ở đây`,`#ffd36a`,`here`,{focus:260,labelMax:25e4,info:wc.mw});let a=new g;a.position.copy(hc),this.scene.add(a);let o=1;for(let[e,t,n,r,i,a,s,c,l,u,d]of Sc){let f=xc(i,a,s),p=new g;p.position.copy(f);let m=c>25,h=c*(l===`dsph`?1.6:1.15),_=new K(new Oe(h,l===`ell`?h*.75:h),new Xe({map:Ec(l,o++),transparent:!0,depthWrite:!1,blending:2,side:2,opacity:l===`dsph`?.7:1})),v=f.clone().sub(hc).normalize(),y=new L().crossVectors(v,new L(.3,1,.2).normalize()).normalize(),b=v.clone().multiplyScalar(Math.cos(u*yc)).addScaledVector(y,Math.sin(u*yc));_.quaternion.setFromUnitVectors(new L(0,0,1),b),_.rotateZ(o*1.7),p.add(_);let x=new ot(new ee({map:this.glowTex(),color:new V(d).multiplyScalar(.7),transparent:!0,depthWrite:!1,blending:2}));x.scale.setScalar(c*2.2),p.add(x),p.userData.halo=x,p.userData.haloMin={base:c*2.2,px:m?26:l===`dsph`?11:15},this.scene.add(p);let S=m?s<4e3?35e3:22e4:s<4e3?s<1e3?2600:9e3:6e4,C=wc[e]||{stats:[[`Khoảng cách`,`≈ ${this.ly(s)}`],[`Đường kính`,`≈ ${this.ly(c)}`]],lead:``,kidHello:`${n} là một thiên hà ở cách chúng ta ${this.ly(s)}.`,kidFacts:[]};this.addBody(e,p,t,d,m?``:`small`,{focus:Math.max(c*3.2,12),labelMax:S,info:{...C,name:t,kidName:n,type:r,color:d},d:s})}let s=new g;s.position.copy(xc(121.17,-21.57,2540)).multiplyScalar(.42),this.scene.add(s),this.addBody(`localgroup`,s,`Nhóm Địa phương`,`#d0c4ff`,`region`,{focus:6e3,labelMax:12e4,labelMin:4500,info:wc.localgroup});let c=[],l=[],u=[],d=Math.random,f=()=>Math.sqrt(-2*Math.log(d()+1e-9))*Math.cos(6.2831853*d());this.clusterNodes=[];for(let[e,t,r,i,a,o,s,p,m]of Cc){let h=xc(i,a,o);this.clusterNodes.push(h);let _=new g;_.position.copy(h),this.scene.add(_);let v=new V(m);for(let e=0;e<p*n;e++){let e=Math.abs(f())*s*.5,t=new L(f(),f()*.8,f()).normalize().multiplyScalar(e);c.push(h.x+t.x,h.y+t.y,h.z+t.z);let n=.6+d()*.7;l.push(v.r*n,v.g*n,v.b*n),u.push(40+d()*90)}let y=new ot(new ee({map:this.glowTex(),color:v.clone().multiplyScalar(.35),transparent:!0,depthWrite:!1,blending:2}));y.scale.setScalar(s*2.4),_.add(y);let b=wc[e]||{stats:[[`Khoảng cách`,`≈ ${this.ly(o)}`],[`Bán kính`,`≈ ${this.ly(s)}`]],lead:``,kidHello:`${t} là một nhóm rất nhiều thiên hà, cách chúng ta ${this.ly(o)}.`,kidFacts:[]};this.addBody(e,_,t,m,e===`virgo`||e===`shapley`||e===`coma`?``:`small`,{focus:s*4,labelMax:e===`shapley`?6e6:o<1e5?9e5:3e6,labelMin:s*1.2,info:{...b,name:t,type:r,color:m},d:o})}let p=Dc({maxPx:6});this.mats.push(p),this.scene.add(Oc(c,l,u,p));let m=xc(325.3,-7.3,22e4),h=new g;h.position.copy(m),this.scene.add(h),this.addBody(`laniakea`,h,`Siêu đám Laniakea`,`#ffb38a`,`region`,{focus:85e4,labelMax:8e6,labelMin:25e4,info:wc.laniakea,labelPos:new L(0,26e4,0)}),this.lan=new Xs({scene:this.scene,galToCosmos:xc,pointsMat:Dc({maxPx:4,flow:!0}),buildPoints:Oc,q:n}),this.mats.push(this.lan.galMat);for(let e of this.lan.regions){let t=new g;t.position.copy(e.pos),this.scene.add(t);let n=wc[e.id]||{};this.addBody(e.id,t,e.name,e.color,e.id===`lan-ga-r`?``:`small`,{focus:e.id===`lan-ga-r`?32e4:24e4,labelMax:45e5,labelMin:11e4,info:{...n,name:e.name,color:e.color},d:e.d})}let _=new g;_.position.copy(xc(300,9.5,33e4)),this.scene.add(_),this.addBody(`lan-zoa`,_,`Vùng bị che khuất`,`#a9b7d8`,`small`,{focus:7e5,labelMax:3e6,labelMin:15e4,info:{...wc[`lan-zoa`],name:`Vùng bị che khuất`,color:`#a9b7d8`}}),this.zoaLabel=this.bodies.get(`lan-zoa`).label;let v=new g;v.position.copy(this.lan.arrowTip),this.scene.add(v),this.addBody(`lan-motion`,v,`Ngân Hà trôi 627 km/s`,`#ffe08a`,`small`,{focus:26e4,labelMax:22e5,labelMin:18e4,info:{...wc[`lan-motion`],name:`Chuyển động của Nhóm Địa phương`,color:`#ffe08a`}});let y=kc({R:16e5,nodes:Math.round(420*n+80),points:Math.round(15e4*n),width:9e3,blob:7e3,seed:11,fixed:this.clusterNodes,hole:9e4});this.webMat=Dc({maxPx:5}),this.mats.push(this.webMat),this.web=Oc(y.pos,y.col,y.size,this.webMat),this.scene.add(this.web);let b=kc({R:44e6,nodes:Math.round(2600*n+300),points:Math.round(14e4*n),width:16e4,blob:16e4,seed:23,hole:17e5});this.deepMat=Dc({maxPx:3}),this.mats.push(this.deepMat),this.deep=Oc(b.pos,b.col,b.size,this.deepMat),this.scene.add(this.deep);let x=new g;this.scene.add(x),this.addBody(`web`,x,`Mạng vũ trụ`,`#9fb8ff`,`region`,{focus:34e5,labelMax:2e7,labelMin:12e5,info:wc.web,labelPos:new L(0,11e5,0)}),this.cmbMat=new J({uniforms:{uOpacity:{value:0},uOutside:{value:0}},transparent:!0,depthWrite:!1,side:2,vertexShader:pt+`
        varying vec3 vDir; varying vec3 vN; varying vec3 vW;
        void main(){
          vDir = normalize(position);
          vN = normalize(mat3(modelMatrix) * normal);
          vec4 w = modelMatrix * vec4(position, 1.0);
          vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        `+ht+`}`,fragmentShader:mt+ft+`
        uniform float uOpacity; uniform float uOutside;
        varying vec3 vDir; varying vec3 vN; varying vec3 vW;
        vec3 planck(float t){
          // bảng màu kiểu bản đồ Planck: xanh lạnh → vàng → đỏ nóng
          vec3 c1 = vec3(0.05, 0.12, 0.55), c2 = vec3(0.25, 0.75, 0.95), c3 = vec3(0.98, 0.92, 0.65), c4 = vec3(0.98, 0.45, 0.12), c5 = vec3(0.6, 0.05, 0.05);
          return t < 0.25 ? mix(c1, c2, t / 0.25) : t < 0.5 ? mix(c2, c3, (t - 0.25) / 0.25) : t < 0.75 ? mix(c3, c4, (t - 0.5) / 0.25) : mix(c4, c5, (t - 0.75) / 0.25);
        }
        void main(){
          vec3 d = normalize(vDir);
          float n = fbm(d * 6.0) * 0.55 + fbm(d * 19.0 + 3.1) * 0.3 + fbm(d * 48.0 + 7.7) * 0.15;
          vec3 col = planck(clamp(0.5 + n * 1.35, 0.0, 1.0));
          vec3 V = normalize(cameraPosition - vW);
          float rim = pow(1.0 - abs(dot(normalize(vN), V)), 2.0);
          float a = uOpacity * mix(0.9, 0.22 + 0.7 * rim, uOutside);
          gl_FragColor = vec4(col * 0.9, a);
        `+vt+`}`}),this.cmb=new K(new F(bc,96,48),this.cmbMat),this.cmb.position.copy(hc),this.cmb.renderOrder=-5,this.scene.add(this.cmb);let S=new g;S.position.copy(hc),this.scene.add(S),this.addBody(`observable`,S,`Vũ trụ quan sát được`,`#ffb0a0`,`region`,{focus:125e6,labelMax:1e9,labelMin:3e7,info:wc.observable,labelPos:new L(0,bc*1.04,0)}),this.hereLabel=Qt(`Bạn ở đây`,`#ffd36a`,()=>e(`mw`),`here`),this.hereLabel.position.copy(hc),this.scene.add(this.hereLabel),this.photos=new fc(this,`cosmos`),this.nebulaeReady=pn(()=>import(`./NebulaLayer-Cj21-2Ke.js`).then(e=>(this.nebulae=new e.NebulaLayer(this,e=>this.onPick(e),`cosmos`),this.nebulae.setVisible(!this.photos.hidden),this.nebulae.ready.then(()=>(this.onNebulae&&this.onNebulae(this.nebulae),this.nebulae)))),__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url),this.onPick=e;for(let t of this.bodies.values())t.label.element.addEventListener(`click`,()=>e(t.id))}sgPole(){return xc(47.37,6.32,1).sub(hc).normalize()}ly(e){return e>=1e6?`${(e/1e6).toLocaleString(`vi-VN`,{maximumFractionDigits:2})} tỷ năm ánh sáng`:e>=1e3?`${(e/1e3).toLocaleString(`vi-VN`,{maximumFractionDigits:1})} triệu năm ánh sáng`:`${Math.round(e*1e3).toLocaleString(`vi-VN`)} năm ánh sáng`}glowTex(){if(this._glow)return this._glow;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,0.9)`),n.addColorStop(.25,`rgba(255,255,255,0.25)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),this._glow=new Fe(e),this._glow}addBody(e,t,n,r,i,{focus:a,labelMax:o=1/0,labelMin:s=0,info:c,labelPos:l,d:u}){let d=Qt(n,r,null,i);l&&d.position.copy(l),t.add(d),t.name=e,this.bodies.set(e,{id:e,node:t,label:d,kind:`cosmos`,focus:a,labelMax:o,labelMin:s,info:c,d:u,radius:()=>a/4})}info(e){let t=this.bodies.get(e);return t?{color:`#c9c0ff`,...t.info,kind:`cosmos`,name:t.info.name||nn(t.label),type:t.info.type||``}:{}}listItems(e){let t=(e,t,n,r)=>({id:e,name:t,color:this.bodies.get(e).info.color||`#c9c0ff`,meta:n,sub:r}),n=(e,n,r)=>this.bodies.has(e)?t(e,n,r,!0):null;return[t(`mw`,e?`Ngân Hà (nhà)`:`Ngân Hà`,``),t(`lmc`,`Magellan Lớn`,`163 nghìn ly`,!0),n(`photo-lmc`,e?`Ảnh thật: giữa Magellan Lớn`:`Ảnh Roman: thanh sao LMC`,`ảnh thật`),n(`neb-tarantula`,e?`Tinh vân Tarantula (con nhện)`:`Tinh vân Tarantula`,`trong LMC`),t(`smc`,`Magellan Nhỏ`,`203 nghìn ly`,!0),t(`localgroup`,`Nhóm Địa phương`,`10 triệu ly`),t(`m31`,`Tiên Nữ M31`,`2,5 triệu ly`,!0),t(`m33`,`Tam Giác M33`,`2,7 triệu ly`,!0),t(`m81`,`Thiên hà Bode`,`11,8 triệu ly`),t(`cena`,`Centaurus A`,`12 triệu ly`),t(`m51`,`Xoáy Nước M51`,`23 triệu ly`),t(`m104`,`Mũ Rộng Vành`,`31 triệu ly`),t(`virgo`,`Cụm Xử Nữ`,`54 triệu ly`),n(`photo-fornax-a`,e?`Ảnh thật: thiên hà bóng ma`:`Ảnh Roman: Fornax A`,`65 triệu ly`),t(`laniakea`,`Laniakea`,`520 triệu ly`),t(`lan-virgo-sc`,`Siêu đám Xử Nữ`,`110 triệu ly`,!0),t(`lan-ga-r`,`Vùng Hút Lớn`,`≈ 220 triệu ly`,!0),t(`lan-hc`,`Trường Xà – Bán Nhân Mã`,`160 triệu ly`,!0),t(`lan-pi`,`Khổng Tước – Ấn Đệ An`,`210 triệu ly`,!0),t(`lan-pp`,`Anh Tiên – Song Ngư`,`240 triệu ly`,!0),t(`coma`,`Cụm Hậu Phát`,`321 triệu ly`,!0),t(`shapley`,`Siêu đám Shapley`,`650 triệu ly`,!0),n(`photo-abell-3128`,e?`Ảnh thật: thành phố thiên hà`:`Ảnh Roman: Abell 3128`,`800 triệu ly`),t(`web`,`Mạng vũ trụ`,`tỷ ly`),t(`observable`,e?`Rìa vũ trụ`:`Vũ trụ quan sát được`,`46,5 tỷ ly`)].filter(Boolean)}update(t,n,r){let i=r.position,a=i.length();for(let e of this.mats)e.uniforms.uScale.value=window.innerHeight,e.uniforms.uTime.value=n;this.webMat.uniforms.uOpacity.value=e.smoothstep(a,2e4,3e5)*(1-.6*e.smoothstep(a,8e6,4e7)),this.deepMat.uniforms.uOpacity.value=e.smoothstep(a,6e5,6e6),this.lan.update(n,r);let o=i.distanceTo(hc);this.cmbMat.uniforms.uOpacity.value=e.smoothstep(o,4e6,32e6)*.95,this.cmbMat.uniforms.uOutside.value=+(o>465e5);let s=new L;for(let t of this.bodies.values()){t.node.getWorldPosition(s);let n=i.distanceTo(s);t.label.visible=this.labelsOn&&n<t.labelMax&&n>t.labelMin&&(t.id!==`lan-zoa`||this.lan.show.zoa)&&!(this.photos&&this.photos.hidden&&t.id.startsWith(`photo-`))&&!(t.id.startsWith(`neb-`)&&this.nebulae&&!this.nebulae.root.visible);let a=t.node.userData.halo;if(a){let i=t.node.userData.haloMin,o=0;if(i){let t=2*n*Math.tan(r.fov*Math.PI/360)/window.innerHeight,s=i.px*t;a.scale.setScalar(Math.max(i.base,s)),o=e.clamp((s-i.base)/s,0,1)}a.material.opacity=Math.max(e.smoothstep(n,t.focus*1.5,t.focus*12)*.9,o*.75)}}this.hereLabel.visible=this.labelsOn&&a>2e5,this.photos.update(r,this.labelsOn),this.nebulae&&this.nebulae.update(r,this.labelsOn)}},jc=[{id:`bh21`,name:`Gaia BH21`,mass:10.24,massTxt:`≈ 10`,d:650,l:249.97,b:-70.8,pos:`exact`,release:`DR4 (2026)`,cons:`Thiên Lô (Fornax)`,top:!0,companion:`sao lùn trắng`,compKid:`một ngôi sao "già" nhỏ xíu, đã cháy hết, gọi là sao lùn trắng`,period:`172,8 ngày`,horizon:`≈ 60 km`,note:`Hố đen gần Trái Đất nhất được biết (công bố 2/12/2026). Sao bạn có lẽ đã bị hố đen "lột" mất lớp vỏ ngoài.`,kid:`Đây là hố đen gần mình nhất mà người ta biết: cách 650 năm ánh sáng. Nghe gần nhưng ánh sáng phải đi 650 năm mới tới, nên mình rất an toàn.`},{id:`bh1`,name:`Gaia BH1`,mass:9.62,massTxt:`9,6`,d:1560,l:22.63,b:18.05,pos:`exact`,release:`DR3 (2022)`,top:!0,cons:`Xà Phu (Ophiuchus)`,companion:`sao giống Mặt Trời`,compKid:`một ngôi sao giống hệt Mặt Trời`,period:`185,6 ngày`,horizon:`≈ 57 km`,note:`Hố đen ngủ đầu tiên được xác nhận (2022). Sao bạn quay quanh nó ở khoảng cách gần bằng Trái Đất quanh Mặt Trời.`,kid:`Hố đen ngủ đầu tiên người ta tìm ra. Một ngôi sao giống Mặt Trời quay quanh nó, như Trái Đất quay quanh Mặt Trời vậy.`},{id:`bh3`,name:`Gaia BH3`,mass:31,massTxt:`≈ 31 (trước đây ước 33)`,d:1926,l:51.67,b:-3.49,pos:`exact`,release:`tiền phát hành DR4 (2024)`,top:!0,cons:`Thiên Ưng (Aquila)`,companion:`sao khổng lồ già, rất ít kim loại`,compKid:`một ngôi sao rất già`,period:`11,6 năm`,horizon:`≈ 180 km`,note:`Hố đen gốc sao nặng nhất từng biết trong Ngân Hà cho tới khi có BH15. Sao bạn rất nghèo kim loại — gợi ý hố đen sinh ra từ sao thế hệ đầu.`,kid:`Hố đen này nặng bằng khoảng 31 Mặt Trời. Ngôi sao bạn của nó rất già, đi một vòng mất gần 12 năm.`},{id:`bh4`,name:`Gaia BH4`,mass:8.89,massTxt:`≈ 9`,d:2600,l:307.38,b:13,pos:`exact`,top:!0,release:`DR4 (2026)`,cons:`Bán Nhân Mã (Centaurus)`,companion:`sao giống Mặt Trời, chạy 320 km/s`,compKid:`một ngôi sao giống Mặt Trời chạy vòng rất nhanh`,period:`1,878 ngày (≈ 45 giờ)`,horizon:`≈ 53 km`,note:`Sao bạn quay sát hố đen, mỗi vòng chưa tới 2 ngày. Sau này khí của sao bạn có thể bị hút sang và hệ phát tia X ("hệ đôi tia X đang chờ").`,kid:`Ngôi sao bạn chạy vòng quanh hố đen này nhanh khủng khiếp: chưa tới 2 ngày đã xong một vòng!`},{id:`bh2`,name:`Gaia BH2`,mass:8.9,massTxt:`8,9`,d:3800,l:310.4,b:2.78,pos:`exact`,release:`DR3 (2023)`,top:!0,cons:`Bán Nhân Mã (Centaurus)`,companion:`sao khổng lồ đỏ`,compKid:`một ngôi sao khổng lồ đỏ`,period:`1 277 ngày (≈ 3,5 năm)`,horizon:`≈ 53 km`,note:`Hố đen ngủ thứ hai Gaia tìm ra; sao bạn là sao khổng lồ đỏ trên quỹ đạo rộng.`,kid:`Quanh hố đen này là một ngôi sao khổng lồ màu đỏ, đi một vòng mất hơn 3 năm.`},{id:`bh15`,name:`Gaia BH15`,mass:37.4,massTxt:`≈ 37`,d:9e3,l:11.93,b:2.31,pos:`exact`,top:!0,release:`DR4 (2026)`,cons:`Nhân Mã (Sagittarius)`,companion:`sao khổng lồ đỏ nghèo kim loại`,compKid:`một ngôi sao khổng lồ đỏ`,period:`2 621 ngày (≈ 7,2 năm)`,horizon:`≈ 221 km`,note:`Hố đen gốc sao nặng nhất được biết trong Ngân Hà (DR4, 2026).`,kid:`Đây là hố đen nặng nhất trong số hố đen sinh ra từ ngôi sao ở Ngân Hà: nặng bằng khoảng 37 Mặt Trời!`},{id:`bh5`,name:`Gaia BH5`,mass:12.84,massTxt:`12,8`,d:4630,l:154.49,b:12.83,pos:`exact`,release:`DR4 (2026)`,cons:`Lộc Báo (Camelopardalis)`,companion:`sao nhỏ hơn Mặt Trời ≈ 0,71 M☉`,compKid:`một ngôi sao nhỏ hơn Mặt Trời`,period:`1 174 ngày (≈ 3,2 năm)`,horizon:`≈ 76 km`,note:`Quỹ đạo rất dẹt (e ≈ 0,79): sao bạn lúc sát lúc xa hố đen. Thị sai 0,704 mili-giây cung → khoảng cách ≈ 4 630 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 13 Mặt Trời, nằm về phía chòm Lộc Báo.`},{id:`bh6`,name:`Gaia BH6`,mass:9.8,massTxt:`9,8`,d:2610,l:144.15,b:13.49,pos:`exact`,release:`DR4 (2026)`,cons:`Lộc Báo (Camelopardalis)`,companion:`sao lùn đỏ ≈ 0,45 M☉`,compKid:`một ngôi sao nhỏ màu đỏ`,period:`2 951 ngày (≈ 8,1 năm)`,horizon:`≈ 58 km`,note:`Một trong 23 hố đen mới của Gaia DR4. Thị sai 1,251 mili-giây cung → khoảng cách ≈ 2 610 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 10 Mặt Trời, nằm về phía chòm Lộc Báo.`},{id:`bh7`,name:`Gaia BH7`,mass:14.3,massTxt:`14,3`,d:6910,l:142.71,b:21.79,pos:`exact`,release:`DR4 (2026)`,cons:`Lộc Báo (Camelopardalis)`,companion:`sao cỡ Mặt Trời ≈ 1,11 M☉`,compKid:`một ngôi sao cỡ Mặt Trời`,period:`1 821 ngày (≈ 5 năm)`,horizon:`≈ 84 km`,note:`Một trong 23 hố đen mới của Gaia DR4. Thị sai 0,472 mili-giây cung → khoảng cách ≈ 6 910 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 14 Mặt Trời, nằm về phía chòm Lộc Báo.`},{id:`bh8`,name:`Gaia BH8`,mass:11.01,massTxt:`11`,d:4970,l:71.97,b:-9.73,pos:`exact`,release:`DR4 (2026)`,cons:`Hồ Ly (Vulpecula)`,companion:`sao nặng hơn Mặt Trời ≈ 1,31 M☉`,compKid:`một ngôi sao to hơn Mặt Trời`,period:`1 828 ngày (≈ 5 năm)`,horizon:`≈ 65 km`,note:`Một trong 23 hố đen mới của Gaia DR4. Thị sai 0,656 mili-giây cung → khoảng cách ≈ 4 970 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 11 Mặt Trời, nằm về phía chòm Hồ Ly.`},{id:`bh9`,name:`Gaia BH9`,mass:10.23,massTxt:`10,2`,d:8580,l:89.48,b:-6.25,pos:`exact`,release:`DR4 (2026)`,cons:`Thiên Nga (Cygnus)`,companion:`sao cỡ Mặt Trời ≈ 0,92 M☉`,compKid:`một ngôi sao cỡ Mặt Trời`,period:`1 333 ngày (≈ 3,7 năm)`,horizon:`≈ 60 km`,note:`Một trong 23 hố đen mới của Gaia DR4. Thị sai 0,38 mili-giây cung → khoảng cách ≈ 8 580 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 10 Mặt Trời, nằm về phía chòm Thiên Nga.`},{id:`bh10`,name:`Gaia BH10`,mass:8.88,massTxt:`8,9`,d:7430,l:70.98,b:4.62,pos:`exact`,release:`DR4 (2026)`,cons:`Thiên Nga (Cygnus)`,companion:`sao lùn đỏ ≈ 0,45 M☉`,compKid:`một ngôi sao nhỏ màu đỏ`,period:`1 820 ngày (≈ 5 năm)`,horizon:`≈ 52 km`,note:`Một trong 23 hố đen mới của Gaia DR4. Thị sai 0,439 mili-giây cung → khoảng cách ≈ 7 430 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 9 Mặt Trời, nằm về phía chòm Thiên Nga.`},{id:`bh11`,name:`Gaia BH11`,mass:7.87,massTxt:`7,9`,d:3720,l:77.73,b:7.84,pos:`exact`,release:`DR4 (2026)`,cons:`Thiên Nga (Cygnus)`,companion:`sao cỡ Mặt Trời ≈ 0,94 M☉`,compKid:`một ngôi sao cỡ Mặt Trời`,period:`164 ngày`,horizon:`≈ 46 km`,note:`Một trong 23 hố đen mới của Gaia DR4. Thị sai 0,876 mili-giây cung → khoảng cách ≈ 3 720 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 8 Mặt Trời, nằm về phía chòm Thiên Nga.`},{id:`bh12`,name:`Gaia BH12`,mass:9.4,massTxt:`9,4`,d:1790,l:236.2,b:-17.14,pos:`exact`,release:`DR4 (2026)`,cons:`Đại Khuyển (Canis Major)`,companion:`sao cỡ Mặt Trời ≈ 1,15 M☉`,compKid:`một ngôi sao cỡ Mặt Trời`,period:`1 790 ngày (≈ 4,9 năm)`,horizon:`≈ 56 km`,note:`Một trong 23 hố đen mới của Gaia DR4. Thị sai 1,818 mili-giây cung → khoảng cách ≈ 1 790 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 9 Mặt Trời, nằm về phía chòm Đại Khuyển.`},{id:`bh13`,name:`Gaia BH13`,mass:6.03,massTxt:`6`,d:7030,l:175.46,b:3.45,pos:`exact`,release:`DR4 (2026)`,cons:`Ngự Phu (Auriga)`,companion:`sao nặng hơn Mặt Trời ≈ 1,42 M☉`,compKid:`một ngôi sao to hơn Mặt Trời`,period:`1 147 ngày (≈ 3,1 năm)`,horizon:`≈ 36 km`,note:`Nhẹ nhất trong 26 hố đen Gaia (≈ 6 Mặt Trời) — gần ranh giới với sao neutron nặng. Thị sai 0,464 mili-giây cung → khoảng cách ≈ 7 030 năm ánh sáng.`,kid:`Hố đen này nhẹ nhất trong nhóm, chỉ nặng bằng khoảng 6 Mặt Trời.`},{id:`bh14`,name:`Gaia BH14`,mass:9.74,massTxt:`9,7`,d:5880,l:18.67,b:-2.98,pos:`exact`,release:`DR4 (2026)`,cons:`Thuẫn Bài (Scutum)`,companion:`sao nặng hơn Mặt Trời ≈ 2,03 M☉`,compKid:`một ngôi sao to hơn Mặt Trời`,period:`1 237 ngày (≈ 3,4 năm)`,horizon:`≈ 58 km`,note:`Một trong 23 hố đen mới của Gaia DR4. Thị sai 0,555 mili-giây cung → khoảng cách ≈ 5 880 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 10 Mặt Trời, nằm về phía chòm Thuẫn Bài.`},{id:`bh16`,name:`Gaia BH16`,mass:7.59,massTxt:`7,6`,d:2640,l:39.84,b:-13.7,pos:`exact`,release:`DR4 (2026)`,cons:`Thiên Ưng (Aquila)`,companion:`sao cỡ Mặt Trời ≈ 0,91 M☉`,compKid:`một ngôi sao cỡ Mặt Trời`,period:`925 ngày (≈ 2,5 năm)`,horizon:`≈ 45 km`,note:`Quỹ đạo dẹt nhất trong danh mục (e ≈ 0,90). Thị sai 1,235 mili-giây cung → khoảng cách ≈ 2 640 năm ánh sáng.`,kid:`Ngôi sao bạn chạy theo đường hình quả trứng rất dài: lúc sát hố đen, lúc ở thật xa.`},{id:`bh17`,name:`Gaia BH17`,mass:7.82,massTxt:`7,8`,d:2550,l:40.05,b:.74,pos:`exact`,release:`DR4 (2026)`,cons:`Thiên Ưng (Aquila)`,companion:`sao nặng hơn Mặt Trời ≈ 2,18 M☉`,compKid:`một ngôi sao to hơn Mặt Trời`,period:`21,6 ngày`,horizon:`≈ 46 km`,note:`Chu kỳ chỉ 21,6 ngày, quỹ đạo gần tròn — một trong những cặp khít nhất sau BH4. Thị sai 1,281 mili-giây cung → khoảng cách ≈ 2 550 năm ánh sáng.`,kid:`Ngôi sao bạn chạy hết một vòng chỉ trong 3 tuần!`},{id:`bh18`,name:`Gaia BH18`,mass:17.23,massTxt:`17,2`,d:3620,l:304.39,b:-36.13,pos:`exact`,release:`DR4 (2026)`,cons:`Thủy Xà (Hydrus)`,companion:`sao cỡ Mặt Trời ≈ 1,01 M☉`,compKid:`một ngôi sao cỡ Mặt Trời`,period:`1 902 ngày (≈ 5,2 năm)`,horizon:`≈ 102 km`,note:`Nặng ≈ 17 Mặt Trời — nặng thứ ba sau BH15 và BH3. Thị sai 0,901 mili-giây cung → khoảng cách ≈ 3 620 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 17 Mặt Trời.`},{id:`bh19`,name:`Gaia BH19`,mass:7.05,massTxt:`7`,d:3970,l:285.11,b:-33.08,pos:`exact`,release:`DR4 (2026)`,cons:`Sơn Án (Mensa)`,companion:`sao cỡ Mặt Trời ≈ 0,86 M☉`,compKid:`một ngôi sao cỡ Mặt Trời`,period:`622 ngày (≈ 1,7 năm)`,horizon:`≈ 42 km`,note:`Một trong 23 hố đen mới của Gaia DR4. Thị sai 0,821 mili-giây cung → khoảng cách ≈ 3 970 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 7 Mặt Trời, nằm về phía chòm Sơn Án.`},{id:`bh20`,name:`Gaia BH20`,mass:7.82,massTxt:`7,8`,d:3920,l:255.64,b:-29.14,pos:`exact`,release:`DR4 (2026)`,cons:`Hội Giá (Pictor)`,companion:`sao nhỏ hơn Mặt Trời ≈ 0,71 M☉`,compKid:`một ngôi sao nhỏ hơn Mặt Trời`,period:`586 ngày (≈ 1,6 năm)`,horizon:`≈ 46 km`,note:`Một trong 23 hố đen mới của Gaia DR4. Thị sai 0,832 mili-giây cung → khoảng cách ≈ 3 920 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 8 Mặt Trời, nằm về phía chòm Hội Giá.`},{id:`bh22`,name:`Gaia BH22`,mass:12.14,massTxt:`12,1`,d:3120,l:271.29,b:-12.34,pos:`exact`,release:`DR4 (2026)`,cons:`Thuyền Để (Carina)`,companion:`sao cỡ Mặt Trời ≈ 0,93 M☉`,compKid:`một ngôi sao cỡ Mặt Trời`,period:`104 ngày`,horizon:`≈ 72 km`,note:`Chu kỳ 104 ngày, quỹ đạo dẹt (e ≈ 0,71). Thị sai 1,044 mili-giây cung → khoảng cách ≈ 3 120 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 12 Mặt Trời, nằm về phía chòm Thuyền Để.`},{id:`bh23`,name:`Gaia BH23`,mass:7.49,massTxt:`7,5`,d:4470,l:293.02,b:12.35,pos:`exact`,release:`DR4 (2026)`,cons:`Bán Nhân Mã (Centaurus)`,companion:`sao nhỏ hơn Mặt Trời ≈ 0,83 M☉`,compKid:`một ngôi sao nhỏ hơn Mặt Trời`,period:`2 144 ngày (≈ 5,9 năm)`,horizon:`≈ 44 km`,note:`Một trong 23 hố đen mới của Gaia DR4. Thị sai 0,73 mili-giây cung → khoảng cách ≈ 4 470 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 7 Mặt Trời, nằm về phía chòm Bán Nhân Mã.`},{id:`bh24`,name:`Gaia BH24`,mass:9.16,massTxt:`9,2`,d:4910,l:243.66,b:-3.75,pos:`exact`,release:`DR4 (2026)`,cons:`Thuyền Vĩ (Puppis)`,companion:`sao cỡ Mặt Trời ≈ 0,86 M☉`,compKid:`một ngôi sao cỡ Mặt Trời`,period:`2 117 ngày (≈ 5,8 năm)`,horizon:`≈ 54 km`,note:`Một trong 23 hố đen mới của Gaia DR4. Thị sai 0,664 mili-giây cung → khoảng cách ≈ 4 910 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 9 Mặt Trời, nằm về phía chòm Thuyền Vĩ.`},{id:`bh25`,name:`Gaia BH25`,mass:7.37,massTxt:`7,4`,d:4730,l:301.78,b:-8.85,pos:`exact`,release:`DR4 (2026)`,cons:`Thương Dăng (Musca)`,companion:`sao cỡ Mặt Trời ≈ 0,92 M☉`,compKid:`một ngôi sao cỡ Mặt Trời`,period:`1 397 ngày (≈ 3,8 năm)`,horizon:`≈ 44 km`,note:`Một trong 23 hố đen mới của Gaia DR4. Thị sai 0,689 mili-giây cung → khoảng cách ≈ 4 730 năm ánh sáng.`,kid:`Hố đen này nặng bằng khoảng 7 Mặt Trời, nằm về phía chòm Thương Dăng.`},{id:`bh26`,name:`Gaia BH26`,top:!0,mass:8.13,massTxt:`8,1`,d:960,l:35.78,b:-25.12,pos:`exact`,release:`DR4 (2026)`,cons:`Ma Kết (Capricornus)`,companion:`sao nhỏ hơn Mặt Trời ≈ 0,83 M☉`,compKid:`một ngôi sao nhỏ hơn Mặt Trời`,period:`1 984 ngày (≈ 5,4 năm)`,horizon:`≈ 48 km`,note:`Gần thứ hai sau BH21: chưa tới 1 000 năm ánh sáng. Thị sai 3,387 mili-giây cung → khoảng cách ≈ 960 năm ánh sáng.`,kid:`Đây là hố đen gần mình thứ hai mà Gaia tìm ra.`}].sort((e,t)=>e.d-t.d),Mc={total:26,newDR4:23,candidates:111,candBinary:100,candLens:11,credit:`ESA/Gaia/DPAC — Gaia DR4 (2/12/2026)`},Nc={bh1:{P:185.59,e:.451,m2:.93,T:5850,known:!0},bh2:{P:1276.7,e:.518,m2:1.07,T:4600,known:!0},bh3:{P:4253,e:.729,m2:.76,T:5210,known:!0},bh4:{P:1.877802,e:.031,m2:1.12,T:5800,known:!0},bh15:{P:2620.7,e:.49,m2:.8,T:4500,known:!0},bh21:{P:172.78,e:.03,m2:.37,T:12e3,known:!0},bh5:{P:1174,e:.79,m2:.71,T:4800,known:!0},bh6:{P:2951,e:.49,m2:.45,T:3700,known:!0},bh7:{P:1821,e:.19,m2:1.11,T:6100,known:!0},bh8:{P:1828,e:.48,m2:1.31,T:6700,known:!0},bh9:{P:1333.3,e:.64,m2:.92,T:5500,known:!0},bh10:{P:1820,e:.15,m2:.45,T:3700,known:!0},bh11:{P:164.13,e:.66,m2:.94,T:5600,known:!0},bh12:{P:1790.3,e:.426,m2:1.15,T:6200,known:!0},bh13:{P:1147,e:.19,m2:1.42,T:7e3,known:!0},bh14:{P:1237,e:.21,m2:2.03,T:8500,known:!0},bh16:{P:925.48,e:.9,m2:.91,T:5500,known:!0},bh17:{P:21.6491217,e:.002,m2:2.18,T:8900,known:!0},bh18:{P:1902,e:.06,m2:1.01,T:5800,known:!0},bh19:{P:621.99,e:.04,m2:.86,T:5300,known:!0},bh20:{P:585.95,e:.43,m2:.71,T:4800,known:!0},bh22:{P:104.2,e:.71,m2:.93,T:5500,known:!0},bh23:{P:2144,e:.85,m2:.83,T:5200,known:!0},bh24:{P:2117,e:.76,m2:.86,T:5300,known:!0},bh25:{P:1397,e:.32,m2:.92,T:5500,known:!0},bh26:{P:1984.4,e:.34,m2:.83,T:5200,known:!0}};function Pc(e){let t=Nc[e.id];return t?Math.cbrt((e.mass+t.m2)*(t.P/365.25)**2):1}function Fc(e){let t=e.pos===`exact`?`chòm ${e.cons}`:e.pos===`cons`?`chòm ${e.cons} (vị trí gần đúng)`:`hướng minh họa (khoảng cách đúng)`;return{name:e.name,type:`Hố đen "ngủ" trong hệ đôi · Gaia ${e.release}`,color:`#7fd4ff`,stats:[[`Khối lượng`,`${e.massTxt} Mặt Trời`],[`Khoảng cách`,`≈ ${new Intl.NumberFormat(`vi-VN`).format(e.d)} năm ánh sáng`],[`Sao bạn`,e.companion],[`Chu kỳ quỹ đạo`,e.period],[`Đường kính chân trời sự kiện`,e.horizon],[`Vị trí`,t]],lead:`${e.note} Hố đen ngủ không phát sáng; Gaia phát hiện nhờ sao bạn chao qua chao lại. Toàn bộ: ${Mc.total} hố đen Gaia tìm thấy (${Mc.newDR4} mới trong DR4) và ${Mc.candidates} ứng viên. Nguồn: ${Mc.credit}. Kích thước vẽ được phóng đại rất nhiều.`,kidHello:e.kid,kidFacts:[`Bạn đồng hành của nó là ${e.compKid}.`,`Hố đen ngủ không phát sáng. Người ta biết nó ở đó vì ngôi sao bạn cứ bị kéo lắc lư, như bé đu dây với một người tàng hình.`]}}var Ic=1/299792.458,Lc=8,Rc=[[-.0548755604,-.8734370902,-.4838350155],[.4941094279,-.44482963,.7469822445],[-.867666149,-.1980763734,.4559837762]],zc=23.4392911*Math.PI/180;function Bc(e,t,n,r){let i=Rc[0][0]*e+Rc[1][0]*t+Rc[2][0]*n,a=Rc[0][1]*e+Rc[1][1]*t+Rc[2][1]*n,o=Rc[0][2]*e+Rc[1][2]*t+Rc[2][2]*n,s=Math.cos(zc),c=Math.sin(zc),l=i,u=a*s+o*c,d=-a*c+o*s;return r.set(l,d,-u)}var Vc=new L,Hc=new L,Uc=new L(0,1,0);function Wc(){if(Vc.lengthSq()===0){let e=xc(0,0,0);Vc.copy(e).negate().normalize(),Hc.crossVectors(Uc,Vc)}}function Gc(e,t,n,r){return Wc(),r.set(0,0,0).addScaledVector(Vc,e).addScaledVector(Hc,t).addScaledVector(Uc,n)}function Kc(t){let n=e.clamp((t+.2)/2.8,0,1);return[e.lerp(.62,1,Math.min(1,n*1.6)),e.lerp(.74,.62,n),e.lerp(1,.32,n)]}function qc({maxSize:e=6,attenuate:t=!0,sizeK:n=300}={}){return new J({uniforms:{uT:{value:0},uPx:{value:Math.min(window.devicePixelRatio,2)},uOpacity:{value:1},uMax:{value:e},uTrail:{value:0}},transparent:!0,depthWrite:!1,blending:2,vertexShader:pt+`
      attribute vec3 aVel; attribute float aSize;
      uniform float uT; uniform float uPx; uniform float uMax;
      varying vec3 vColor; varying float vFade;
      void main(){
        vColor = color;
        vec3 p = position + aVel * uT;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float s = aSize * uPx ${t?`* (${n.toFixed(1)} / max(-mv.z, 1e-3))`:``};
        vFade = clamp(s / 1.2, 0.15, 1.0);
        gl_PointSize = clamp(s, 1.0, uMax);
        gl_Position = projectionMatrix * mv;
      `+ht+`}`,fragmentShader:mt+`
      uniform float uOpacity;
      varying vec3 vColor; varying float vFade;
      void main(){
        vec2 d = gl_PointCoord - 0.5;
        float r2 = dot(d, d) * 4.0;
        if (r2 > 1.0) discard;
        float a = (exp(-r2 * 7.0) + exp(-r2 * 2.2) * 0.25) * vFade * uOpacity;
        gl_FragColor = vec4(vColor * a, a);
      `+vt+`}`,vertexColors:!0})}function Jc(t,{map:n,offset:r,keep:i,size:a,maxSize:o,attenuate:s,sizeK:c,velScale:l=1,max:u=1/0}){let d=Math.floor(t.length/Lc),f=[],p=[],m=[],h=[],g=new L,_=new L;for(let o=0;o<d&&f.length/3<u;o++){let s=o*Lc,c=t[s],u=t[s+1],d=t[s+2],v=t[s+7];if(!Number.isFinite(c)||!Number.isFinite(v)||i&&!i(c,u,d,v))continue;n(c,u,d,g),r&&g.add(r),n(t[s+3],t[s+4],t[s+5],_),f.push(g.x,g.y,g.z),p.push(_.x*Ic*l,_.y*Ic*l,_.z*Ic*l);let y=Kc(t[s+6]),b=e.clamp(1.25-(v-4)*.075,.25,1.3);m.push(y[0]*b,y[1]*b,y[2]*b),h.push(a(v))}let v=new q;v.setAttribute(`position`,new C(f,3)),v.setAttribute(`aVel`,new C(p,3)),v.setAttribute(`color`,new C(m,3)),v.setAttribute(`aSize`,new C(h,1));let y=new fe(v,qc({maxSize:o,attenuate:s,sizeK:c}));return y.frustumCulled=!1,{points:y,count:f.length/3}}function Yc(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);[[0,`rgba(0,0,0,0)`],[.32,`rgba(0,0,0,0)`],[.42,`rgba(150,225,255,0.95)`],[.52,`rgba(90,170,255,0.35)`],[.75,`rgba(60,120,255,0.08)`],[1,`rgba(0,0,0,0)`]].forEach(([e,t])=>n.addColorStop(e,t)),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new Fe(e);return r.colorSpace=Te,r}var Xc=class{constructor(e,t,n=`high`){this.mw=e,this.maxNear=n===`low`?5e4:n===`medium`?1e5:16e4,this.root=new g,this.root.name=`gaia`,e.group.add(this.root),this.sunPos=e.sun.position.clone(),this.showBH=!0,this.markers=[];let r=Yc();for(let n of jc){let i=`gaia-`+n.id,a=new g;a.name=i,a.position.copy(xc(n.l,n.b,n.d/1e3)).multiplyScalar(1e3),a.position.y+=this.sunPos.y;let o=new ot(new ee({map:r,transparent:!0,blending:2,depthWrite:!1,depthTest:!1,opacity:n.pos===`illus`?.7:1}));o.userData.gaiaId=i,a.add(o);let s=Qt(n.name+(n.pos===`illus`?` *`:``),`#7fd4ff`,()=>t(i),`star`);s.position.set(0,0,0),a.add(s),this.root.add(a),e.bodies.set(i,{id:i,node:a,kind:`gaiabh`,radius:()=>20,data:n}),this.markers.push({id:i,node:a,spr:o,lbl:s,b:n})}let i=[];for(let e of this.markers)i.push(this.sunPos.x,this.sunPos.y,this.sunPos.z,e.node.position.x,e.node.position.y,e.node.position.z);let a=new q;a.setAttribute(`position`,new C(i,3)),this.lines=new f(a,new m({color:3833776,transparent:!0,opacity:.35,depthWrite:!1})),this.lines.frustumCulled=!1,this.root.add(this.lines),this.data={near:null,cepheids:null,ob:null},this.show={near:!0,cepheids:!0,ob:!0},this.quality=n,this.assets=null,this.closeup=null,this._closeP=null,this._lastT=performance.now()}attach(t){let n=this.sunPos,r=(e,t,r)=>{if(!t||this.data[e])return;let i=Jc(t,{map:Gc,offset:n,...r});i.points.name=`gaia-`+e,i.points.visible=this.show[e],this.root.add(i.points),this.data[e]=i};return r(`near`,t.near,{size:t=>e.clamp(8-t*.45,1.8,6),maxSize:2.6,sizeK:600,max:this.maxNear}),r(`ob`,t.ob,{size:()=>9,maxSize:4,sizeK:1800}),r(`cepheids`,t.cepheids,{size:()=>16,maxSize:6,sizeK:3e3}),this.data.cepheids&&(this.data.cepheids.points.material.uniforms.uOpacity.value=1.4),Object.fromEntries(Object.entries(this.data).map(([e,t])=>[e,t?t.count:0]))}setShow(e,t){e===`bh`?this.showBH=t:(this.show[e]=t,this.data[e]&&(this.data[e].points.visible=t))}pickables(){return this.showBH?this.markers.map(e=>e.spr):[]}nearAny(e){let t=this.sel?this.sel():null;return t&&this.ctl&&this.markers.some(e=>e.id===t)?e.position.distanceTo(this.ctl.target)<140:this.markers.some(t=>e.position.distanceTo(t.node.getWorldPosition(Zc))<140)}update(t,n){let r=performance.now(),i=Math.min(.1,(r-this._lastT)/1e3);this._lastT=r,this.closeup?this.closeup.update(t,i,n,this.assets):!this._closeP&&this.showBH&&this.nearAny(t)&&(this._closeP=pn(()=>import(`./GaiaBHCloseup-C19A2Gqx.js`).then(e=>this.closeup=new e.GaiaBHCloseup(this),()=>this._closeP=null),__vite__mapDeps([9,1,3,2,4,5,6,7,10]),import.meta.url));let a=t.position.distanceTo(this.mw.sun.getWorldPosition(Zc)),o=a<6e4;this.lines.visible=this.showBH&&o;for(let r of this.markers){r.node.visible=this.showBH&&o;let i=t.position.distanceTo(r.node.getWorldPosition(Zc)),s=e.clamp(i*.03,12,900);r.spr.scale.set(s,s,1),r.spr.visible=!(this.closeup&&this.closeup.group.visible&&this.closeup.cur===r),r.lbl.visible=n&&this.showBH&&a<26e3&&(r.b.top||i<2500||this.sel?.()===r.id)}}},Zc=new L,Qc=class{constructor(e){this.near=e,this.points=null,this.t=0,this.target=0,this.count=0}attach(t){if(!t||this.points)return this.count;let n=Jc(t,{map:Bc,keep:(e,t,n)=>e*e+t*t+n*n<12544,size:t=>e.clamp(15-t*.9,3,12),maxSize:7,sizeK:30});return this.points=n.points,this.points.name=`gaia-near`,this.near.scene.add(this.points),this.count=n.count,this.count}driftTo(e){this.target=e}update(e){if(this.points&&this.t!==this.target){let t=Math.sign(this.target-this.t)*Math.max(Math.abs(this.target-this.t)*Math.min(1,e*1.6),40*e*60);this.t=Math.abs(this.target-this.t)<=Math.abs(t)?this.target:this.t+t,this.points.material.uniforms.uT.value=this.t}}},$c=class{constructor(e,{toLocal:t=Bc,radius:n=0,additive:r=!1,opacity:i=.9}={}){let a=[new L,new L,new L];t(1,0,0,a[0]),t(0,1,0,a[1]),t(0,0,1,a[2]);let o=new B().set(a[0].x,a[0].y,a[0].z,a[1].x,a[1].y,a[1].z,a[2].x,a[2].y,a[2].z);e.colorSpace=Te,e.wrapS=Ie,e.generateMipmaps=!1,e.minFilter=b,this.mat=new J({uniforms:{uTex:{value:e},uM:{value:o},uOpacity:{value:i}},side:1,depthWrite:!1,transparent:!0,blending:r?2:1,vertexShader:pt+`
        varying vec3 vDir;
        void main(){
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        `+ht+`}`,fragmentShader:mt+`
        uniform sampler2D uTex; uniform mat3 uM; uniform float uOpacity;
        varying vec3 vDir;
        void main(){
          vec3 g = normalize(uM * normalize(vDir));
          float l = atan(g.y, g.x);                 // −π…π, l = 0 hướng tâm Ngân Hà
          float b = asin(clamp(g.z, -1.0, 1.0));
          vec2 uv = vec2(fract(0.5 - l / 6.28318530718), 0.5 + b / 3.14159265359);
          vec3 c = texture2D(uTex, uv).rgb;
          c = pow(c, vec3(1.2)) * 0.85;              // giữ nền tối, dải sao không chói sau ACES
          gl_FragColor = ${r?`vec4(c * uOpacity, 1.0)`:`vec4(c, uOpacity)`};
        `+vt+`}`}),this.mesh=new K(new F(1,64,32),this.mat),this.mesh.name=`gaia-sky`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,n?this.mesh.scale.setScalar(n):this.mesh.onBeforeRender=(e,t,n)=>{this.mesh.position.copy(n.position),this.mesh.scale.setScalar(n.far*.5),this.mesh.updateMatrixWorld()}}static dirToGal(e,t,n){let r=[new L,new L,new L];Bc(1,0,0,r[0]),Bc(0,1,0,r[1]),Bc(0,0,1,r[2]);let i=new L(e,t,n).normalize(),a=[r[0].dot(i),r[1].dot(i),r[2].dot(i)];return[(Math.atan2(a[1],a[0])*180/Math.PI+360)%360,Math.asin(a[2])*180/Math.PI]}},el=class{constructor(e,t){this.scene=new rt,this.scene.background=e.sky(),this.scene.backgroundIntensity=.45,this.stars=en(9e3),this.scene.add(this.stars),this.onPick=t,this.bodies=new Map,this.labelsOn=!0;let n=[{id:`sun`,name:`Mặt Trời`,dist:0,temp:5772,lum:1,spec:`G2V`,note:`Ngôi sao của chúng ta. Từ đây, Hệ Mặt Trời chỉ còn là một chấm sáng.`},...cn],r=n.length,i=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r),s=new Float32Array(r),c=[],l=new L;n.forEach((e,n)=>{if(e.dist>0){let t=zt(e.ra,e.dec);Ct(t,l).multiplyScalar(e.dist)}else l.set(0,0,0);i.set([l.x,l.y,l.z],n*3);let[r,u,d]=sn(e.temp);a.set([r,u,d],n*3),o[n]=26+Math.log10(e.lum+1e-4)*9+(e.id===`sun`?6:0),o[n]=Math.max(16,o[n]),s[n]=n;let f=new xe;f.position.copy(l),f.name=e.id,this.scene.add(f);let p=Qt(e.name,`rgb(${r*255|0},${u*255|0},${d*255|0})`,()=>t(e.id),e.id===`sun`?`sun`:`star`);p.position.set(0,0,0),f.add(p),this.bodies.set(e.id,{id:e.id,data:e,node:f,kind:`star`,index:n,label:p,radius:()=>.05}),e.dist>0&&c.push(l.x,l.y,l.z,l.x,0,l.z)});let u=new q;u.setAttribute(`position`,new Be(i,3)),u.setAttribute(`color`,new Be(a,3)),u.setAttribute(`aSize`,new Be(o,1)),u.setAttribute(`aIndex`,new Be(s,1)),this.starMat=on(),this.points=new fe(u,this.starMat),this.points.frustumCulled=!1,this.scene.add(this.points);let d=new q;d.setAttribute(`position`,new C(c,3)),this.drops=new f(d,new m({color:`#7fa6ff`,transparent:!0,opacity:.28,depthWrite:!1})),this.scene.add(this.drops),this.grid=new g;for(let e of[5,10,15,20,30,40]){let t=Jt(e,`#6f8fd8`,e%10==0?.32:.18);this.grid.add(t);let n=Qt(`${e} năm ánh sáng`,`#6f8fd8`,null,`ruler`);n.position.set(e,0,0),this.grid.add(n)}let p=[];for(let e=0;e<12;e++){let t=e/12*Math.PI*2;p.push(Math.cos(t)*2,0,Math.sin(t)*2,Math.cos(t)*40,0,Math.sin(t)*40)}let h=new q;h.setAttribute(`position`,new C(p,3)),this.grid.add(new f(h,new m({color:`#6f8fd8`,transparent:!0,opacity:.1,depthWrite:!1}))),this.scene.add(this.grid);let _=7e3,v=new Float32Array(_*3),y=new Float32Array(_*3),b=new Float32Array(_),x=new Float32Array(_);for(let e=0;e<_;e++){let t=Math.random()*2-1,n=Math.random()*Math.PI*2,r=Math.sqrt(1-t*t),i=.03+Math.random()**.6*1.55;v.set([r*Math.cos(n)*i,t*i*.9,r*Math.sin(n)*i],e*3),y.set([.45,.65,1],e*3),b[e]=.05+Math.random()*.05,x[e]=Math.random()}let S=new q;S.setAttribute(`position`,new Be(v,3)),S.setAttribute(`color`,new Be(y,3)),S.setAttribute(`aSize`,new Be(b,1)),S.setAttribute(`aSeed`,new Be(x,1)),this.oort=new fe(S,tn({maxSize:4,twinkle:0,opacity:.55})),this.oort.frustumCulled=!1,this.scene.add(this.oort);let w=Qt(`Đám mây Oort`,`#9cc4ff`,()=>t(`oort`),`region`);w.position.set(0,1.4,0),this.oortLabel=w,this.scene.add(w),this.oortNode=new g,this.scene.add(this.oortNode),this.bodies.set(`oort`,{id:`oort`,node:this.oortNode,label:w,kind:`region`,index:-1}),this.gaia=new Qc(this),this._lastT=0}highlight(e){let t=this.bodies.get(e);this.starMat.uniforms.uHi.value=t?t.index:-1}update(t,n){let r=Math.min(.1,Math.max(0,t-this._lastT));this._lastT=t,this.gaia.update(r);let i=this.gaia.points&&Math.abs(this.gaia.t)>500;this.points.visible=!i,this.drops.visible=!i,this.starMat.uniforms.uTime.value=t,this.stars.position.copy(n.position),this.stars.material.uniforms.uTime.value=t;let a=n.position.length();this.oortLabel.visible=this.labelsOn&&a<12,this.oort.material.uniforms.uOpacity.value=e.clamp(1.2-a/25,.05,.6);for(let e of this.bodies.values())e.kind!==`region`&&(e.label.visible=this.labelsOn&&!i);this.grid.children.forEach(e=>{e.isCSS2DObject&&(e.visible=this.labelsOn)})}},tl=Math.PI*2,nl=Math.random,rl=()=>Math.sqrt(-2*Math.log(nl()+1e-9))*Math.cos(tl*nl());function il(e,t=256){let n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`),i=r.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.forEach(([e,t])=>i.addColorStop(e,t)),r.fillStyle=i,r.fillRect(0,0,t,t);let a=new Fe(n);return a.colorSpace=Te,a}var al=class{constructor(e,t=`high`){this.scene=new rt,this.scene.background=new V(`#010106`),this.bg=en(6e3),this.bg.material.uniforms.uOpacity.value=.55,this.scene.add(this.bg),this.group=new g,this.scene.add(this.group),this.bodies=new Map,this.labelsOn=!0,this.myr=0;let n=t===`low`?.45:t===`medium`?.7:1,r=Math.tan(Math.PI/180*12.5),i=11e3,a=26700,o=Math.PI*.62;this.sunAng=o;let s=o-Math.log(32e3/i)/r,c=o-Math.log(21500/i)/r,l=[{th0:s,w:1,name:`Nhánh Perseus`},{th0:s+Math.PI,w:1,name:`Nhánh Scutum–Centaurus`},{th0:c,w:.6,name:`Nhánh Sagittarius`},{th0:c+Math.PI,w:.6,name:`Nhánh Norma`}],u=Math.log(56e3/i)/r,d=(e,t,n=1)=>{let a=e.th0+t*u,o=i*Math.exp(r*(a-e.th0)),s=(500+o*.03)*n,c=rl()*s,l=rl()*s*.6/o;return{r:o+c,th:a+l,base:o}},f={pos:[],col:[],size:[],seed:[]},p=(e,t,n,r,i,a)=>{f.pos.push(e,t,n),f.col.push(r[0]*i,r[1]*i,r[2]*i),f.size.push(a),f.seed.push(nl())},m=(e,t,n,r,i,a)=>p(Math.cos(t)*e,n,Math.sin(t)*e,r,i,a),h=Math.floor(95e3*n);for(let e=0;e<h;e++){let t=nl()<.62?l[e%2]:l[2+e%2],n=nl()**.85,r=d(t,n),i=nl()<.6,a=i?7e3+nl()*18e3:4500+nl()*3e3,o=sn(a),s=i?[o[0]*.72,o[1]*.86,o[2]*1.15]:o;m(r.r,r.th,rl()*(140+r.r*.004),s,(i?.8:.45)*t.w*(1.15-n*.5),1.6+nl()*2.2)}for(let e=0;e<6e3*n;e++){let e=nl()*2-1,t=o+e*.42;m(a+e*3800+rl()*550,t+rl()*.01,rl()*160,sn(6e3+nl()*12e3),.55,1.4+nl()*1.6)}for(let e=0;e<6e4*n;e++){let e=Math.min(62e3,-8500*(Math.log(nl()+1e-9)+Math.log(nl()+1e-9)));e<1500||m(e,nl()*tl,rl()*(220+e*.006),sn(3800+nl()*2800),.3,1.3+nl()*1.4)}let _=s;this.barAng=_;for(let e=0;e<26e3*n;e++){let e=rl()*5200,t=rl()*1500,n=rl()*900;Math.abs(e)>12500||p(Math.cos(_)*e-Math.sin(_)*t,n,Math.sin(_)*e+Math.cos(_)*t,sn(3600+nl()*1800),.6,1.6+nl()*1.8)}for(let e=0;e<24e3*n;e++){let e=rl()*2600,t=rl()*2600,n=rl()*1700;e*e+n*n+t*t<67600||p(e,n,t,sn(3400+nl()*2e3),.75,1.8+nl()*2.2)}for(let e=0;e<2600*n;e++){let t=l[e%4],n=d(t,nl()**.8,.6),r=nl()<.7;m(n.r,n.th,rl()*120,r?[1,.32,.55]:[.55,.75,1],r?1.3:1.6,r?4+nl()*5:2.5+nl()*2.5)}this.stars=this.makePoints(f,tn({sizeScale:110,maxSize:4.5,twinkle:.06})),this.group.add(this.stars);let v={pos:[],col:[],size:[],seed:[]};for(let e=0;e<9e3*n;e++){let t=l[e%4],n=nl()**.85,r=d(t,n,.9),i=1-n;v.pos.push(Math.cos(r.th)*r.r,rl()*200,Math.sin(r.th)*r.r);let a=.032*t.w;v.col.push((.45+.35*i)*a,(.55+.2*i)*a,1*a),v.size.push(30+nl()*50),v.seed.push(0)}this.haze=this.makePoints(v,tn({sizeScale:110,maxSize:120,twinkle:0,soft:4,fadeBig:1})),this.group.add(this.haze);let y={pos:[],col:[],size:[],seed:[]};for(let e=0;e<26e3*n;e++){let t=l[e%4],n=d(t,nl()**.9,.55),r=n.r-(650+n.base*.02),i=.03+nl()*.03;y.pos.push(Math.cos(n.th)*r,rl()*90,Math.sin(n.th)*r),y.col.push(i*1.2,i*.85,i*.6),y.size.push(5+nl()*9),y.seed.push(0)}for(let e=0;e<6e3*n;e++){let e=3e3+nl()*6e3,t=nl()*tl;y.pos.push(Math.cos(t)*e,rl()*70,Math.sin(t)*e),y.col.push(.05,.035,.025),y.size.push(6+nl()*8),y.seed.push(0)}let b=$t();b.uniforms.uScale.value=110,this.dust=this.makePoints(y,b),this.dust.renderOrder=2,this.group.add(this.dust);let x=il([[0,`rgba(255,214,160,0.55)`],[.12,`rgba(255,190,130,0.28)`],[.35,`rgba(140,160,255,0.08)`],[1,`rgba(0,0,0,0)`]]),S=this.disk=new K(new Oe(13e4,13e4),new Xe({map:x,transparent:!0,blending:2,depthWrite:!1,side:2}));S.rotation.x=-Math.PI/2,this.group.add(S);let C=il([[0,`rgba(255,240,215,1)`],[.2,`rgba(255,200,140,0.45)`],[.5,`rgba(255,150,80,0.1)`],[1,`rgba(0,0,0,0)`]]);this.core=new ot(new ee({map:C,transparent:!0,blending:2,depthWrite:!1,opacity:.85})),this.core.scale.set(16e3,16e3,1),this.group.add(this.core),this.hole=new g,this.hole.name=`sgra`,this.holeR=40,this.hole.add(new K(new F(40,48,24),new Xe({color:`#000`}))),this.accretion=new K(new be(60,260,192,8),rn()),this.accretion.material.uniforms.uIn.value=60,this.accretion.material.uniforms.uOut.value=260,this.accretion.rotation.x=-Math.PI/2+.25,this.hole.add(this.accretion),this.photon=new K(new Oe(400,400),Zt()),this.photon.renderOrder=6,this.hole.add(this.photon),this.holeLabel=Qt(`Sagittarius A*`,`#ffb070`,()=>e(`sgra`),`star`),this.holeLabel.position.set(0,180,0),this.hole.add(this.holeLabel),this.group.add(this.hole),this.bodies.set(`sgra`,{id:`sgra`,node:this.hole,kind:`hole`,radius:()=>80}),this.sun=new g,this.sun.name=`sunG`,this.sun.position.set(Math.cos(o)*a,55,Math.sin(o)*a);let w=il([[0,`rgba(255,255,240,1)`],[.15,`rgba(255,220,140,0.9)`],[.4,`rgba(255,180,80,0.25)`],[1,`rgba(0,0,0,0)`]],128);this.sunSprite=new ot(new ee({map:w,transparent:!0,blending:2,depthWrite:!1,depthTest:!1})),this.sunSprite.scale.set(260,260,1),this.sun.add(this.sunSprite);let T=il([[0,`rgba(0,0,0,0)`],[.82,`rgba(0,0,0,0)`],[.88,`rgba(120,200,255,0.9)`],[.94,`rgba(0,0,0,0)`],[1,`rgba(0,0,0,0)`]],256);this.sunRing=new ot(new ee({map:T,transparent:!0,blending:2,depthWrite:!1,depthTest:!1})),this.sun.add(this.sunRing),this.sunLabel=Qt(`Bạn đang ở đây`,`#ffd36a`,()=>e(`sunG`),`here`),this.sunLabel.position.set(0,120,0),this.sun.add(this.sunLabel),this.group.add(this.sun),this.bodies.set(`sunG`,{id:`sunG`,node:this.sun,kind:`here`,radius:()=>30}),this.armLabels=l.map((e,t)=>{let n=t<2?.62:.5,a=e.th0+n*u,o=i*Math.exp(r*(a-e.th0)),s=Qt(e.name,`#9fb8ff`,null,`ruler`);return s.position.set(Math.cos(a)*o,0,Math.sin(a)*o),this.group.add(s),s});let E=Qt(`Nhánh Lạp Hộ (Orion)`,`#9fb8ff`,null,`ruler`);E.position.set(Math.cos(o+.3)*29300,0,Math.sin(o+.3)*29300),this.group.add(E),this.armLabels.push(E);let D=il([[0,`rgba(255,240,220,0.9)`],[.15,`rgba(230,215,255,0.35)`],[.5,`rgba(150,160,255,0.08)`],[1,`rgba(0,0,0,0)`]],128),O=new ot(new ee({map:D,transparent:!0,blending:2,depthWrite:!1,opacity:.8}));O.position.copy(xc(121.17,-21.57,2540)).multiplyScalar(1e3),O.scale.set(22e4,8e4,1),O.material.rotation=.6,this.scene.add(O),this.andLabel=Qt(`Thiên hà Andromeda`,`#c9c0ff`,null,`ruler`),O.add(this.andLabel),this.gaia=new Xc(this,e,t),this.photos=new fc(this,`galaxy`,e),this.nebulaeReady=pn(()=>import(`./NebulaLayer-Cj21-2Ke.js`).then(t=>(this.nebulae=new t.NebulaLayer(this,e),this.nebulae.setVisible(!this.nebHidden),this.onNebulae&&this.onNebulae(this.nebulae),this.nebulae.ready)),__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url)}makePoints(e,t){let n=new q;n.setAttribute(`position`,new C(e.pos,3)),n.setAttribute(`color`,new C(e.col,3)),n.setAttribute(`aSize`,new C(e.size,1)),n.setAttribute(`aSeed`,new C(e.seed,1));let r=new fe(n,t);return r.frustumCulled=!1,r}update(t,n,r,i){r&&(this.myr+=t*2,this.group.rotation.y=this.myr*.0287),this.stars.material.uniforms.uTime.value=n,this.accretion.material.uniforms.uTime.value=n,this.photon.quaternion.copy(i.quaternion),this.bg.position.copy(i.position),this.bg.material.uniforms.uTime.value=n;let a=1+.25*Math.sin(n*2.5),o=i.position.distanceTo(this.sun.getWorldPosition(new L)),s=e.clamp(o*.035,60,2200);this.sunSprite.scale.set(s,s,1),this.sunRing.scale.set(s*2.6*a,s*2.6*a,1);let c=this.labelsOn;this.sunLabel.visible=c,this.holeLabel.visible=c,this.andLabel.visible=c,this.gaia.update(i,c),this.photos.update(i,c),this.nebulae&&this.nebulae.update(i,c);let l=i.position.length();this.armLabels.forEach(e=>e.visible=c&&l>25e3),this.core.material.opacity=e.clamp((l-2500)/3e4,0,.85),this.disk.material.opacity=e.smoothstep(l,3e3,4e4)}},ol=e=>e*e*e*(e*(6*e-15)+10),sl=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,cl=class{constructor(e){this.camera=e.camera,this.controls=e.controls,this.focus=null,this.fly=null,this.last=new L,this.tmp=new L,this.tmp2=new L,this.q=new ut}worldPos(e,t){return e?(e.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(e.matrixWorld)):t.set(0,0,0)}snap(e,t,n=new L(.3,.45,1)){this.fly=null,this.focus=e;let r=this.worldPos(e,this.tmp);this.controls.target.copy(r),this.camera.position.copy(r).addScaledVector(n.clone().normalize(),t),this.last.copy(r),this.controls.enabled=!0}flyTo(t,n,{dir:r=null,duration:i,onArrive:a=null}={}){let o=this.controls.target.clone(),s=this.camera.position.clone().clone().sub(o),c=Math.max(s.length(),1e-6),l;r?l=r.clone().normalize():(l=s.clone().normalize(),l.y=Math.max(l.y,.18),l.normalize()),this.focus=t;let u=this.worldPos(t,new L).distanceTo(o),d=s.clone().normalize().angleTo(l);if(i==null){let t=Math.abs(Math.log(Math.max(n,1e-9)/c)),r=Math.log(1+u/Math.max(c,n));i=e.clamp(1.25+.3*t+.45*r+.5*d,1.3,4.2)}sl&&(i=.05),this.fly={t:0,duration:i,arc:u>2.5*Math.max(c,n)?u*.42:0,startTarget:o,startDir:s.normalize(),endDir:l,rot:new ut().setFromUnitVectors(s.clone().normalize(),l),d0:c,d1:n,onArrive:a},this.controls.enabled=!1}update(e){let t=this.worldPos(this.focus,this.tmp);if(this.fly){let n=this.fly;n.t=Math.min(1,n.t+e/n.duration);let r=ol(n.t),i=this.tmp2.copy(n.startTarget).lerp(t,r),a=n.startDir.clone().applyQuaternion(this.q.identity().slerp(n.rot,r)).normalize(),o=Math.exp(Math.log(n.d0)*(1-r)+Math.log(n.d1)*r);n.arc&&(o=Math.hypot(o,n.arc*Math.sin(Math.PI*r))),this.controls.target.copy(i),this.camera.position.copy(i).addScaledVector(a,o),n.t>=1&&(this.fly=null,this.controls.enabled=!0,n.onArrive&&n.onArrive())}else this.focus&&(this.camera.position.add(this.tmp2.copy(t).sub(this.last)),this.controls.target.copy(t));this.last.copy(t)}distance(){return this.camera.position.distanceTo(this.controls.target)}},ll=class{constructor(e){this.canvas=e,this.ctx=e.getContext(`2d`),this.active=!1,this.streaks=Array.from({length:180},()=>this.spawn()),this.shot=document.createElement(`canvas`),this.shotCtx=this.shot.getContext(`2d`),this.hasShot=!1,this.grabFrame=null,window.addEventListener(`resize`,()=>this.resize()),this.resize()}spawn(){return{a:Math.random()*Math.PI*2,r:Math.random()*.25,v:.4+Math.random()*1.2,w:.5+Math.random()*1.4}}resize(){let e=Math.min(window.devicePixelRatio,1.5);this.canvas.width=Math.round(window.innerWidth*e),this.canvas.height=Math.round(window.innerHeight*e)}capture(){if(this.hasShot=!1,this.grabFrame)try{let e=this.grabFrame();if(!e||!e.width)return;let t=Math.min(1,this.canvas.width/e.width);this.shot.width=Math.max(2,Math.round(e.width*t)),this.shot.height=Math.max(2,Math.round(e.height*t)),this.shotCtx.drawImage(e,0,0,this.shot.width,this.shot.height),this.hasShot=!0}catch{this.hasShot=!1}}run(e,{duration:t=1.15,reverse:n=!1,prepare:r=null}={}){if(this.active){let t=()=>e();return r?Promise.resolve(r()).then(t,t):(t(),Promise.resolve())}let i=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=i?0:.3;i&&(t=.35),this.active=!0,document.body.classList.add(`warping`),this.canvas.classList.add(`on`);let o=!r;return r&&requestAnimationFrame(()=>{let e=()=>o=!0;try{Promise.resolve(r()).then(e,e)}catch{e()}}),new Promise(r=>{let s=performance.now(),c=!1,l=s,u=0,d=f=>{let p=Math.min(1,Math.max(0,(f-s)/1e3/t));!c&&!o&&p>=a&&(u||(u=f),f-u<5e3&&(s=f-a*t*1e3,p=a)),this.phase=Math.max(0,(f-l)/1e3/t);let m=u&&f-u>=5e3;if(!c&&p>=a&&(o||m)){c=!0,this.capture();let t=performance.now();e(),s+=performance.now()-t,document.body.classList.remove(`warping`)}this.draw(p,n,a,i,c),p<1?requestAnimationFrame(d):(this.active=!1,this.hasShot=!1,this.canvas.classList.remove(`on`),this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),r())};requestAnimationFrame(d)})}draw(e,t,n,r,i){let{ctx:a,canvas:o}=this,s=o.width,c=o.height,l=s/2,u=c/2,d=Math.hypot(s,c)/2;a.clearRect(0,0,s,c);let f=i?Math.min(1,(e-n)/Math.max(.001,1-n)):0,p=f*f*(3-2*f);if(i&&this.hasShot&&f<1){let e=r?1:t?1-.42*p:1+.9*p*p;a.globalAlpha=(1-p)**1.4,a.drawImage(this.shot,l-s*e/2,u-c*e/2,s*e,c*e),a.globalAlpha=1}if(r)return;let m=Math.sin(Math.min(1,e/Math.max(n*2.6,.001))*Math.PI)**1.2*(i&&!this.hasShot?1:.75);a.fillStyle=`rgba(2,4,12,${(this.hasShot||!i?.3:.9)*m})`,a.fillRect(0,0,s,c),a.lineCap=`round`;let h=Math.min(window.devicePixelRatio,1.5);for(let n of this.streaks){let r=this.phase??e,i=t?1-r%1:r,o=(n.r+i*n.v*1.5)%1.9*d,s=m*n.v*d*.3,c=Math.max(0,o-s),f=l+Math.cos(n.a)*c,p=u+Math.sin(n.a)*c,g=l+Math.cos(n.a)*o,_=u+Math.sin(n.a)*o,v=a.createLinearGradient(f,p,g,_);v.addColorStop(0,`rgba(120,180,255,0)`),v.addColorStop(1,`rgba(220,235,255,${.6*m})`),a.strokeStyle=v,a.lineWidth=n.w*h,a.beginPath(),a.moveTo(f,p),a.lineTo(g,_),a.stroke()}let g=a.createRadialGradient(l,u,0,l,u,d*.5);g.addColorStop(0,`rgba(180,215,255,${.22*m})`),g.addColorStop(1,`rgba(0,0,0,0)`),a.fillStyle=g,a.fillRect(0,0,s,c)}},ul={sky:{load:()=>pn(()=>import(`./SkyDome-uxUsNBnj.js`),__vite__mapDeps([11,1,2,4,5,3,6,7]),import.meta.url),make:(e,t)=>new e.SkyDome(t._assets,e=>t.emit(`skypick`,e))},genesis:{load:()=>pn(()=>import(`./Genesis-DUSZa8E6.js`),__vite__mapDeps([12,1,2,5,3,4,6,7,13]),import.meta.url),make:(e,t)=>{let n=new e.Genesis(t._assets,t.engine.quality);return n.engine=t.engine,n}},gravity:{load:()=>pn(()=>import(`./GravityLab-CUy8JgBt.js`),__vite__mapDeps([14,1,4,5,3,2,6,7,10,15,16]),import.meta.url),make:(e,t)=>new e.GravityLab(t._assets,t.engine.quality)},stars:{load:()=>pn(()=>import(`./StarLab-BPIzWSa1.js`),__vite__mapDeps([17,1,2,4,5,3,6,7,10,15,18,16]),import.meta.url),make:(e,t)=>new e.StarLab(t._assets,t.engine.quality)},earthhist:{load:()=>pn(()=>import(`./EarthHistory-ry51AQZg.js`),__vite__mapDeps([19,1,2,5,3,4,6,7,20]),import.meta.url),make:(e,t)=>new e.EarthHistory(t._assets,t.engine.quality)},hypo:{load:()=>pn(()=>import(`./HypothesisLab-C9IRcCT8.js`),__vite__mapDeps([21,1,2,3,4,5,6,7]),import.meta.url),make:(e,t)=>new e.HypothesisLab(t._assets,t.engine.quality,t.engine.renderer)},exo3d:{load:()=>pn(()=>import(`./exoBundle-DZ72x9dS.js`),__vite__mapDeps([22,1,2,3,4,5,6,7,23,24]),import.meta.url),make:e=>new e.ExoSystem3D}};Object.keys(ul);var dl=[{id:`earth`,name:`Trái Đất`,scale:`10⁴ km`},{id:`tide`,name:`Thủy triều`,scale:`10⁶ km`},{id:`solar`,name:`Hệ Mặt Trời`,scale:`10¹⁰ km`},{id:`near`,name:`Sao lân cận`,scale:`10¹⁴ km`},{id:`galaxy`,name:`Ngân Hà`,scale:`10¹⁸ km`},{id:`local`,name:`Nhóm Địa phương`,scale:`10²⁰ km`},{id:`laniakea`,name:`Siêu đám Laniakea`,scale:`10²¹ km`},{id:`web`,name:`Mạng vũ trụ`,scale:`10²³ km`}],fl=class{constructor(e,t,n,r){this.engine=e,this.time=n,this.rig=new cl(e),this.warp=new ll(r),this.warp.grabFrame=()=>(e.render(),e.renderer.domElement);let i=e=>this.select(e);this.solar=new Ws(t,e.overlayScene,i),this._assets=t,this._pick=i;let a=this;this.realms={solar:this.solar,get near(){return a.near},get galaxy(){return a.galaxy},get cosmos(){return a.cosmos}},this.realm=`solar`,this.selected=`earth`,this.level=`earth`,this.listeners={select:[],level:[],realm:[],mode:[],skypick:[],surface:[]},this.mode=null,this._modes={},this._modeLoads={},this.modeLib={},this.onLoadError=null,this.switching=!1,this.solar.sunMesh.userData.id=`sun`,this.solar.earth.surface.userData.id=`earth`,this.solar.earth.moon.userData.id=`moon`;for(let e of this.solar.planets)e.mesh&&(e.mesh.userData.id=e.data.id);this.raycaster=new Ve,this.setupPointer(),e.setScene(this.solar.scene),this.rig.snap(this.solar.earth.root,3.6,new L(-.55,.25,1)),this.applyLimits()}get near(){return this._near||(this._near=new el(this._assets,this._pick)),this._near}get galaxy(){return this._galaxy||(this._galaxy=new al(this._pick,this.engine.quality),this.gc=new xe,this.gc.name=`gc`,this._galaxy.scene.add(this.gc),this._galaxy.bodies.set(`gc`,{id:`gc`,node:this.gc,kind:`gc`,radius:()=>4e3}),this._galaxy.gaia.assets=this._assets,this._galaxy.gaia.sel=()=>this.selected,this._galaxy.gaia.ctl=this.engine.controls,this._galaxy.onNebulae=e=>this.onNebulae&&this.onNebulae(e)),this._galaxy}get cosmos(){return this._cosmos||(this._cosmos=new Ac(this._pick,this.engine.quality),this._cosmos.onNebulae=e=>this.onNebulae&&this.onNebulae(e)),this._cosmos}loadMode(e){let t=ul[e];return t?this._modes[e]?Promise.resolve(this._modes[e]):(this._modeLoads[e]||(this._modeLoads[e]=t.load().then(n=>{var r;return this.modeLib[e]=n,(r=this._modes)[e]||(r[e]=t.make(n,this))}).catch(t=>{throw delete this._modeLoads[e],t})),this._modeLoads[e]):Promise.reject(Error(`Không có chế độ `+e))}modeReady(e){return!!this._modes[e]}modeObject(e){let t=this._modes[e];if(!t&&ul[e])throw Error(`Chế độ "${e}" chưa tải — gọi universe.loadMode('${e}') trước`);return t||null}get _sky(){return this._modes.sky}get _genesis(){return this._modes.genesis}get _gravity(){return this._modes.gravity}get _stars(){return this._modes.stars}get _ehist(){return this._modes.earthhist}get _hypo(){return this._modes.hypo}get _exo3d(){return this._modes.exo3d}get sky(){return this.modeObject(`sky`)}get genesis(){return this.modeObject(`genesis`)}get gravity(){return this.modeObject(`gravity`)}get stars(){return this.modeObject(`stars`)}get earthHistory(){return this.modeObject(`earthhist`)}get hypo(){return this.modeObject(`hypo`)}get exo3d(){return this.modeObject(`exo3d`)}hideLabels(e){e.traverse(e=>{e.isCSS2DObject&&(e.element.style.display=`none`)})}enterMode(e){if(this.mode===e||this.switching)return Promise.resolve();this.endLanding(),this.switching=!0;let t=null,n=null;return this.warp.run(()=>{if(!t){n&&console.error(`enterMode`,e,n),this.onLoadError&&this.onLoadError(e,n);return}let r=this.engine.camera;this.mode||(this._saved={pos:r.position.clone(),target:this.engine.controls.target.clone()}),this.hideLabels(this.mode?this.modeObj.scene:this.current.scene),this.modeObj&&this.modeObj.leave&&this.modeObj.leave(),this.mode=e,this.modeObj=t,this.rig.fly=null,this.engine.setScene(t.scene),this.engine.controls.enabled=!1,this.resetControlSpeeds(),this.solar.flare.group.visible=!1,t.enter&&t.enter(r,this.engine.controls),this.emit(`mode`,e)},{prepare:()=>this.loadMode(e).then(e=>this.engine.warm((t=e).scene),e=>{n=e})}).then(()=>{if(this.switching=!1,!t)throw n||Error(`Không tải được chế độ `+e)})}exitMode(e=!1){if(!this.mode)return;let t=()=>{let e=this.engine.camera;this.hideLabels(this.modeObj.scene),this.modeObj.leave&&this.modeObj.leave(),this.mode=null,this.modeObj=null,e.fov=45,e.up.set(0,1,0),e.updateProjectionMatrix(),this.engine.controls.enabled=!0,this.engine.setScene(this.current.scene),this._saved&&(e.position.copy(this._saved.pos),this.engine.controls.target.copy(this._saved.target),e.lookAt(this._saved.target)),this.applyLimits(),this.emit(`mode`,null)};if(!e)return t();this.switching||(this.switching=!0,this.warp.run(t,{reverse:!0,prepare:()=>this.engine.warm(this.current.scene)}).then(()=>this.switching=!1))}prewarm(){let e=window.requestIdleCallback?e=>window.requestIdleCallback(e,{timeout:4e3}):e=>setTimeout(e,400),t=[()=>this.near.scene,()=>this.galaxy.scene,()=>this.cosmos.scene];if(this.engine.quality===`high`&&!this.engine.safe&&!(this.engine.gpu&&this.engine.gpu.weak))for(let e of[`sky`,`genesis`,`stars`,`gravity`,`hypo`,`exo3d`])t.push(()=>this.loadMode(e).then(e=>e.scene));let n=()=>{let r=t.shift();if(!r)return;if(this.switching)return setTimeout(n,1500);let i=null;try{i=r()}catch(e){console.warn(`prewarm`,e)}Promise.resolve(i).then(e=>e&&this.engine.warm(e)).catch(e=>console.warn(`prewarm`,e)).then(()=>setTimeout(()=>e(n),250))};e(n)}on(e,t){this.listeners[e].push(t)}emit(e,...t){this.listeners[e].forEach(e=>e(...t))}get current(){return this.realms[this.realm]}bodyIn(e,t){return this.realms[e].bodies.get(t)}findRealm(e){if(this.current.bodies.has(e))return this.realm;for(let t of[`solar`,`near`,`galaxy`,`cosmos`])if(this.realms[t].bodies.has(e))return t;return null}focusDistance(e,t){if(t&&t.fit)return t.fit(this.engine.camera.aspect,this.engine.camera.fov);if(e===`solar`){let e=t.radius();return t.kind===`sun`?e*4.5:t.kind===`iss`?.28:t.kind===`comet`?7:t.kind===`probe`?25:t.kind===`lineup`?160:t.id===`mainbelt`?Nt(2.9,this.solar.scaleS)*3.4:t.id===`kuiper`?Nt(46,this.solar.scaleS)*2.5:t.id===`trojans`?Nt(5.2,this.solar.scaleS)*1.1:t.id===`earth`?3.4:t.id===`pluto`?e*7:t.planet&&t.planet.ring?e*6:e*3.8}return e===`near`?t.id===`sun`?7:t.id===`oort`?5.2:1.6:e===`cosmos`?t.focus:t.id===`sgra`?1400:t.id===`sunG`?3200:t.kind===`gaiabh`?1600:t.kind===`photo`||t.kind===`nebula`?t.focus:12e4}applyLimits(){let e=this.engine.controls,t=this.bodyIn(this.realm,this.selected);if(this.realm===`solar`){let n=t?t.radius():1;e.minDistance=t&&t.kind===`iss`?.04:t&&t.kind===`lineup`?3:t&&t.kind===`region`?2:t&&t.id===`pluto`?n*3.1:t&&t.id===`earth`?n*(1+(this.earthMinAlt??.02)):n*1.12,e.maxDistance=this.solar.extent()*1.03}else this.realm===`near`?(e.minDistance=this.selected===`sun`?.2:this.selected===`oort`?.4:.06,e.maxDistance=112):this.realm===`cosmos`?(e.minDistance=t?Math.max(t.focus*.12,2):50,this.selected===`mw`&&(e.minDistance=60),e.maxDistance=16e7):(e.minDistance=this.selected===`sgra`?130:this.selected===`sunG`?120:t&&t.kind===`gaiabh`?4:t&&t.kind===`photo`?t.focus*.12:t&&t.kind===`nebula`?t.focus*.05:2e3,e.maxDistance=262e3)}endLanding(){this.landing&&this.landing.active&&this.landing.stop({instant:!0})}select(e,t={}){this.endLanding(),this.mode&&this.exitMode();let n=this.findRealm(e);if(!n)return;if(typeof e==`string`&&e.startsWith(`photo-`)&&!t.dir){let r=n===`galaxy`?this.galaxy.photos:n===`cosmos`?this.cosmos.photos:null,i=r&&r.viewDir(e);i&&(t={...t,dir:i})}if(typeof e==`string`&&e.startsWith(`neb-`)&&!t.dir&&this._galaxy&&this._galaxy.nebulae&&this._galaxy.nebulae.has(e)){let n=this._galaxy.nebulae.viewDir(e);n&&(t={...t,dir:n})}if(n!==this.realm)return this.switchRealm(n,e,t.dist,t.dir);let r=this.bodyIn(n,e);this.selected=e,n===`near`&&this.near.highlight(e);let i=t.dist||this.focusDistance(n,r);e===`sgra`&&!t.dir&&(t={...t,dir:new L(.92,.2,.34)}),[`mainbelt`,`kuiper`,`oort`].includes(e)&&!t.dir&&(t={...t,dir:new L(.25,.72,.65)}),this.engine.controls.minDistance=0,this.engine.controls.maxDistance=1/0,this.rig.flyTo(r.node,i,{dir:t.dir||null,duration:t.duration,onArrive:()=>this.applyLimits()}),this.emit(`select`,e,n)}switchRealm(e,t,n,r,i=!1){if(this.switching)return;this.endLanding(),this.mode&&this.exitMode(),this.switching=!0;let a=this.engine.camera.position.clone().sub(this.engine.controls.target).normalize();return this.warp.run(()=>{this.current.scene.traverse(e=>{e.isCSS2DObject&&(e.element.style.display=`none`)}),this.realm=e,this.engine.setScene(this.current.scene),this.solar.flare.group.visible=!1;let o=this.bodyIn(e,t);this.selected=t,e===`near`&&this.near.highlight(t);let s=n||this.focusDistance(e,o),c=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;this.rig.snap(o.node,c?s:s*(i?1.3:.74),r||a),c?this.applyLimits():(this.engine.controls.minDistance=0,this.engine.controls.maxDistance=1/0,this.rig.flyTo(o.node,s,{dir:(r||a).clone(),duration:1.5,onArrive:()=>this.applyLimits()})),this.emit(`realm`,e),this.emit(`select`,t,e)},{reverse:i,prepare:()=>this.engine.warm(this.realms[e].scene)}).then(()=>{this.switching=!1})}goLevel(e){this.mode&&this.exitMode();let t=this.solar.earth;if(e===`earth`||e===`tide`){t.tideMode=e===`tide`;let n=e===`tide`?11:3.4,r=e===`tide`?new L(.35,.75,.55):null;this.realm===`solar`?this.select(`earth`,{dist:n,dir:r}):this.switchRealm(`solar`,`earth`,n,r||new L(-.5,.25,1),!0)}else if(e===`solar`){t.tideMode=!1;let e=this.solar.extent()*.36,n=new L(0,.62,1);this.realm===`solar`?this.select(`sun`,{dist:e,dir:n,duration:2.8}):this.switchRealm(`solar`,`sun`,e,n,!0)}else if(e===`near`)this.realm===`near`?this.select(`sun`,{dist:30}):this.switchRealm(`near`,`sun`,30,new L(.25,.5,1),this.realm===`galaxy`);else if(e===`local`){let e=new L(.55,.6,.6);this.realm===`cosmos`?this.select(`localgroup`,{dist:6e3,dir:e}):this.switchRealm(`cosmos`,`localgroup`,6e3,e)}else if(e===`laniakea`){let e=this.cosmos.sgPole();this.realm===`cosmos`?this.select(`laniakea`,{dist:85e4,dir:e,duration:3}):this.switchRealm(`cosmos`,`laniakea`,85e4,e,this.realm===`cosmos`)}else if(e===`web`){let e=new L(.4,.5,.75);this.realm===`cosmos`?this.select(`web`,{dist:34e5,dir:e,duration:3.2}):this.switchRealm(`cosmos`,`web`,34e5,e)}else e===`galaxy`&&(this.realm===`galaxy`?this.select(`gc`,{dist:125e3,dir:new L(.05,.85,.6)}):this.switchRealm(`galaxy`,`gc`,125e3,new L(.05,.85,.6),this.realm===`cosmos`));this.level=e,this.emit(`level`,e)}computeLevel(){if(this.realm===`near`)return`near`;if(this.realm===`galaxy`)return`galaxy`;if(this.realm===`cosmos`){let e=this.engine.camera.position.length();return e<6e4?`local`:e<22e5&&![`web`,`observable`].includes(this.selected)?`laniakea`:`web`}if(this.solar.earth.tideMode)return`tide`;let e=this.engine.camera.position.distanceTo(this.solar.earth.root.position);return[`earth`,`moon`,`iss`].includes(this.selected)&&e<30*(1+this.solar.scaleS*20)?`earth`:`solar`}checkAutoSwitch(){if(this.switching||this.rig.fly)return;let e=this.rig.distance();this.realm===`solar`&&e>this.solar.extent()*.995?(this.solar.earth.tideMode=!1,this.switchRealm(`near`,`sun`,1.2)):this.realm===`near`?(this.selected===`sun`||this.selected===`oort`)&&e<.3?this.switchRealm(`solar`,`sun`,this.solar.extent()*.9,null,!0):e>108&&this.switchRealm(`galaxy`,`sunG`,3800):this.realm===`galaxy`?this.selected===`sunG`&&e<160?this.switchRealm(`near`,`sun`,95,null,!0):this.selected===`gc`&&e>258e3&&this.switchRealm(`cosmos`,`mw`,300):this.realm===`cosmos`&&this.selected===`mw`&&e<100&&this.switchRealm(`galaxy`,`gc`,24e4,null,!0)}setupPointer(){let e=this.engine.renderer.domElement,t=null;e.addEventListener(`pointerdown`,e=>t={x:e.clientX,y:e.clientY,t:performance.now()}),e.addEventListener(`pointerup`,e=>{if(!t)return;let n=Math.hypot(e.clientX-t.x,e.clientY-t.y),r=performance.now()-t.t<350;if(t=null,n>6||!r||this.mode)return;let i=new h(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1);this.raycaster.setFromCamera(i,this.engine.camera);let a=this.pickAt();a&&a!==this.selected?this.select(a):a===`earth`&&this.lastHit&&!this.rig.fly&&this.emit(`surface`,this.lastHit)})}resetControlSpeeds(){let e=this.engine.controls;e.rotateSpeed=.55,e.zoomSpeed=1.1,this.groundAlt=1/0,this.tilt=0}adaptControls(){let t=this.engine.controls,n=this.realm===`solar`?this.bodyIn(`solar`,this.selected):null;if(!n||typeof n.radius!=`function`||n.kind===`region`||n.kind===`lineup`||this.mode){this.resetControlSpeeds();return}let r=n.radius(),i=this.rig.distance(),a=Math.max(i-r,1e-7)/r;this.groundAlt=a,t.rotateSpeed=.55*e.clamp(a/.9,.006,1);let o=1-.12*Math.min(1,a*r/i);t.zoomSpeed=e.clamp(Math.log(o)/Math.log(.95),.02,1.1),n.id===`earth`&&!this.rig.fly&&(t.minDistance=r*(1+(this.earthMinAlt??.02)))}applyTilt(){let t=this.realm===`solar`&&!this.mode&&this.selected===`earth`&&this.tiltOn!==!1&&!this.rig.fly,n=this.groundAlt??1/0,r=t?e.degToRad(this.tiltMax??52)*(1-e.smoothstep(n,.006,.09)):0;this.tilt=(this.tilt||0)+(r-(this.tilt||0))*.08,this.tilt>1e-4&&this.engine.camera.rotateX(this.tilt)}pickAt(){if(this.realm===`solar`){let e=[this.solar.sunMesh,this.solar.earth.surface,this.solar.earth.moon,...this.solar.planets.filter(e=>e.mesh).map(e=>e.mesh)],t=this.raycaster.intersectObjects(e,!1)[0];return this.lastHit=t||null,t?t.object.userData.id:null}if(this.realm===`near`){this.raycaster.params.Points.threshold=this.rig.distance()*.03;let e=this.raycaster.intersectObject(this.near.points,!1)[0];if(!e)return null;for(let t of this.near.bodies.values())if(t.index===e.index)return t.id;return null}if(this.realm===`cosmos`)return null;let e=this.raycaster.intersectObjects([this.galaxy.hole,this.galaxy.sunSprite,...this.galaxy.gaia.pickables()],!0)[0];return e?e.object.userData.gaiaId?e.object.userData.gaiaId:e.object===this.galaxy.sunSprite?`sunG`:`sgra`:null}update(t,n,r=t){let i=this.engine.camera;if((this.realm!==`solar`||this.mode)&&(this.engine.renderer.toneMappingExposure=1),this.mode){this.modeObj.update(this.time.jd,n,i,this.solar.kid,r),this.engine.bloom.strength=this.modeObj.bloom??.6;return}this.realm===`solar`?this.solar.update(this.time.jd,t,n,i):this.realm===`near`?this.near.update(n,i):this.realm===`cosmos`?this.cosmos.update(t,n,i):this.galaxy.update(t,n,this.time.playing,i);let a=this.landing&&this.landing.active;if(a?this.landing.update(r):(this.rig.update(Math.min(r,.25)),this.adaptControls(),this.engine.controls.update(),this.applyTilt()),this.realm===`solar`&&this.solar.earth.updateAtmo(i),this.realm===`solar`){this.solar.updateFlare(i,t,!0);let n=this.solar.sunR/Math.max(i.position.distanceTo(this.solar.sunNode.position),1e-6),r=e.smoothstep(n,.04,.35);this.solar.sunMesh.material.uniforms.uGain.value=e.lerp(1.25,.62,r),this.solar.corona.material.uniforms.uIntensity.value=e.lerp(1,.45,r),this.engine.bloom.strength=e.lerp(.85,.32,r);let a=this.solar.earth.inAtmo,o=e.smoothstep(this.solar.earth.camSunAlt,-.12,.25);this.engine.bloom.strength*=1-.75*a,this.engine.renderer.toneMappingExposure=1+a*(.35+.25*o)}else{let t=i.position.length();this.engine.bloom.strength=this.realm===`cosmos`?.75:this.realm===`galaxy`?e.lerp(.35,.7,e.smoothstep(t,2e3,2e4)):.9}this.realm!==`solar`&&(this.solar.flare.group.visible=!1),a||this.checkAutoSwitch();let o=this.computeLevel();o!==this.level&&(this.level=o,this.emit(`level`,o))}},pl=class{static async fetchISS(e=6e3){let t=new AbortController,n=setTimeout(()=>t.abort(),e);try{let e=await fetch(`https://api.wheretheiss.at/v1/satellites/25544`,{signal:t.signal,cache:`no-store`});if(!e.ok)throw Error(e.status);let n=await e.json();return{jd:It(n.timestamp*1e3),lat:n.latitude,lon:n.longitude,alt:n.altitude,vel:n.velocity,live:!0}}catch{return null}finally{clearTimeout(n)}}},ml=e=>new Intl.NumberFormat(`vi-VN`,{maximumFractionDigits:e,minimumFractionDigits:e}),Q=(e,t=0)=>ml(t).format(e);function hl(e){return e>=1e9?`${Q(e/1e9,2)} tỷ km`:e>=1e6?`${Q(e/1e6,e>=1e8?0:1)} triệu km`:`${Q(e,0)} km`}function gl(e){let t=e/299792.458;return t<60?`${Q(t,2)} giây`:t<3600?`${Math.floor(t/60)} phút ${Math.round(t%60)} giây`:`${Math.floor(t/3600)} giờ ${Math.round(t%3600/60)} phút`}function _l(e){let t=e/100,n=t/24;if(n<1)return`${Math.round(t)} giờ`;if(n<60)return`${Math.round(n)} ngày`;let r=n/365.25;return r<2?`${Math.round(n/30)} tháng`:r<1e4?`${Q(Math.round(r),0)} năm`:r<1e6?`${Q(Math.round(r/1e3),0)} nghìn năm`:r<1e9?`${Q(r/1e6,0)} triệu năm`:`${Q(r/1e9,1)} tỷ năm`}var vl=[`Chủ nhật`,`Thứ Hai`,`Thứ Ba`,`Thứ Tư`,`Thứ Năm`,`Thứ Sáu`,`Thứ Bảy`],yl=e=>String(e).padStart(2,`0`);function bl(e){return`${vl[e.getDay()]}, ${yl(e.getDate())}/${yl(e.getMonth()+1)}/${e.getFullYear()}`}function xl(e){return`${yl(e.getHours())}:${yl(e.getMinutes())}:${yl(e.getSeconds())}`}function Sl(e){return e<3700?`đỏ cam`:e<5200?`cam`:e<6e3?`vàng`:e<7500?`trắng vàng`:e<1e4?`trắng`:`trắng xanh`}var $=e=>document.getElementById(e),Cl=`<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`,wl=`<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>`,Tl={gc:{name:`Dải Ngân Hà`,type:`Thiên hà xoắn ốc có thanh chắn (SBbc)`,color:`#c9b8ff`,stats:[[`Đường kính đĩa`,`≈ 100 000 năm ánh sáng`],[`Số sao`,`100 – 400 tỷ`],[`Độ dày đĩa mỏng`,`≈ 1 000 năm ánh sáng`],[`Khối lượng`,`≈ 1,5 nghìn tỷ Mặt Trời`],[`Tuổi`,`≈ 13,6 tỷ năm`],[`Thiên hà gần nhất cỡ lớn`,`Andromeda, 2,5 triệu ly`]],lead:`Mô hình gồm thanh chắn trung tâm, hai nhánh chính Perseus và Scutum–Centaurus, hai nhánh phụ, làn bụi tối và các tinh vân phát xạ màu hồng nơi sao mới ra đời.`,kidHello:`Đây là Dải Ngân Hà, ngôi nhà khổng lồ của hàng trăm tỷ ngôi sao, trong đó có Mặt Trời của chúng ta.`,kidFacts:[`Nếu đi bằng ánh sáng, nhanh nhất vũ trụ, cũng mất 100 000 năm mới băng qua Ngân Hà.`,`Ở Việt Nam, dải sáng mờ vắt ngang trời đêm được gọi là sông Ngân.`,`Ngân Hà luôn quay, Mặt Trời mất khoảng 230 triệu năm mới đi hết một vòng.`]},sgra:{name:`Sagittarius A*`,type:`Hố đen siêu khối lượng ở tâm Ngân Hà`,color:`#ffb070`,stats:[[`Khối lượng`,`≈ 4,3 triệu Mặt Trời`],[`Khoảng cách`,`≈ 26 700 năm ánh sáng`],[`Bán kính chân trời`,`≈ 12,7 triệu km`],[`Ảnh chụp đầu tiên`,`EHT, công bố 12/5/2022`]],lead:`Kích thước trong mô phỏng được phóng đại hàng tỷ lần để nhìn thấy được. Đĩa bồi tụ sáng lệch một bên do hiệu ứng Doppler tương đối tính: phía khí lao về phía ta sáng và xanh hơn.`,kidHello:`Ở chính giữa Ngân Hà có một hố đen khổng lồ. Nó hút mọi thứ lại gần, kể cả ánh sáng, nên trông đen kịt.`,kidFacts:[`Hố đen này nặng bằng 4 triệu Mặt Trời cộng lại.`,`Năm 2022, các nhà khoa học lần đầu chụp được "cái bóng" của nó.`]},sunG:{name:`Mặt Trời trong Ngân Hà`,type:`Nhánh Lạp Hộ (Orion Spur)`,color:`#ffd36a`,stats:[[`Cách tâm Ngân Hà`,`≈ 26 700 năm ánh sáng`],[`Vận tốc quanh tâm`,`≈ 230 km/s`],[`Một "năm thiên hà"`,`≈ 220 – 230 triệu năm`],[`Độ cao trên mặt phẳng đĩa`,`≈ 55 năm ánh sáng`]],lead:`Mặt Trời nằm ở rìa trong nhánh phụ Lạp Hộ, giữa nhánh Perseus (phía ngoài) và Sagittarius (phía trong).`,kidHello:`Chấm vàng nhấp nháy này là Mặt Trời của chúng ta. Bé đang ở đây đó!`,kidFacts:[`Từ đây nhìn về Trái Đất, cả Hệ Mặt Trời nhỏ hơn một hạt bụi.`,`Mặt Trời mang theo Trái Đất bay quanh tâm Ngân Hà nhanh 230 km mỗi giây.`]}},El={mainbelt:{name:`Vành đai tiểu hành tinh`,type:`Vùng giữa Sao Hỏa và Sao Mộc · 2,1 – 3,3 AU`,color:`#e2cfaf`,stats:[[`Số thiên thể > 1 km`,`≈ 1 – 2 triệu`],[`Tổng khối lượng`,`≈ 3 % Mặt Trăng`],[`Lớn nhất`,`Ceres (940 km, hành tinh lùn)`],[`Khoảng cách trung bình giữa hai tảng`,`≈ 1 triệu km`],[`Khe Kirkwood`,`cộng hưởng 3:1, 5:2, 7:3, 2:1 với Sao Mộc`]],lead:`Vật liệu còn sót lại từ thời Hệ Mặt Trời hình thành, không thể kết thành hành tinh vì lực hấp dẫn của Sao Mộc khuấy động. Các khe trống trong mô phỏng là khe Kirkwood thật: tiểu hành tinh ở đó bị Sao Mộc kéo đều đặn theo nhịp và bị hất ra.`,kidHello:`Đây là con đường của hàng triệu tảng đá bay quanh Mặt Trời, nằm giữa Sao Hỏa và Sao Mộc.`,kidFacts:[`Các tảng đá ở rất xa nhau: tàu vũ trụ bay qua mà không đụng phải tảng nào.`,`Tảng lớn nhất là Ceres, to bằng nửa nước Việt Nam theo chiều dài.`,`Đây là "gạch vụn" còn thừa từ lúc các hành tinh được xây nên.`]},trojans:{name:`Nhóm Trojan của Sao Mộc`,type:`Điểm Lagrange L4/L5 · 5,2 AU`,color:`#d7c09e`,stats:[[`Số thiên thể > 1 km`,`≈ 1 triệu (ước tính)`],[`Vị trí`,`đi trước và sau Sao Mộc 60°`],[`Tàu thăm dò`,`Lucy (phóng 2021, tới 2027–2033)`]],lead:`Tại hai điểm L4 và L5, lực hấp dẫn của Mặt Trời và Sao Mộc cân bằng với chuyển động quỹ đạo, giữ hai đàn tiểu hành tinh đi cùng Sao Mộc như hai đoàn tùy tùng. Nhãn trong mô phỏng bám theo nhóm L4, đi trước Sao Mộc.`,kidHello:`Hai đàn tảng đá chạy theo Sao Mộc, một đàn đi trước, một đàn đi sau, không bao giờ đuổi kịp nhau.`,kidFacts:[`Chúng được đặt tên theo các anh hùng trong truyện thành Troy.`,`Tàu Lucy đang bay tới thăm các tảng đá này.`]},kuiper:{name:`Vành đai Kuiper`,type:`Vùng băng giá ngoài Sao Hải Vương · 30 – 50 AU`,color:`#a9c4ee`,stats:[[`Thiên thể > 100 km`,`> 100 000 (ước tính)`],[`Thành viên nổi tiếng`,`Diêm Vương, Eris, Haumea, Makemake, Arrokoth`],[`Nhiệt độ`,`≈ −220 °C`],[`Ánh sáng Mặt Trời tới nơi`,`≈ 5,5 giờ`]],lead:`Đĩa thiên thể băng (nước, mêtan, amoniac đóng băng) — nguồn của các sao chổi chu kỳ ngắn. Nhóm "plutino" (trong mô phỏng là các hạt ở 39,4 AU) cộng hưởng 2:3 với Sao Hải Vương giống Diêm Vương.`,kidHello:`Ở rất xa ngoài Sao Hải Vương là vành đai băng giá, nơi Diêm Vương sống cùng hàng trăm nghìn "quả cầu tuyết" khổng lồ.`,kidFacts:[`Ở đây lạnh tới −220 °C, lạnh hơn tủ đá hàng chục lần.`,`Năm 2019, tàu New Horizons bay ngang Arrokoth, trông như người tuyết hai khúc.`]},oort:{name:`Đám mây Oort`,type:`Vỏ cầu băng bao quanh Hệ Mặt Trời · ~2 000 – 100 000 AU`,color:`#9cc4ff`,stats:[[`Bán kính trong`,`≈ 2 000 – 5 000 AU`],[`Bán kính ngoài`,`≈ 100 000 AU (1,6 năm ánh sáng)`],[`Số thiên thể`,`hàng trăm tỷ tới hàng nghìn tỷ`],[`Nguồn của`,`sao chổi chu kỳ dài`],[`Trạng thái`,`giả thuyết (Jan Oort, 1950), chưa quan sát trực tiếp`]],lead:`Một lớp vỏ hình cầu gồm hàng nghìn tỷ khối băng, gần như chạm tới nửa đường sang ngôi sao gần nhất. Chưa ai nhìn thấy trực tiếp; sự tồn tại của nó được suy ra từ quỹ đạo các sao chổi chu kỳ dài tới từ mọi hướng. Voyager 1 cần khoảng 300 năm nữa mới vào tới mép trong.`,kidHello:`Bao quanh Hệ Mặt Trời là một quả cầu khổng lồ làm từ hàng nghìn tỷ khối băng, gọi là đám mây Oort.`,kidFacts:[`Thỉnh thoảng một khối băng rơi vào trong, bị Mặt Trời làm nóng và trở thành sao chổi có đuôi dài.`,`Tàu Voyager 1 phải bay thêm khoảng 300 năm nữa mới tới được đám mây này.`,`Chưa ai nhìn thấy đám mây Oort, các nhà khoa học đoán ra nó nhờ quan sát sao chổi.`]}},Dl=class{constructor({universe:e,time:t,speech:n,onMode:r}){this.u=e,this.time=t,this.speech=n,this.onMode=r,this.kid=!1,this.selected=null,this.issStatus={live:!1},this.buildLadder(),this.buildSpeeds(),this.bindDock(),this.bindTop(),e.on(`select`,e=>this.onSelect(e)),e.on(`level`,e=>this.setLevel(e)),e.on(`realm`,e=>this.onRealm(e)),t.onChange(()=>this.syncTime()),this.onRealm(`solar`),this.onSelect(`earth`),this.setLevel(`earth`),setInterval(()=>this.updateLive(),400);let i=$(`dock`),a=()=>document.documentElement.style.setProperty(`--dock-h`,`${i.offsetHeight}px`);new ResizeObserver(a).observe(i),a(),this.mobile=window.matchMedia(`(max-width: 760px)`),this.mobile.matches&&$(`info`).classList.add(`collapsed`)}buildLadder(){let e=$(`ladder`);e.innerHTML=`<button class="lv-current" id="lv-current" aria-haspopup="true" aria-expanded="false" title="Đổi cấp độ không gian (phím 1–8)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.2"/><circle cx="12" cy="12" r="6" stroke-dasharray="2.4 2"/><circle cx="12" cy="12" r="9.6" stroke-dasharray="1.6 2.6"/></svg>
        <span class="lv-k">Cấp độ</span><b id="lv-name">Trái Đất</b><small id="lv-scale"></small>
        <svg class="lv-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="lv-pop glass" id="lv-pop" hidden role="menu">
        <p class="lv-head">Từ gần tới xa · mỗi bước lớn hơn hàng nghìn lần</p>
        ${dl.map((e,t)=>`<button class="rung" role="menuitem" data-lv="${e.id}"><i>${t+1}</i><b>${e.name}</b><small>${e.scale}</small></button>`).join(``)}
      </div>`;let t=$(`lv-pop`),n=$(`lv-current`),r=()=>{t.hidden=!0,n.setAttribute(`aria-expanded`,`false`)};n.onclick=e=>{e.stopPropagation(),t.hidden=!t.hidden,n.setAttribute(`aria-expanded`,String(!t.hidden))},document.addEventListener(`pointerdown`,n=>!t.hidden&&!e.contains(n.target)&&r()),window.addEventListener(`keydown`,e=>e.key===`Escape`&&r()),e.querySelectorAll(`.rung`).forEach(e=>e.onclick=()=>{r(),this.u.goLevel(e.dataset.lv)})}setLevel(e){$(`ladder`).querySelectorAll(`.rung`).forEach(t=>t.classList.toggle(`on`,t.dataset.lv===e));let t=dl.find(t=>t.id===e),n={sky:`Bầu trời`,genesis:`Lịch sử HMT`,gravity:`Phòng Hấp dẫn`,stars:`Phòng Sao`,earthhist:`Trái Đất xưa`,hypo:`Phòng giả thuyết`,exo3d:`Thế giới khác`};$(`lv-name`)&&($(`lv-name`).textContent=t?t.name:n[e]||`—`,$(`lv-scale`).textContent=t?t.scale:``),$(`tg-tide`).checked=this.u.solar.earth.tideMode;let r={earth:`Cận cảnh Trái Đất · vật liệu PBR, mây, khí quyển`,tide:`Thủy triều cân bằng · Mặt Trăng + Mặt Trời`,solar:`Quỹ đạo Kepler · phần tử J2000 của JPL`,near:`Bán kính 40 năm ánh sáng quanh Mặt Trời`,galaxy:`Thiên hà xoắn ốc có thanh chắn`,local:`Hơn 80 thiên hà trong 10 triệu năm ánh sáng`,laniakea:`Siêu đám chứa Ngân Hà · dòng chảy thiên hà về Vùng Hút Lớn`,web:`Đám, siêu đám, sợi và khoảng trống tới rìa vũ trụ`,sky:`Bầu trời đêm nhìn từ Việt Nam · chòm sao, kính thiên văn`,genesis:`Lịch sử 4,6 tỷ năm của Hệ Mặt Trời`,gravity:`Phòng thí nghiệm Hấp dẫn · tích phân N vật, 1 đơn vị = 1 AU`,stars:`Phòng thí nghiệm Sao · vòng đời sao, biểu đồ H–R, 1 đơn vị = 1 AU`,earthhist:`Trái Đất qua các kỷ · địa hình cổ PALEOMAP (Scotese & Wright 2018)`,hypo:`Phòng giả thuyết hình thành hành tinh · N vật và minh họa`,exo3d:`Thế giới khác · ngoại hành tinh theo số liệu NASA Exoplanet Archive`}[e],i={earth:`Ngôi nhà của chúng ta`,tide:`Mặt Trăng kéo nước biển`,solar:`Các hành tinh quay quanh Mặt Trời`,near:`Những ngôi sao hàng xóm`,galaxy:`Ngôi nhà của hàng tỷ ngôi sao`,local:`Khu phố của Ngân Hà`,laniakea:`Đất nước của Ngân Hà`,web:`Tấm lưới khổng lồ của các thiên hà`,sky:`Ngắm sao như ngoài trời thật`,genesis:`Hệ Mặt Trời ra đời thế nào?`,gravity:`Bé làm Thần Hấp Dẫn`,stars:`Cuộc đời của các ngôi sao`,earthhist:`Trái Đất thay đổi thế nào?`,hypo:`Các hành tinh ra đời thế nào?`,exo3d:`Hành tinh của ngôi sao khác`}[e];$(`realm-sub`).textContent=this.kid?i:r}onRealm(e){this.realm=e;for(let t of[`solar`,`near`,`galaxy`,`cosmos`])document.body.classList.toggle(`realm-`+t,t===e);let t;e===`solar`?($(`rail-title`).textContent=`Hệ Mặt Trời`,t=[{id:`sun`,name:Wt.name,color:Wt.color,meta:``},...Kt.flatMap(e=>{let t={id:e.id,name:e.name,color:e.color,meta:`${Q(e.el[0],e.el[0]<10?2:1)} AU`};return e.id===`earth`?[t,{id:`moon`,name:Gt.name,color:Gt.color,meta:``,sub:!0},{id:`iss`,name:qt.name,color:`#e9eeff`,meta:``,sub:!0}]:e.id===`mars`?[t,{id:`mainbelt`,name:`Vành đai tiểu hành tinh`,color:`#e2cfaf`,meta:`2,1–3,3 AU`,region:!0}]:e.id===`jupiter`?[t,{id:`trojans`,name:`Nhóm Trojan`,color:`#d7c09e`,meta:`L4/L5`,sub:!0}]:e.id===`neptune`?[t,{id:`kuiper`,name:`Vành đai Kuiper`,color:`#a9c4ee`,meta:`30–50 AU`,region:!0}]:[t]}),{id:`halley`,name:`Sao chổi Halley`,color:`#bfe3ff`,meta:``,region:!0},{id:`voyager`,name:`Tàu Voyager 1`,color:`#cfd8ff`,meta:`≈ 170 AU`,region:!0}],this.toast(this.kid?`Hệ Mặt Trời`:`Hệ Mặt Trời · 1 đơn vị = 1 bán kính Trái Đất`)):e===`near`?($(`rail-title`).textContent=`Sao lân cận`,t=[{id:`sun`,name:`Mặt Trời`,color:Wt.color,meta:`0`},{id:`oort`,name:`Đám mây Oort`,color:`#9cc4ff`,meta:`≤ 1,6 ly`,sub:!0},...cn.map(e=>({id:e.id,name:e.name,color:this.starCss(e.temp),meta:`${Q(e.dist,1)} ly`}))],this.toast(this.kid?`Những ngôi sao hàng xóm`:`Vùng sao lân cận · mỗi vòng tròn = 5 năm ánh sáng`)):e===`cosmos`?($(`rail-title`).textContent=`Vũ trụ`,t=this.u.cosmos.listItems(this.kid),this.toast(this.kid?`Ra ngoài Ngân Hà: các thiên hà khác`:`Vũ trụ gần · 1 đơn vị = 1 triệu năm ánh sáng · khoảng cách từ Ngân Hà`,3600)):($(`rail-title`).textContent=`Dải Ngân Hà`,t=[{id:`gc`,name:`Toàn cảnh Ngân Hà`,color:`#c9b8ff`,meta:``},{id:`sunG`,name:`Mặt Trời (bạn ở đây)`,color:`#ffd36a`,meta:`26 700 ly`},{id:`sgra`,name:`Hố đen Sgr A*`,color:`#ffb070`,meta:`tâm`},...jc.filter(e=>e.top).map(e=>({id:`gaia-`+e.id,name:e.name+(this.kid?``:` (hố đen ngủ)`),color:`#7fd4ff`,meta:`${Q(e.d,0)} ly`,sub:!0})),...this.u.galaxy.photos?this.u.galaxy.photos.listItems():[],...this.u.galaxy.nebulae?this.u.galaxy.nebulae.listItems(this.kid):[],{id:`lmc`,name:`Ra ngoài Ngân Hà →`,color:`#ff9fd0`,meta:``,region:!0}],this.toast(this.kid?`Dải Ngân Hà`:`Dải Ngân Hà · 1 đơn vị = 1 năm ánh sáng · 1 giây ≈ 2 triệu năm`)),$(`body-list`).innerHTML=t.map(e=>`<li><button data-id="${e.id}" style="--c:${e.color}"${e.sub?` class="sub"`:e.region?` class="region"`:``}><span class="dot"></span><span class="nm">${e.sub?`↳ `:``}${dn(e.name)}</span><span class="meta">${e.meta}</span></button></li>`).join(``),$(`body-list`).querySelectorAll(`button`).forEach(e=>e.onclick=()=>this.u.select(e.dataset.id)),this.markList()}starCss(e){let t=e/100,n=t<=66?255:329.7*(t-60)**-.133,r=t<=66?99.47*Math.log(t)-161.1:288.1*(t-60)**-.0755,i=t>=66?255:t<=19?0:138.5*Math.log(t-10)-305,a=e=>Math.max(0,Math.min(255,e|0));return`rgb(${a(n)},${a(r)},${a(i)})`}markList(){$(`body-list`).querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e.dataset.id===this.selected))}onSelect(e){this.selected=e,this.custom=null,this.markList(),this.renderInfo(),$(`info`).classList.remove(`collapsed`)}showCard(e){this.custom=e,this.renderInfo(),this.mobile.matches||$(`info`).classList.remove(`collapsed`)}clearCard(){this.custom&&(this.custom=null,this.renderInfo())}dataFor(e){if(El[e])return{...El[e],kind:`region`};if(this.realm===`cosmos`)return this.u.cosmos.info(e);if(this.realm===`galaxy`){if(e.startsWith(`photo-`))return{...this.u.galaxy.photos.info(e),kind:`galaxy`};if(e.startsWith(`neb-`)&&this.u.galaxy.nebulae)return{...this.u.galaxy.nebulae.info(e),kind:`galaxy`};let t=e.startsWith(`gaia-`)?jc.find(t=>`gaia-`+t.id===e):null;return t?{...Fc(t),kind:`galaxy`}:{...Tl[e],kind:`galaxy`}}if(this.realm===`near`){if(e===`sun`)return{...Wt,kind:`nearsun`};let t=cn.find(t=>t.id===e);return{...t,kind:`star`,color:this.starCss(t.temp)}}return e===`sun`?{...Wt,kind:`sun`}:e===`moon`?{...Gt,kind:`moon`}:e===`iss`?{...qt,kind:`iss`}:{...Kt.find(t=>t.id===e),kind:`planet`}}renderInfo(){let e=$(`info-body`);if(this.custom){e.innerHTML=this.custom.html(this.kid),this.custom.bind&&this.custom.bind(e);let t=e.querySelector(`.speak-btn`);t&&(t.onclick=()=>this.speech.speak(t.dataset.say));return}let t=this.dataFor(this.selected);if(!t||!t.name)return;e.innerHTML=this.kid?this.kidInfo(t):this.adultInfo(t);let n=e.querySelector(`#info-extra`);n&&this.infoExtra&&(n.innerHTML=this.infoExtra(this.selected));let r=e.querySelector(`.speak-btn`);r&&(r.onclick=()=>this.speech.speak(r.dataset.say));let i=e.querySelector(`#tide-exag`);i&&(i.oninput=()=>this.u.solar.earth.tideExag=parseFloat(i.value)),this.onInfoRender&&this.onInfoRender(e),this.updateLive()}adultInfo(e){let t=(e.stats||[]).map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``),n=e.lead||``;e.kind===`star`&&(n=e.note),e.kind===`nearsun`&&(n=`Từ khoảng cách này, cả Hệ Mặt Trời gói gọn trong một điểm sáng. Thu nhỏ thêm để thấy các sao lân cận; phóng sát vào để quay lại Hệ Mặt Trời.`);let r=``;e.kind===`star`&&(r=`<dt>Lớp phổ</dt><dd>${e.spec}</dd><dt>Nhiệt độ bề mặt</dt><dd>${Q(e.temp)} K</dd><dt>Độ trưng</dt><dd>${Q(e.lum,e.lum<.01?4:2)} L☉</dd><dt>Khoảng cách</dt><dd>${Q(e.dist,2)} năm ánh sáng</dd><dt>Bằng km</dt><dd>${Q(e.dist*Ft/0xe8d4a51000,1)} nghìn tỷ km</dd>`);let i=this.selected===`earth`?`<div class="slider-row" id="tide-row"><label for="tide-exag">Phóng đại thủy triều</label><input type="range" id="tide-exag" min="0.02" max="0.25" step="0.005" value="${this.u.solar.earth.tideExag}"></div>`:``;return`
      <p class="eyebrow">${e.type||``}</p>
      <h2><span class="sw" style="--c:${e.color}"></span>${dn(e.name)}</h2>
      ${n?`<p class="lead">${n}</p>`:``}
      <div id="live"></div>
      <div id="info-extra"></div>
      ${i}
      ${t||r?`<h3>Thông số</h3><dl class="kv">${r}${t}</dl>`:``}
    `}kidInfo(e){let t,n,r=``;e.kind===`galaxy`||e.kind===`region`||e.kind===`cosmos`?(t=e.kidHello,n=e.kidFacts):e.kind===`star`?(t=`${e.name} là một ngôi sao màu ${Sl(e.temp)}.`,n=[`Ánh sáng từ ngôi sao này phải đi ${Q(e.dist,1)} năm mới tới mắt bé.`,e.lum>1?`Nó sáng gấp ${Q(e.lum,+(e.lum<10))} lần Mặt Trời.`:`Nó mờ hơn Mặt Trời ${Q(1/e.lum,0)} lần.`,e.note]):e.kind===`nearsun`?(t=`Mặt Trời của chúng ta giờ chỉ còn là một chấm sáng nhỏ.`,n=[`Mỗi chấm sáng quanh đây là một mặt trời khác, rất rất xa.`,`Đám mây Oort là lớp vỏ băng bao quanh Hệ Mặt Trời, nơi sinh ra sao chổi.`]):(t=e.kid.hello,n=e.kid.facts,e.radiusKm&&(r=this.compareSvg(e)));let i=`${t} ${n.join(` `)}`;return`
      <h2><span class="sw" style="--c:${e.color}"></span>${dn(e.name)}</h2>
      <p class="lead">${t}</p>
      ${r}
      <div id="live"></div>
      <div id="info-extra"></div>
      <h3>Bé có biết?</h3>
      <ul class="facts">${n.map(e=>`<li>${Cl}<span>${e}</span></li>`).join(``)}</ul>
      <button class="speak-btn" data-say="${i.replace(/"/g,`&quot;`)}">${wl}Nghe đọc</button>
    `}compareSvg(e){let t=e.radiusKm/6371,n;if(e.id===`earth`)n=`<circle cx="60" cy="42" r="30" fill="#3d8fe0"/><circle cx="60" cy="42" r="30" fill="none" stroke="#9fd0ff" stroke-opacity=".5"/>`;else if(t>3){let r=t>40?95:64,i=t>40?58+r:50+r,a=Math.max(1.4,r/t);n=`<circle cx="${i}" cy="42" r="${r}" fill="${e.color}" fill-opacity=".92"/><circle cx="20" cy="42" r="${a}" fill="#3d8fe0"/><text x="20" y="${Math.min(80,42+a+13)}" fill="#9fc4ff" font-size="10" text-anchor="middle" font-family="Baloo 2, sans-serif">Trái Đất</text>`}else{let r=Math.max(2,30*t);n=`<circle cx="34" cy="42" r="30" fill="#3d8fe0"/><circle cx="${74+r}" cy="${72-r}" r="${r}" fill="${e.color}"/><text x="34" y="80" fill="#9fc4ff" font-size="10" text-anchor="middle" font-family="Baloo 2, sans-serif">Trái Đất</text>`}return`<div class="compare"><svg viewBox="0 0 120 84" aria-hidden="true">${n}</svg><p>${e.name} ${e.kid.sizeWord}.</p></div>`}updateLive(){let e=document.getElementById(`live`);if(!e)return;let t=this.u.solar,n=this.selected,r=``;if(this.realm===`solar`){if(!t.earth.phase)return;let e=t.planets.find(e=>e.isEarth).helio,i=[],a=[];if(n===`sun`){let t=e.r*Rt;i.push([`Cách Trái Đất`,`${Q(e.r,5)} AU`],[`Bằng km`,hl(t)],[`Ánh sáng tới Trái Đất`,gl(t)]),a.push(`Nếu đi ô tô 100 km/h không nghỉ, bé phải đi <b>${_l(t)}</b> mới tới Mặt Trời.`)}else if(n===`moon`){let e=t.earth.phase,n=t.earth.moonVec.dist;i.push([`Cách Trái Đất`,`${Q(n)} km`],[`Pha`,e.name],[`Phần được chiếu sáng`,`${Q(e.illum*100,1)} %`],[`Tuổi trăng`,`${Q(e.age,1)} ngày (≈ ngày ${e.lunarDay} âm lịch)`]),t.earth.eclipse.lunar>.05&&i.push([`Sự kiện`,`<span class="badge alert">Đang có nguyệt thực</span>`]),a.push(`Hôm nay là <b>${e.name.toLowerCase()}</b>, khoảng ngày ${e.lunarDay} âm lịch.`,`Nếu đi ô tô 100 km/h, bé phải đi <b>${_l(n)}</b> mới tới Mặt Trăng.`)}else if(n===`iss`){let e=t.earth.issGeo(this.time.jd);i.push([`Vĩ độ`,`${Q(e.lat,2)}°`],[`Kinh độ`,`${Q(e.lon,2)}°`],[`Độ cao`,`${Q(this.issStatus.alt||420,1)} km`],[`Vận tốc`,`${Q(this.issStatus.vel||27600,0)} km/h`],[`Nguồn`,this.issStatus.live?`<span class="badge">Trực tiếp · wheretheiss.at</span>`:`<span class="badge warm">Ước tính theo quỹ đạo</span>`]),a.push(`Trạm đang bay quanh Trái Đất nhanh gấp khoảng 30 lần máy bay.`)}else{let r=t.planets.find(e=>e.data.id===n);if(r){let o=r.helio,s=o.x-e.x,c=o.y-e.y,l=o.z-e.z,u=Math.hypot(s,c,l);if(i.push([`Cách Mặt Trời`,`${Q(o.r,4)} AU`]),n!==`earth`&&i.push([`Cách Trái Đất`,`${Q(u,4)} AU`],[`Ánh sáng tới Trái Đất`,gl(u*Rt)]),i.push([`Vận tốc quỹ đạo`,`${Q(o.v,2)} km/s`],[`Bán trục lớn a`,`${Q(o.a,4)} AU`],[`Độ lệch tâm e`,Q(o.e,4)],[`Độ nghiêng i`,`${Q(o.I/Y,3)}°`]),n===`earth`){let e=t.earth.tideInfo,n=t.earth.phase,r=e.align>.85?`<span class="badge warm">Triều cường</span>`:e.align<.2?`<span class="badge">Triều kém</span>`:`<span class="badge">Trung gian</span>`;i.push([`Pha Mặt Trăng`,`${n.name} · ${Q(n.illum*100,0)} %`],[`Ngày âm lịch (ước tính)`,`≈ ${n.lunarDay}`],[`Thủy triều Mặt Trăng`,`${Q(e.am*100,1)} cm`],[`Thủy triều Mặt Trời`,`${Q(e.as*100,1)} cm`],[`Chỗ phồng hiện tại`,`${Q(e.bulge*100,1)} cm`],[`Kiểu triều`,r]),t.earth.eclipse.solar>.05&&i.push([`Sự kiện`,`<span class="badge alert">Bóng Mặt Trăng trên Trái Đất (nhật thực)</span>`]),a.push(`Mặt Trăng hôm nay: <b>${n.name.toLowerCase()}</b>.`)}else a.push(`Nếu đi ô tô 100 km/h không nghỉ, bé phải đi <b>${_l(u*Rt)}</b> mới tới ${r.data.name}.`)}}r=this.kid?a.map(e=>`<p class="travel">${e}</p>`).join(``):i.length?`<h3><span class="live"></span>Trực tiếp</h3><dl class="kv">${i.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)}</dl>`:``}else if(this.realm===`galaxy`&&n===`sunG`&&!this.kid)r=`<h3><span class="live"></span>Đồng hồ thiên hà</h3><dl class="kv"><dt>Thời gian đã trôi</dt><dd>${Q(this.u.galaxy.myr,0)} triệu năm</dd><dt>Đã đi được</dt><dd>${Q(this.u.galaxy.myr*.0287/(2*Math.PI)*100,1)} % vòng</dd></dl>`;else if(this.realm===`near`&&this.kid&&n!==`sun`){let e=cn.find(e=>e.id===n);e&&(r=`<p class="travel">Đi ô tô 100 km/h thì mất <b>${_l(e.dist*Ft)}</b>!</p>`)}e.innerHTML!==r&&(e.innerHTML=r)}buildSpeeds(){let e=this.kid?Mo:jo;$(`speeds`).innerHTML=e.map((e,t)=>`<button class="chip" role="menuitemradio" data-i="${t}">${e.label}</button>`).join(``),$(`speeds`).querySelectorAll(`button`).forEach(t=>t.onclick=()=>{this.time.setRate(e[+t.dataset.i].rate),this.closeDockPops()}),this.syncTime()}syncTime(){let e=this.kid?Mo:jo,t=null;$(`speeds`).querySelectorAll(`button`).forEach(n=>{let r=e[+n.dataset.i],i=!!r&&Math.abs(r.rate-Math.abs(this.time.rate))<1e-9;i&&(t=r),n.classList.toggle(`on`,i),n.setAttribute(`aria-checked`,String(i))});let n=$(`spd-label`);n&&(n.textContent=t?t.label:this.rateText(Math.abs(this.time.rate))),$(`btn-play`).classList.toggle(`paused`,!this.time.playing),$(`btn-rev`).classList.toggle(`on`,this.time.reverse),$(`btn-play`).setAttribute(`aria-label`,this.time.playing?`Tạm dừng`:`Chạy tiếp`)}rateText(e){return e<1/3600?`Thời gian thực`:e<1?`${Math.round(e*24*10)/10} giờ/s`:e<30?`${Math.round(e*10)/10} ngày/s`:e<365?`${Math.round(e/30)} tháng/s`:`${Math.round(e/365.25)} năm/s`}closeDockPops(){for(let[e,t]of[[`spd-btn`,`spd-pop`],[`view-btn`,`view-pop`]])$(t).hidden=!0,$(e).setAttribute(`aria-expanded`,`false`)}tickClock(){let e=this.time.date;$(`clock-date`).textContent=bl(e),$(`clock-time`).textContent=this.realm===`cosmos`?this.kid?`Ngoài Ngân Hà`:`Thang tỷ năm ánh sáng · thời gian gần như đứng yên`:this.realm===`galaxy`?`Thiên hà: +${Q(this.u.galaxy.myr,0)} triệu năm`:this.kid?xl(e):`${xl(e)} · JD ${this.time.jd.toFixed(3)}`}bindDock(){for(let[e,t]of[[`spd-btn`,`spd-pop`],[`view-btn`,`view-pop`]])$(e).onclick=n=>{n.stopPropagation();let r=$(t).hidden;this.closeDockPops(),$(t).hidden=!r,$(e).setAttribute(`aria-expanded`,String(r))};document.addEventListener(`pointerdown`,e=>!e.target.closest?.(`.dock-menu`)&&this.closeDockPops()),window.addEventListener(`keydown`,e=>e.key===`Escape`&&this.closeDockPops()),$(`btn-play`).onclick=()=>this.time.toggle(),$(`btn-rev`).onclick=()=>{this.time.toggleReverse(),this.toast(this.time.reverse?`Thời gian đang chạy ngược`:`Thời gian chạy xuôi`)},$(`btn-now`).onclick=()=>{this.time.now(),this.time.setRate(1/86400),this.toast(`Đã về thời điểm hiện tại, chạy theo thời gian thực`)},$(`tg-orbits`).onchange=e=>this.u.solar.orbitsOn=e.target.checked,$(`tg-labels`).onchange=e=>{let t=e.target.checked;this.u.solar.labelsOn=this.u.near.labelsOn=this.u.galaxy.labelsOn=t,this.u._cosmos&&(this.u._cosmos.labelsOn=t),this.onLabels&&this.onLabels(t)},$(`tg-tide`).onchange=e=>this.u.goLevel(e.target.checked?`tide`:`earth`);let e=$(`scale`);e.oninput=()=>this.applyScale(parseFloat(e.value))}applyScale(e){let t=this.u.solar,n=this.u.engine.camera,r=this.u.engine.controls.target,i=this.u.realm===`solar`?t.bodies.get(this.u.selected):null,a={r:i?i.radius():1,ext:t.extent()},o=n.position.distanceTo(r),s=!i||i.kind===`sun`&&o>a.r*20;if(t.setScale(e),this.u.realm===`solar`){let e=s?t.extent()/a.ext:(i?i.radius():1)/a.r;t.update(this.time.jd,0,performance.now()/1e3,n),this.u.rig.update(0);let o=n.position.clone().sub(r).multiplyScalar(e);n.position.copy(r).add(o),this.u.applyLimits()}}bindTop(){$(`mode-adult`).onclick=()=>this.setMode(!1),$(`mode-kid`).onclick=()=>this.setMode(!0),$(`btn-hide`).onclick=()=>this.toggleHud(),$(`show-hud`).onclick=()=>this.toggleHud(),$(`btn-full`).onclick=()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.().catch(()=>this.toast(`Trình duyệt không cho phép toàn màn hình ở đây`))},$(`info-close`).onclick=()=>$(`info`).classList.toggle(`collapsed`)}toggleHud(){let e=$(`hud`).classList.toggle(`hidden`);$(`show-hud`).hidden=!e}setMode(e){this.kid=e,document.body.classList.toggle(`kid`,e),$(`mode-adult`).setAttribute(`aria-selected`,String(!e)),$(`mode-kid`).setAttribute(`aria-selected`,String(e)),e&&parseFloat($(`scale`).value)>0&&($(`scale`).value=0,this.applyScale(0)),this.u.solar.kid=e,(e?Mo:jo).some(e=>Math.abs(e.rate-Math.abs(this.time.rate))<1e-9)||this.time.setRate(1/24),this.buildSpeeds(),this.renderInfo(),this.setLevel(this.u.level),this.onMode&&this.onMode(e),this.toast(e?`Chế độ Học sinh: chữ to, có đọc to và đố vui`:`Chế độ Người lớn: số liệu thiên văn đầy đủ`)}refreshRail(){this.realm&&(this.quiet=!0,this.onRealm(this.realm),this.quiet=!1)}toast(e,t=2600){if(this.quiet)return;let n=$(`toast`);n.textContent=e,n.classList.add(`on`),clearTimeout(this.toastT),this.toastT=setTimeout(()=>n.classList.remove(`on`),t)}},Ol=class{constructor(){if(this.supported=`speechSynthesis`in window,this.voice=null,this.queue=[],this.speaking=null,this.lastText=``,this.paused=!1,!this.supported)return;let e=()=>{let e=speechSynthesis.getVoices().filter(e=>/^vi/i.test(e.lang));this.voice=e.find(e=>/HoaiMy|Natural|Online|Google/i.test(e.name))||e[0]||null};e(),speechSynthesis.addEventListener?.(`voiceschanged`,e)}get hasVietnamese(){return!!this.voice}speak(e,t){return e=(e||``).toString().trim(),!e||e===this.lastText||this.speaking&&this.speaking.text===e?!1:(this.lastText=e,this.queue.push({text:e,onEnd:t}),this.speaking||this.pump(),!0)}say(e,{flush:t=!1}={}){return t&&this.flush(),this.speak(e)}flush(){if(this.queue.length=0,this.lastText=``,this.speaking){let e=this.speaking;this.speaking=null,e.cut=!0}this.supported&&speechSynthesis.cancel()}pump(){if(this.paused||this.speaking)return;let e=this.queue.shift();if(!e)return;if(this.speaking=e,!this.supported){e.timer=setTimeout(()=>this.finish(e),900+e.text.length*55);return}let t=new SpeechSynthesisUtterance(e.text);t.lang=`vi-VN`,this.voice&&(t.voice=this.voice),t.rate=.95,t.pitch=1.05,e.u=t,t.onend=()=>this.finish(e),t.onerror=t=>{t.error===`interrupted`||t.error===`canceled`||e.cut?(this.speaking===e&&(this.speaking=null),this.pump()):this.finish(e)},e.timer=setTimeout(()=>this.finish(e),2500+e.text.length*130);try{speechSynthesis.speak(t)}catch{this.finish(e)}}finish(e){clearTimeout(e.timer);let t=e.cut||this.speaking!==e;if(this.speaking===e&&(this.speaking=null),!t&&e.onEnd)try{e.onEnd()}catch{}this.pump()}stop(){for(let e of this.queue)clearTimeout(e.timer);this.queue.length=0,this.lastText=``,this.speaking&&(clearTimeout(this.speaking.timer),this.speaking.cut=!0,this.speaking=null),this.supported&&speechSynthesis.cancel()}},kl=Object.fromEntries(Kt.map(e=>[e.id,e])),Al=(e,t=1)=>({text:`${kl[e].kid.hello} ${kl[e].kid.facts[0]}`,go:t=>t.select(e),speed:t}),jl=[{text:`Chào mừng bé đến với chuyến du hành vũ trụ! Đây là Trái Đất, ngôi nhà của chúng ta. Màu xanh dương là biển, màu xanh lá và vàng nâu là đất liền, còn những vệt trắng là mây.`,go:e=>e.goLevel(`earth`),speed:1/24},{text:`Trái Đất luôn tự quay. Phía được Mặt Trời chiếu sáng là ban ngày, phía bên kia là ban đêm. Bé thấy những đốm sáng vàng không? Đó là đèn của các thành phố đang lúc tối.`,go:e=>e.select(`earth`,{dist:2.6}),speed:1/6},{text:`Đây là Mặt Trăng, người bạn đồng hành của Trái Đất. Mặt Trăng không tự phát sáng mà phản chiếu ánh sáng Mặt Trời, nên ta mới thấy trăng tròn, trăng khuyết.`,go:e=>e.select(`moon`),speed:1/24},{text:`Mặt Trăng hút nước biển về phía nó, làm biển phồng lên ở hai bên Trái Đất. Khi Trái Đất quay qua chỗ phồng, nước biển dâng lên. Đó chính là thủy triều.`,go:e=>e.goLevel(`tide`),speed:1/2},{text:`Đây là Mặt Trời, một ngôi sao khổng lồ đang cháy sáng. Mặt Trời to đến mức chứa vừa khoảng 1,3 triệu Trái Đất! Mặt Trời cho chúng ta ánh sáng và hơi ấm.`,go:e=>{e.solar.earth.tideMode=!1,e.select(`sun`)},speed:1},Al(`mercury`,2),Al(`venus`,2),Al(`mars`,2),{text:`Giữa Sao Hỏa và Sao Mộc có rất nhiều tảng đá bay quanh Mặt Trời, gọi là vành đai tiểu hành tinh. Bé hãy xem: hành tinh càng gần Mặt Trời thì chạy càng nhanh!`,go:e=>e.goLevel(`solar`),speed:20},Al(`jupiter`,2),Al(`saturn`,2),Al(`uranus`,2),Al(`neptune`,2),{text:`Bây giờ chúng ta bay thật xa ra khỏi Hệ Mặt Trời. Mặt Trời chỉ còn là một chấm sáng! Ngôi sao gần nhất tên là Proxima Centauri, ánh sáng từ đó phải đi hơn 4 năm mới tới Trái Đất.`,go:e=>e.goLevel(`near`),speed:1},{text:`Đây là Dải Ngân Hà, ngôi nhà khổng lồ chứa hàng trăm tỷ ngôi sao. Chấm vàng nhấp nháy chính là Mặt Trời của chúng ta. Bé đang ở đây đó!`,go:e=>e.goLevel(`galaxy`),speed:1},{text:`Ở chính giữa Ngân Hà có một hố đen khổng lồ tên là Sagittarius A sao. Nó nặng gấp 4 triệu lần Mặt Trời và hút mọi thứ, kể cả ánh sáng.`,go:e=>e.select(`sgra`),speed:1},{text:`Chuyến du hành đến đây là kết thúc. Bé giỏi lắm! Hãy bấm nút Đố vui để thử tài nhà thiên văn nhí nhé.`,go:e=>e.goLevel(`earth`),speed:1/24}],Ml=class{constructor(e,t,n,r){this.u=e,this.time=t,this.speech=n,this.hooks=r,this.i=-1,this.active=!1,this.el=document.getElementById(`tour`),this.textEl=document.getElementById(`tour-text`),this.stepsEl=document.getElementById(`tour-steps`),this.stepsEl.innerHTML=jl.map(()=>`<i></i>`).join(``),document.getElementById(`tour-next`).onclick=()=>this.next(),document.getElementById(`tour-prev`).onclick=()=>this.go(Math.max(0,this.i-1)),document.getElementById(`tour-exit`).onclick=()=>this.exit(),document.getElementById(`tour-speak`).onclick=()=>this.speak()}start(){this.onStart&&this.onStart(),this.time.reverse=!1,this.active=!0,this.el.hidden=!1,document.body.classList.add(`touring`),this.go(0)}go(e){clearTimeout(this.timer),this.i=e;let t=jl[e];this.textEl.textContent=t.text,[...this.stepsEl.children].forEach((t,n)=>t.classList.toggle(`done`,n<=e)),document.getElementById(`tour-next`).textContent=e===jl.length-1?`Chơi đố vui`:`Tiếp theo`,t.go(this.u),this.time.playing=!0,this.time.setRate(t.speed),setTimeout(()=>this.active&&this.i===e&&this.speak(),1200)}speak(){let e=this.i;this.speech.speak(jl[e].text,()=>{this.active&&this.i===e&&(this.timer=setTimeout(()=>this.active&&this.i===e&&this.next(),2600))})}next(){this.i>=jl.length-1?(this.exit(),this.hooks.onFinish&&this.hooks.onFinish()):this.go(this.i+1)}exit(){this.active=!1,clearTimeout(this.timer),this.speech.stop(),this.el.hidden=!0,document.body.classList.remove(`touring`)}},Nl=`dtv3d.badges.v1`,Pl=[{id:`bronze`,vi:`Đồng`,color:`#d9905a`,ring:`#8a4f25`},{id:`silver`,vi:`Bạc`,color:`#cfd8e8`,ring:`#7c8aa3`},{id:`gold`,vi:`Vàng`,color:`#ffd36a`,ring:`#b07a12`}],Fl={ask:`<circle cx="12" cy="12" r="8"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.3 2.3c-.6.2-.9.7-.9 1.3v.6M12 16.4v.01"/>`,guess:`<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.2"/>`,try:`<path d="M9 3h6M10 3v6l-4.6 8.2A2 2 0 0 0 7.2 20h9.6a2 2 0 0 0 1.8-2.8L14 9V3"/><path d="M8 15h8"/>`,level:`<path d="M12 3c3 2.5 4.5 6 4.5 10L12 17l-4.5-4c0-4 1.5-7.5 4.5-10z"/><circle cx="12" cy="10" r="1.6"/><path d="M8 15l-2 4 3-1M16 15l2 4-3-1"/>`,body:`<circle cx="12" cy="12" r="5.2"/><ellipse cx="12" cy="12" rx="10" ry="3.4" transform="rotate(-20 12 12)"/>`,mode:`<path d="M3 14l11-6 2 4-11 6zM14 8l4-2 2 4-4 2M9 17l-2 4M10 16.5l2.5 4.5"/>`,geo:`<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>`,quiz:`<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>`,secret:`<path d="M12 3l1.9 5.2L19 10l-5.1 1.8L12 17l-1.9-5.2L5 10l5.1-1.8z"/>`,low:`<path d="M3 17l5-6 4 3 4-6 5 9z"/><path d="M14 5l3-1.5L20 5"/>`,vn:`<path d="M12 3.5l2.3 4.8 5.2.7-3.8 3.6.9 5.2L12 15.3l-4.6 2.5.9-5.2-3.8-3.6 5.2-.7z"/>`,zenith:`<circle cx="12" cy="7" r="3"/><path d="M12 12v8M8 20h8"/>`,wx:`<path d="M7 16a4 4 0 0 1-.6-8A5.5 5.5 0 0 1 17 8.6 3.7 3.7 0 0 1 17 16z"/><path d="M12.5 14l-2 3.5h3l-2 3.5"/>`,forge:`<circle cx="10" cy="14" r="6.5"/><path d="M4 12.6c3.6 1.3 8.4 1.3 12 0"/><path d="M15 3l2 2-1.5 1.5 2 2L19 7l2 2-3 3-6-6z"/>`,hypo:`<circle cx="9" cy="10" r="5"/><path d="M13 14l6 6M19 4l.01 0M21 8l.01 0M16 3l.01 0"/><path d="M7 10c1-2 3-2 4 0"/>`,exo:`<circle cx="8" cy="12" r="3.5"/><ellipse cx="8" cy="12" rx="7" ry="2.4" transform="rotate(-18 8 12)"/><circle cx="18" cy="7" r="2"/><path d="M16 18l2-2 2 2-2 2z"/>`,collide:`<circle cx="7" cy="13" r="3.6"/><circle cx="17" cy="11" r="3.6"/><path d="M11.2 5.5l.8 2.6.8-2.6M12 15.5v3"/>`,gw:`<circle cx="12" cy="12" r="2.4" fill="currentColor"/><path d="M7 7a7 7 0 0 0 0 10M17 7a7 7 0 0 1 0 10M4 4.5a11 11 0 0 0 0 15M20 4.5a11 11 0 0 1 0 15"/>`,gaiabh:`<circle cx="12" cy="12" r="3.2" fill="currentColor"/><circle cx="12" cy="12" r="6.5"/><circle cx="19.5" cy="7" r="1.6"/><path d="M4 18c2.5 1.6 5.5 2 8 2"/>`,night:`<path d="M15 4a8 8 0 1 0 5 13.5A7 7 0 0 1 15 4z"/><path d="M6 6l.01 0M9 3.5l.01 0"/>`},Il=[{id:`ask`,counter:`ask`,icon:`ask`,vi:`Nhà khoa học nhí`,how:`Đọc kỹ các câu hỏi trong Góc "Vì sao?" (ở lại mỗi câu ít nhất 20 giây)`,unit:`câu hỏi`,need:[5,25,60],open:`ask`},{id:`guess`,counter:`guess`,icon:`guess`,vi:`Thầy đoán tài ba`,how:`Đoán đúng ở bước "Bé đoán thử"`,unit:`lần đoán đúng`,need:[3,10,25],open:`ask`},{id:`try`,counter:`try`,icon:`try`,vi:`Bàn tay khéo léo`,how:`Làm thử thí nghiệm "Thử ngay ở nhà" rồi bấm "Bé đã làm thử"`,unit:`thí nghiệm`,need:[1,5,15],open:`ask`},{id:`level`,counter:`level`,icon:`level`,vi:`Phi hành gia`,how:`Bay tới các cấp độ của vũ trụ và khám phá ở đó một lúc`,unit:`cấp độ`,need:[3,5,8],open:`levels`},{id:`body`,counter:`body`,icon:`body`,vi:`Người thăm các hành tinh`,how:`Bay tới Mặt Trời, Mặt Trăng, các hành tinh và ngắm một lúc`,unit:`thiên thể`,need:[3,6,11],open:`explore`},{id:`mode`,counter:`mode`,icon:`mode`,vi:`Nhà quan sát`,how:`Dùng thử các phòng: Bầu trời, Phòng thí nghiệm, Lịch sử, Hiện tượng… (ở lại và thao tác, không chỉ mở ra)`,unit:`phòng`,need:[2,5,8],open:`explore`},{id:`secret`,counter:`secret`,icon:`secret`,vi:`Thợ săn bí mật`,how:`Tìm bí mật trên các hành tinh`,unit:`bí mật`,need:[5,20,52],open:`passport`},{id:`quiz`,counter:`quiz`,icon:`quiz`,vi:`Vua đố vui`,how:`Trả lời đúng câu Đố vui`,unit:`câu đúng`,need:[5,20,50],open:`quiz`},{id:`wx`,counter:`wx`,icon:`wx`,vi:`Nhà khí tượng nhí`,how:`Đọc câu hỏi về bão, gió mùa, không khí lạnh; bật lớp thời tiết thật; xem dự báo một nơi`,unit:`hoạt động`,need:[2,4,6],open:`ask`},{id:`hypo`,counter:`hypo`,icon:`hypo`,vi:`Nhà giả thuyết`,how:`Xem trọn các kịch bản trong Phòng giả thuyết hình thành hành tinh`,unit:`kịch bản`,need:[2,6,12],open:`hypo`},{id:`exo`,counter:`exo`,icon:`exo`,vi:`Nhà thám hiểm thế giới khác`,how:`Ghé và xem kỹ các hệ sao có thật trong "Thế giới khác"`,unit:`hệ sao`,need:[3,8,20],open:`exo`},{id:`forge`,counter:`forge`,icon:`forge`,vi:`Kỹ sư hành tinh`,how:`Hoàn thành thử thách trong Xưởng chế tạo hành tinh`,unit:`thử thách`,need:[1,4,7],open:`forge`},{id:`collide`,counter:`collide`,icon:`collide`,vi:`Nhà va chạm vũ trụ`,how:`Chọn 2 thẻ và xem va chạm trong trò "Va chạm!" (mỗi cặp khác nhau tính một lần)`,unit:`cặp`,need:[3,10,20],open:`collide`},{id:`geo`,counter:`geo`,icon:`geo`,vi:`Nhà địa lý nhí`,how:`Tìm đúng nước ngay lần đầu trong trò "Tìm nước"`,unit:`nước`,need:[3,10,25],open:`geoquiz`}],Ll=[{id:`vn`,icon:`vn`,color:`#ff5a5a`,vi:`Em yêu biển đảo`,how:`Ghé thăm cả quần đảo Hoàng Sa và Trường Sa của Việt Nam`,check:e=>e.has(`vn`,`hoang-sa`)&&e.has(`vn`,`truong-sa`)},{id:`low`,icon:`low`,color:`#6fe0a8`,vi:`Phi công bay thấp`,how:`Hạ máy quay xuống dưới 100 km trên mặt đất (lăn chuột hoặc chụm hai ngón)`,check:e=>e.has(`low`,`earth`)},{id:`zenith`,icon:`zenith`,color:`#ffb547`,vi:`Người tìm ngày không bóng`,how:`Dùng thử công cụ Mặt Trời lên thiên đỉnh`,check:e=>e.has(`mode`,`zenith`)},{id:`gw`,icon:`gw`,color:`#7fd0ff`,vi:`Người nghe sóng hấp dẫn`,how:`Xem đủ 4 sự kiện thật trong Kho xem lại của trò "Va chạm!" (GW150914, GW170817, GW250114, GW231123)`,check:e=>[`gw150914`,`gw170817`,`gw250114`,`gw231123`].every(t=>e.has(`gw`,t))},{id:`gaiabh`,icon:`gaiabh`,color:`#7fd4ff`,vi:`Thợ săn hố đen ngủ`,how:`Bay tới và ngắm đủ 6 hố đen "ngủ" nổi bật do vệ tinh Gaia tìm ra: BH21, BH1, BH3, BH4, BH2, BH15 (bảng Gaia DR4 hoặc cấp Ngân Hà)`,check:e=>[`bh21`,`bh1`,`bh3`,`bh4`,`bh2`,`bh15`].every(t=>e.has(`gaiabh`,t))},{id:`night`,icon:`night`,color:`#9fb4ff`,vi:`Cú đêm ngắm sao`,how:`Ngắm sao bằng Bầu trời đêm và Kính thiên văn`,check:e=>e.has(`mode`,`sky`)&&e.has(`mode`,`scope`)}],Rl=[`earth`,`tide`,`solar`,`near`,`galaxy`,`local`,`laniakea`,`web`],zl=[`sun`,`mercury`,`venus`,`earth`,`moon`,`mars`,`jupiter`,`saturn`,`uranus`,`neptune`,`pluto`],Bl=0,Vl=0;if(typeof window<`u`){let e=()=>{Bl++,Vl=performance.now()};for(let t of[`pointerdown`,`wheel`,`keydown`,`touchstart`])window.addEventListener(t,e,{passive:!0,capture:!0})}var Hl=()=>Vl,Ul=new Map;function Wl(e,t,{ms:n=3e4,acts:r=2,alive:i=()=>!0}={}){if(typeof window>`u`)return;let a=e+`\0`+t;if(Ul.has(a))return;let o=!!window.__dtvAchFast,s=performance.now(),c=Bl,l=()=>{let u=!1;try{u=!!i()}catch{u=!1}if(!u)return Ul.delete(a);o||performance.now()-s>=n&&Bl-c>=r&&document.visibilityState===`visible`?(Ul.delete(a),Gl(e,t)):performance.now()-s>18e5?Ul.delete(a):Ul.set(a,setTimeout(l,o?200:Math.max(1e3,Math.min(5e3,n/4))))};Ul.set(a,setTimeout(l,o?200:n))}function Gl(e,t=null,n=null){try{window.dispatchEvent(new CustomEvent(`dtv:achieve`,{detail:{counter:e,key:t,value:n}}))}catch{}}var Kl=new Set([`ask`,`guess`,`try`,`level`,`body`,`mode`,`secret`,`quiz`,`geo`,`wx`,`forge`]),ql=new Set([`vn`,`low`,`zenith`,`night`]),Jl=[`bronze`,`silver`,`gold`];function Yl({icon:e,tier:t=-1,color:n=null,size:r=64,progress:i=0,slot:a=null}){let o=ql.has(e);if(Kl.has(e)||o){let s=t>=0||!!n,c=o?`badge_sp-${e}.webp`:`badge_${e}-${Jl[Math.max(0,t>=0?t:a??0)]}.webp`,l=2*Math.PI*46,u=!s&&i>0?`<svg class="medal-prog" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="#ffd36a" stroke-width="5" stroke-dasharray="${(l*Math.min(1,i)).toFixed(1)} ${l.toFixed(1)}" transform="rotate(-90 50 50)" stroke-linecap="round"/></svg>`:``;return`<span class="medal medal-img${s?` on`:``}" style="width:${r}px;height:${r}px"><img src="${Ut(c)}" alt="" draggable="false" loading="lazy">${u}</span>`}let s=t>=0,c=s?Pl[t]:null,l=n||(c?c.color:`#3a4258`),u=c?c.ring:n?`#00000055`:`#2a3044`,d=Array.from({length:18},(e,t)=>{let n=t/18*Math.PI*2;return`${(32+Math.cos(n)*25).toFixed(1)},${(30+Math.sin(n)*25).toFixed(1)}`}),f=s||n?c?c.ring:l:`#2a3044`,p=2*Math.PI*23,m=!s&&!n&&i>0?`<circle cx="32" cy="30" r="23" fill="none" stroke="#ffd36a" stroke-width="2.5" stroke-dasharray="${(p*Math.min(1,i)).toFixed(1)} ${p.toFixed(1)}" transform="rotate(-90 32 30)" stroke-linecap="round"/>`:``;return`<svg class="medal${s||n?` on`:``}" width="${r}" height="${r}" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M22 46l-6 16 8-4 4 6 4-14z" fill="${f}" opacity="${s||n?1:.5}"/><path d="M42 46l6 16-8-4-4 6-4-14z" fill="${f}" opacity="${s||n?.85:.4}"/>
    <polygon points="${d.join(` `)}" fill="${u}"/>
    <circle cx="32" cy="30" r="21" fill="${l}" ${s||n?``:`opacity="0.55"`}/>
    <circle cx="32" cy="30" r="21" fill="url(#mshine)" opacity="${s||n?.5:0}"/>
    ${m}
    <g transform="translate(20 18)" fill="none" stroke="${s||n?`#1c1408`:`#8a93ab`}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${Fl[e]||Fl.quiz}</g>
    <defs><radialGradient id="mshine" cx="0.35" cy="0.3" r="0.7"><stop offset="0" stop-color="#fff" stop-opacity="0.9"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  </svg>`}var Xl=null,Zl=()=>Xl,Ql=class{constructor({hud:e,speech:t,confetti:n}){Xl=this,this.hud=e,this.speech=t,this.confetti=n||(()=>{}),this.data={sets:{},counts:{},earned:{}};try{let e=localStorage.getItem(Nl);e&&Object.assign(this.data,JSON.parse(e))}catch{}this.listeners=new Set,this.queue=[],window.addEventListener(`dtv:achieve`,e=>this.record(e.detail.counter,e.detail.key,e.detail.value)),this.buildAward()}onChange(e){this.listeners.add(e)}save(){try{localStorage.setItem(Nl,JSON.stringify(this.data))}catch{}this.listeners.forEach(e=>e(this))}has(e,t){return!!(this.data.sets[e]&&this.data.sets[e][t])}count(e){let t=this.data.sets[e];return Math.max(t?Object.keys(t).length:0,this.data.counts[e]||0)}tier(e){let t=this.count(e.counter),n=-1;return e.need.forEach((e,r)=>t>=e&&(n=r)),n}get total(){return Il.length*3+Ll.length}get earnedCount(){return Object.keys(this.data.earned).length}record(e,t,n){if(e){if(n!=null){if((this.data.counts[e]||0)===n)return;this.data.counts[e]=n}else if(t!=null){var r;let n=(r=this.data.sets)[e]||(r[e]={});if(n[t])return;n[t]=Date.now()}else this.data.counts[e]=(this.data.counts[e]||0)+1;this.check(),this.save()}}check(){for(let e of Il){let t=this.tier(e);for(let n=0;n<=t;n++){let t=`${e.id}:${n}`;this.data.earned[t]||(this.data.earned[t]=Date.now(),this.queue.push({icon:e.icon,tier:n,title:`${e.vi} · ${Pl[n].vi}`,text:`${e.how}: ${e.need[n]} ${e.unit}.`+(n<2?` Bậc ${Pl[n+1].vi} cần ${e.need[n+1]}.`:` Bé đã đạt bậc cao nhất!`)}))}}let e={has:(e,t)=>this.has(e,t)};for(let t of Ll)!this.data.earned[t.id]&&t.check(e)&&(this.data.earned[t.id]=Date.now(),this.queue.push({icon:t.icon,color:t.color,title:t.vi,text:t.how+`.`}));this.queue.length&&!this.showing&&this.showNext()}buildAward(){let e=document.createElement(`div`);e.className=`award`,e.hidden=!0,e.setAttribute(`role`,`status`),e.innerHTML=`<div class="award-card"><p class="award-k">Huy hiệu mới!</p><div class="award-medal"></div><h3></h3><p class="award-t"></p><button class="chip solid" type="button">Tuyệt quá!</button></div>`,document.body.appendChild(e),e.querySelector(`button`).onclick=()=>this.hideAward(),this.el=e}showNext(){if(clearTimeout(this.wait),!this.queue.length){this.showing=!1;return}let e=performance.now()-Hl();if(!window.__dtvAchFast&&e<2500){this.showing=!0,this.wait=setTimeout(()=>this.showNext(),2600-e);return}let t=this.queue.shift();if(!t){this.showing=!1;return}this.showing=!0;let n=this.hud&&this.hud.kid;this.el.querySelector(`.award-k`).textContent=n?`Bé nhận huy hiệu mới!`:`Huy hiệu mới`,this.el.querySelector(`.award-medal`).innerHTML=Yl({icon:t.icon,tier:t.tier??-1,color:t.color||null,size:84}),this.el.querySelector(`h3`).textContent=t.title,this.el.querySelector(`.award-t`).textContent=t.text,this.el.hidden=!1,this.confetti(24),n&&this.speech&&this.speech.speak(`Hoan hô! Bé nhận huy hiệu ${t.title}.`),clearTimeout(this.tm),this.tm=setTimeout(()=>this.hideAward(),7e3)}hideAward(){clearTimeout(this.tm),this.el.hidden=!0,setTimeout(()=>this.showNext(),350)}html(){let e=this.hud&&this.hud.kid,t=Il.map(e=>{let t=this.tier(e),n=this.count(e.counter),r=t<2?e.need[t+1]:null;return`<div class="bs-set"><div class="bs-meds">${[0,1,2].map(r=>`<span class="bs-m${r<=t?` on`:``}" title="${Pl[r].vi}: ${e.need[r]} ${e.unit}">${Yl({icon:e.icon,tier:r<=t?r:-1,slot:r,size:46,progress:r===t+1?n/e.need[r]:0})}<small>${Pl[r].vi}</small></span>`).join(``)}</div><div class="bs-txt"><b>${e.vi}</b><span>${e.how}</span><em>${r?`${n}/${r} ${e.unit} → ${Pl[t+1].vi}`:`Đủ bộ ${n} ${e.unit}!`}</em></div></div>`}).join(``),n={has:(e,t)=>this.has(e,t)},r=Ll.map(e=>{let t=!!this.data.earned[e.id]||e.check(n);return`<span class="bs-sp${t?` on`:``}">${Yl({icon:e.icon,color:t?e.color:null,size:52})}<b>${e.vi}</b><small>${e.how}</small></span>`}).join(``);return`<section class="badge-shelf"><p class="kicker">${e?`Tủ huy hiệu của bé`:`Bộ sưu tập huy hiệu`} · ${this.earnedCount}/${this.total}</p>
      <div class="bs-sets">${t}</div><p class="kicker bs-k2">Huy hiệu đặc biệt</p><div class="bs-sps">${r}</div></section>`}},$l=[{q:`Hành tinh nào lớn nhất trong Hệ Mặt Trời?`,a:[`Sao Mộc`,`Trái Đất`,`Sao Hỏa`],ok:0,why:`Sao Mộc to gấp 11 lần Trái Đất.`,show:`jupiter`},{q:`Vì sao Sao Hỏa có màu đỏ?`,a:[`Vì đất đá chứa gỉ sắt`,`Vì nó rất nóng`,`Vì có nhiều núi lửa đang phun`],ok:0,why:`Đất đá Sao Hỏa chứa nhiều gỉ sắt nên có màu đỏ cam.`,show:`mars`},{q:`Thủy triều xảy ra chủ yếu do đâu?`,a:[`Gió thổi mạnh`,`Sức hút của Mặt Trăng`,`Cá bơi nhiều`],ok:1,why:`Mặt Trăng (và một phần Mặt Trời) hút nước biển phồng lên.`,show:`tide`},{q:`Hành tinh nào có vành đai đẹp nhất?`,a:[`Sao Kim`,`Sao Thổ`,`Sao Thủy`],ok:1,why:`Vành đai Sao Thổ làm từ băng và đá.`,show:`saturn`},{q:`Mặt Trời là gì?`,a:[`Một hành tinh`,`Một ngôi sao`,`Một mặt trăng`],ok:1,why:`Mặt Trời là một ngôi sao, giống các ngôi sao ta thấy ban đêm.`,show:`sun`},{q:`Hành tinh nào gần Mặt Trời nhất?`,a:[`Sao Thủy`,`Sao Hải Vương`,`Trái Đất`],ok:0,why:`Sao Thủy chạy một vòng quanh Mặt Trời chỉ mất 88 ngày.`,show:`mercury`},{q:`Ánh sáng Mặt Trời đi tới Trái Đất mất khoảng bao lâu?`,a:[`1 giây`,`8 phút`,`1 năm`],ok:1,why:`Khoảng 8 phút 20 giây.`,show:`sun`},{q:`Hệ Mặt Trời của chúng ta nằm trong thiên hà nào?`,a:[`Andromeda`,`Dải Ngân Hà`,`Tinh vân Lạp Hộ`],ok:1,why:`Chúng ta ở nhánh Lạp Hộ của Dải Ngân Hà.`,show:`galaxy`},{q:`Vì sao có ngày và đêm?`,a:[`Vì Trái Đất tự quay`,`Vì Mặt Trời tắt đi`,`Vì mây che`],ok:0,why:`Trái Đất tự quay nên nửa này sáng, nửa kia tối.`,show:`earth`},{q:`Hành tinh nào nóng nhất?`,a:[`Sao Thủy`,`Sao Kim`,`Sao Mộc`],ok:1,why:`Sao Kim có lớp khí dày giữ nhiệt, nóng tới 464 °C.`,show:`venus`},{q:`Ngôi sao nào gần Mặt Trời nhất?`,a:[`Proxima Centauri`,`Sirius`,`Sao Bắc Cực`],ok:0,why:`Proxima Centauri cách khoảng 4,2 năm ánh sáng.`,show:`proxima`},{q:`Hành tinh nào nằm nghiêng hẳn sang một bên?`,a:[`Sao Thiên Vương`,`Sao Hỏa`,`Trái Đất`],ok:0,why:`Trục của Sao Thiên Vương nghiêng gần 98°.`,show:`uranus`}],eu=e=>e.map(e=>[Math.random(),e]).sort((e,t)=>e[0]-t[0]).map(e=>e[1]),tu=class{constructor(e,t){this.speech=e,this.onShow=t,this.el=document.getElementById(`quiz`),this.qEl=document.getElementById(`quiz-q`),this.aEl=document.getElementById(`quiz-answers`),this.fbEl=document.getElementById(`quiz-feedback`),this.countEl=document.getElementById(`quiz-count`),this.nextBtn=document.getElementById(`quiz-next`),document.getElementById(`quiz-close`).onclick=()=>this.close(),this.nextBtn.onclick=()=>this.next()}open(){this.list=eu($l).slice(0,6),this.i=-1,this.score=0,this.el.hidden=!1,this.next()}close(){this.el.hidden=!0,this.speech.stop()}next(){if(this.i++,this.fbEl.textContent=``,this.nextBtn.hidden=!0,this.i>=this.list.length)return this.finish();let e=this.list[this.i];this.countEl.textContent=`Câu ${this.i+1} / ${this.list.length} · Điểm: ${this.score}`,this.qEl.textContent=e.q;let t=eu(e.a.map((e,t)=>({t:e,k:t})));this.aEl.innerHTML=``;for(let e of t){let t=document.createElement(`button`);t.textContent=e.t,t.onclick=()=>this.answer(e.k,t),this.aEl.appendChild(t)}this.speech.speak(e.q)}answer(e,t){let n=this.list[this.i];if([...this.aEl.children].forEach(e=>e.disabled=!0),e===n.ok)this.score++,Gl(`quiz`),t.classList.add(`right`),this.fbEl.textContent=`Đúng rồi! ${n.why}`,this.confetti();else{t.classList.add(`wrong`);let e=[...this.aEl.children].find(e=>e.textContent===n.a[n.ok]);e&&e.classList.add(`right`),this.fbEl.textContent=`Chưa đúng rồi. ${n.why}`}this.speech.speak(this.fbEl.textContent),this.countEl.textContent=`Câu ${this.i+1} / ${this.list.length} · Điểm: ${this.score}`,this.nextBtn.hidden=!1,this.nextBtn.textContent=this.i===this.list.length-1?`Xem kết quả`:`Câu tiếp`,this.onShow&&this.onShow(n.show)}finish(){let e=this.list.length;this.countEl.textContent=`Kết quả`,this.qEl.textContent=this.score===e?`Tuyệt vời! Bé trả lời đúng cả ${e} câu!`:`Bé trả lời đúng ${this.score} / ${e} câu!`,this.aEl.innerHTML=``;let t=document.createElement(`button`);t.textContent=`Chơi lại`,t.onclick=()=>this.open(),this.aEl.appendChild(t),this.fbEl.textContent=this.score>=e-1?`Bé là nhà thiên văn nhí rồi đấy!`:`Hãy xem Chuyến du hành rồi thử lại nhé!`,this.speech.speak(`${this.qEl.textContent} ${this.fbEl.textContent}`),this.score>=e-1&&this.confetti(80)}confetti(e=36){if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let t=[`#ffb547`,`#7cc8ff`,`#6fe0a8`,`#ff7aa8`,`#c9a7ff`];for(let n=0;n<e;n++){let e=document.createElement(`i`);e.className=`confetti`,e.style.left=`${Math.random()*100}vw`,e.style.background=t[n%t.length],e.style.animationDuration=`${1.6+Math.random()*1.6}s`,e.style.animationDelay=`${Math.random()*.4}s`,document.body.appendChild(e),setTimeout(()=>e.remove(),3800)}}},nu=[[`Mặt Trăng`,1.62,`#c9ccd6`],[`Sao Thủy`,3.7,`#b8b2a8`],[`Sao Hỏa`,3.71,`#e0703f`],[`Sao Kim`,8.87,`#e8c98a`],[`Sao Thiên Vương`,8.87,`#9fe3ee`],[`Trái Đất`,9.81,`#4aa3ff`],[`Sao Thổ`,10.44,`#e8d29a`],[`Sao Hải Vương`,11.15,`#5a7dff`],[`Sao Mộc`,24.79,`#d8a46a`],[`Mặt Trời`,274,`#ffb547`]],ru=(e,t=0)=>new Intl.NumberFormat(`vi-VN`,{maximumFractionDigits:t,minimumFractionDigits:t}).format(e);function iu(e,t){e.innerHTML=`
    <div class="lab-card">
      <p class="lab-title">Thí nghiệm: cân nặng của ${t?`bé`:`bạn`} trên các thế giới</p>
      <label class="lab-input">Ở nhà ${t?`bé`:`bạn`} nặng <input type="number" id="w-kg" min="5" max="200" value="${t?25:60}" inputmode="numeric"> kg</label>
      <div class="w-bars" id="w-bars"></div>
      <p class="lab-note">Cân đo lực hút của hành tinh lên cơ thể. Khối lượng của ${t?`bé`:`bạn`} không đổi ở đâu cũng vậy; chỉ số trên cân thay đổi. Cột "Nhảy cao" so với ở Trái Đất.</p>
    </div>`;let n=e.querySelector(`#w-kg`),r=e.querySelector(`#w-bars`),i=()=>{let e=Math.max(1,Math.min(300,parseFloat(n.value)||0));r.innerHTML=nu.map(([t,n,r])=>{let i=e*n/9.81,a=Math.min(100,n/24.79*100),o=9.81/n;return`<div class="w-row"><span class="w-name">${t}</span><span class="w-bar"><i style="width:${a}%;background:${r}"></i></span><b>${ru(i,+(i<10))} kg</b><small>nhảy ×${ru(o,o<1?2:1)}</small></div>`}).join(``)};n.addEventListener(`input`,i),i()}function au(e,t){e.innerHTML=`
    <div class="lab-card">
      <p class="lab-title">Thí nghiệm: khẩu pháo của Newton</p>
      <canvas class="cannon" width="600" height="420"></canvas>
      <div class="cannon-ctl">
        <label for="c-v">Tốc độ bắn: <b id="c-vt">5,0 km/s</b></label>
        <input type="range" id="c-v" min="2" max="12" step="0.1" value="5">
        <button class="chip solid" id="c-fire">Bắn!</button>
      </div>
      <p class="lab-note" id="c-out">${t?`Kéo thanh trượt rồi bấm Bắn. Thử bắn chậm, rồi nhanh dần, xem viên đạn bay thế nào!`:`Thử 4 km/s, 7,6 km/s (quỹ đạo tròn ở độ cao 500 km) và 11 km/s (thoát ly).`}</p>
    </div>`;let n=e.querySelector(`canvas`),r=n.getContext(`2d`),i=e.querySelector(`#c-v`),a=e.querySelector(`#c-vt`),o=e.querySelector(`#c-out`),s=6371,c=398600,l=[],u=null,d=n.width,f=n.height,p=d/2,m=f*.58,h=f*.33/s,g=e=>{r.clearRect(0,0,d,f),r.fillStyle=`#05070f`,r.fillRect(0,0,d,f);for(let e=0;e<60;e++)r.fillStyle=`rgba(255,255,255,`+(.2+e*37%10/20)+`)`,r.fillRect(e*97%d,e*53%f,1.2,1.2);let t=r.createRadialGradient(p-30,m-40,10,p,m,s*h);t.addColorStop(0,`#5aa8ff`),t.addColorStop(1,`#1b4f9a`),r.fillStyle=t,r.beginPath(),r.arc(p,m,s*h,0,Math.PI*2),r.fill(),r.strokeStyle=`rgba(120,190,255,0.5)`,r.lineWidth=6,r.beginPath(),r.arc(p,m,s*h+4,0,Math.PI*2),r.stroke(),r.fillStyle=`#8a7a66`,r.beginPath(),r.moveTo(p-26,m-s*h+6),r.lineTo(p,m-6871*h),r.lineTo(p+26,m-s*h+6),r.fill(),r.fillStyle=`#ffb547`,r.fillRect(p-2,m-6871*h-6,16,6);let n=[`rgba(255,181,71,0.85)`,`rgba(124,200,255,0.85)`,`rgba(111,224,168,0.85)`,`rgba(255,143,184,0.85)`];l.forEach((e,t)=>{r.strokeStyle=n[t%4],r.lineWidth=2,r.beginPath(),e.forEach(([e,t],n)=>n?r.lineTo(p+e*h,m-t*h):r.moveTo(p+e*h,m-t*h)),r.stroke()}),e&&(r.fillStyle=`#fff`,r.beginPath(),r.arc(p+e[0]*h,m-e[1]*h,4,0,Math.PI*2),r.fill())};i.addEventListener(`input`,()=>a.textContent=`${ru(parseFloat(i.value),1)} km/s`),e.querySelector(`#c-fire`).addEventListener(`click`,()=>{cancelAnimationFrame(u);let e=parseFloat(i.value),n=0,r=6871,a=e,d=0,f=[[n,r]];l.push(f),l.length>4&&l.shift();let p=(e,t)=>{let n=Math.hypot(e,t),r=-398600/(n*n*n);return[r*e,r*t]},[m,h]=p(n,r),_=0,v=Math.atan2(n,r),y=0,b=null,x=Math.sqrt(c/6871),S=Math.sqrt(2*c/6871),C=()=>{for(let t=0;t<40&&!b;t++){n+=a*2+.5*m*2*2,r+=d*2+.5*h*2*2;let[i,o]=p(n,r);a+=.5*(m+i)*2,d+=.5*(h+o)*2,m=i,h=o,y+=2;let c=Math.atan2(n,r),l=c-v;l>Math.PI&&(l-=2*Math.PI),l<-Math.PI&&(l+=2*Math.PI),_+=l,v=c,t%4==0&&f.push([n,r]);let u=Math.hypot(n,r);u<s?b=`fall`:Math.abs(_)>2*Math.PI?b=`orbit`:(u>s*3.2||y>4e4)&&(b=e>=S?`escape`:`orbit`)}if(g([n,r]),!b)u=requestAnimationFrame(C);else{let n={fall:t?`Viên đạn rơi xuống đất sau khi bay được ${ru(Math.abs(_)*s/1e3,1)} nghìn km. Bắn nhanh hơn nữa xem!`:`Rơi xuống cách chân núi ${ru(Math.abs(_)*s,0)} km. Cần ~${ru(x,2)} km/s để bay vòng.`,orbit:t?`Tuyệt! Viên đạn cứ rơi mà không bao giờ chạm đất: nó đã thành vệ tinh, giống Mặt Trăng và trạm ISS!`:`Vào quỹ đạo (${e>=x*.995&&e<=x*1.005?`gần tròn`:`elip`}): viên đạn rơi tự do liên tục nhưng mặt đất cong đi kịp.`,escape:t?`Nhanh quá! Viên đạn thoát khỏi sức hút của Trái Đất và bay vào vũ trụ.`:`Vượt vận tốc thoát ly ${ru(S,2)} km/s: quỹ đạo hyperbol, không quay lại.`}[b];o.textContent=n}};C()}),g()}function ou(e,t,n,r,i){let a=Math.min(t,n)*.38,o=t/2,s=n/2;e.clearRect(0,0,t,n),e.fillStyle=`#04060d`,e.fillRect(0,0,t,n),e.fillStyle=`#1a1d26`,e.beginPath(),e.arc(o,s,a,0,Math.PI*2),e.fill();let c=Math.cos(r*Math.PI/180),l=r<180,u=[],d=[];for(let e=-a;e<=a;e+=1){let t=Math.sqrt(Math.max(0,a*a-e*e)),n=l?t*c:-t,r=l?t:-t*c;u.push([o+n,s+e]),d.push([o+r,s+e])}e.save(),e.beginPath(),d.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n));for(let t=u.length-1;t>=0;t--)e.lineTo(u[t][0],u[t][1]);if(e.closePath(),e.clip(),i&&i.complete&&i.naturalWidth)e.drawImage(i,i.naturalWidth*.25,0,i.naturalWidth*.5,i.naturalHeight,o-a,s-a,2*a,2*a);else{let t=e.createRadialGradient(o-a*.3,s-a*.3,a*.1,o,s,a);t.addColorStop(0,`#f2f2ee`),t.addColorStop(1,`#a9aab0`),e.fillStyle=t,e.fillRect(o-a,s-a,2*a,2*a)}e.restore()}function su(e,t,n,r,i,a,o){e.clearRect(0,0,t,n);let s=Math.max(0,Math.min(1,(r+i-a)/(2*r))),c=Math.round(70-66*s*s);e.fillStyle=`rgb(${Math.round(c*.45)},${Math.round(c*.7)},${c+30})`,e.fillRect(0,0,t,n);let l=Math.min(t,n)*.3/r,u=t/2,d=n/2;if(s>.97){let i=e.createRadialGradient(u,d,r*l,u,d,r*l*2.6);i.addColorStop(0,`rgba(255,250,235,0.85)`),i.addColorStop(1,`rgba(255,250,235,0)`),e.fillStyle=i,e.fillRect(0,0,t,n)}return e.fillStyle=`#fff3c4`,e.shadowColor=`#ffd36a`,e.shadowBlur=18,e.beginPath(),e.arc(u,d,r*l,0,Math.PI*2),e.fill(),e.shadowBlur=0,e.fillStyle=`#0a0b10`,e.beginPath(),e.arc(u+o*a*l,d-o*a*l*.25,i*l,0,Math.PI*2),e.fill(),s}function cu(e,t,n,r,i,a){e.clearRect(0,0,t,n),e.fillStyle=`#03040a`,e.fillRect(0,0,t,n);let o=Math.min(t,n)*.42/r.penumbra,s=t/2,c=n/2;e.fillStyle=`rgba(120,120,140,0.18)`,e.beginPath(),e.arc(s,c,r.penumbra*o,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(150,40,20,0.35)`,e.beginPath(),e.arc(s,c,r.umbra*o,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(255,255,255,0.25)`,e.setLineDash([3,4]),e.beginPath(),e.arc(s,c,r.umbra*o,0,Math.PI*2),e.stroke(),e.setLineDash([]);let l=s+i*r.sep*o,u=c+i*r.sep*o*.2,d=r.sM*o,f=Math.max(0,Math.min(1,(r.umbra+r.sM-r.sep)/(2*r.sM)));return e.save(),e.beginPath(),e.arc(l,u,d,0,Math.PI*2),e.clip(),a&&a.complete&&a.naturalWidth?e.drawImage(a,a.naturalWidth*.25,0,a.naturalWidth*.5,a.naturalHeight,l-d,u-d,2*d,2*d):(e.fillStyle=`#d8d8dc`,e.fill()),e.fillStyle=`rgba(120,25,8,${.85*f})`,e.beginPath(),e.arc(s,c,r.umbra*o,0,Math.PI*2),e.fill(),e.restore(),e.fillStyle=`rgba(255,255,255,0.55)`,e.font=`11px "Be Vietnam Pro", sans-serif`,e.fillText(`bóng tối`,s-22,c+r.umbra*o-8),e.fillText(`bóng nửa tối`,s-34,c+r.penumbra*o-8),f}var lu=e=>document.getElementById(e),uu=(e,t=0)=>new Intl.NumberFormat(`vi-VN`,{maximumFractionDigits:t,minimumFractionDigits:t}).format(e),du=e=>String(e).padStart(2,`0`),fu=e=>{let t=Et(e);return`${du(t.getDate())}/${du(t.getMonth()+1)}/${t.getFullYear()}`},pu=e=>{let t=Et(e);return`${du(t.getHours())}:${du(t.getMinutes())} · ${fu(e)}`},mu=e=>`${Math.floor(e)} giờ ${du(Math.round(e%1*60)%60)} phút`,hu=Kt.find(e=>e.id===`earth`).el,gu=(e,t,n)=>new L(e,t,n),_u=class{constructor({universe:e,time:t,hud:n}){this.u=e,this.time=t,this.hud=n,this.active=null,this.el=document.createElement(`div`),this.el.className=`lab-bar glass`,this.el.hidden=!0,this.el.innerHTML=`
      <div class="lab-head">
        <p class="lab-kicker">Thí nghiệm</p>
        <h3 id="lab-title"></h3>
      </div>
      <p class="lab-cap" id="lab-cap"></p>
      <div class="lab-body">
        <canvas id="lab-canvas" width="300" height="220" hidden></canvas>
        <div class="lab-read" id="lab-read"></div>
      </div>
      <div class="lab-actions">
        <button class="chip ghost" id="lab-why">Vì sao vậy?</button>
        <button class="chip ghost" id="lab-extra" hidden></button>
        <button class="chip solid" id="lab-stop">Kết thúc</button>
      </div>`,lu(`hud`).appendChild(this.el),this.canvas=this.el.querySelector(`#lab-canvas`),this.ctx=this.canvas.getContext(`2d`),this.el.querySelector(`#lab-stop`).onclick=()=>this.stop(),this.el.querySelector(`#lab-why`).onclick=()=>this.onWhy&&this.onWhy(),this.readT=0,this.defs=this.build()}get kid(){return this.hud.kid}get solar(){return this.u.solar}get earth(){return this.u.solar.earth}sunDir(){return this.earth.root.position.clone().negate().normalize()}run(e,t){if(e&&e.startsWith(`go:`))return this.stop(!0),this.onGo&&this.onGo(e.slice(3)),!0;let n=this.defs[e];if(!n)return!1;this.stop(!0),this.saved={jd:this.time.jd,rate:Math.abs(this.time.rate),playing:this.time.playing,scale:this.solar.scaleS},this.time.reverse=!1,this.time.playing=!0,this.active={id:e,def:n,q:t,state:{}},lu(`lab-title`).textContent=n.title,lu(`lab-cap`).textContent=this.kid&&n.kid||n.cap,this.canvas.hidden=!n.canvas;let r=this.el.querySelector(`#lab-extra`);return r.hidden=!n.extra,n.extra&&(r.textContent=n.extra.label(this.active.state),r.onclick=()=>{n.extra.click(this.active.state),r.textContent=n.extra.label(this.active.state)}),this.el.hidden=!1,document.body.classList.add(`labbing`),n.start.call(this,this.active.state),this.readT=1,!0}stop(e=!1){if(!this.active)return;let{def:t,state:n}=this.active;t.stop&&t.stop.call(this,n),t.restoreTime&&this.saved&&(this.time.jd=this.saved.jd,this.time.setRate(this.saved.rate)),this.active=null,this.el.hidden=!0,document.body.classList.remove(`labbing`),this.u.engine.controls.enabled=!0,e||this.onStop&&this.onStop()}update(e){if(!this.active)return;let{def:t,state:n}=this.active;if(t.update&&t.update.call(this,n,e),this.readT+=e,this.readT>.25&&t.read){this.readT=0;let e=t.read.call(this,n),r=lu(`lab-read`);r.innerHTML!==e&&(r.innerHTML=e)}}line(e,t=.9){let n=new q().setFromPoints([gu(0,0,0),gu(1,0,0)]),r=new R(n,new m({color:e,transparent:!0,opacity:t,depthWrite:!1}));return r.frustumCulled=!1,this.solar.scene.add(r),r}setLine(e,t,n){let r=e.geometry.attributes.position;r.setXYZ(0,t.x,t.y,t.z),r.setXYZ(1,n.x,n.y,n.z),r.needsUpdate=!0}drop(e){e&&(e.parent&&e.parent.remove(e),e.geometry&&e.geometry.dispose())}rows(e){return`<dl class="kv">${e.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)}</dl>`}focusEarthLevel(){this.earth.tideMode=!1}vnDir(){return this.earth.pin.getWorldPosition(new L).sub(this.earth.root.position).normalize()}moonImg(){let e=this.earth.moonMat.uniforms.map.value;return e&&e.image}build(){let e=this,t=(t,n={})=>e.u.realm!==`solar`&&e.u.solar.bodies.has(t)?e.u.switchRealm(`solar`,t,n.dist,n.dir,!0):e.u.select(t,n),n=(n,r,i,a,o={})=>({title:r,cap:i,kid:a,start(){e.focusEarthLevel(),e.u.solar.bodies.has(n)?t(n,o):e.u.select(n,o)}});return{daynight:{title:`Ngày và đêm`,cap:`Quan sát đường ranh giới sáng tối trượt qua Việt Nam (chấm đỏ) khi Trái Đất tự quay. Mỗi giây ≈ 2 giờ.`,kid:`Nhìn chấm đỏ Việt Nam nhé: khi nó quay vào phía có nắng là ban ngày, quay ra phía tối là ban đêm.`,start(){e.focusEarthLevel();let n=e.sunDir(),r=new L().crossVectors(n,gu(0,1,0)).normalize();t(`earth`,{dist:3.1,dir:r.multiplyScalar(.8).add(n.multiplyScalar(.55)).add(gu(0,.35,0))}),e.time.setRate(1/12)},read(){let t=e.vnDir().dot(e.sunDir()),n=t>.1?`ban ngày`:t<-.1?`ban đêm`:t>=0?`chiều tối / hoàng hôn`:`rạng sáng / bình minh`,r=Et(e.time.jd);return e.rows([[`Giờ ở Việt Nam`,`${du((r.getUTCHours()+7)%24)}:${du(r.getUTCMinutes())}`],[`Việt Nam đang là`,`<span class="badge ${t>0?`warm`:``}">${n}</span>`],[`Độ cao Mặt Trời buổi trưa hôm nay`,`${uu(90-Math.abs(16-ms(e.time.jd)),0)}°`]])}},seasons:{title:`Vì sao có mùa`,cap:`Trục Trái Đất (vàng) luôn chỉ về một hướng trong không gian. Theo dõi điểm nắng chiếu thẳng đứng dịch giữa hai chí tuyến trong một năm. Mỗi giây ≈ 1 tuần.`,kid:`Que vàng là trục Trái Đất, lúc nào cũng nghiêng về một phía. Xem chấm sáng nơi nắng chiếu thẳng chạy lên chạy xuống giữa hai vòng màu nhé!`,start(){e.focusEarthLevel(),e.earth.seasonAids.visible=!0,e.earth.subsolar.visible=!0,t(`earth`,{dist:5.2,dir:gu(1,.22,.12)}),e.time.setRate(7)},stop(){e.earth.seasonAids.visible=!1,e.earth.subsolar.visible=!1},read(){let t=e.time.jd,n=ms(t),r=hs(t,16),i=Ot(hu,t,{}),a=(Math.atan2(-i.y,-i.x)/Y+360)%360,o=a<90?`Xuân`:a<180?`Hạ (hè)`:a<270?`Thu`:`Đông`,s=gs(t);return e.rows([[`Ngày`,fu(t)],[`Nắng chiếu thẳng ở vĩ độ`,`${uu(Math.abs(n),1)}° ${n>=0?`Bắc`:`Nam`}`],[`Mùa ở Bắc bán cầu (thiên văn)`,`<span class="badge warm">${o}</span>`],[`Ban ngày ở miền Trung Việt Nam`,mu(r)],[`Cách Mặt Trời`,`${uu(s/1e6,1)} triệu km`]])+`<div class="meter" title="Vĩ độ nắng chiếu thẳng"><span style="width:${(n+23.44)/46.88*100}%"></span></div><p class="lab-mini">Chí tuyến Nam ← → Chí tuyến Bắc</p>`}},moonphase:{title:`Các pha của Mặt Trăng`,cap:`Nhìn từ trên cao: Mặt Trời luôn chiếu sáng nửa Mặt Trăng. Ô bên trái là hình Mặt Trăng bé thấy từ Việt Nam. Mỗi giây ≈ 1 ngày.`,kid:`Từ trên cao, Mặt Trăng lúc nào cũng sáng một nửa. Ô nhỏ cho bé thấy hình Mặt Trăng nhìn từ nhà mình đổi dần mỗi ngày.`,canvas:!0,start(){e.focusEarthLevel(),t(`earth`,{dist:15,dir:gu(.05,1,.22)}),e.time.setRate(1)},update(){let t=e.earth.phase;t&&ou(e.ctx,e.canvas.width,e.canvas.height,t.elong,e.moonImg())},read(){let t=e.earth.phase;return t?e.rows([[`Ngày`,fu(e.time.jd)],[`Pha`,`<span class="badge warm">${t.name}</span>`],[`Phần được chiếu sáng`,`${uu(t.illum*100,0)} %`],[`Ngày âm lịch (ước tính)`,`≈ ${t.lunarDay}`]]):``}},tide:{title:`Thủy triều`,cap:`Lớp nước được phóng đại để thấy hai chỗ phồng: hướng về Mặt Trăng và phía đối diện. Bờ biển Việt Nam đi qua hai chỗ phồng mỗi ngày. Mỗi giây ≈ 1 giờ.`,kid:`Nước biển phồng lên hai bên. Trái Đất quay nên bờ biển Việt Nam lần lượt đi qua chỗ phồng (nước lên) rồi chỗ thấp (nước xuống).`,start(){e.u.goLevel(`tide`),e.time.setRate(1/24)},update(t){let n=e.earth.tide.material.uniforms,r=e.vnDir(),i=r.dot(n.uMoonDir.value),a=r.dot(n.uSunDir.value),o=n.uAm.value*(1.5*i*i-.5)+n.uAs.value*(1.5*a*a-.5);t.trend=t.h===void 0?0:o-t.h,t.h=o},read(t){let n=e.earth.tideInfo;return e.rows([[`Mực nước lý thuyết ở bờ biển Việt Nam`,`${t.h>=0?`+`:``}${uu((t.h||0)*100,1)} cm`],[`Đang`,t.trend>0?`<span class="badge">nước lên ↑</span>`:`<span class="badge warm">nước xuống ↓</span>`],[`Kiểu triều hôm nay`,n.align>.85?`Triều cường`:n.align<.2?`Triều kém`:`Trung gian`]])+`<p class="lab-mini">Mực nước thật còn phụ thuộc hình dạng bờ, vịnh và độ sâu biển.</p>`}},springneap:{title:`Triều cường và triều kém`,cap:`Mũi tên trắng chỉ Mặt Trăng, mũi tên vàng chỉ Mặt Trời. Khi hai mũi tên thẳng hàng (trăng non, trăng tròn) chỗ phồng cao nhất. Mỗi giây ≈ 1 ngày.`,kid:`Khi hai mũi tên trắng và vàng nằm trên cùng một đường thẳng, nước biển dâng cao nhất: triều cường!`,start(){e.earth.tideMode=!0,t(`earth`,{dist:12,dir:gu(.1,1,.25)}),e.time.setRate(1)},stop(){e.earth.tideMode=!1},read(){let t=e.earth.tideInfo,n=e.earth.phase;return e.rows([[`Ngày`,fu(e.time.jd)],[`Pha Mặt Trăng`,n?n.name:``],[`Độ thẳng hàng Mặt Trăng–Mặt Trời`,`${uu(t.align*100,0)} %`],[`Chỗ phồng dưới Mặt Trăng`,`${uu(t.bulge*100,1)} cm`],[`Kiểu triều`,`<span class="badge ${t.align>.85?`warm`:``}">${t.align>.85?`Triều cường`:t.align<.2?`Triều kém`:`Trung gian`}</span>`]])+`<div class="meter"><span style="width:${t.align*100}%"></span></div>`}},"solar-eclipse":{title:`Nhật thực`,cap:`Mô phỏng tự tính lần nhật thực kế tiếp từ quỹ đạo thật. Vệt tối trên Trái Đất là bóng Mặt Trăng; ô bên trái là bầu trời nhìn từ tâm vệt bóng.`,kid:`Xem cái bóng tròn của Mặt Trăng lướt trên Trái Đất. Ô nhỏ là Mặt Trời bị Mặt Trăng che dần, nhìn từ mặt đất. Nhớ: không bao giờ nhìn thẳng Mặt Trời thật!`,canvas:!0,restoreTime:!0,start(n){e.focusEarthLevel();let r=ds(e.time.jd);if(n.e=r,!r)return;e.time.jd=r.jd-.11,e.time.setRate(1/360);let i=wt(r.jd,{}),a=Ot(hu,r.jd,{}),o={x:-a.x*Rt,y:-a.y*Rt,z:-a.z*Rt},s=new L(i.x-o.x,i.y-o.y,i.z-o.z).normalize(),c=new L(i.x,i.y,i.z),l=-c.dot(s),u=c.clone().addScaledVector(s,l),d=Math.sqrt(Math.max(0,40678884-u.lengthSq()));n.obs=u.addScaledVector(s,-d);let f=Ct(o,new L).normalize();t(`earth`,{dist:3.3,dir:f.add(gu(0,.25,0)).normalize(),duration:1.6})},update(t){if(!t.e)return;let n=e.time.jd,r=wt(n,{}),i=Ot(hu,n,{}),a=new L(-i.x*Rt,-i.y*Rt,-i.z*Rt),o=new L(r.x,r.y,r.z),s=a.clone().sub(t.obs),c=o.clone().sub(t.obs),l=s.angleTo(c),u=Math.asin(696e3/s.length()),d=Math.asin(1737.4/c.length());t.cover=su(e.ctx,e.canvas.width,e.canvas.height,u,d,l,n<t.e.jd?-1:1)},read(t){return t.e?e.rows([[`Nhật thực`,`<span class="badge alert">${t.e.type}</span>`],[`Cực đại lúc`,pu(t.e.jd)],[`Thời gian mô phỏng`,pu(e.time.jd)],[`Mặt Trời bị che`,`${uu((t.cover||0)*100,0)} % đường kính`]])+`<p class="lab-mini">Giờ hiển thị theo giờ máy của bạn. Đường đi của bóng mang tính minh họa.</p>`:`<p>Không tìm thấy nhật thực trong 3 năm tới.</p>`}},"lunar-eclipse":{title:`Nguyệt thực`,cap:`Mô phỏng tự tìm lần nguyệt thực kế tiếp. Ô bên trái cho thấy Mặt Trăng đi qua bóng tròn của Trái Đất; Mặt Trăng đỏ dần vì ánh hoàng hôn lọt qua khí quyển Trái Đất.`,kid:`Bóng của Trái Đất phủ lên Mặt Trăng. Bóng luôn có mép tròn, vì Trái Đất hình cầu! Mặt Trăng đỏ lên như quả hồng chín.`,canvas:!0,restoreTime:!0,start(n){e.focusEarthLevel();let r=fs(e.time.jd);if(n.e=r,!r)return;e.time.jd=r.jd-.12,e.time.setRate(1/200);let i=e.earth.moonRadius;t(`moon`,{dist:i*5,dir:gu(.25,.3,1),duration:1.6})},update(t){if(!t.e)return;let n=ls(e.time.jd);t.inU=cu(e.ctx,e.canvas.width,e.canvas.height,n,e.time.jd<t.e.jd?-1:1,e.moonImg())},read(t){return t.e?e.rows([[`Nguyệt thực`,`<span class="badge alert">${t.e.type}</span>`],[`Cực đại lúc`,pu(t.e.jd)],[`Thời gian mô phỏng`,pu(e.time.jd)],[`Mặt Trăng trong bóng tối`,`${uu((t.inU||0)*100,0)} %`]]):`<p>Không tìm thấy nguyệt thực trong 4 năm tới.</p>`}},"tidal-lock":{title:`Mặt Trăng quay một mặt`,cap:`Lá cờ đỏ cắm ở mặt gần của Mặt Trăng. Đi hết một vòng quanh Trái Đất, Mặt Trăng cũng tự quay đúng một vòng, nên lá cờ luôn chỉ về Trái Đất. Mỗi giây ≈ 1 ngày.`,kid:`Nhìn lá cờ đỏ trên Mặt Trăng: dù Mặt Trăng đi tới đâu, lá cờ vẫn chỉ về Trái Đất!`,start(n){e.focusEarthLevel(),e.earth.flag.visible=!0,t(`earth`,{dist:13,dir:gu(.05,1,.08)}),e.time.setRate(1),n.jd0=e.time.jd},stop(){e.earth.flag.visible=!1},read(t){let n=e.time.jd-t.jd0,r=n/27.3217*360%360;return e.rows([[`Đã trôi qua`,`${uu(n,1)} ngày`],[`Mặt Trăng đã đi quanh Trái Đất`,`${uu(r,0)}°`],[`Mặt Trăng đã tự quay`,`${uu(r,0)}°`]])+`<p class="lab-mini">Hai con số luôn bằng nhau: chu kỳ tự quay = chu kỳ quỹ đạo = 27,32 ngày.</p>`}},light:{title:`Tia sáng rời Mặt Trời`,cap:`Quả cầu sáng lan ra với đúng tốc độ ánh sáng (299 792 km/s). Mỗi giây thật ≈ 2 phút mô phỏng.`,kid:`Quả cầu sáng là ánh sáng vừa rời Mặt Trời. Đếm xem bao lâu nó mới tới Trái Đất nhé!`,start(t){e.focusEarthLevel(),e.u.goLevel(`solar`),e.time.setRate(2/1440),t.jd0=e.time.jd,t.mesh=new K(new F(1,96,48),new J({transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`#include <common>
                #include <logdepthbuf_pars_vertex>
                varying vec3 vN; varying vec3 vV;
                void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = -mv.xyz; gl_Position = projectionMatrix*mv;
                #include <logdepthbuf_vertex>
                }`,fragmentShader:`#include <logdepthbuf_pars_fragment>
                varying vec3 vN; varying vec3 vV;
                void main(){ float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); float a = 0.012 + pow(f, 4.0) * 1.2;
                gl_FragColor = vec4(vec3(0.8, 0.92, 1.0) * a * 1.8, 1.0);
                #include <logdepthbuf_fragment>
                }`})),e.solar.scene.add(t.mesh),t.hit={}},update(t){let n=(e.time.jd-t.jd0)*86400*Pt/Rt;t.au=n;let r=Math.max(e.solar.sunR*1.01,Nt(Math.max(n,1e-4),e.solar.scaleS));t.mesh.scale.setScalar(r);for(let r of e.solar.planets)!t.hit[r.data.id]&&n>=r.helio.r&&(t.hit[r.data.id]=r.helio.r*Rt/Pt,r.data.id===`earth`&&e.hud.toast(e.kid?`Ánh sáng đã tới Trái Đất!`:`Ánh sáng tới Trái Đất sau 8 phút 19 giây`,2800))},stop(t){e.drop(t.mesh)},read(t){let n=(e.time.jd-t.jd0)*86400,r=Math.floor(n/60),i=Math.floor(n%60),a=e.solar.planets.filter(e=>!e.data.dwarf).map(e=>[e.data.name,t.hit[e.data.id]===void 0?`…`:`<span class="badge">${Math.floor(t.hit[e.data.id]/60)} phút ${Math.round(t.hit[e.data.id]%60)} giây</span>`]);return e.rows([[`Ánh sáng đã đi`,`${r} phút ${du(i)} giây · ${uu(t.au||0,2)} AU`],...a])}},lineup:{title:`Xếp hàng kích thước thật`,cap:`Các hành tinh xếp cạnh nhau theo đúng tỉ lệ bán kính thật. Cung sáng khổng lồ bên trái là một phần Mặt Trời. Kéo để xoay, cuộn để phóng to.`,kid:`Đây là kích thước thật của các hành tinh! Tìm xem Trái Đất ở đâu nhé, nó nhỏ hơn bé tưởng đấy.`,start(){e.focusEarthLevel(),e.solar.lineup.visible=!0,t(`lineup`,{dist:150,dir:gu(0,.12,1),duration:2.4})},stop(){e.solar.lineup.visible=!1,e.u.select(`earth`,{duration:2.4})},read(){return e.rows([[`Mặt Trời`,`109 × Trái Đất`],[`Sao Mộc`,`11,2 ×`],[`Sao Thổ (không kể vành)`,`9,4 ×`],[`Sao Thiên Vương, Hải Vương`,`≈ 4 ×`],[`Mặt Trăng`,`0,27 ×`]])}},race:{title:`Cuộc đua quanh Mặt Trời`,cap:`Đếm số vòng mỗi hành tinh chạy được. Hành tinh gần Mặt Trời chạy vòng nhỏ và nhanh hơn (định luật Kepler 3: T² = a³). Mỗi giây ≈ 2 tháng.`,kid:`Cuộc đua bắt đầu! Hành tinh nào chạy được nhiều vòng nhất? Hành tinh ở gần Mặt Trời chạy nhanh lắm.`,start(n){e.focusEarthLevel(),t(`sun`,{dist:e.solar.extent()*.3,dir:gu(0,1,.3),duration:2.4}),e.time.setRate(60),n.jd0=e.time.jd,n.last={},n.acc={}},update(t){for(let n of e.solar.planets){let e=n.data.id,r=Math.atan2(n.helio.y,n.helio.x);if(t.last[e]!==void 0){let n=r-t.last[e];n<-Math.PI&&(n+=2*Math.PI),n>Math.PI&&(n-=2*Math.PI),t.acc[e]=(t.acc[e]||0)+n}t.last[e]=r}},read(t){let n=(e.time.jd-t.jd0)/365.25,r=e.solar.planets.filter(e=>!e.data.dwarf).map(e=>{let n=(t.acc[e.data.id]||0)/(2*Math.PI),r=(e.helio.a||e.data.el[0])**1.5;return[e.data.name,`<b>${uu(n,n<1?2:1)}</b> vòng <small class="dim">(1 năm = ${r<2?uu(r*365.25,0)+` ngày`:uu(r,1)+` năm TĐ`})</small>`]});return e.rows([[`Thời gian đã trôi`,`${uu(n,1)} năm Trái Đất`],...r])}},retrograde:{title:`Sao Hỏa "đi lùi"`,cap:`Camera đặt ở Trái Đất, nhìn về phía Sao Hỏa trên nền sao. Vệt đỏ là đường Sao Hỏa vạch ra trên bầu trời quanh lần xung đối kế tiếp. Mỗi giây ≈ 2,5 ngày.`,kid:`Bé đang đứng trên Trái Đất nhìn lên trời. Xem Sao Hỏa vẽ một vòng lạ: nó như quay đầu đi lùi rồi lại đi tiếp!`,restoreTime:!0,start(t){e.focusEarthLevel();let n=ps(e.time.jd);t.opp=n,e.time.jd=n-85,e.time.setRate(2.5),e.u.select(`earth`,{dist:3,duration:.6}),t.dirs=[],t.trail=new R(new q,new m({color:`#ff7a4a`,transparent:!0,opacity:.95,depthWrite:!1})),t.trail.frustumCulled=!1,e.solar.scene.add(t.trail);let r=Ot(hu,n,{}),i=Ot(Kt.find(e=>e.id===`mars`).el,n,{}),a=new L(i.x-r.x,i.y-r.y,i.z-r.z);t.look=Ct(a,new L).normalize(),t.fov=e.u.engine.camera.fov,e.u.engine.camera.fov=38,e.u.engine.camera.updateProjectionMatrix(),t.wait=.7,t.orbits=e.solar.orbitsOn,e.solar.orbitsOn=!1,e.earth.moonRoot.visible=!1,e.earth.moonLabel.visible=!1},update(t,n){let r=e.earth.root.position,i=e.solar.planets.find(e=>e.data.id===`mars`).node.position.clone().sub(r).normalize();if(t.wait-=n,t.wait>0)return;let a=e.u.engine.camera;e.u.engine.controls.enabled=!1,a.position.copy(r).addScaledVector(t.look,1.6).add(gu(0,.25,0)),a.lookAt(a.position.clone().add(t.look)),(!t.dirs.length||t.dirs[t.dirs.length-1].angleTo(i)>.002)&&t.dirs.push(i.clone());let o=t.dirs.map(e=>a.position.clone().addScaledVector(e,60));t.trail.geometry.dispose(),t.trail.geometry=new q().setFromPoints(o);let s=Math.atan2(-i.z,i.x);if(t.lon!==void 0){let e=s-t.lon;e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),t.retro=e<0}t.lon=s},stop(t){e.drop(t.trail),e.solar.orbitsOn=t.orbits!==!1,e.earth.moonRoot.visible=!0;let n=e.u.engine.camera;n.fov=t.fov||45,n.updateProjectionMatrix(),e.u.engine.controls.enabled=!0,e.u.select(`earth`,{dist:3.4,duration:1.2})},read(t){return e.rows([[`Ngày`,fu(e.time.jd)],[`Xung đối`,fu(t.opp)],[`Sao Hỏa đang`,t.retro?`<span class="badge alert">đi lùi (nghịch hành)</span>`:`<span class="badge">đi xuôi</span>`]])}},venus:{title:`Sao Hôm – sao Mai`,cap:`Hai đường ngắm từ Trái Đất: tới Mặt Trời (vàng) và tới Sao Kim (trắng). Góc giữa hai đường không bao giờ vượt quá ~47°, nên Sao Kim chỉ thấy lúc chạng vạng. Mỗi giây ≈ 5 ngày.`,kid:`Hai đường kẻ cho bé thấy: nhìn từ Trái Đất, Sao Kim lúc nào cũng ở gần Mặt Trời, nên chỉ thấy lúc chiều tối hoặc sáng sớm.`,start(n){e.focusEarthLevel(),t(`sun`,{dist:200,dir:gu(0,1,.05),duration:2.4}),e.time.setRate(5),n.l1=e.line(`#ffd36a`),n.l2=e.line(`#f4e7c6`)},update(t){let n=e.earth.root.position,r=e.solar.planets.find(e=>e.data.id===`venus`);e.setLine(t.l1,n,e.solar.sunNode.position),e.setLine(t.l2,n,r.node.position);let i=e.solar.planets.find(e=>e.isEarth).helio,a=r.helio,o=Math.atan2(-i.y,-i.x),s=(Math.atan2(a.y-i.y,a.x-i.x)-o)/Y;s=(s+540)%360-180,t.el=s},stop(t){e.drop(t.l1),e.drop(t.l2)},read(t){let n=t.el||0;return e.rows([[`Ngày`,fu(e.time.jd)],[`Góc Sao Kim cách Mặt Trời`,`${uu(Math.abs(n),1)}°`],[`Thấy vào lúc`,Math.abs(n)<8?`Không thấy (quá gần Mặt Trời)`:n>0?`<span class="badge warm">Chiều tối: sao Hôm</span>`:`<span class="badge">Rạng sáng: sao Mai</span>`]])}},comet:{title:`Sao chổi Halley`,cap:`Tua tới lần sao chổi Halley trở lại năm 2061. Đuôi ion xanh luôn hướng ra xa Mặt Trời; đuôi bụi vàng cong theo đường bay. Mỗi giây ≈ 1 ngày.`,kid:`Đây là sao chổi Halley sẽ quay lại vào năm 2061! Xem cái đuôi: nó luôn chĩa ra xa Mặt Trời, kể cả khi sao chổi đang bay đi.`,restoreTime:!0,start(){e.focusEarthLevel();let n=xs(e.time.jd);e.time.jd=n-110,e.time.setRate(1),t(`halley`,{dist:9,dir:gu(.3,.5,1),duration:2.2})},read(){let t=e.solar.comet;return e.rows([[`Ngày`,fu(e.time.jd)],[`Cách Mặt Trời`,`${uu(t.rAU||0,2)} AU`],[`Mức hoạt động (băng thăng hoa)`,`${uu((t.activity||0)*100,0)} %`]])+`<div class="meter"><span style="width:${(t.activity||0)*100}%"></span></div>`}},aurora:{title:`Cực quang`,cap:`Vòng sáng quanh cực từ phía Bắc nhìn từ phía ban đêm. Bật "bão Mặt Trời" để thấy cực quang mạnh và lan xuống vĩ độ thấp hơn. Mỗi giây ≈ 15 phút.`,kid:`Những dải sáng xanh lục quanh cực Bắc là cực quang! Bấm nút bão Mặt Trời để nó rực rỡ hơn.`,extra:{label:()=>e.earth.aurora.material.uniforms.uStorm.value>.5?`Tắt bão Mặt Trời`:`Bật bão Mặt Trời`,click:()=>{let t=e.earth.aurora.material.uniforms.uStorm;t.value=t.value>.5?0:1}},start(){e.focusEarthLevel();let n=e.sunDir();t(`earth`,{dist:2.4,dir:n.clone().multiplyScalar(-.95).add(gu(0,.75,0)).normalize(),duration:2.2}),e.time.setRate(1/96),e.earth.aurora.material.uniforms.uStorm.value=1},stop(){e.earth.aurora.material.uniforms.uStorm.value=0},read(){let t=e.earth.aurora.material.uniforms.uStorm.value>.5;return e.rows([[`Trạng thái`,t?`<span class="badge alert">Bão từ mạnh</span>`:`<span class="badge">Bình thường</span>`],[`Vòng cực quang ở vĩ độ từ`,t?`≈ 55–62°`:`≈ 66–70°`],[`Màu xanh lục`,`oxy, độ cao 100–250 km`],[`Màu đỏ tím`,`oxy & nitơ, cao hơn`]])}},"sky-color":{title:`Màu của bầu trời`,cap:`Nhìn sát rìa Trái Đất: lớp khí quyển mỏng tán xạ ánh sáng xanh (viền xanh); dải cam là nơi đang bình minh hoặc hoàng hôn, ánh sáng phải đi xuyên lớp khí dày.`,kid:`Viền xanh mỏng bao quanh Trái Đất là bầu trời của chúng ta nhìn từ vũ trụ. Dải màu cam là nơi mọi người đang ngắm hoàng hôn.`,start(){e.focusEarthLevel();let n=e.sunDir(),r=new L().crossVectors(n,gu(0,1,0)).normalize();t(`earth`,{dist:1.75,dir:r.multiplyScalar(1).add(n.clone().multiplyScalar(-.25)).add(gu(0,.15,0)).normalize(),duration:2.2}),e.time.setRate(1/48)},read(){return e.rows([[`Ánh sáng xanh (450 nm)`,`tán xạ mạnh ×5,5`],[`Ánh sáng đỏ (700 nm)`,`tán xạ yếu ×1`],[`Quy luật Rayleigh`,`cường độ ∝ 1/λ⁴`]])}},"star-colors":{title:`Màu và nhiệt độ các ngôi sao`,cap:`Màu mỗi ngôi sao được tính từ nhiệt độ bề mặt thật: đỏ cam ~3 000 K, vàng ~5 800 K, trắng xanh trên 9 000 K.`,kid:`Sao màu đỏ là sao "ấm", sao màu trắng xanh là sao nóng nhất. Mặt Trời của mình màu vàng trắng.`,start(){e.u.realm===`near`?e.u.select(`sun`,{dist:24,dir:gu(.25,.45,1)}):e.u.switchRealm(`near`,`sun`,24,gu(.25,.45,1),e.u.realm===`galaxy`)},read(){let t=[`siriusA`,`vega`,`altair`,`procyon`,`acenA`,`epseri`,`proxima`].map(e=>cn.find(t=>t.id===e)).map(t=>[`<i class="sw-dot" style="--c:${e.hud.starCss(t.temp)}"></i>${t.name}`,`${uu(t.temp)} K`]);return t.splice(4,0,[`<i class="sw-dot" style="--c:${e.hud.starCss(5772)}"></i>Mặt Trời`,`5 772 K`]),e.rows(t)}},"nearest-star":n(`proxima`,`Ngôi sao láng giềng`,`Proxima Centauri cách 4,24 năm ánh sáng. Ánh sáng bé thấy hôm nay đã rời nó từ hơn 4 năm trước.`,`Đây là Proxima Centauri, ngôi sao gần nhất sau Mặt Trời. Ánh sáng của nó đi hơn 4 năm mới tới mắt bé.`),"galaxy-home":n(`sunG`,`Ngôi nhà Ngân Hà`,`Chấm vàng là Mặt Trời trong nhánh Lạp Hộ, cách tâm ~26 700 năm ánh sáng. Ngân Hà xoay, mỗi giây ≈ 2 triệu năm.`,`Chấm vàng nhấp nháy là Mặt Trời. Cả Hệ Mặt Trời của mình nhỏ xíu trong ngôi nhà Ngân Hà khổng lồ này!`,{dist:14e3,dir:gu(.2,1,.5)}),"black-hole":n(`sgra`,`Hố đen Sagittarius A*`,`Kích thước được phóng đại để nhìn thấy. Phía đĩa đang lao về phía ta sáng hơn (Doppler); vòng sáng uốn quanh là ánh sáng bị hấp dẫn bẻ cong.`,`Ở giữa là hố đen, đen kịt vì ánh sáng không thoát ra được. Vòng sáng xung quanh là khí nóng xoáy tròn.`),"real-scale":{title:`Hệ Mặt Trời đúng tỉ lệ`,cap:`Thanh trượt đã chuyển sang "Tỉ lệ thật": các hành tinh nhỏ hơn một điểm ảnh, chỉ còn nhãn tên. Hệ Mặt Trời gần như hoàn toàn trống rỗng.`,kid:`Đây là kích thước và khoảng cách thật! Các hành tinh nhỏ quá nên chỉ còn thấy tên. Vũ trụ rộng mênh mông.`,start(){e.focusEarthLevel(),e.u.goLevel(`solar`),setTimeout(()=>{lu(`scale`).value=1,e.hud.applyScale(1)},2900)},stop(){lu(`scale`).value=e.saved.scale,e.hud.applyScale(e.saved.scale)},read(){return e.rows([[`Trái Đất → Mặt Trời`,`23 481 bán kính Trái Đất`],[`Mặt Trời → Sao Hải Vương`,`≈ 6 450 bán kính Mặt Trời`],[`Thể tích Hệ Mặt Trời là vật chất`,`< 0,000 000 000 1 %`]])}},sun:n(`sun`,`Mặt Trời`,`Bề mặt sôi sục là các hạt đối lưu; vết sẫm là vết đen nơi từ trường mạnh; rìa đĩa tối hơn vì ta nhìn vào lớp khí nguội hơn (tối rìa).`,`Bề mặt Mặt Trời sôi lăn tăn như nồi cháo. Những đốm sẫm là vết đen, vẫn nóng hơn lò nung.`),moon:n(`moon`,`Mặt Trăng`,`Mặt gần của Mặt Trăng: các vùng sẫm là "biển" dung nham đông đặc, vùng sáng là cao nguyên đầy hố va chạm.`,`Những vùng tối trên Mặt Trăng là đồng bằng đá, vùng sáng là núi và hố thiên thạch.`),mars:n(`mars`,`Sao Hỏa`,`Bề mặt giàu sắt oxit; chỏm băng ở cực; vết sẫm dài là hẻm núi Valles Marineris dài ~4 000 km.`,`Sao Hỏa đỏ vì đất đá chứa gỉ sắt. Nhìn kỹ có chỏm băng trắng ở cực.`),saturn:n(`saturn`,`Vành đai Sao Thổ`,`Vành tự đổ bóng lên Sao Thổ và Sao Thổ đổ bóng lên vành. Các khe tối như khe Cassini do cộng hưởng với vệ tinh.`,`Vành đai làm từ hàng tỷ cục băng. Nhìn bóng của vành in lên Sao Thổ nhé.`),jupiter:n(`jupiter`,`Sao Mộc và Vết Đỏ Lớn`,`Các dải mây là dòng gió đông–tây; Vết Đỏ Lớn ở nam bán cầu là xoáy nghịch sống hàng trăm năm. Một ngày chỉ ~10 giờ.`,`Tìm cơn bão hình mắt màu đỏ cam trên Sao Mộc: nó to hơn cả Trái Đất!`),uranus:n(`uranus`,`Sao Thiên Vương nằm nghiêng`,`Trục nghiêng 97,8°: vành và xích đạo gần như vuông góc với quỹ đạo.`,`Sao Thiên Vương nằm nghiêng như đang lăn quanh Mặt Trời.`),pluto:n(`pluto`,`Diêm Vương`,`Hành tinh lùn trong vành đai Kuiper; quỹ đạo nghiêng 17° và cắt quỹ đạo Sao Hải Vương.`,`Diêm Vương nhỏ hơn cả Mặt Trăng, ở rất xa trong vùng băng giá.`),"venus-hot":n(`venus`,`Sao Kim nóng bỏng`,`Lớp mây axit sunfuric dày đặc che kín bề mặt; khí CO₂ tạo hiệu ứng nhà kính đẩy nhiệt độ lên 464 °C.`,`Sao Kim bị bọc trong lớp mây dày như chăn bông, giữ nhiệt làm nó nóng nhất.`),iss:n(`iss`,`Trạm vũ trụ ISS`,`Trạm bay ở độ cao ~420 km, 7,66 km/s, một vòng ~92 phút; đường mảnh là quỹ đạo của nó.`,`Trạm ISS đang bay quanh Trái Đất, các phi hành gia đang sống và làm việc trong đó.`),voyager:n(`voyager`,`Tàu Voyager 1`,`Vật thể nhân tạo xa nhất: ~170 AU, bay ra khỏi nhật quyển về hướng chòm Xà Phu.`,`Chấm nhỏ này là tàu Voyager 1, đã bay gần 50 năm và vẫn đang bay tiếp.`),belt:n(`sun`,`Vành đai tiểu hành tinh`,`Hàng nghìn tiểu hành tinh giữa Sao Hỏa và Sao Mộc, có các khe Kirkwood; hai nhóm Trojan đi chung quỹ đạo Sao Mộc.`,`Những hạt li ti là các tảng đá bay quanh Mặt Trời giữa Sao Hỏa và Sao Mộc.`,{dist:360,dir:gu(0,1,.35)}),"solar-overview":n(`sun`,`Hệ Mặt Trời`,`Tám hành tinh trên quỹ đạo thật theo ngày hôm nay (thang dễ nhìn).`,`Tám hành tinh đang đi quanh Mặt Trời. Bấm vào tên một hành tinh để bay tới.`,{dist:620,dir:gu(0,.62,1)})}}},vu=[{id:`trai-dat`,name:`Trái Đất & bầu trời`,color:`#4aa3ff`},{id:`mat-trang`,name:`Mặt Trăng & thủy triều`,color:`#c9ccd6`},{id:`mat-troi`,name:`Mặt Trời & ánh sáng`,color:`#ffb547`},{id:`hanh-tinh`,name:`Các hành tinh`,color:`#e0703f`},{id:`hap-dan`,name:`Lực hấp dẫn`,color:`#6fe0a8`},{id:`sao`,name:`Sao & Ngân Hà`,color:`#c9a7ff`},{id:`kham-pha`,name:`Khám phá vũ trụ`,color:`#ff8fb8`},{id:`thoi-tiet`,name:`Thời tiết & khí hậu`,color:`#7fd0ff`}],yu=[],bu={},xu=null,Su=[];function Cu(){return xu||(xu=Promise.all([pn(()=>import(`./questions-Ca8Gq3EL.js`),[],import.meta.url),pn(()=>import(`./hooks-Cebq7ure.js`),[],import.meta.url)]).then(([e,t])=>{yu=e.QUESTIONS,bu=t.HOOKS;for(let e of Su.splice(0))e(yu);return yu}).catch(e=>{throw xu=null,e})),xu}var wu=()=>yu.length>0;function Tu(e){wu()?e(yu):Su.push(e)}var Eu=(e,t=0)=>new Intl.NumberFormat(`vi-VN`,{maximumFractionDigits:t,minimumFractionDigits:t}).format(e),Du=3.26156,Ou=[{id:`proxima`,name:`Proxima Centauri`,plx:768.07,kid:`ngôi sao gần mình nhất`},{id:`sirius`,name:`Sirius (Thiên Lang)`,plx:379.21,kid:`ngôi sao sáng nhất trời đêm`},{id:`61cyg`,name:`61 Cygni (Bessel đo năm 1838)`,plx:285.99,kid:`ngôi sao đầu tiên được đo khoảng cách`},{id:`vega`,name:`Vega (Chức Nữ)`,plx:130.23,kid:`sao Chức Nữ`},{id:`ly1k`,name:`Một sao cách 1 000 năm ánh sáng`,plx:1e3/(1e3/Du),kid:`một ngôi sao cách 1 000 năm ánh sáng`},{id:`ly10k`,name:`Một sao cách 10 000 năm ánh sáng`,plx:1e3/(1e4/Du),kid:`một ngôi sao rất xa`},{id:`gc`,name:`Sao gần tâm Ngân Hà (26 700 năm ánh sáng)`,plx:1e3/(26700/Du),kid:`một ngôi sao ở tận tâm Ngân Hà`}],ku=[[`Mắt thường`,6e4],[`Hipparcos (1989–1993)`,1],[`Gaia`,.025]];function Au(e){return 1e3/e*Du}function ju(e,t){return e>=10*t}function Mu(e,t){e.innerHTML=`
    <div class="lab-card plx-lab">
      <p class="lab-title">${t?`Thử đo xa như vệ tinh Gaia`:`Thí nghiệm: đo khoảng cách bằng thị sai`}</p>
      <label class="lab-input">${t?`Chọn ngôi sao`:`Ngôi sao`} <select id="plx-star">${Ou.map((e,n)=>`<option value="${n}">${t?e.kid.charAt(0).toUpperCase()+e.kid.slice(1):e.name}</option>`).join(``)}</select></label>
      <canvas class="cannon plx-cv" width="600" height="330" aria-label="Trái Đất quay quanh Mặt Trời và ngôi sao lệch trong ống kính"></canvas>
      <div class="cannon-ctl">
        <label for="plx-m">${t?`Tháng`:`Thời điểm trong năm`}: <b id="plx-mt">tháng 1</b></label>
        <input type="range" id="plx-m" min="0" max="12" step="0.05" value="0">
        <button class="chip solid" id="plx-play">${t?`Cho Trái Đất chạy`:`Chạy một năm`}</button>
      </div>
      <p class="lab-note" id="plx-out"></p>
      <div class="plx-tools" id="plx-tools"></div>
    </div>`;let n=e.querySelector(`canvas`),r=n.getContext(`2d`),i=e.querySelector(`#plx-star`),a=e.querySelector(`#plx-m`),o=e.querySelector(`#plx-mt`),s=e.querySelector(`#plx-out`),c=e.querySelector(`#plx-tools`),l=n.width,u=n.height,d=0,f=0,p=Array.from({length:70},(e,t)=>[t*97%260-130,t*53%260-130,.25+t*37%10/22]),m=()=>{let e=Ou[+i.value],n=parseFloat(a.value),d=n/12*Math.PI*2;r.fillStyle=`#05070f`,r.fillRect(0,0,l,u),r.strokeStyle=`rgba(120,180,255,0.35)`,r.lineWidth=1.5,r.beginPath(),r.arc(150,215,62,0,Math.PI*2),r.stroke(),r.fillStyle=`#ffcf5a`,r.beginPath(),r.arc(150,215,10,0,Math.PI*2),r.fill();let m=[150+Math.cos(d)*62,215+Math.sin(d)*62],h=[150,36];r.setLineDash([4,5]),r.strokeStyle=`rgba(255,255,255,0.25)`;for(let e of[0,Math.PI])r.beginPath(),r.moveTo(150+Math.cos(e)*62,215),r.lineTo(h[0],h[1]),r.stroke();r.setLineDash([]),r.strokeStyle=`rgba(127,212,255,0.9)`,r.beginPath(),r.moveTo(m[0],m[1]),r.lineTo(h[0],h[1]),r.stroke(),r.fillStyle=`#4aa3ff`,r.beginPath(),r.arc(m[0],m[1],6,0,Math.PI*2),r.fill(),r.fillStyle=`#fff`,r.beginPath(),r.arc(h[0],h[1],5,0,Math.PI*2),r.fill(),r.font=`12px system-ui, sans-serif`,r.fillStyle=`#cfd8ea`,r.textAlign=`center`,r.fillText(t?`Ngôi sao gần`:`Sao gần`,h[0],h[1]-12),r.fillText(`Mặt Trời`,150,241),r.fillText(t?`Thật ra ngôi sao ở xa hơn nhiều lắm`:`Không đúng tỉ lệ (sao xa hơn rất nhiều)`,150,u-12),r.save(),r.beginPath(),r.arc(450,160,128,0,Math.PI*2),r.clip(),r.fillStyle=`#02040a`,r.fillRect(322,32,256,256);for(let[e,t,n]of p)r.fillStyle=`rgba(255,255,255,${n})`,r.fillRect(450+e,160+t,1.6,1.6);let g=-Math.cos(d)*80;r.strokeStyle=`rgba(127,212,255,0.35)`,r.beginPath(),r.moveTo(370,160),r.lineTo(530,160),r.stroke();for(let e of[-80,0,80])r.beginPath(),r.moveTo(450+e,154),r.lineTo(450+e,166),r.stroke();let _=r.createRadialGradient(450+g,160,0,450+g,160,14);_.addColorStop(0,`rgba(255,255,255,1)`),_.addColorStop(.3,`rgba(200,225,255,0.8)`),_.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=_,r.beginPath(),r.arc(450+g,160,14,0,Math.PI*2),r.fill(),r.restore(),r.strokeStyle=`rgba(255,255,255,0.4)`,r.lineWidth=2,r.beginPath(),r.arc(450,160,128,0,Math.PI*2),r.stroke(),r.fillStyle=`#cfd8ea`,r.textAlign=`center`;let v=80/e.plx;r.fillText(t?`Nhìn qua ống kính`:`Ống kính · vạch biên = ± ${Eu(e.plx,e.plx<1?3:1)} mas`,450,306),r.fillText(t?``:`(phóng đại ≈ ${Eu(v*1e3,0)} px/giây cung)`,450,322);let y=Math.abs(Math.cos(d))*e.plx;f=Math.max(f,y);let b=Math.abs(Math.cos(d))>.995&&n>5.5,x=Au(e.plx);t?s.textContent=b?`Ngôi sao nhảy qua lại một chút xíu. Nhờ đo bước nhảy đó, ta biết ${e.kid} cách mình khoảng ${Eu(x,+(x<100))} năm ánh sáng!`:`Kéo thanh tháng từ tháng 1 tới tháng 7: Trái Đất đi sang phía bên kia Mặt Trời, ngôi sao gần như nhích sang bên trên nền các sao xa.`:s.innerHTML=`Lệch hiện tại: <b>${Eu(y,y<1?3:1)} mas</b> · lớn nhất đã thấy: ${Eu(f,f<1?3:1)} mas`+(b?` → thị sai p = ${Eu(e.plx,e.plx<1?3:2)} mas = ${Eu(e.plx/1e3,4)}″ → d = 1/p = <b>${Eu(1e3/e.plx,2)} pc ≈ ${Eu(x,+(x<100))} năm ánh sáng</b>.`:` — đi tới tháng 7 để có nửa biên độ (thị sai).`),c.innerHTML=ku.map(([n,r])=>{let i=ju(e.plx,r);return`<span class="chip${i?` on`:``}" title="độ chính xác ≈ ${Eu(r,r<1?3:0)} mas">${n}: ${i?t?`đo được`:`đo được (sai số < 10 %)`:t?`chưa đủ tinh`:`chưa đủ chính xác`}</span>`}).join(``);let S=Math.min(12,Math.floor(n)+1);o.textContent=`tháng ${S>12?12:S}`};i.addEventListener(`change`,()=>{f=0,m()}),a.addEventListener(`input`,m),e.querySelector(`#plx-play`).addEventListener(`click`,()=>{cancelAnimationFrame(d);let e=0,t=performance.now(),n=r=>{e=Math.min(12,(r-t)/6e3*12),a.value=String(e),m(),e<12&&(d=requestAnimationFrame(n))};d=requestAnimationFrame(n)}),m()}var Nu=e=>document.getElementById(e),Pu=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function Fu(e){return String(e).toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g,``).replace(/đ/g,`d`).replace(/[^a-z0-9\s]/g,` `).replace(/\s+/g,` `).trim()}var Iu=new Set(`vi sao tai sao la gi co khong the nao bao nhieu cua la va thi ma o tren duoi nhu nao hay nhung cac mot nhieu it be con minh chung ta toi ban oi a nhi ha voi cho de duoc lam gi khi nao`.split(` `)),Lu=e=>Fu(e).split(` `).filter(e=>e&&!Iu.has(e)),Ru=[],zu=new Map;Tu(e=>{Ru=e.map(e=>{let t=Lu(`${e.q} ${e.keys||``}`),n=new Set,r=Fu(`${e.q} ${e.keys||``}`).split(` `);for(let e=0;e<r.length-1;e++)n.add(r[e]+` `+r[e+1]);return{q:e,toks:new Set(t),bigrams:n}});for(let e of Ru)for(let t of e.toks)zu.set(t,(zu.get(t)||0)+1)});function Bu(e){let t=Lu(e),n=Fu(e).split(` `),r=[];for(let e=0;e<n.length-1;e++)r.push(n[e]+` `+n[e+1]);return t.length?Ru.map(e=>{let n=0,i=0;for(let r of t)if(e.toks.has(r))n+=Math.log(1+Ru.length/(zu.get(r)||1)),i++;else if(r.length>=4){for(let t of e.toks)if(t.startsWith(r)||r.startsWith(t)){n+=.6,i+=.5;break}}for(let t of r)e.bigrams.has(t)&&(n+=2.2);return{q:e.q,s:n/Math.sqrt(t.length),cov:i/t.length}}).filter(e=>e.s>.9).sort((e,t)=>t.s-e.s):[]}var Vu=`dtv-so-cau-hoi`,Hu=()=>{try{return JSON.parse(localStorage.getItem(Vu)||`[]`)}catch{return[]}},Uu=e=>{try{localStorage.setItem(Vu,JSON.stringify(e.slice(0,200)))}catch{}},Wu={daynight:`ngày và đêm, Trái Đất tự quay`,seasons:`các mùa, trục nghiêng, độ dài ngày`,moonphase:`pha Mặt Trăng`,tide:`thủy triều`,springneap:`triều cường triều kém`,"solar-eclipse":`nhật thực kế tiếp`,"lunar-eclipse":`nguyệt thực kế tiếp`,"tidal-lock":`Mặt Trăng quay một mặt`,light:`tốc độ ánh sáng từ Mặt Trời`,lineup:`so sánh kích thước hành tinh`,race:`chu kỳ quỹ đạo các hành tinh`,retrograde:`Sao Hỏa nghịch hành`,venus:`Sao Kim sao Hôm sao Mai`,comet:`sao chổi Halley và đuôi`,aurora:`cực quang`,"sky-color":`màu bầu trời, hoàng hôn`,"star-colors":`màu và nhiệt độ sao`,"nearest-star":`sao gần nhất Proxima`,"galaxy-home":`Ngân Hà và vị trí Mặt Trời`,"black-hole":`hố đen tâm Ngân Hà`,"real-scale":`tỉ lệ thật Hệ Mặt Trời`,sun:`bề mặt Mặt Trời, vết đen`,moon:`Mặt Trăng`,mars:`Sao Hỏa`,saturn:`Sao Thổ và vành`,jupiter:`Sao Mộc và Vết Đỏ Lớn`,uranus:`Sao Thiên Vương`,pluto:`Diêm Vương`,"venus-hot":`Sao Kim nóng`,iss:`trạm vũ trụ ISS`,voyager:`tàu Voyager 1`,belt:`vành đai tiểu hành tinh`,"solar-overview":`toàn cảnh Hệ Mặt Trời`,"go:land:hue:noon":`hạ cánh xuống Huế giữa trưa: bầu trời xanh`,"go:land:hue:sunset":`hạ cánh xuống Huế lúc hoàng hôn`,"go:land:hue":`hạ cánh xuống Huế`,"go:collide:bh-bh":`trò va chạm: hai hố đen xoắn vào, nhập và ngân`,"go:collide:gw150914":`GW150914 trong Kho xem lại: hai hố đen va nhau`,"go:collide:wd-wd":`trò va chạm: hai sao lùn trắng đâm nhau`,"go:sky":`bầu trời đêm và chòm sao nhìn từ Việt Nam`,"go:sky-fast":`bầu trời quay trong đêm (chuyển động nhật động)`,"go:sky:c:UMa":`tìm sao Bắc Cực từ chòm Bắc Đẩu`,"go:scope:moon":`kính thiên văn ngắm Mặt Trăng`,"go:scope:saturn":`kính thiên văn ngắm vành Sao Thổ`,"go:scope:jupiter":`kính thiên văn ngắm Sao Mộc và 4 vệ tinh`,"go:genesis:cloud":`Hệ Mặt Trời hình thành từ đám mây`,"go:genesis:theia":`va chạm Theia tạo ra Mặt Trăng`,"go:genesis:life":`sự sống xuất hiện trên Trái Đất`,"go:genesis:kpg":`tiểu hành tinh làm khủng long tuyệt chủng`,"go:select:oort":`đám mây Oort`,"go:select:kuiper":`vành đai Kuiper`,"go:level:local":`các thiên hà Nhóm Địa phương`,"go:select:m31":`thiên hà Tiên Nữ`,"go:level:web":`mạng vũ trụ`,"go:level:laniakea":`siêu đám Laniakea`,"go:hypo:mars:mars-tack":`Sao Mộc đi vào rồi quay ra (Grand Tack)`,"go:hypo:mercury:mercury-impact":`va chạm bóc vỏ Sao Thủy`,"go:hypo:venus:venus-tides":`Sao Kim quay chậm dần rồi quay ngược`,"go:hypo:uranus:uranus-impact":`Sao Thiên Vương bị đâm đổ nghiêng`,"go:hypo:system:system-five":`5 hành tinh khí xô đẩy nhau`,"go:hypo:earth:earth-theia":`Theia đâm vào Trái Đất tạo ra Mặt Trăng ít sắt (mô phỏng SPH thật: đĩa mảnh vụn, phần đá từ Theia)`,"go:hypo:neptune:neptune-triton":`Triton bị Sao Hải Vương bắt giữ nên quay ngược`,"go:hypo:jupiter:jupiter-core":`Sao Mộc lớn lên từ lõi đá băng rồi hút khí`,"go:hypo:saturn:rings-young":`vành đai Sao Thổ còn trẻ, giới hạn Roche`,"go:hypo:system:system-nine":`giả thuyết hành tinh thứ Chín`,"go:gravity:blackhole":`hố đen dò tia: vòng sáng, bóng đen, ánh sáng bị bẻ cong`,"go:gaiabh:bh1":`hố đen ngủ Gaia BH1 và ngôi sao bạn giống Mặt Trời`,"go:gaiabh:bh1:gan":`cận cảnh hố đen ngủ Gaia BH1: ánh sáng bị bẻ cong, sao bạn chạy quỹ đạo elip nhanh ở điểm gần`,"go:gaiabh:bh21":`hố đen gần Trái Đất nhất (Gaia BH21)`,"go:gaia:bubble":`bong bóng sao Gaia quanh Mặt Trời (cần dữ liệu Gaia trên máy)`,"go:gaia:drift":`các ngôi sao trôi 100 000 năm (cần dữ liệu Gaia trên máy)`,"go:stars:boom:cc":`lõi sắt sụp, siêu tân tinh sụp lõi`,"go:laniakea:lon-nhat":`bảng so sánh các cấu trúc lớn nhất`,"go:weather:storm":`mây vệ tinh và tâm bão trên quả địa cầu`,"go:weather:cold":`nhiệt độ và gió mùa đông bắc trên quả địa cầu`,"go:weather:monsoon":`gió thật trên quả địa cầu`,"go:select:observable":`rìa vũ trụ quan sát được`,"go:select:coma":`cụm thiên hà Hậu Phát và vật chất tối`,"go:nebula:@mau":`các màu của tinh vân và vạch phổ`,"go:nebula":`Vườn tinh vân: 14 tinh vân đẹp`,"go:neb3d:tarantula":`tinh vân Tarantula trong Mây Magellan Lớn, nơi có ngôi sao nặng nhất R136a1`,"go:neb3d:helix":`các tinh vân đặt đúng chỗ trong mô hình Ngân Hà (bay tới tinh vân Mắt Thần)`},Gu=class{constructor({hud:e,demos:t,speech:n}){this.hud=e,this.demos=t,this.speech=n,this.cat=`all`,this.view=`home`,this.current=null,this.sample=null,this.el=document.createElement(`section`),this.el.className=`ask glass`,this.el.hidden=!0,this.el.setAttribute(`aria-label`,`Góc Vì sao`),this.el.innerHTML=`
      <header class="ask-head">
        <div>
          <p class="ask-kicker">Hỏi – Đáp khoa học</p>
          <h2>Góc <em>Vì sao?</em></h2>
        </div>
        <button class="icon-btn" id="ask-close" aria-label="Đóng"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </header>
      <form class="ask-search" id="ask-form" autocomplete="off">
        <input id="ask-input" type="search" placeholder="Bé muốn hỏi gì? Ví dụ: vì sao trăng khuyết" aria-label="Câu hỏi">
        <button type="button" class="icon-btn" id="ask-mic" title="Hỏi bằng giọng nói" aria-label="Hỏi bằng giọng nói" hidden><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>
        <button type="submit" class="icon-btn ask-go" aria-label="Tìm"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
      </form>
      <div class="ask-cats" id="ask-cats"></div>
      <div class="ask-body" id="ask-body"></div>`,Nu(`hud`).appendChild(this.el),this.body=this.el.querySelector(`#ask-body`),this.input=this.el.querySelector(`#ask-input`),this.el.querySelector(`#ask-close`).onclick=()=>this.close(),this.el.querySelector(`#ask-form`).onsubmit=e=>{e.preventDefault(),this.doSearch(this.input.value,!0)},this.input.addEventListener(`input`,()=>{clearTimeout(this.t),this.t=setTimeout(()=>this.doSearch(this.input.value,!1),220)}),this.renderCats(),this.setupVoice(),this.setupClaude(),t.onWhy=()=>this.open(this.demos.active&&this.demos.active.q?this.demos.active.q.id:null)}open(e=null){this.el.hidden=!1,document.body.classList.add(`asking`),wu()?e?this.showQuestion(e):this.view!==`home`&&this.current||this.renderHome():(this.body.innerHTML=`<p class="ask-intro">${this.hud.kid?`Đang mở kho câu hỏi…`:`Đang tải kho câu hỏi…`}</p>`,Cu().then(()=>!this.el.hidden&&this.open(e),()=>this.body.innerHTML=`<p class="ask-intro">Chưa tải được kho câu hỏi${navigator.onLine===!1?` vì đang mất mạng`:``}. Đóng rồi mở lại để thử lần nữa.</p>`))}close(){this.el.hidden=!0,document.body.classList.remove(`asking`),this.speech.stop()}toggle(){this.el.hidden?this.open():this.close()}renderCats(){let e=[{id:`all`,name:`Tất cả`,color:`#e8edf8`},...vu,{id:`nb`,name:`Sổ của bé`,color:`#ffd36a`}],t=this.el.querySelector(`#ask-cats`);t.innerHTML=e.map(e=>`<button class="cat${e.id===this.cat?` on`:``}" data-c="${e.id}" style="--c:${e.color}">${e.name}</button>`).join(``),t.querySelectorAll(`button`).forEach(e=>e.onclick=()=>{this.cat=e.dataset.c,this.input.value=``,this.renderCats(),this.renderHome()})}card(e){let t=vu.find(t=>t.id===e.cat),n=[e.predict?`<span>Đoán thử</span>`:``,e.demo?`<span>Mô phỏng</span>`:``,e.lab?`<span>Thí nghiệm</span>`:``].join(``),r=bu[e.id],i=r?`<span class="qtease">${Pu(r.wow)}</span>`:``;return r&&r.try?`<button class="qcard" data-q="${e.id}" style="--c:${t.color}"><span class="qdot"></span><span class="qtext">${Pu(e.q)}${i}</span><span class="qtags">${n}<span>Tự làm</span></span></button>`:`<button class="qcard" data-q="${e.id}" style="--c:${t.color}"><span class="qdot"></span><span class="qtext">${Pu(e.q)}${i}</span><span class="qtags">${n}</span></button>`}bindCards(e){e.querySelectorAll(`.qcard`).forEach(e=>e.onclick=()=>this.showQuestion(e.dataset.q))}renderHome(){if(this.view=`home`,this.current=null,this.cat===`nb`)return this.renderNotebook();let e=this.cat===`all`?yu:yu.filter(e=>e.cat===this.cat),t=this.cat===`all`?`<p class="ask-intro">${this.hud.kid?`Chọn một câu hỏi, đoán thử, rồi xem mô phỏng để tự tìm ra câu trả lời nhé!`:`${yu.length} câu hỏi về hiện tượng tự nhiên, mỗi câu có mô phỏng hoặc thí nghiệm để kiểm chứng.`}</p>`:``;this.body.innerHTML=t+`<div class="qlist">${e.map(e=>this.card(e)).join(``)}</div>`,this.bindCards(this.body),this.body.scrollTop=0}doSearch(e,t){let n=e.trim();if(!n)return this.renderHome();this.view=`search`;let r=Bu(n).slice(0,8),i=r.length&&r[0].s>2.8&&r[0].cov>=.6,a=``;r.length&&(a+=`<p class="ask-intro">${i?`Có thể bé đang hỏi:`:`Những câu gần giống:`}</p><div class="qlist">${r.map(e=>this.card(e.q)).join(``)}</div>`),!i&&n.length>6&&(a+=`<div class="ask-new">
        <p>${r.length?`Không đúng câu bé muốn hỏi?`:`Câu này chưa có trong thư viện.`}</p>
        ${this.sample?`<button class="chip solid" id="ask-claude">Hỏi Claude: “${Pu(n.length>60?n.slice(0,57)+`…`:n)}”</button>`:``}
        <button class="chip ghost" id="ask-save">Lưu vào sổ câu hỏi${this.sample?``:` để hỏi bố mẹ, thầy cô`}</button>
      </div>`),a||(a=`<p class="ask-intro">Gõ thêm vài chữ nữa nhé.</p>`),this.body.innerHTML=a,this.bindCards(this.body);let o=this.body.querySelector(`#ask-claude`);o&&(o.onclick=()=>this.askClaude(n));let s=this.body.querySelector(`#ask-save`);s&&(s.onclick=()=>{let e=Hu();e.unshift({q:n,ts:Date.now()}),Uu(e),s.textContent=`Đã lưu vào Sổ của bé`,s.disabled=!0}),t&&i&&r.length===1&&this.showQuestion(r[0].q.id)}showQuestion(e){let t=yu.find(t=>t.id===e);if(!t)return;this.view=`question`,this.current=t;let n=()=>!this.el.hidden&&this.current===t;Wl(`ask`,t.id,{ms:2e4,acts:1,alive:n}),t.cat===`thoi-tiet`&&Wl(`wx`,`q:`+t.id,{ms:2e4,acts:1,alive:n});let r=this.hud.kid,i=vu.find(e=>e.id===t.cat),a=t.predict?`<div class="step"><p class="step-k"><b>1</b> Bé đoán thử</p><p class="step-q">${Pu(t.predict.ask)}</p>
         <div class="opts">${t.predict.opts.map((e,t)=>`<button class="opt" data-i="${t}">${Pu(e)}</button>`).join(``)}</div>
         <p class="opt-fb" id="opt-fb"></p></div>`:``,o=t.predict?2:1,s=t.demo?`<div class="step"><p class="step-k"><b>${o}</b> Quan sát</p><button class="demo-btn" id="q-demo"><svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>Xem mô phỏng</button></div>`:``,c=t.lab?`<div class="step"><p class="step-k"><b>${o+ +!!t.demo}</b> Tự làm thí nghiệm</p><div id="q-lab"></div></div>`:``,l=o+ +!!t.demo+ +!!t.lab,u=!!t.predict,d=`<div class="step answer${u?` locked`:``}" id="q-answer">
        <p class="step-k"><b>${l}</b> Vì sao vậy?</p>
        ${u?`<button class="chip ghost reveal" id="q-reveal">Bỏ qua phần đoán, xem lời giải</button>`:``}
        <div class="ans-content">
          <p class="ans-kid">${Pu(r?t.kid:t.deep)}</p>
          <details class="ans-more"><summary>${r?`Giải thích kỹ hơn (cho bố mẹ)`:`Nói ngắn gọn cho trẻ em`}</summary><p>${Pu(r?t.deep:t.kid)}</p></details>
          <button class="speak-btn small" id="q-speak"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>Nghe đọc</button>
        </div>
      </div>`,f=bu[t.id]||{},p=f.wow?`<div class="wow"><p class="wow-k">${r?`Bé có biết?`:`Bạn có biết?`}</p><p>${Pu(f.wow)}</p></div>`:``,m=f.try?`<div class="step try"><p class="step-k"><b>✋</b> Thử ngay ở nhà</p><p class="step-q">${Pu(f.try)}</p><button class="chip ghost try-done" id="q-tried">${r?`Bé đã làm thử rồi!`:`Đã làm thử`}</button></div>`:``,h=t.think?`<div class="step think"><p class="step-k"><b>${l+1}</b> Nghĩ tiếp nào!</p><p class="step-q">${Pu(t.think.q)}</p>
         <details><summary>Gợi ý</summary><p>${Pu(t.think.hint)}</p></details>
         <label class="note-l" for="q-note">Ý của ${r?`bé`:`bạn`}:</label>
         <textarea id="q-note" rows="2" placeholder="Viết suy nghĩ vào đây rồi bấm Lưu"></textarea>
         <button class="chip ghost" id="q-save">Lưu vào Sổ của bé</button></div>`:``,g=(t.rel||[]).map(e=>yu.find(t=>t.id===e)).filter(Boolean),_=g.length?`<div class="step"><p class="step-k">Câu hỏi liên quan</p><div class="qlist">${g.map(e=>this.card(e)).join(``)}</div></div>`:``;this.body.innerHTML=`
      <button class="back" id="q-back"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>Tất cả câu hỏi</button>
      <p class="q-cat" style="--c:${i.color}">${i.name}</p>
      <h3 class="q-title">${Pu(t.q)}</h3>
      ${p}${a}${s}${c}${d}${m}${h}${_}`,this.body.scrollTop=0,this.bindCards(this.body),this.body.querySelector(`#q-back`).onclick=()=>this.input.value.trim()?this.doSearch(this.input.value,!1):this.renderHome();let v=()=>{let e=this.body.querySelector(`#q-answer`);e.classList.remove(`locked`);let t=e.querySelector(`#q-reveal`);t&&t.remove()},y=this.body.querySelector(`#q-reveal`);y&&(y.onclick=v),this.body.querySelectorAll(`.opt`).forEach(e=>e.onclick=()=>{let n=+e.dataset.i;this.body.querySelectorAll(`.opt`).forEach(e=>{e.disabled=!0,+e.dataset.i===t.predict.ok&&e.classList.add(`right`)}),n===t.predict.ok?Gl(`guess`,t.id):e.classList.add(`wrong`);let i=this.body.querySelector(`#opt-fb`);i.textContent=n===t.predict.ok?(r?`Bé đoán đúng rồi! `:`Chính xác. `)+(t.demo?`Giờ xem mô phỏng để kiểm chứng nhé.`:``):(r?`Chưa đúng, không sao cả! Nhà khoa học cũng hay đoán sai rồi tự kiểm tra lại. `:`Chưa đúng — đây là một hiểu lầm rất phổ biến. `)+(t.demo?`Xem mô phỏng để tìm ra câu trả lời.`:``),v(),this.speech.speak(i.textContent)});let b=this.body.querySelector(`#q-demo`);b&&(b.onclick=()=>this.runDemo(t));let x=this.body.querySelector(`#q-lab`);x&&(t.lab===`weight`?iu:t.lab===`parallax`?Mu:au)(x,r);let S=this.body.querySelector(`#q-tried`);S&&(S.onclick=()=>{Gl(`try`,t.id),S.disabled=!0,S.textContent=r?`Giỏi quá! Đã ghi vào tủ huy hiệu`:`Đã ghi nhận`}),this.body.querySelector(`#q-speak`).onclick=()=>this.speech.speak(`${t.q} ${f.wow?`${r?`Bé có biết`:`Bạn có biết`}: ${f.wow} `:``}${r?t.kid:t.deep}${f.try?` Thử ngay ở nhà: ${f.try}`:``}`);let C=this.body.querySelector(`#q-save`);C&&(C.onclick=()=>{let e=this.body.querySelector(`#q-note`).value.trim(),n=Hu();n.unshift({q:t.think.q,from:t.q,note:e,ts:Date.now()}),Uu(n),C.textContent=`Đã lưu`,C.disabled=!0})}runDemo(e){this.demos.run(e.demo,e)&&(this.close(),this.hud.toast(this.hud.kid?`Quan sát thật kỹ nhé!`:`Đang chạy mô phỏng`,1800))}renderNotebook(){let e=Hu();this.view=`nb`,this.body.innerHTML=`<p class="ask-intro">Những câu bé đã hỏi mà thư viện chưa có, và những suy nghĩ bé đã ghi lại. Bố mẹ, thầy cô có thể cùng bé tìm câu trả lời.</p>`+(e.length?`<ol class="nb">${e.map((e,t)=>`<li><p class="nb-q">${Pu(e.q)}</p>${e.from?`<p class="nb-from">từ câu: ${Pu(e.from)}</p>`:``}${e.note?`<p class="nb-note">Ý của bé: ${Pu(e.note)}</p>`:``}${e.answer?`<p class="nb-ans">${Pu(e.answer)}</p>`:``}<p class="nb-meta">${new Date(e.ts).toLocaleDateString(`vi-VN`)} · <button class="link" data-del="${t}">Xóa</button></p></li>`).join(``)}</ol>`:`<p class="nb-empty">Sổ đang trống. Khi bé hỏi một câu chưa có trong thư viện, bấm "Lưu vào sổ câu hỏi".</p>`),this.body.querySelectorAll(`[data-del]`).forEach(e=>e.onclick=()=>{let t=Hu();t.splice(+e.dataset.del,1),Uu(t),this.renderNotebook()})}setupVoice(){let e=window.SpeechRecognition||window.webkitSpeechRecognition,t=this.el.querySelector(`#ask-mic`);e&&(t.hidden=!1,t.onclick=()=>{if(this.rec){this.rec.stop();return}let n;try{n=new e}catch{t.hidden=!0;return}n.lang=`vi-VN`,n.interimResults=!0,n.maxAlternatives=1,this.rec=n,t.classList.add(`rec`),this.input.placeholder=`Đang nghe… bé hãy nói câu hỏi`,n.onresult=e=>{let t=[...e.results].map(e=>e[0].transcript).join(` `);this.input.value=t,e.results[e.results.length-1].isFinal&&this.doSearch(t,!0)},n.onerror=e=>{(e.error===`not-allowed`||e.error===`service-not-allowed`)&&(t.hidden=!0,this.hud.toast(`Trình duyệt chưa cho dùng micro ở đây — bé gõ câu hỏi nhé`,3500))},n.onend=()=>{this.rec=null,t.classList.remove(`rec`),this.input.placeholder=`Bé muốn hỏi gì? Ví dụ: vì sao trăng khuyết`};try{n.start()}catch{this.rec=null,t.classList.remove(`rec`)}})}async setupClaude(){try{window.claude&&typeof window.claude.use==`function`&&(this.sample=await window.claude.use(`sample`))}catch{this.sample=null}}async askClaude(e){if(!this.sample)return;let t=this.hud.kid;this.view=`claude`;let n=Object.entries(Wu).map(([e,t])=>`${e}: ${t}`).join(`
`),r=`Bạn là trợ lý khoa học của ứng dụng mô phỏng vũ trụ "Đài Thiên Văn 3D", trả lời câu hỏi của ${t?`một học sinh tiểu học Việt Nam`:`một người lớn tò mò về khoa học`}.
Yêu cầu:
- Tiếng Việt chuẩn, chính xác về khoa học, không bịa số liệu.
- ${t?`Ba đến năm câu ngắn, từ ngữ đơn giản, thân thiện, gọi người hỏi là "bé", có thể dùng một so sánh với đồ vật quen thuộc.`:`Bốn đến tám câu, có cơ chế vật lý và số liệu chính.`}
- Nếu câu hỏi không phù hợp với trẻ em hoặc không liên quan tới khoa học, tự nhiên, vũ trụ: nhẹ nhàng đề nghị hỏi bố mẹ hoặc thầy cô và gợi ý một câu hỏi thú vị về vũ trụ.
- Nếu một mô phỏng trong danh sách dưới đây giúp minh họa câu trả lời, chọn đúng một mã; nếu không có thì để null.
Danh sách mô phỏng (mã: nội dung):
${n}
Chỉ trả lời bằng JSON dạng: {"tra_loi": "...", "mo_phong": "mã hoặc null", "cau_hoi_nghi_tiep": "một câu hỏi gợi trí tò mò"}

Câu hỏi: ${e}`;this.body.innerHTML=`<button class="back" id="q-back"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>Quay lại</button>
      <p class="q-cat" style="--c:#ffd36a">Claude trả lời</p><h3 class="q-title">${Pu(e)}</h3>
      <p class="thinking" id="c-wait"><span></span><span></span><span></span> Đang suy nghĩ…</p><div id="c-out"></div>`,this.body.querySelector(`#q-back`).onclick=()=>this.doSearch(this.input.value,!1);try{let t=await this.sample.json(r,{modelTier:`quick`}),n=String(t.tra_loi||``).trim(),i=t.mo_phong&&Wu[t.mo_phong]?t.mo_phong:null,a=String(t.cau_hoi_nghi_tiep||``).trim();this.body.querySelector(`#c-wait`).remove();let o=this.body.querySelector(`#c-out`);o.innerHTML=`<div class="step answer"><p class="ans-kid">${Pu(n)}</p>
        <button class="speak-btn small" id="c-speak"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>Nghe đọc</button></div>
        ${i?`<div class="step"><button class="demo-btn" id="c-demo"><svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>Xem mô phỏng: ${Pu(Wu[i])}</button></div>`:``}
        ${a?`<div class="step think"><p class="step-k">Nghĩ tiếp nào!</p><p class="step-q">${Pu(a)}</p></div>`:``}
        <p class="lab-mini">Câu trả lời do Claude soạn, có thể chưa hoàn hảo. Hãy cùng bố mẹ, thầy cô kiểm tra lại nhé.</p>`,o.querySelector(`#c-speak`).onclick=()=>this.speech.speak(n);let s=o.querySelector(`#c-demo`);s&&(s.onclick=()=>{this.demos.run(i,null)&&this.close()});let c=Hu();c.unshift({q:e,answer:n,ts:Date.now()}),Uu(c),this.speech.speak(n)}catch(t){let n=this.body.querySelector(`#c-wait`),r={not_granted:`Cần cho phép trang dùng Claude thì mới hỏi được. Câu hỏi đã được lưu vào Sổ của bé.`,rate_limited:`Claude đang bận, bé thử lại sau một lúc nhé.`,refused:`Câu này Claude không trả lời được. Bé hãy hỏi bố mẹ hoặc thầy cô nhé.`}[t&&t.code]||`Chưa hỏi được Claude lúc này. Câu hỏi đã được lưu vào Sổ của bé.`;n&&(n.textContent=r),t&&(t.code===`not_granted`||t.code===`sampling_disabled`)&&(this.sample=null);let i=Hu();i.unshift({q:e,ts:Date.now()}),Uu(i)}}},Ku=[{id:`hanoi`,name:`Hà Nội`,lat:21.03,lon:105.85},{id:`hue`,name:`Huế`,lat:16.46,lon:107.59},{id:`danang`,name:`Đà Nẵng`,lat:16.05,lon:108.2},{id:`hcm`,name:`TP. Hồ Chí Minh`,lat:10.78,lon:106.7},{id:`cantho`,name:`Cần Thơ`,lat:10.03,lon:105.78}],qu=[{id:`m45`,mag:10,name:`Sao Rua (M45)`,kind:`Cụm sao mở`,ra:56.75,dec:24.12,size:1.6,tex:`cluster`,kid:`Sao Rua là một nhóm sao trẻ chơi thân với nhau. Mắt thường thấy khoảng 6–7 ngôi, kính thiên văn thấy hàng trăm!`,note:`Cụm sao mở trẻ (~100 triệu năm) cách 444 năm ánh sáng, hơn 1 000 thành viên; ánh xanh là bụi phản xạ ánh sao.`},{id:`m42`,mag:50,name:`Tinh vân Lạp Hộ (M42)`,kind:`Tinh vân phát xạ`,ra:83.82,dec:-5.39,size:1.1,tex:`nebula`,kid:`Đây là "lò ấp" sinh ra các ngôi sao mới, giống như nơi Mặt Trời ra đời ngày xưa.`,note:`Vùng hình thành sao gần nhất (~1 344 ly), được chiếu sáng bởi cụm Trapezium; màu đỏ hồng là hydro phát xạ Hα.`},{id:`m31`,mag:10,name:`Thiên hà Tiên Nữ (M31)`,kind:`Thiên hà xoắn ốc`,ra:10.68,dec:41.27,size:3.2,tex:`galaxy`,pa:35,kid:`Đây là cả một thiên hà khác với hàng nghìn tỷ ngôi sao! Ánh sáng của nó đi 2,5 triệu năm mới tới mắt bé.`,note:`Vật thể xa nhất thấy được bằng mắt thường (2,5 triệu ly). Đang tiến lại gần Ngân Hà; theo nghiên cứu năm 2025, khả năng hai thiên hà hợp nhất trong 10 tỷ năm tới là khoảng 50%.`},{id:`m13`,mag:150,name:`Cụm sao cầu Vũ Tiên (M13)`,kind:`Cụm sao cầu`,ra:250.42,dec:36.46,size:.33,tex:`globular`,kid:`Một quả cầu chứa vài trăm nghìn ngôi sao già, chen chúc như một tổ ong sáng.`,note:`~300 000 sao, tuổi ~11,7 tỷ năm, cách 22 000 ly. Năm 1974 thông điệp Arecibo được gửi về phía này.`},{id:`m44`,mag:10,name:`Cụm Tổ Ong (M44)`,kind:`Cụm sao mở`,ra:130.1,dec:19.67,size:1.4,tex:`cluster`,kid:`Nhìn qua ống nhòm giống một đàn ong lấp lánh.`,note:`Cụm sao mở ~600 triệu năm tuổi, cách 577 ly, trong chòm Cự Giải.`},{id:`m8`,mag:25,name:`Tinh vân Đầm Phá (M8)`,kind:`Tinh vân phát xạ`,ra:270.92,dec:-24.38,size:1.3,tex:`nebula2`,kid:`Một đám mây khí hồng rực rỡ, nơi những ngôi sao mới đang ra đời.`,note:`Vùng HII khổng lồ cách ~4 100 ly trong chòm Nhân Mã, chứa cụm sao trẻ NGC 6530.`},{id:`omegacen`,mag:50,name:`Omega Centauri`,kind:`Cụm sao cầu`,ra:201.7,dec:-47.48,size:.6,tex:`globular`,kid:`Cụm sao cầu to nhất của Ngân Hà, có khoảng 10 triệu ngôi sao!`,note:`Có thể là lõi còn lại của một thiên hà lùn bị Ngân Hà nuốt. Từ Việt Nam thấy thấp ở chân trời phía nam.`},{id:`albireo`,mag:60,name:`Albireo — sao đôi vàng & xanh`,kind:`Sao đôi`,ra:292.68,dec:27.96,size:.02,tex:`double`,kid:`Mắt thường thấy một sao, nhưng kính thiên văn cho thấy hai ngôi sao: một vàng cam, một xanh lam!`,note:`Cặp sao ở mỏ Thiên Nga, cách nhau 35″: sao K3 vàng cam và sao B8 xanh lam — minh họa rõ màu sao theo nhiệt độ.`},{id:`ngc3372`,mag:15,name:`Tinh vân Thuyền Để (NGC 3372)`,kind:`Tinh vân phát xạ`,ra:161.27,dec:-59.87,size:2,tex:`nebula`,kid:`Đám mây khổng lồ sinh ra hàng nghìn ngôi sao, nằm thấp ở phía Nam bầu trời.`,note:`Vùng sinh sao lớn, có sao cực nặng Eta Carinae; ~7 500–8 500 ly. Từ Huế cao tối đa ~14°.`},{id:`ngc2070`,mag:40,name:`Tinh vân Tarantula (30 Dor)`,kind:`Tinh vân phát xạ (Magellan Lớn)`,ra:84.68,dec:-69.1,size:.6,tex:`nebula2`,kid:`Tinh vân hình con nhện ở một thiên hà khác, gần như không lên khỏi chân trời Việt Nam.`,note:`Vùng sinh sao lớn nhất Nhóm Địa phương, ~160 000 ly; từ Việt Nam rất thấp hoặc không mọc.`},{id:`ngc2237`,mag:15,name:`Tinh vân Hoa Hồng (NGC 2237)`,kind:`Tinh vân phát xạ`,ra:98,dec:4.95,size:1.3,tex:`nebula2`,kid:`Bông hồng khí đỏ với cụm sao trẻ ở giữa.`,note:`Cụm NGC 2244 thổi rỗng lõi; ~5 200 ly; mờ, cần kính trường rộng.`},{id:`m16`,mag:40,name:`Tinh vân Đại Bàng (M16)`,kind:`Tinh vân phát xạ`,ra:274.7,dec:-13.81,size:.6,tex:`nebula`,kid:`Nơi có "Những Cột Trụ Sáng Tạo" — sao em bé ra đời ở đầu cột.`,note:`Cụm NGC 6611 + Cột Trụ Sáng Tạo; ~5 700–7 000 ly.`},{id:`b33`,mag:80,name:`Tinh vân Đầu Ngựa (B33)`,kind:`Tinh vân tối`,ra:85.25,dec:-2.46,size:.13,tex:`dark`,kid:`Đám bụi đen hình đầu ngựa, phải chụp ảnh mới thấy.`,note:`Bụi tối in trên nền IC 434; ~1 300 ly; ngay dưới sao Alnitak.`},{id:`m57`,mag:150,name:`Tinh vân Chiếc Nhẫn (M57)`,kind:`Tinh vân hành tinh`,ra:283.4,dec:33.03,size:.025,tex:`pn`,kid:`Nhẫn khói của một ngôi sao già.`,note:`Tinh vân hành tinh ~2 500–2 600 ly, giữa Sheliak và Sulafat.`},{id:`ngc6543`,mag:300,name:`Tinh vân Mắt Mèo (NGC 6543)`,kind:`Tinh vân hành tinh`,ra:269.64,dec:66.63,size:.01,tex:`pn`,kid:`Con mắt mèo nhìn ra từ vũ trụ.`,note:`Ít nhất 11 vỏ đồng tâm; ~3 000–3 300 ly.`},{id:`ngc3132`,mag:150,name:`Chiếc Nhẫn Phương Nam (NGC 3132)`,kind:`Tinh vân hành tinh`,ra:151.76,dec:-40.44,size:.025,tex:`pn`,kid:`Kính Webb chụp nó trong những ảnh đầu tiên.`,note:`Hai sao ở giữa; ~2 000–2 500 ly.`},{id:`ngc7293`,mag:15,name:`Tinh vân Xoắn Ốc (NGC 7293)`,kind:`Tinh vân hành tinh`,ra:337.41,dec:-20.84,size:.27,tex:`pn`,kid:`Con "mắt thần" khổng lồ, to gần nửa Mặt Trăng nhưng rất mờ.`,note:`Tinh vân hành tinh gần nhất loại sáng, 655 ly (Gaia).`},{id:`ngc6992`,mag:10,name:`Tinh vân Mạng Che Mặt (Vòng Thiên Nga)`,kind:`Tàn dư siêu tân tinh`,ra:312.75,dec:30.7,size:3,tex:`snr`,kid:`Sợi khí mảnh từ một ngôi sao nổ tung rất lâu rồi.`,note:`Siêu tân tinh nổ ~10 000–20 000 năm trước; ~2 400 ly; rộng 3°.`},{id:`m1`,mag:100,name:`Tinh vân Con Cua (M1)`,kind:`Tàn dư siêu tân tinh`,ra:83.63,dec:22.01,size:.1,tex:`snr`,kid:`Mảnh vỡ của ngôi sao nổ năm 1054, giữa có sao neutron quay 30 vòng mỗi giây.`,note:`Siêu tân tinh 1054; sao xung 33 ms; ~6 500 ly.`}],Ju={named:[[101.287,-16.716,`Sirius (Thiên Lang)`],[95.988,-52.696,`Canopus (Lão Nhân)`],[213.915,19.182,`Arcturus (Đại Giác)`],[219.902,-60.834,`Rigil Kentaurus`],[279.235,38.784,`Vega (Chức Nữ)`],[79.172,45.998,`Capella`],[78.635,-8.202,`Rigel (chân Thợ Săn)`],[114.826,5.225,`Procyon`],[24.428,-57.237,`Achernar`],[88.793,7.407,`Betelgeuse (vai Thợ Săn)`],[210.956,-60.373,`Hadar`],[297.696,8.868,`Altair (Ngưu Lang)`],[186.65,-63.099,`Acrux`],[68.98,16.509,`Aldebaran (mắt Bò Tót)`],[201.298,-11.161,`Spica (Giác Tú)`],[247.352,-26.432,`Antares (Tâm Tú)`],[116.329,28.026,`Pollux`],[344.413,-29.622,`Fomalhaut`],[191.93,-59.689,`Mimosa`],[310.358,45.28,`Deneb (đuôi Thiên Nga)`],[219.896,-60.837,`Toliman`],[152.093,11.967,`Regulus (Hiên Viên)`],[104.656,-28.972,`Adhara`],[113.649,31.888,`Castor`],[187.792,-57.113,`Gacrux`],[263.402,-37.104,`Shaula`],[81.283,6.35,`Bellatrix`],[81.573,28.608,`Elnath`],[138.3,-69.717,`Miaplacidus`],[84.053,-1.202,`Alnilam`],[332.058,-46.961,`Alnair`],[85.19,-1.943,`Alnitak`],[122.383,-47.337,`Regor`],[193.507,55.96,`Alioth`],[51.081,49.861,`Mirfak`],[276.043,-34.385,`Kaus Australis`],[165.932,61.751,`Dubhe`],[107.098,-26.393,`Wezen`],[206.885,49.313,`Alkaid`],[125.629,-59.51,`Avior`],[264.33,-42.998,`Sargas`],[89.882,44.947,`Menkalinan`],[252.166,-69.028,`Atria`],[99.428,16.399,`Alhena`],[131.176,-54.709,`Alsephina`],[306.412,-56.735,`Peacock`],[37.955,89.264,`Polaris (sao Bắc Cực)`],[95.675,-17.956,`Mirzam`],[141.897,-8.659,`Alphard`],[31.793,23.462,`Hamal`],[154.993,19.841,`Algieba`],[10.897,-17.987,`Diphda`],[283.816,-26.297,`Nunki`],[211.671,-36.37,`Menkent`],[2.097,29.09,`Alpheratz`],[17.433,35.621,`Mirach`],[86.939,-9.67,`Saiph`],[222.676,74.156,`Kochab`],[340.667,-46.885,`Tiaki`],[263.734,12.56,`Rasalhague`],[47.042,40.956,`Algol`],[30.975,42.33,`Almach`],[177.265,14.572,`Denebola`],[14.177,60.717,`Navi`],[190.379,-48.96,`Muhlifain`],[120.896,-40.003,`Naos`],[139.273,-59.275,`Aspidiske`],[233.672,26.715,`Alphecca`],[136.999,-43.433,`Suhail`],[200.981,54.925,`Mizar`],[305.557,40.257,`Sadr`],[10.127,56.537,`Shedar`],[269.151,51.489,`Eltanin`],[83.002,-.299,`Mintaka`],[2.295,59.15,`Caph`],[240.083,-22.622,`Dschubba`],[252.541,-34.293,`Larawag`],[220.482,-47.388,`Men`],[165.46,56.382,`Merak`],[221.247,27.074,`Izar`],[326.046,9.875,`Enif`],[265.622,-39.03,`Mula`],[6.571,-42.306,`Ankaa`],[178.458,53.695,`Phecda`],[257.594,-15.725,`Sabik`],[345.944,28.083,`Scheat`],[111.024,-29.303,`Aludra`],[319.645,62.586,`Alderamin`],[140.528,-55.011,`Markeb`],[311.553,33.97,`Aljanah`],[346.19,15.205,`Markab`],[45.57,4.09,`Menkar`],[249.29,-10.567,`Saik`],[208.885,-47.288,`Alnair`],[168.527,20.524,`Zosma`],[241.359,-19.805,`Acrab`],[83.183,-17.822,`Arneb`],[183.952,-17.542,`Gienah`],[285.653,-29.88,`Ascella`]],cons:[{id:`And`,vn:`Tiên Nữ`,kid:`Công Chúa`,la:`Andromeda`,ra:.75,dec:43,rank:1},{id:`Ant`,vn:`Tức Đồng`,kid:`Cái Bơm`,la:`Antlia`,ra:156,dec:-36,rank:3},{id:`Aps`,vn:`Thiên Yến`,kid:`Chim Thiên Đường`,la:`Apus`,ra:240,dec:-74,rank:3},{id:`Aqr`,vn:`Bảo Bình`,kid:`Người Mang Nước`,la:`Aquarius`,ra:337.5,dec:-5,rank:2},{id:`Aql`,vn:`Thiên Ưng`,kid:`Chim Đại Bàng`,la:`Aquila`,ra:291,dec:8,rank:1},{id:`Ara`,vn:`Thiên Đàn`,kid:`Bàn Thờ`,la:`Ara`,ra:258,dec:-56,rank:3},{id:`Ari`,vn:`Bạch Dương`,kid:`Con Cừu`,la:`Aries`,ra:42,dec:22,rank:1},{id:`Aur`,vn:`Ngự Phu`,kid:`Người Đánh Xe`,la:`Auriga`,ra:82.5,dec:37,rank:1},{id:`Boo`,vn:`Mục Phu`,kid:`Người Chăn Bò`,la:`Boötes`,ra:223.5,dec:35,rank:1},{id:`Cae`,vn:`Điêu Cụ`,kid:`Cái Đục`,la:`Caelum`,ra:73.5,dec:-42,rank:3},{id:`Cam`,vn:`Lộc Báo`,kid:`Hươu Cao Cổ`,la:`Camelopardalis`,ra:84,dec:72,rank:2},{id:`Cnc`,vn:`Cự Giải`,kid:`Con Cua`,la:`Cancer`,ra:128.25,dec:27,rank:2},{id:`CVn`,vn:`Lạp Khuyển`,kid:`Chó Săn`,la:`Canes Venatici`,ra:192,dec:43,rank:2},{id:`CMa`,vn:`Đại Khuyển`,kid:`Chó Lớn`,la:`Canis Major`,ra:97.5,dec:-26,rank:1},{id:`CMi`,vn:`Tiểu Khuyển`,kid:`Chó Nhỏ`,la:`Canis Minor`,ra:109.5,dec:5,rank:2},{id:`Cap`,vn:`Ma Kết`,kid:`Con Dê Biển`,la:`Capricornus`,ra:315,dec:-22,rank:2},{id:`Car`,vn:`Thuyền Để`,kid:`Sống Thuyền`,la:`Carina`,ra:144,dec:-66,rank:1},{id:`Cas`,vn:`Tiên Hậu`,kid:`Hoàng Hậu (chữ W)`,la:`Cassiopeia`,ra:354,dec:55.5,rank:1},{id:`Cen`,vn:`Bán Nhân Mã`,kid:`Người Ngựa`,la:`Centaurus`,ra:199.5,dec:-40,rank:1},{id:`Cep`,vn:`Tiên Vương`,kid:`Nhà Vua`,la:`Cepheus`,ra:337.5,dec:71,rank:2},{id:`Cet`,vn:`Kình Ngư`,kid:`Cá Voi`,la:`Cetus`,ra:28.5,dec:-5,rank:1},{id:`Cha`,vn:`Yển Đình`,kid:`Tắc Kè Hoa`,la:`Chamaeleon`,ra:189,dec:-81,rank:3},{id:`Cir`,vn:`Viên Quy`,kid:`Cái Compa`,la:`Circinus`,ra:217.5,dec:-67,rank:3},{id:`Col`,vn:`Thiên Cáp`,kid:`Chim Bồ Câu`,la:`Columba`,ra:85.5,dec:-39,rank:3},{id:`Com`,vn:`Hậu Phát`,kid:`Mái Tóc`,la:`Coma Berenices`,ra:193.5,dec:24,rank:3},{id:`CrA`,vn:`Nam Miện`,kid:`Vương Miện Phương Nam`,la:`Corona Austrina`,ra:282,dec:-40,rank:3},{id:`CrB`,vn:`Bắc Miện`,kid:`Vương Miện`,la:`Corona Borealis`,ra:238.5,dec:32,rank:2},{id:`Crv`,vn:`Ô Nha`,kid:`Con Quạ`,la:`Corvus`,ra:186,dec:-19.5,rank:3},{id:`Crt`,vn:`Cự Tước`,kid:`Cái Chén`,la:`Crater`,ra:174.75,dec:-15,rank:3},{id:`Cru`,vn:`Nam Thập Tự`,kid:`Thập Tự Phương Nam`,la:`Crux`,ra:193.5,dec:-62,rank:2},{id:`Cyg`,vn:`Thiên Nga`,kid:`Con Thiên Nga`,la:`Cygnus`,ra:307.5,dec:50,rank:1},{id:`Del`,vn:`Hải Đồn`,kid:`Cá Heo`,la:`Delphinus`,ra:309,dec:6,rank:3},{id:`Dor`,vn:`Kiếm Ngư`,kid:`Cá Kiếm`,la:`Dorado`,ra:76.5,dec:-64,rank:3},{id:`Dra`,vn:`Thiên Long`,kid:`Con Rồng`,la:`Draco`,ra:268.5,dec:64,rank:2},{id:`Equ`,vn:`Tiểu Mã`,kid:`Ngựa Con`,la:`Equuleus`,ra:320.25,dec:11.5,rank:3},{id:`Eri`,vn:`Ba Giang`,kid:`Dòng Sông`,la:`Eridanus`,ra:52.5,dec:-18,rank:1},{id:`For`,vn:`Thiên Lô`,kid:`Lò Nung`,la:`Fornax`,ra:40.5,dec:-28,rank:3},{id:`Gem`,vn:`Song Tử`,kid:`Hai Anh Em`,la:`Gemini`,ra:107.25,dec:23.5,rank:1},{id:`Gru`,vn:`Thiên Hạc`,kid:`Con Sếu`,la:`Grus`,ra:342,dec:-41.5,rank:3},{id:`Her`,vn:`Vũ Tiên`,kid:`Dũng Sĩ`,la:`Hercules`,ra:253.5,dec:35,rank:2},{id:`Hor`,vn:`Thời Chung`,kid:`Đồng Hồ`,la:`Horologium`,ra:51,dec:-52,rank:3},{id:`Hya`,vn:`Trường Xà`,kid:`Con Rắn Nước`,la:`Hydra`,ra:150,dec:-22,rank:2},{id:`Hyi`,vn:`Thủy Xà`,kid:`Rắn Nước Nhỏ`,la:`Hydrus`,ra:34.5,dec:-72,rank:3},{id:`Ind`,vn:`Ấn Đệ An`,kid:`Người Da Đỏ`,la:`Indus`,ra:318,dec:-55.5,rank:3},{id:`Lac`,vn:`Hiết Hổ`,kid:`Con Thằn Lằn`,la:`Lacerta`,ra:342,dec:47,rank:3},{id:`Leo`,vn:`Sư Tử`,kid:`Con Sư Tử`,la:`Leo`,ra:159,dec:15,rank:1},{id:`LMi`,vn:`Tiểu Sư`,kid:`Sư Tử Con`,la:`Leo Minor`,ra:157.5,dec:30,rank:3},{id:`Lep`,vn:`Thiên Thố`,kid:`Con Thỏ`,la:`Lepus`,ra:88.5,dec:-25,rank:3},{id:`Lib`,vn:`Thiên Bình`,kid:`Cái Cân`,la:`Libra`,ra:231,dec:-26,rank:2},{id:`Lup`,vn:`Sài Lang`,kid:`Con Sói`,la:`Lupus`,ra:228.75,dec:-35,rank:3},{id:`Lyn`,vn:`Thiên Miêu`,kid:`Con Mèo Rừng`,la:`Lynx`,ra:121.5,dec:49,rank:3},{id:`Lyr`,vn:`Thiên Cầm`,kid:`Cây Đàn`,la:`Lyra`,ra:279,dec:30,rank:2},{id:`Men`,vn:`Sơn Án`,kid:`Núi Bàn`,la:`Mensa`,ra:82.5,dec:-80,rank:3},{id:`Mic`,vn:`Hiển Vi Kính`,kid:`Kính Hiển Vi`,la:`Microscopium`,ra:316.5,dec:-37,rank:3},{id:`Mon`,vn:`Kỳ Lân`,kid:`Con Kỳ Lân`,la:`Monoceros`,ra:114.75,dec:-6,rank:2},{id:`Mus`,vn:`Thương Dăng`,kid:`Con Ruồi`,la:`Musca`,ra:195,dec:-73,rank:3},{id:`Nor`,vn:`Củ Xích`,kid:`Thước Thợ`,la:`Norma`,ra:243,dec:-52,rank:3},{id:`Oct`,vn:`Nam Cực`,kid:`Kính Bát Phân`,la:`Octans`,ra:300,dec:-80,rank:3},{id:`Oph`,vn:`Xà Phu`,kid:`Người Cầm Rắn`,la:`Ophiuchus`,ra:258,dec:3,rank:2},{id:`Ori`,vn:`Lạp Hộ`,kid:`Người Thợ Săn`,la:`Orion`,ra:84,dec:13,rank:1},{id:`Pav`,vn:`Khổng Tước`,kid:`Con Công`,la:`Pavo`,ra:297,dec:-62,rank:2},{id:`Peg`,vn:`Phi Mã`,kid:`Ngựa Có Cánh`,la:`Pegasus`,ra:334.5,dec:16,rank:1},{id:`Per`,vn:`Anh Tiên`,kid:`Người Anh Hùng`,la:`Perseus`,ra:66,dec:45,rank:1},{id:`Phe`,vn:`Phượng Hoàng`,kid:`Chim Phượng`,la:`Phoenix`,ra:16.5,dec:-43,rank:2},{id:`Pic`,vn:`Hội Giá`,kid:`Giá Vẽ`,la:`Pictor`,ra:82.5,dec:-50,rank:3},{id:`Psc`,vn:`Song Ngư`,kid:`Hai Con Cá`,la:`Pisces`,ra:19.5,dec:15,rank:2},{id:`PsA`,vn:`Nam Ngư`,kid:`Cá Phương Nam`,la:`Piscis Austrinus`,ra:333,dec:-29,rank:2},{id:`Pup`,vn:`Thuyền Vĩ`,kid:`Đuôi Thuyền`,la:`Puppis`,ra:111,dec:-46,rank:2},{id:`Pyx`,vn:`La Bàn`,kid:`La Bàn`,la:`Pyxis`,ra:132,dec:-24,rank:3},{id:`Ret`,vn:`Võng Cổ`,kid:`Tấm Lưới`,la:`Reticulum`,ra:55.5,dec:-61,rank:3},{id:`Sge`,vn:`Thiên Tiễn`,kid:`Mũi Tên`,la:`Sagitta`,ra:291,dec:18,rank:3},{id:`Sgr`,vn:`Nhân Mã`,kid:`Người Bắn Cung (cái ấm trà)`,la:`Sagittarius`,ra:292.5,dec:-34,rank:1},{id:`Sco`,vn:`Thiên Yết`,kid:`Con Bọ Cạp`,la:`Scorpius`,ra:249,dec:-38,rank:1},{id:`Scl`,vn:`Ngọc Phu`,kid:`Nhà Điêu Khắc`,la:`Sculptor`,ra:1.5,dec:-33,rank:3},{id:`Sct`,vn:`Thuẫn Bài`,kid:`Cái Khiên`,la:`Scutum`,ra:282,dec:-12.5,rank:3},{id:`Ser`,vn:`Cự Xà`,kid:`Con Rắn`,la:`Serpens Caput`,ra:232.5,dec:5,rank:3},{id:`Ser`,vn:`Cự Xà`,kid:`Con Rắn`,la:`Serpens Cauda`,ra:280.5,dec:3,rank:3},{id:`Sex`,vn:`Lục Phân Nghi`,kid:`Kính Lục Phân`,la:`Sextans`,ra:157.5,dec:-7,rank:3},{id:`Tau`,vn:`Kim Ngưu`,kid:`Con Bò Tót`,la:`Taurus`,ra:54,dec:15,rank:1},{id:`Tel`,vn:`Viễn Vọng Kính`,kid:`Kính Thiên Văn`,la:`Telescopium`,ra:277.5,dec:-54,rank:3},{id:`Tri`,vn:`Tam Giác`,kid:`Hình Tam Giác`,la:`Triangulum`,ra:27,dec:34,rank:3},{id:`TrA`,vn:`Nam Tam Giác`,kid:`Tam Giác Phương Nam`,la:`Triangulum Australe`,ra:240,dec:-67.5,rank:2},{id:`Tuc`,vn:`Đỗ Quyên`,kid:`Chim Mỏ To`,la:`Tucana`,ra:348,dec:-64,rank:3},{id:`UMa`,vn:`Đại Hùng`,kid:`Gấu Lớn`,la:`Ursa Major`,ra:165,dec:48,rank:1},{id:`UMi`,vn:`Tiểu Hùng`,kid:`Gấu Nhỏ`,la:`Ursa Minor`,ra:226.5,dec:68,rank:2},{id:`Vel`,vn:`Thuyền Phàm`,kid:`Cánh Buồm`,la:`Vela`,ra:143.25,dec:-46,rank:2},{id:`Vir`,vn:`Xử Nữ`,kid:`Cô Gái`,la:`Virgo`,ra:199.5,dec:-4,rank:1},{id:`Vol`,vn:`Phi Ngư`,kid:`Cá Chuồn`,la:`Volans`,ra:111,dec:-73,rank:3},{id:`Vul`,vn:`Hồ Ly`,kid:`Con Cáo`,la:`Vulpecula`,ra:295.5,dec:21,rank:3}]},Yu={moon:{mag:50,adult:`Ở 50× thấy rõ hố va chạm dọc đường phân chia sáng tối (terminator), nơi bóng đổ dài nhất. Các "biển" tối là dung nham bazan đông đặc ~3–3,5 tỷ năm trước.`,kid:`Bé thấy những cái hố tròn không? Đó là vết đá vũ trụ đâm vào Mặt Trăng từ rất lâu. Những mảng tối là "biển" nhưng không có nước, đó là đá núi lửa đông lại.`},mercury:{mag:200,adult:`Đĩa nhỏ có pha giống Mặt Trăng; luôn thấp gần chân trời lúc chạng vạng nên ảnh hay rung vì khí quyển.`,kid:`Sao Thủy nhỏ xíu và luôn ở gần Mặt Trời nên chỉ thấy lúc chạng vạng.`},venus:{mag:200,adult:`Pha thay đổi từ tròn nhỏ tới lưỡi liềm lớn — Galileo dùng chính điều này năm 1610 để chứng minh Sao Kim quay quanh Mặt Trời.`,kid:`Nhìn kìa, Sao Kim cũng có lúc khuyết như Mặt Trăng! Vì nó quay quanh Mặt Trời ở phía trong Trái Đất.`},mars:{mag:300,adult:`Đĩa đỏ cam; quanh xung đối có thể thấy chỏm băng cực trắng và vùng tối Syrtis Major.`,kid:`Sao Hỏa màu đỏ vì đất đá của nó có nhiều gỉ sắt.`},jupiter:{mag:300,adult:`Hai dải mây xích đạo sẫm màu và bốn vệ tinh Galileo xếp thành một đường thẳng; vị trí của chúng thay đổi rõ chỉ sau vài giờ.`,kid:`Bé đếm được mấy chấm sáng bên cạnh Sao Mộc? Đó là 4 mặt trăng mà ông Galileo nhìn thấy đầu tiên năm 1610!`},saturn:{mag:300,adult:`Kính nghiệp dư thấy vành rõ từ ~50×, đẹp nhất ở 150–300×; độ mở vành thay đổi theo chu kỳ 29,5 năm (vành gần như "biến mất" khi Trái Đất đi qua mặt phẳng vành, năm 2025).`,kid:`Đây là cảnh làm ai cũng "Ồ!" lần đầu: Sao Thổ đeo chiếc vòng lấp lánh làm từ băng đá.`},uranus:{mag:300,adult:`Đĩa xanh ngọc rất nhỏ (3,7″), không có chi tiết bề mặt qua kính nghiệp dư.`,kid:`Sao Thiên Vương ở xa quá nên dù phóng to vẫn chỉ là một chấm xanh nhỏ.`},neptune:{mag:300,adult:`Đĩa xanh lam chỉ 2,3″ — được tìm ra năm 1846 nhờ tính toán trước khi được nhìn thấy.`,kid:`Sao Hải Vương được tìm ra nhờ làm toán trước rồi mới nhìn thấy bằng kính!`}},Xu={Ori:{kid:`Tìm 3 ngôi sao thẳng hàng sáng đều — đó là thắt lưng của Người Thợ Săn. Ông bà mình gọi là "sao Cày" hay "sao Ba". Sao đỏ ở vai là Betelgeuse, sao xanh ở chân là Rigel.`,adult:`Chòm sao mùa đông nổi bật nhất. Betelgeuse là sao siêu khổng lồ đỏ (~550 ly) sẽ nổ siêu tân tinh trong vòng 100 000 năm; Tinh vân Lạp Hộ M42 nằm ở "thanh gươm".`},UMa:{kid:`Bảy ngôi sao sáng tạo thành hình cái gáo múc nước, gọi là Bắc Đẩu. Nối hai sao ở miệng gáo rồi kéo dài ra 5 lần là tới sao Bắc Cực!`,adult:`Chòm Đại Hùng chứa nhóm Bắc Đẩu (Big Dipper). Merak – Dubhe là hai "sao chỉ cực". Mizar–Alcor là cặp sao đôi thử thị lực nổi tiếng.`},UMi:{kid:`Sao Bắc Cực ở đuôi Gấu Nhỏ gần như đứng yên, cả bầu trời quay quanh nó. Người đi biển nhìn nó để biết đâu là phía Bắc.`,adult:`Polaris nằm cách cực Bắc thiên cầu ~0,7°; độ cao của nó trên chân trời bằng đúng vĩ độ người quan sát (≈ 16° ở Huế, 21° ở Hà Nội).`},Sco:{kid:`Con Bọ Cạp có cái đuôi cong móc câu và một trái tim đỏ rực — sao Antares (Tâm Tú). Mùa hè nhìn về phía Nam là thấy.`,adult:`Antares ("đối thủ của Sao Hỏa") là siêu khổng lồ đỏ ~700 lần bán kính Mặt Trời. Chòm nằm trên dải Ngân Hà, gần hướng tâm thiên hà.`},Sgr:{kid:`Nhân Mã có hình cái ấm trà. "Hơi nước" bốc ra từ vòi ấm chính là dải Ngân Hà, và tâm Ngân Hà nằm ngay đó!`,adult:`Hướng về tâm Ngân Hà (Sgr A*, 26 700 ly). Vùng giàu tinh vân: M8 Đầm Phá, M20 Tam Diệp, M17 Omega.`},Cas:{kid:`Năm ngôi sao xếp thành chữ W (hoặc chữ M). Cùng với cái gáo Bắc Đẩu, chữ W giúp tìm sao Bắc Cực.`,adult:`Tiên Hậu luôn đối diện Bắc Đẩu qua sao Bắc Cực. Nằm trên dải Ngân Hà, nhiều cụm sao mở; tàn tích siêu tân tinh Cas A là nguồn vô tuyến mạnh nhất ngoài Hệ Mặt Trời.`},Cyg:{kid:`Con Thiên Nga dang cánh bay dọc dải Ngân Hà, còn gọi là "Thập Tự Phương Bắc". Sao Deneb ở đuôi, sao đôi Albireo ở mỏ.`,adult:`Deneb, Vega và Altair tạo thành "Tam giác mùa hè". Deneb là siêu khổng lồ cách ~2 600 ly — một trong những sao xa nhất thấy rõ bằng mắt thường.`},Lyr:{kid:`Sao Vega rất sáng là nàng Chức Nữ trong chuyện Ngưu Lang – Chức Nữ. Hai người bị ngăn bởi dòng sông Ngân.`,adult:`Vega (25 ly) từng là sao Bắc Cực ~12 000 năm trước do tuế sai trục Trái Đất và sẽ trở lại vai trò này sau ~13 700 năm. M57 Tinh vân Chiếc Nhẫn nằm ở đây.`},Aql:{kid:`Sao Altair sáng nhất chòm Đại Bàng là chàng Ngưu Lang, ở bên kia dòng sông Ngân, đối diện nàng Chức Nữ (Vega).`,adult:`Altair (16,7 ly) tự quay rất nhanh (chu kỳ ~9 giờ) nên bị dẹt rõ, đã được chụp ảnh giao thoa kế.`},Tau:{kid:`Mắt đỏ của Con Bò Tót là sao Aldebaran. Trên lưng bò có nhóm sao Rua — 6, 7 ngôi sao nhỏ chụm lại rất đẹp.`,adult:`Chứa hai cụm sao mở gần nhất: Hyades (153 ly, hình chữ V) và Pleiades M45 (444 ly). Tinh vân Con Cua M1 là tàn tích siêu tân tinh năm 1054 được sử sách Trung Hoa ghi lại.`},Gem:{kid:`Hai Anh Em sinh đôi Castor và Pollux đứng cạnh nhau như đang nắm tay.`,adult:`Castor thực ra là hệ 6 sao. Mưa sao băng Song Tử (giữa tháng 12) do tiểu hành tinh 3200 Phaethon tạo ra.`},Leo:{kid:`Tìm hình dấu hỏi ngược — đó là bờm và đầu của Sư Tử. Sao Regulus là trái tim sư tử.`,adult:`Regulus gần như nằm đúng trên hoàng đạo nên thường bị Mặt Trăng che khuất. Mưa sao băng Sư Tử (tháng 11) từ sao chổi Tempel–Tuttle.`},Cru:{kid:`Chòm Nam Thập Tự nhỏ nhất bầu trời có hình cây thánh giá. Ở miền Nam Việt Nam có thể thấy nó thấp ở chân trời phía Nam vào mùa xuân.`,adult:`Trục dài của Thập Tự chỉ về cực Nam thiên cầu. Ở vĩ độ Việt Nam (10–21°B) chòm này mọc thấp vào các tháng 3–5.`},CMa:{kid:`Sao Thiên Lang (Sirius) là ngôi sao sáng nhất bầu trời đêm, nằm ở cổ của Chó Lớn, đi theo sau Người Thợ Săn.`,adult:`Sirius A (8,6 ly) có bạn đồng hành Sirius B là sao lùn trắng đầu tiên được phát hiện — kích thước cỡ Trái Đất nhưng nặng bằng Mặt Trời.`},And:{kid:`Trong chòm Công Chúa có một vệt mờ: đó là cả một thiên hà khác — Tiên Nữ — với hàng nghìn tỷ ngôi sao!`,adult:`M31 là thiên hà xoắn ốc lớn nhất Nhóm Địa phương, đang tiến lại gần Ngân Hà với vận tốc ~110 km/s.`},Peg:{kid:`Bốn ngôi sao tạo thành một hình vuông lớn — thân của Ngựa Có Cánh.`,adult:`Đại Hình Vuông Phi Mã là mốc để tìm thiên hà Tiên Nữ. Sao 51 Pegasi là nơi phát hiện ngoại hành tinh quanh sao giống Mặt Trời đầu tiên (1995).`},Cen:{kid:`Ngôi sao gần Mặt Trời nhất — Cận Tinh — nằm trong chòm Người Ngựa. Ánh sáng đi hơn 4 năm mới tới.`,adult:`α Centauri A/B và Proxima (4,24 ly). Ở Việt Nam thấy thấp ở chân trời phía Nam vào mùa xuân; chứa cụm cầu ω Centauri.`},Boo:{kid:`Sao Arcturus màu cam sáng ở chòm Người Chăn Bò. Đi theo đường cong cán gáo Bắc Đẩu là tới nó.`,adult:`"Theo đường cung tới Arcturus": kéo dài cán Bắc Đẩu. Arcturus (37 ly) là sao khổng lồ cam, sáng thứ tư bầu trời đêm.`},Aur:{kid:`Ngôi sao vàng sáng Capella là con dê nhỏ người đánh xe ôm trong tay.`,adult:`Capella thực ra là hai sao khổng lồ vàng quay quanh nhau. Chòm chứa ba cụm sao mở M36, M37, M38.`},Vir:{kid:`Sao Spica xanh trắng là bông lúa trên tay Cô Gái.`,adult:`Hướng về Cụm thiên hà Xử Nữ (~54 triệu ly) với hơn 1 300 thiên hà, trong đó M87 có hố đen được chụp ảnh đầu tiên năm 2019.`}},Zu=`Không bao giờ nhìn Mặt Trời qua kính thiên văn, ống nhòm hay bằng mắt thường — có thể mù mắt ngay lập tức. Chỉ quan sát Mặt Trời với kính lọc chuyên dụng đạt chuẩn ISO 12312-2 và có người lớn hướng dẫn.`,Qu=`Dừng lại! Không bao giờ nhìn Mặt Trời qua kính thiên văn hay ống nhòm nhé — mắt sẽ bị bỏng và có thể mù ngay. Kính thiên văn ảo này tự đóng lại để bảo vệ mắt bé.`,$u=e=>document.getElementById(e),ed=e=>String(e).padStart(2,`0`),td=252e5,nd=e=>new Date((e-2440587.5)*864e5+td),rd=[`Bắc`,`Đông Bắc`,`Đông`,`Đông Nam`,`Nam`,`Tây Nam`,`Tây`,`Tây Bắc`],id=e=>rd[Math.round((e%360+360)%360/45)%8],ad=[{rate:1/86400,a:`Thời gian thực`,k:`Như thật`},{rate:1/1440,a:`1 phút/giây`,k:`Chậm`},{rate:1/144,a:`10 phút/giây`,k:`Nhanh`},{rate:1/24,a:`1 giờ/giây`,k:`Siêu nhanh`}],od=[{m:10,a:`10×`,k:`Ống nhòm 10×`},{m:50,a:`50×`,k:`50×`},{m:150,a:`150×`,k:`150×`},{m:300,a:`300×`,k:`300×`},{m:2500,a:`Siêu kính 2500×`,k:`Siêu kính`}],sd=52,cd={sun:`Mặt Trời`,moon:Gt.name,...Object.fromEntries(Kt.map(e=>[e.id,e.name]))},ld={sun:`#ffd36a`,moon:`#dfe3ee`,...Object.fromEntries(Kt.map(e=>[e.id,e.color]))},ud={moon:`Nhìn bằng mắt thường đã thấy rõ các "biển" tối.`,mercury:`Khó thấy, chỉ hiện thấp gần chân trời lúc chạng vạng.`,venus:`Sáng nhất sau Mặt Trăng — "sao Hôm" buổi tối, "sao Mai" buổi sáng.`,mars:`Chấm đỏ cam, không lấp lánh như sao.`,jupiter:`Chấm trắng vàng rất sáng, không lấp lánh.`,saturn:`Chấm vàng nhạt, sáng vừa.`,uranus:`Ở giới hạn mắt thường (cấp 5,7); cần trời rất tối.`,neptune:`Không thấy bằng mắt thường (cấp 7,8).`},dd=class{constructor({universe:e,time:t,hud:n,speech:r}){this.u=e,this.time=t,this.hud=n,this.speech=r,this.scope=!1,this.mag=50,this.sel=null,this.slew=null,this.fovGoal=75,this.build(),e.on(`mode`,e=>this.onMode(e)),e.on(`skypick`,e=>this.pick(e)),this.bindPointer()}get kid(){return this.hud.kid}build(){let e=document.createElement(`div`);e.id=`sky-ui`,e.hidden=!0,e.innerHTML=`
      <div class="eyepiece" id="eyepiece" hidden><i class="ep-cross"></i></div>
      <aside class="sky-panel glass">
        <div class="sp-head">
          <p class="kicker">Bầu trời nhìn từ</p>
          <select id="sky-city" aria-label="Chọn nơi quan sát">${Ku.map(e=>`<option value="${e.id}"${e.id===`hue`?` selected`:``}>${e.name}</option>`).join(``)}</select>
        </div>
        <div class="sp-time"><b id="sky-clock">—</b><span id="sky-date">—</span></div>
        <input type="datetime-local" id="sky-dt" class="adult-only" aria-label="Chọn ngày giờ (giờ Việt Nam)">
        <h4 id="sky-sunline"></h4>
        <h4>Trên trời lúc này</h4>
        <ul class="sky-list" id="sky-list"></ul>
        <h4>Ngắm qua kính</h4>
        <ul class="sky-list" id="sky-dso"></ul>
        <h4>Chòm sao đang thấy</h4>
        <div class="sky-chips" id="sky-cons"></div>
      </aside>
      <section class="sky-info glass" id="sky-info" hidden></section>
      <div class="sky-readout" id="sky-readout"></div>
      <div class="scope-bar glass" id="scope-bar" hidden>
        <div class="scope-mags" id="scope-mags"></div>
        <p class="scope-cap" id="scope-cap"></p>
      </div>
      <div class="scope-warn" id="scope-warn" hidden></div>
      <footer class="sky-bar glass">
        <button class="icon-btn play" id="sky-play" aria-label="Tạm dừng"><svg viewBox="0 0 24 24" class="i-pause"><path d="M8 5v14M16 5v14"/></svg><svg viewBox="0 0 24 24" class="i-play"><path d="M7 5l12 7-12 7z"/></svg></button>
        <div class="speeds" id="sky-speeds"></div>
        <button class="chip ghost" id="sky-now">Bây giờ</button>
        <button class="chip ghost" id="sky-tonight">Tối nay 20:00</button>
        <span class="sep"></span>
        <label class="tog"><input type="checkbox" id="sky-lines" checked><span>Đường chòm sao</span></label>
        <label class="tog"><input type="checkbox" id="sky-names" checked><span>Tên</span></label>
        <label class="tog"><input type="checkbox" id="sky-ground" checked><span>Mặt đất</span></label>
        <button class="scope-btn" id="sky-scope"><svg viewBox="0 0 24 24"><path d="M3 14l11-6 2 4-11 6zM14 8l4-2 2 4-4 2M9 17l-2 5M10 16.5l3 5.5"/></svg><span>Kính thiên văn</span></button>
        <button class="chip ghost" id="sky-exit">Thoát</button>
      </footer>`,$u(`hud`).appendChild(e),this.el=e,$u(`sky-city`).onchange=e=>{this.u.sky.setCity(e.target.value),this.hud.toast(`Đang nhìn bầu trời ở ${this.u.sky.city.name}`),this.refreshLists(!0)},$u(`sky-play`).onclick=()=>this.time.toggle(),$u(`sky-now`).onclick=()=>{this.time.now(),this.time.setRate(ad[0].rate)},$u(`sky-tonight`).onclick=()=>this.tonight(!0),$u(`sky-dt`).onchange=e=>{let[t,n]=e.target.value.split(`T`);if(!t||!n)return;let[r,i,a]=t.split(`-`).map(Number),[o,s]=n.split(`:`).map(Number);this.time.jd=It(Date.UTC(r,i-1,a,o-7,s)),this.time.emit()},$u(`sky-lines`).onchange=e=>this.u.sky.showLines=e.target.checked,$u(`sky-names`).onchange=e=>this.u.sky.showNames=e.target.checked,$u(`sky-ground`).onchange=e=>this.u.sky.showGround=e.target.checked,$u(`sky-scope`).onclick=()=>this.setScope(!this.scope),$u(`sky-exit`).onclick=()=>this.u.exitMode(!0),this.time.onChange(()=>this.syncTime()),window.addEventListener(`resize`,()=>this.applyFov(!0))}buildSpeeds(){$u(`sky-speeds`).innerHTML=ad.map((e,t)=>`<button class="chip" data-i="${t}">${this.kid?e.k:e.a}</button>`).join(``),$u(`sky-speeds`).querySelectorAll(`button`).forEach(e=>e.onclick=()=>{this.time.reverse=!1,this.time.setRate(ad[+e.dataset.i].rate),this.time.playing||this.time.toggle()}),$u(`scope-mags`).innerHTML=od.map((e,t)=>`<button class="chip" data-i="${t}">${this.kid?e.k:e.a}</button>`).join(``),$u(`scope-mags`).querySelectorAll(`button`).forEach(e=>e.onclick=()=>this.setMag(od[+e.dataset.i].m)),this.syncTime()}syncTime(){this.active&&($u(`sky-speeds`).querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,Math.abs(ad[+e.dataset.i].rate-Math.abs(this.time.rate))<1e-9)),$u(`sky-play`).classList.toggle(`paused`,!this.time.playing))}onMode(e){let t=e===`sky`;if(t!==this.active){if(this.active=t,this.el.hidden=!t,document.body.classList.toggle(`in-sky`,t),t){this.saved={rate:this.time.rate,playing:this.time.playing},this.time.reverse=!1,this.time.setRate(ad[0].rate),this.time.playing||this.time.toggle();let e=this.u.sky;e.update(this.time.jd,0,this.u.engine.camera,this.kid),e.sunAlt>-8&&this.tonight(!1),this.buildSpeeds(),this.setScope(!1,!0),this.refreshLists(!0),this.showInfo(null),this.hud.toast(this.kid?`Kéo để nhìn quanh bầu trời, lăn chuột để phóng to. Bấm vào một ngôi sao để xem tên!`:`Kéo để nhìn quanh · lăn chuột/chụm ngón để phóng · bấm vào thiên thể để xem thông tin`,5200)}else this.setScope(!1,!0),this.saved&&(this.time.setRate(Math.abs(this.saved.rate)),this.saved.playing!==this.time.playing&&this.time.toggle()),this.speech.stop?.()}}tonight(e){let t=nd(this.time.jd),n=t.getUTCFullYear(),r=t.getUTCMonth(),i=t.getUTCDate();if(t.getUTCHours()<5){let e=new Date(Date.UTC(n,r,i)-864e5);n=e.getUTCFullYear(),r=e.getUTCMonth(),i=e.getUTCDate()}this.time.jd=It(Date.UTC(n,r,i,13,0)),this.time.emit(),this.hud.toast(e?`Đã chuyển tới 20:00 tối nay`:`Bây giờ trời còn sáng — đã chuyển tới 20:00 tối nay để ngắm sao`,3800),this.refreshLists(!0)}bindPointer(){let t=this.u.engine.renderer.domElement,n=new Map,r=null,i=null;t.addEventListener(`pointerdown`,e=>{if(this.active&&(t.setPointerCapture?.(e.pointerId),n.set(e.pointerId,{x:e.clientX,y:e.clientY}),r={x:e.clientX,y:e.clientY,t:performance.now(),moved:0},n.size===2)){let[e,t]=[...n.values()];i={d:Math.hypot(e.x-t.x,e.y-t.y),fov:this.u.sky.fov}}}),t.addEventListener(`pointermove`,t=>{if(!this.active||!n.has(t.pointerId))return;let a=n.get(t.pointerId),o=t.clientX-a.x,s=t.clientY-a.y;if(a.x=t.clientX,a.y=t.clientY,r&&(r.moved+=Math.abs(o)+Math.abs(s)),n.size===2&&i){let[e,t]=[...n.values()],r=Math.hypot(e.x-t.x,e.y-t.y);this.zoomTo(i.fov*(i.d/Math.max(r,1)));return}let c=this.u.sky,l=c.fov*Y/window.innerHeight;r&&r.moved>4&&(c.target=null,this.slew=null),c.yaw-=o*l,c.pitch=e.clamp(c.pitch+s*l,(c.showGround?-12:-89)*Y,89.5*Y)});let a=e=>{this.active&&(n.delete(e.pointerId),n.size<2&&(i=null),r&&r.moved<6&&performance.now()-r.t<400&&n.size===0&&this.clickAt(e.clientX,e.clientY),n.size===0&&(r=null))};t.addEventListener(`pointerup`,a),t.addEventListener(`pointercancel`,a),t.addEventListener(`wheel`,e=>{this.active&&(e.preventDefault(),this.zoomTo(this.u.sky.fov*Math.exp(e.deltaY*.0012)))},{passive:!1})}zoomTo(t){let n=this.u.sky;if(this.scope){let r=this.fovFor(1);this.mag=e.clamp(r/t,8,2500),n.fov=this.fovFor(this.mag),this.markMag()}else n.fov=e.clamp(t,12,110)}fovFor(e){return sd/e*window.innerHeight/(.86*Math.min(window.innerWidth,window.innerHeight))}applyFov(){this.active&&this.scope&&(this.u.sky.fov=this.fovFor(this.mag))}clickAt(e,t){let n=this.u.sky,r=this.u.engine.camera,i=new L(e/window.innerWidth*2-1,-(t/window.innerHeight)*2+1,.5).unproject(r).sub(r.position).normalize(),a=n.fov*Y,o=null,s=1/0,c=(e,t,r=0,c=1)=>{if(!t||n.showGround&&t.y<-.01)return;let l=i.angleTo(t)-r;l<Math.max(a*.04,4e-4)*c&&l/c<s&&(s=l/c,o=e)};for(let[e,t]of Object.entries(n.objs))c(e,t.node.position.clone().normalize(),t.mesh.scale.x/920,1.3);n.sun.visible&&c(`sun`,n.sun.position.clone().normalize(),.0047,1.3);for(let e of qu)c(e.id,n.worldDir(e.id),e.size*Y/2,1);if(Ju.named.forEach(([e,t,r],i)=>{let a=n.starLabels[i].position.clone().normalize().applyMatrix4(n.celestial.matrix);c(`s:`+i,a,0,.8)}),!o&&n.fov>18){let e=null,t=.35;for(let r of Ju.cons){let a=n.worldDir(`c:`+r.id),o=i.angleTo(a);o<t&&(t=o,e=`c:`+r.id)}o=e}o&&this.pick(o,!1)}pick(e,t=!0){this.sel=e,this.u.sky.highlightCons(e.startsWith(`c:`)?e.slice(2):null),this.showInfo(e),(t||this.scope)&&this.aim(e)}aim(e){let t=this.u.sky;if(e===`sun`&&this.scope)this.sunWarn();else{if(e.startsWith(`s:`)){let n=t.starLabels[+e.slice(2)].position.clone().normalize();this.slew={dirFn:()=>n.clone().applyMatrix4(t.celestial.matrix),t:0,id:null}}else this.slew={dirFn:()=>t.worldDir(e),t:0,id:e.startsWith(`c:`)?null:e};if(this.slew.from={yaw:t.yaw,pitch:t.pitch},t.target=null,this.scope){let n=qu.find(t=>t.id===e);if(Yu[e]?this.setMag(this.magFor(e)):n&&this.setMag(n.mag),!e.startsWith(`s:`)&&!e.startsWith(`c:`)&&t.altOf(e)<0&&t.showGround){this.slew=null,this.hud.toast(this.kid?`${this.info(e).name} đang ở dưới chân trời. Bấm "Chờ đến lúc nó mọc" nhé!`:`${this.info(e).name} đang dưới chân trời — dùng "Tua tới lúc mọc"`,3600);return}}!this.scope&&e.startsWith(`c:`)&&(this.u.sky.fov=Math.max(this.u.sky.fov,60))}}setScope(e,t=!1){if(this.scope=e,e&&Wl(`mode`,`scope`,{ms:3e4,acts:3,alive:()=>this.scope}),$u(`eyepiece`).hidden=!e,$u(`scope-bar`).hidden=!e,$u(`sky-scope`).classList.toggle(`on`,e),document.body.classList.toggle(`scoping`,e),!this.u._sky)return;let n=this.u.sky;if(n.scopeMode=e,n.bloom=e?.3:.55,e){if(!this.sel||this.sel.startsWith(`c:`)||this.sel===`sun`||n.altOf(this.sel)<3){let e=[`saturn`,`jupiter`,`moon`,`venus`,`mars`,`m45`,`m42`,`m31`,`m13`,`albireo`,`m44`,`m8`].find(e=>n.altOf(e)>8);e&&(this.sel=e)}this.setMag(this.sel&&Yu[this.sel]?this.magFor(this.sel):50),this.sel&&this.pick(this.sel),t||this.hud.toast(this.kid?`Bé đang nhìn qua kính thiên văn! Chọn độ phóng to ở dưới nhé`:`Kính thiên văn: kính tự bám theo thiên thể (theo dõi chuyển động nhật động)`,3600)}else n.fov=75,n.target=null}magFor(e){let t=Yu[e].mag;return this.kid&&e===`jupiter`?200:this.kid&&e!==`moon`?2500:t}setMag(e){this.mag=e,this.scope&&(this.u.sky.fov=this.fovFor(e)),this.markMag()}markMag(){$u(`scope-mags`).querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,Math.abs(od[+e.dataset.i].m-this.mag)/this.mag<.04)),this.scopeCaption()}scopeCaption(){let e=sd/this.mag,t=this.sel,n=``,r=t&&Yu[t],i=t&&qu.find(e=>e.id===t);n=r?this.kid?r.kid:r.adult:i?this.kid?i.kid:i.note:this.kid?`Chọn Mặt Trăng, Sao Mộc hay Sao Thổ ở bảng bên trái để kính quay tới nhé.`:`Chọn mục tiêu ở bảng bên trái hoặc bấm trực tiếp lên bầu trời.`;let a=this.kid?`Phóng to ${Math.round(this.mag)} lần`:`${Math.round(this.mag)}× · trường nhìn thật ${e>=1?e.toFixed(1)+`°`:(e*60).toFixed(e*60>=10?0:1)+`′`}`;$u(`scope-cap`).innerHTML=`<b>${a}</b> ${n}`}sunWarn(){let e=$u(`scope-warn`);e.innerHTML=`<b>${this.kid?`Nguy hiểm!`:`Cảnh báo an toàn`}</b><p>${this.kid?Qu:Zu}</p><button class="chip solid" id="sw-ok">Đã hiểu</button>`,e.hidden=!1,this.setScope(!1,!0),this.kid&&this.speech.speak(Qu),e.querySelector(`#sw-ok`).onclick=()=>e.hidden=!0}info(e){let t=this.u.sky.worldDir(e.startsWith(`s:`)?null:e);if(e.startsWith(`s:`)){let[t,n,r]=Ju.named[+e.slice(2)];return{name:r,color:`#cfd8ff`,type:`Ngôi sao`,ra:t,dec:n,text:this.kid?`Mỗi ngôi sao là một mặt trời rất xa. Ánh sáng của nó đã đi hàng chục, hàng trăm năm mới tới mắt bé.`:``}}if(e.startsWith(`c:`)){let n=Ju.cons.find(t=>t.id===e.slice(2)),r=Xu[n.id];return{name:this.kid&&n.kid||n.vn,sub:this.kid?n.vn:`${n.la}${n.kid?` · `+n.kid:``}`,color:`#8fb0ff`,type:`Chòm sao`,text:r?this.kid?r.kid:r.adult:this.kid?`Ngày xưa người ta nối các ngôi sao thành hình con vật, đồ vật để dễ nhớ và để xem mùa, xem đường đi.`:`Chòm sao là một vùng bầu trời theo ranh giới IAU (1930). Các sao trong một chòm thường ở rất xa nhau, chỉ trông gần nhau khi nhìn từ Trái Đất.`,dir:t}}let n=qu.find(t=>t.id===e);if(n)return{name:n.name,color:`#ffc6e0`,type:n.kind,text:this.kid?n.kid:n.note,dir:t,scope:!0};let r=Kt.find(t=>t.id===e),i=``;return i=e===`sun`?this.kid?Qu.replace(`Dừng lại! `,``):Zu:e===`moon`?(this.kid?`Bé thử bật kính thiên văn để thấy các hố trên Mặt Trăng nhé!`:ud.moon)+``:(this.kid?r.kid.hello:ud[e])||``,{name:cd[e],color:ld[e],type:e===`sun`?`Ngôi sao`:e===`moon`?`Vệ tinh tự nhiên`:r?r.type:``,text:i,dir:t,scope:e!==`sun`}}showInfo(e){let t=$u(`sky-info`);if(!e){t.hidden=!0;return}let n=this.u.sky,r=this.info(e),i=e.startsWith(`s:`)?null:n.altOf(e),a=``;if(i!=null){let t=n.worldDir(e),r=(Math.atan2(t.x,-t.z)/Y+360)%360;a=i>0?this.kid?`Nhìn về phía <b>${id(r)}</b>, ngẩng lên ${i>60?`gần đỉnh đầu`:i>30?`vừa phải`:`thấp gần chân trời`}.`:`Hướng <b>${id(r)}</b> (phương vị ${r.toFixed(0)}°) · độ cao <b>${i.toFixed(1)}°</b>`:this.kid?`Bây giờ đang ở <b>dưới chân trời</b>, chưa nhìn thấy được.`:`Dưới chân trời (độ cao ${i.toFixed(1)}°)`}let o=i!=null&&i<2;t.innerHTML=`
      <button class="icon-btn info-x" id="si-x" aria-label="Đóng"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      <p class="eyebrow">${r.type}</p>
      <h2><span class="sw" style="--c:${r.color}"></span>${r.name}</h2>
      ${r.sub?`<p class="si-sub">${r.sub}</p>`:``}
      ${a?`<p class="si-pos">${a}</p>`:``}
      ${r.text?`<p class="lead">${r.text}</p>`:``}
      <div class="si-actions">
        ${o?`<button class="chip solid" id="si-wait">${this.kid?`Chờ đến lúc nó mọc`:`Tua tới lúc mọc`}</button>`:``}
        ${r.scope&&!o&&!this.scope?`<button class="chip solid" id="si-scope">${this.kid?`Ngắm qua kính thiên văn`:`Xem qua kính thiên văn`}</button>`:``}
        <button class="chip ghost" id="si-aim">Quay tới</button>
        ${this.kid?`<button class="chip ghost" id="si-say">Nghe đọc</button>`:``}
      </div>`,t.hidden=!1,t.querySelector(`#si-x`).onclick=()=>{t.hidden=!0,this.sel=null,n.highlightCons(null)};let s=t.querySelector(`#si-wait`);s&&(s.onclick=()=>this.waitRise(e));let c=t.querySelector(`#si-scope`);c&&(c.onclick=()=>{this.sel=e,this.setScope(!0)}),t.querySelector(`#si-aim`).onclick=()=>this.aim(e);let l=t.querySelector(`#si-say`);l&&(l.onclick=()=>this.speech.speak(`${r.name}. ${(r.text||``).replace(/<[^>]+>/g,``)}`)),this.infoAlt=i}waitRise(e){let t=this.u.sky,n=this.u.engine.camera,r=e===`moon`?90:e===`venus`||e===`mercury`?-4:-10,i=e===`venus`||e===`mercury`?6:12,a=this.time.jd;for(let o=1;o<38400;o++){let s=a+o/96,c=t.altAt(e,s);if(c.alt>i&&c.sunAlt<r){this.time.jd=s,this.time.emit(),t.update(s,0,n,this.kid);let r=s-a;this.hud.toast(r<1.2?`Đã tua tới ${this.fmtClock(s)} — ${this.info(e).name} đã lên cao`:`Phải đợi ${Math.round(r)} ngày: ${this.fmtClock(s)} ngày ${this.fmtDay(s)}`,4200),this.aim(e),this.showInfo(e),this.refreshLists(!0);return}}this.hud.toast(this.kid?`Từ đây không bao giờ nhìn thấy nó được`:`Không lên cao quá 12° tại nơi này trong ~1 năm tới`)}fmtClock(e){let t=nd(e);return`${ed(t.getUTCHours())}:${ed(t.getUTCMinutes())}`}fmtDay(e){let t=nd(e);return`${ed(t.getUTCDate())}/${ed(t.getUTCMonth()+1)}/${t.getUTCFullYear()}`}refreshLists(e){if(!this.active||!this.u._sky)return;let t=performance.now();if(!e&&t-(this.lastList||0)<1500)return;this.lastList=t;let n=this.u.sky,r=[`moon`,`mercury`,`venus`,`mars`,`jupiter`,`saturn`,`uranus`,`neptune`].map(e=>({id:e,alt:n.altOf(e)})),i=r.filter(e=>e.alt>0).sort((e,t)=>t.alt-e.alt),a=r.filter(e=>e.alt<=0&&[`moon`,`venus`,`mars`,`jupiter`,`saturn`].includes(e.id)),o=(e,t,n,r,i)=>`<li><button data-id="${e}" class="${i?`dim`:``}${this.sel===e?` on`:``}" style="--c:${n}"><span class="dot"></span><span class="nm">${t}</span><span class="meta">${r}</span></button></li>`,s=e=>this.kid?e>45?`cao`:e>15?`vừa`:`thấp`:`${e.toFixed(0)}°`;$u(`sky-list`).innerHTML=i.map(e=>o(e.id,cd[e.id],ld[e.id],s(e.alt))).join(``)+a.map(e=>o(e.id,cd[e.id],ld[e.id],this.kid?`chưa mọc`:`dưới chân trời`,!0)).join(``);let c=qu.map(e=>({d:e,alt:n.altOf(e.id)})).sort((e,t)=>t.alt-e.alt);$u(`sky-dso`).innerHTML=c.map(({d:e,alt:t})=>o(e.id,e.name.replace(/ \(.*\)/,``),`#ffc6e0`,t>0?s(t):`—`,t<=0)).join(``);let l=Ju.cons.filter(e=>e.rank<=1||Xu[e.id]).map(e=>({c:e,alt:n.altOf(`c:`+e.id)})).filter(e=>e.alt>10).sort((e,t)=>t.alt-e.alt);$u(`sky-cons`).innerHTML=l.map(({c:e})=>`<button class="chip${this.sel===`c:`+e.id?` on`:``}" data-id="c:${e.id}">${this.kid&&e.kid?e.kid:e.vn}</button>`).join(``)||`<span class="dim">${this.kid?`Trời còn sáng quá`:`Không có`}</span>`,this.el.querySelectorAll(`#sky-list button, #sky-dso button, #sky-cons button`).forEach(e=>e.onclick=()=>this.pick(e.dataset.id));let u=n.sunAlt;if($u(`sky-sunline`).innerHTML=u>0?`<span class="badge warm">${this.kid?`Ban ngày`:`Ban ngày · Mặt Trời cao ${u.toFixed(0)}°`}</span>`:u>-6?`<span class="badge warm">${this.kid?`Chạng vạng`:`Hoàng hôn dân dụng`}</span>`:u>-18?`<span class="badge">${this.kid?`Trời đang tối dần`:`Chạng vạng thiên văn · Mặt Trời ${u.toFixed(0)}°`}</span>`:`<span class="badge">${this.kid?`Trời tối — ngắm sao thôi!`:`Đêm thiên văn`}</span>`,this.sel&&!$u(`sky-info`).hidden&&!this.sel.startsWith(`s:`)){let e=n.altOf(this.sel);(Math.abs(e-(this.infoAlt??e))>.6||e>2!=this.infoAlt>2)&&this.showInfo(this.sel)}}update(t){if(!this.active)return;let n=this.u.sky;if(this.slew){let r=this.slew;r.t=Math.min(1,r.t+t/1.1);let i=r.dirFn();if(i){let t=Math.atan2(i.x,-i.z),a=Math.asin(e.clamp(i.y,-1,1)),o=t-r.from.yaw;o=Math.atan2(Math.sin(o),Math.cos(o));let s=r.t<1?1-(1-r.t)**3:1;n.yaw=r.from.yaw+o*s,n.pitch=r.from.pitch+(a-r.from.pitch)*s}r.t>=1&&(n.target=r.id,this.slew=null)}if(this.scope&&n.sunAlt>-.5){let e=new L;this.u.engine.camera.getWorldDirection(e);let t=n.sun.position.clone().normalize();e.angleTo(t)<(sd/this.mag/2+1.5)*Y&&this.sunWarn()}let r=nd(this.time.jd);$u(`sky-clock`).textContent=`${ed(r.getUTCHours())}:${ed(r.getUTCMinutes())}${this.kid?``:`:`+ed(r.getUTCSeconds())}`,$u(`sky-date`).textContent=`${[`Chủ nhật`,`Thứ hai`,`Thứ ba`,`Thứ tư`,`Thứ năm`,`Thứ sáu`,`Thứ bảy`][r.getUTCDay()]}, ${ed(r.getUTCDate())}/${ed(r.getUTCMonth()+1)}/${r.getUTCFullYear()} · giờ Việt Nam`;let i=$u(`sky-dt`);document.activeElement!==i&&(i.value=`${r.getUTCFullYear()}-${ed(r.getUTCMonth()+1)}-${ed(r.getUTCDate())}T${ed(r.getUTCHours())}:${ed(r.getUTCMinutes())}`);let a=(n.yaw/Y%360+360)%360;$u(`sky-readout`).textContent=this.kid?`Bé đang nhìn về phía ${id(a)}`:`Hướng ${id(a)} ${a.toFixed(0)}° · cao ${(n.pitch/Y).toFixed(0)}° · thị trường ${n.fov>=1?n.fov.toFixed(1)+`°`:(n.fov*60).toFixed(1)+`′`}`,this.refreshLists(!1)}},fd={earth:-180,moon:-180,mars:0,pluto:0,mercury:-180,venus:-180,sun:0,jupiter:0,saturn:0,uranus:0,neptune:0},pd=[{id:`sun`,name:`Mặt Trời`,short:`Mặt Trời`,color:`#ffb547`,g:274,badge:`Người bạn của Mặt Trời`},{id:`mercury`,name:`Sao Thủy`,short:`Thủy`,color:`#b8b2a8`,g:3.7,badge:`Nhà thám hiểm Sao Thủy`},{id:`venus`,name:`Sao Kim`,short:`Kim`,color:`#e8c98a`,g:8.87,badge:`Người săn Sao Mai`},{id:`earth`,name:`Trái Đất`,short:`Trái Đất`,color:`#4aa3ff`,g:9.81,badge:`Người giữ gìn Trái Đất`},{id:`moon`,name:`Mặt Trăng`,short:`Trăng`,color:`#c9ccd6`,g:1.62,badge:`Phi hành gia Mặt Trăng`},{id:`mars`,name:`Sao Hỏa`,short:`Hỏa`,color:`#e0703f`,g:3.71,badge:`Kỹ sư xe tự hành Sao Hỏa`},{id:`jupiter`,name:`Sao Mộc`,short:`Mộc`,color:`#d8a46a`,g:24.79,badge:`Thợ săn bão Sao Mộc`},{id:`saturn`,name:`Sao Thổ`,short:`Thổ`,color:`#e8d29a`,g:10.44,badge:`Người đếm vành Sao Thổ`,ring:!0},{id:`uranus`,name:`Sao Thiên Vương`,short:`Thiên Vương`,color:`#9fe3ee`,g:8.87,badge:`Bạn của hành tinh nằm lăn`,ring:!0},{id:`neptune`,name:`Sao Hải Vương`,short:`Hải Vương`,color:`#5a7dff`,g:11.15,badge:`Nhà toán học vũ trụ`},{id:`pluto`,name:`Diêm Vương`,short:`Diêm Vương`,color:`#d9b896`,g:.62,badge:`Người giữ trái tim băng`}],md={mercury:[`Tàu BepiColombo của châu Âu và Nhật Bản vào quỹ đạo Sao Thủy ngày 21/11/2026; hai tàu con MPO và Mio dự kiến bắt đầu đo đạc khoa học từ tháng 4/2027.`,`Tính trung bình theo thời gian, Sao Thủy mới là hành tinh gần Trái Đất nhất (và cũng gần mọi hành tinh khác nhất), không phải Sao Kim — vì nó luôn quanh quẩn gần Mặt Trời.`],mars:[`Một ngày Sao Hỏa dài 24 giờ 37 phút. Xe Perseverance đang khám phá miệng hố Jezero, nơi từng là hồ nước có châu thổ sông cổ.`],jupiter:[`Một ngày chưa tới 10 giờ: xích đạo Sao Mộc quay với tốc độ khoảng 45 000 km/h, làm hành tinh dẹt ở hai cực khoảng 6,5%.`,`101 vệ tinh đã được công nhận (Trung tâm Tiểu hành tinh, 16/3/2026). Có vành đai bụi mờ và cực quang mạnh nhất Hệ Mặt Trời.`],saturn:[`Ngày 23/3/2025, Trái Đất đi qua mặt phẳng vành nên vành gần như "biến mất" khi nhìn từ đây; lần sau vào năm 2038–2039.`,`285 vệ tinh đã được công nhận (Trung tâm Tiểu hành tinh, 16/3/2026), nhiều nhất Hệ Mặt Trời.`],uranus:[`"Mưa kim cương" sâu bên trong Sao Thiên Vương và Sao Hải Vương mới là giả thuyết có thí nghiệm phòng lab ủng hộ, chưa quan sát trực tiếp.`,`29 vệ tinh (tính đến năm 2025, sau khi kính James Webb tìm thêm S/2025 U1).`],neptune:[`16 vệ tinh (tính đến 2024). Sao Hải Vương tỏa ra nhiệt gấp khoảng 2,6 lần lượng nắng nó nhận được, nhờ nhiệt còn sót từ lúc hình thành.`],pluto:[`Có 5 vệ tinh: Charon, Styx, Nix, Kerberos, Hydra. Một phần tro cốt của Clyde Tombaugh, người tìm ra Diêm Vương năm 1930, đã bay ngang qua nó trên tàu New Horizons.`]},hd=[{id:`sun-giant`,body:`sun`,title:`Ông khổng lồ`,kid:`Phải gom khoảng 1,3 triệu Trái Đất mới lấp đầy được Mặt Trời. Nếu Mặt Trời to bằng quả bóng rổ thì Trái Đất chỉ nhỏ như hạt vừng.`,adult:`Bán kính 696 000 km, gấp 109 lần Trái Đất; thể tích gấp khoảng 1,3 triệu lần. Mặt Trời chiếm khoảng 99,86% khối lượng của cả Hệ Mặt Trời, phần còn lại chủ yếu là Sao Mộc.`,where:{lat:25,lon:30},demo:`lineup`,source:`NASA Sun Fact Sheet`},{id:`sun-light`,body:`sun`,title:`Ánh nắng đi 8 phút 20 giây`,kid:`Tia nắng chiếu vào má bé đã rời Mặt Trời từ 8 phút trước. Nhưng trước đó, năng lượng ấy đã phải chen lấn trong lòng Mặt Trời rất, rất lâu mới ra được tới bề mặt.`,adult:`Ánh sáng đi 1 AU (≈ 149,6 triệu km) mất trung bình 499 giây. Năng lượng sinh ra ở lõi phải xuyên qua vùng bức xạ, nơi photon bị hấp thụ và phát lại vô số lần; thời gian lọt ra ước tính từ hàng chục nghìn đến hàng trăm nghìn năm, tùy mô hình.`,where:{lat:-12,lon:120},demo:`light`,source:`NASA; ước tính thời gian khuếch tán photon khác nhau giữa các mô hình`},{id:`sun-corona`,body:`sun`,title:`Áo khoác nóng hơn người`,kid:`Lớp "áo khoác" mỏng bên ngoài Mặt Trời, gọi là vành nhật hoa, lại nóng hơn bề mặt hàng trăm lần. Vì sao vậy? Các nhà khoa học vẫn đang đi tìm câu trả lời!`,adult:`Quang cầu khoảng 5 500 °C, còn vành nhật hoa 1–3 triệu °C. Hai hướng giải thích chính: sóng Alfvén mang năng lượng từ trường lên cao, và vô số vụ bùng nổ nhỏ (nanoflare) khi đường sức từ đứt rồi nối lại. Tàu Parker Solar Probe (từ tháng 12/2024 bay cách bề mặt chỉ khoảng 6,1 triệu km) và Solar Orbiter đang đo trực tiếp.`,where:{lat:38,lon:220,alt:1.32},debated:!0,source:`NASA Parker Solar Probe; ESA Solar Orbiter`},{id:`sun-spots`,body:`sun`,title:`Vết đen Mặt Trời`,kid:`Những đốm sẫm trên Mặt Trời gọi là vết đen. Chúng không phải lỗ thủng đâu, mà là chỗ nguội hơn xung quanh một chút nên trông tối hơn.`,adult:`Vết đen khoảng 3 500–4 500 °C, là nơi từ trường mạnh cản dòng đối lưu mang nhiệt lên. Số vết đen tăng giảm theo chu kỳ khoảng 11 năm; chu kỳ 25 đạt cực đại quanh cuối năm 2024, đó cũng là lý do cực quang xuất hiện nhiều trong 2024–2025.`,where:{lat:14,lon:300},demo:`aurora`,source:`NASA/NOAA Solar Cycle 25`},{id:`sun-safe`,body:`sun`,title:`Lời dặn an toàn`,kid:`Không bao giờ nhìn thẳng vào Mặt Trời, kể cả khi đeo kính râm hay nhìn qua ống nhòm, kính thiên văn. Mắt có thể bị hỏng mà bé không thấy đau.`,adult:`Võng mạc không có thụ thể đau; tổn thương do ánh nắng có thể xảy ra trong vài giây khi nhìn qua dụng cụ quang học. Chỉ quan sát bằng kính lọc đạt chuẩn ISO 12312-2, kính lọc chuyên dụng đặt trước vật kính, hoặc chiếu ảnh qua lỗ kim.`,where:{lat:-38,lon:190},source:`Hội Thiên văn Hoa Kỳ (AAS), chuẩn ISO 12312-2`},{id:`mercury-hot`,body:`mercury`,title:`Gần nhất nhưng không nóng nhất`,kid:`Sao Thủy ở sát Mặt Trời: ban ngày nóng tới 430 °C, nhưng ban đêm lạnh tới −180 °C, vì nó không có "chiếc chăn" khí quyển giữ ấm. Sao Kim ở xa hơn mới là nơi nóng nhất.`,adult:`Gần như không có khí quyển (chỉ có ngoại quyển cực loãng) nên nhiệt tỏa đi ngay khi vào bóng tối. Chênh lệch ngày – đêm khoảng 600 °C, lớn nhất trong các hành tinh.`,where:{lat:5,lon:0},source:`NASA Mercury Fact Sheet`},{id:`mercury-day`,body:`mercury`,title:`Một ngày dài bằng hai năm`,kid:`Ở Sao Thủy, từ lúc Mặt Trời mọc tới lần mọc sau mất 176 ngày Trái Đất — bằng đúng hai năm của Sao Thủy!`,adult:`Tự quay 58,65 ngày, quay quanh Mặt Trời 87,97 ngày: cộng hưởng 3:2 (quay 3 vòng trong 2 năm). Một ngày Mặt Trời (từ trưa tới trưa) dài 175,94 ngày, đúng bằng 2 năm Sao Thủy.`,where:{lat:30,lon:90},source:`NASA Mercury Fact Sheet`},{id:`mercury-backward`,body:`mercury`,title:`Mặt Trời đi lùi`,kid:`Ở vài nơi trên Sao Thủy, Mặt Trời mọc lên, đứng lại, lùi về một chút rồi mới đi tiếp. Lạ chưa!`,adult:`Quỹ đạo rất dẹt (e = 0,206). Quanh điểm cận nhật, tốc độ góc quỹ đạo vượt tốc độ tự quay, nên Mặt Trời trên bầu trời đứng lại và đi lùi vài ngày. Ở kinh độ 0° và 180° hiện tượng xảy ra giữa trưa; ở kinh độ 90° và 270°, người đứng đó thấy Mặt Trời mọc, lặn xuống rồi mọc lại.`,where:{lat:-5,lon:180},source:`NASA; cơ học thiên thể (cộng hưởng 3:2)`},{id:`mercury-ice`,body:`mercury`,title:`Có băng dù sát Mặt Trời`,kid:`Trong những hố sâu ở cực của Sao Thủy, đáy hố không bao giờ thấy nắng, nên vẫn còn băng giá. Gần Mặt Trời nhất mà vẫn có đá lạnh!`,adult:`Trục quay gần như thẳng đứng (nghiêng ~0,03°), nên đáy các hố gần cực bị che bóng vĩnh viễn, lạnh dưới −170 °C. Radar từ Trái Đất phát hiện vùng phản xạ sáng năm 1991; tàu MESSENGER xác nhận là băng nước năm 2012.`,where:{lat:86,lon:0},source:`NASA MESSENGER (2012)`},{id:`mercury-wrinkle`,body:`mercury`,title:`Hành tinh đang nhăn lại`,kid:`Lõi sắt to của Sao Thủy nguội dần nên cả hành tinh co lại, bề mặt có những nếp nhăn dài như vỏ quả táo để lâu.`,adult:`Lõi sắt chiếm khoảng 85% bán kính. Khi nguội, hành tinh co lại khiến bán kính giảm khoảng 7 km từ lúc vỏ đông cứng (MESSENGER, 2014). Các vách đứt gãy hình thùy dài hàng trăm km, cao tới hơn 1 km.`,where:{lat:-50,lon:-40},source:`Byrne và cs., Nature Geoscience (2014)`},{id:`venus-names`,body:`venus`,title:`Hai tên một ngôi sao`,kid:`Ông bà gọi là Sao Mai khi thấy lúc sáng sớm, Sao Hôm khi thấy lúc chiều tối. Thật ra đó là cùng một hành tinh — Sao Kim, "ngôi sao" sáng nhất bầu trời!`,adult:`Sao Kim quay quanh Mặt Trời bên trong quỹ đạo Trái Đất nên luôn ở gần Mặt Trời trên bầu trời (ly giác tối đa ~47°): hoặc sau hoàng hôn ở phía Tây, hoặc trước bình minh ở phía Đông. Độ sáng tới cấp −4,6, chỉ thua Mặt Trời và Mặt Trăng.`,where:{lat:20,lon:60},demo:`go:sky:venus`,source:`NASA; Bầu trời & kính thiên văn trong ứng dụng`},{id:`venus-hot`,body:`venus`,title:`Nóng nhất Hệ Mặt Trời`,kid:`Sao Kim nóng tới khoảng 465 °C, đủ làm chảy chì. Lớp khí dày như tấm chăn khổng lồ giữ nhiệt lại, không cho thoát ra.`,adult:`Khí quyển 96,5% CO₂, dày gấp ~92 lần Trái Đất, gây hiệu ứng nhà kính mất kiểm soát. Nhiệt độ gần như đều nhau giữa ngày và đêm, xích đạo và cực.`,where:{lat:-10,lon:150},source:`NASA Venus Fact Sheet`},{id:`venus-backward`,body:`venus`,title:`Mặt Trời mọc đằng Tây`,kid:`Sao Kim tự quay ngược chiều với Trái Đất. Nếu đứng trên Sao Kim, bé sẽ thấy Mặt Trời mọc đằng Tây và lặn đằng Đông!`,adult:`Trục quay nghiêng 177,4°, tức gần như lộn ngược: tự quay ngược chiều (quay nghịch). Nguyên nhân còn tranh luận: một va chạm lớn thời xa xưa, hoặc thủy triều khí quyển và lực Mặt Trời làm đảo chiều quay dần.`,where:{lat:45,lon:250},debated:!0,source:`NASA`},{id:`venus-day`,body:`venus`,title:`Một ngày dài hơn một năm`,kid:`Sao Kim tự quay một vòng mất 243 ngày, nhưng đi hết một vòng quanh Mặt Trời chỉ mất 225 ngày. Một "ngày" ở đây dài hơn cả một "năm"!`,adult:`Chu kỳ tự quay so với các sao: 243,0 ngày; năm: 224,7 ngày. Vì quay ngược, một ngày Mặt Trời (trưa tới trưa) lại chỉ dài khoảng 117 ngày Trái Đất.`,where:{lat:-40,lon:330},source:`NASA Venus Fact Sheet`},{id:`venus-pressure`,body:`venus`,title:`Mây axit và sức ép khổng lồ`,kid:`Mây trên Sao Kim làm bằng axit. Không khí đè xuống nặng như khi lặn sâu gần 1 km dưới biển. Tàu đổ bộ giỏi nhất cũng chỉ chịu được khoảng 2 giờ.`,adult:`Mây axit sulfuric ở độ cao 45–70 km. Áp suất mặt đất ~92 bar, tương đương độ sâu khoảng 900 m dưới biển. Tàu Venera 13 của Liên Xô (1982) gửi về ảnh màu và hoạt động 127 phút trước khi hỏng.`,where:{lat:10,lon:200},source:`NASA; NSSDCA Venera 13`},{id:`earth-life`,body:`earth`,title:`Ngôi nhà có sự sống`,kid:`Trái Đất là nơi duy nhất mà chúng ta biết là có sự sống. Nước phủ khoảng 7 phần 10 bề mặt, nên nhìn từ vũ trụ Trái Đất xanh biếc.`,adult:`Đại dương phủ khoảng 71% bề mặt; Trái Đất nằm trong "vùng có thể sống" quanh Mặt Trời, nơi nước tồn tại ở dạng lỏng. Đến nay chưa tìm thấy sự sống ở nơi nào khác.`,where:{lat:5,lon:-150},demo:`daynight`,source:`NOAA; NASA`},{id:`earth-shield`,body:`earth`,title:`Tấm khiên từ trường`,kid:`Trái Đất có một tấm khiên vô hình là từ trường, che chắn cho chúng ta khỏi gió Mặt Trời. Ở gần hai cực, chỗ gió lọt vào, bầu trời sáng lên thành cực quang lung linh.`,adult:`Từ trường sinh ra từ dòng sắt lỏng đối lưu trong lõi ngoài (máy phát địa động lực). Hạt tích điện từ gió Mặt Trời bị lái dọc đường sức về hai vùng cực, va vào oxy và nitơ ở độ cao 100–300 km, phát sáng xanh lục và đỏ.`,where:{lat:78,lon:-72},demo:`aurora`,source:`NASA; NOAA`},{id:`earth-bulge`,body:`earth`,title:`Đỉnh núi xa tâm nhất`,kid:`Trái Đất hơi phình ra ở giữa như quả cam bị ấn nhẹ. Vì thế đỉnh núi xa tâm Trái Đất nhất là Chimborazo ở Ecuador, chứ không phải Everest!`,adult:`Bán kính xích đạo 6 378,1 km, bán kính cực 6 356,8 km: chênh khoảng 21 km do tự quay. Đỉnh Chimborazo (6 263 m) nằm gần xích đạo nên cách tâm khoảng 6 384,4 km, xa hơn đỉnh Everest (8 849 m) chừng 2 km. Everest vẫn là đỉnh cao nhất tính từ mực nước biển.`,where:{lat:-1.47,lon:-78.82},source:`NOAA; Viện Địa vật lý Ecuador`},{id:`earth-dense`,body:`earth`,title:`Hành tinh chắc nịch nhất`,kid:`Trong lòng Trái Đất có một trái tim bằng sắt nóng đỏ. Nhờ vậy, so với các hành tinh khác, Trái Đất là hành tinh "chắc nịch" nhất.`,adult:`Khối lượng riêng trung bình 5,51 g/cm³, cao nhất trong 8 hành tinh, nhờ lõi sắt – niken lớn và bị nén bởi chính sức nặng của hành tinh. Lõi trong rắn, nóng khoảng 5 000–6 000 °C.`,where:{lat:28,lon:25},source:`NASA Earth Fact Sheet`},{id:`moon-face`,body:`moon`,title:`Luôn quay một mặt về Trái Đất`,kid:`Mặt Trăng tự quay một vòng đúng bằng thời gian nó đi một vòng quanh Trái Đất, nên lúc nào cũng chỉ cho ta thấy một mặt. Mặt bên kia phải bay vòng ra sau mới nhìn được.`,adult:`Khóa thủy triều: lực thủy triều của Trái Đất làm Mặt Trăng phình dài và hãm dần tốc độ tự quay, tới khi chu kỳ tự quay bằng chu kỳ quỹ đạo (27,32 ngày). Nhờ dao động biểu kiến (libration), từ Trái Đất ta thấy được khoảng 59% bề mặt.`,where:{lat:2,lon:0},demo:`tidal-lock`,source:`NASA`},{id:`moon-away`,body:`moon`,title:`Mỗi năm đi xa thêm 3,8 cm`,kid:`Mặt Trăng đang rời xa Trái Đất mỗi năm khoảng 3,8 cm, bằng độ dài móng tay bé mọc trong một năm. Các nhà khoa học đo được nhờ bắn tia laser vào tấm gương mà phi hành gia để lại ở đây.`,adult:`Đo bằng laser phản xạ (LLR) tới các gương của Apollo 11, 14, 15 và Lunokhod. Nguyên nhân là thủy triều: chỗ phồng thủy triều trên Trái Đất quay đi trước Mặt Trăng, kéo nó lên quỹ đạo cao dần, còn Trái Đất quay chậm lại (ngày dài thêm khoảng 2 phần nghìn giây mỗi thế kỷ).`,where:{lat:.67,lon:23.47},demo:`tide`,source:`NASA Lunar Laser Ranging`},{id:`moon-steps`,body:`moon`,title:`Dấu chân còn mãi`,kid:`Trên Mặt Trăng không có gió, không có mưa, nên dấu chân phi hành gia có thể còn nguyên hàng triệu năm. Đã có 12 người đi bộ trên Mặt Trăng.`,adult:`12 phi hành gia của 6 chuyến Apollo đặt chân lên Mặt Trăng từ 1969 đến 1972. Dấu chân chỉ bị xóa rất chậm bởi thiên thạch vi mô và gió Mặt Trời. Điểm sáng này đánh dấu nơi đổ bộ của Apollo 17 (thung lũng Taurus–Littrow), chuyến cuối cùng.`,where:{lat:20.19,lon:30.77},source:`NASA Apollo`},{id:`moon-artemis`,body:`moon`,title:`Chuyến bay vòng mới nhất`,kid:`Tháng 4/2026, bốn phi hành gia của Artemis II bay vòng qua phía sau Mặt Trăng, xa Trái Đất hơn bất kỳ ai trước đó. Họ được tận mắt nhìn mặt sau mà từ Trái Đất không bao giờ thấy.`,adult:`Ngày 6/4/2026, phi hành đoàn Reid Wiseman, Victor Glover, Christina Koch và Jeremy Hansen (Canada) vượt kỷ lục khoảng cách xa Trái Đất nhất mà Apollo 13 lập năm 1970, khi bay vòng qua mặt sau Mặt Trăng. Điểm sáng nằm ở mặt sau: hãy xoay ra phía sau để tìm.`,where:{lat:5,lon:178},source:`NASA (6/4/2026)`,updated:`4/2026`},{id:`moon-seven`,body:`moon`,title:`Bảy hành tinh xếp vừa`,kid:`Xếp 7 hành tinh còn lại thành một hàng thẳng thì gần như vừa khít khoảng cách từ Trái Đất tới Mặt Trăng!`,adult:`Tổng đường kính Sao Thủy, Kim, Hỏa, Mộc, Thổ, Thiên Vương, Hải Vương ≈ 380 000 km. Đặt từ tâm Trái Đất tới tâm Mặt Trăng ở khoảng cách trung bình 384 400 km thì vừa, còn dư khoảng 4 400 km; tính từ mặt đất tới bề mặt Mặt Trăng thì chỉ vừa khi Mặt Trăng ở gần viễn điểm (~405 000 km).`,where:{lat:-22,lon:-45},demo:`lineup`,source:`Tính từ NASA Planetary Fact Sheet`},{id:`mars-rust`,body:`mars`,title:`Đỏ vì gỉ sắt`,kid:`Sao Hỏa đỏ vì đất đá ở đó có nhiều sắt bị gỉ, giống chiếc đinh để lâu ngoài mưa.`,adult:`Lớp bụi phủ bề mặt giàu oxit sắt (chủ yếu dạng hematit, ferrihydrit). Bụi mịn bay lên còn nhuộm cả bầu trời màu cam hồng.`,where:{lat:8,lon:20},source:`NASA Mars Exploration`},{id:`mars-olympus`,body:`mars`,title:`Ngọn núi cao nhất Hệ Mặt Trời`,kid:`Olympus Mons trên Sao Hỏa cao khoảng 22 km, gần gấp 2,5 lần đỉnh Everest. Chân núi rộng bằng quãng đường từ Hà Nội vào Đà Nẵng!`,adult:`Núi lửa hình khiên cao khoảng 22 km so với đồng bằng xung quanh, chân rộng khoảng 600 km. Núi to được vì Sao Hỏa không có kiến tạo mảng: điểm nóng phun mãi vào một chỗ, và trọng lực yếu (0,38 g) cho phép núi đứng cao.`,where:{lat:18.65,lon:226.2},source:`NASA; USGS`},{id:`mars-valles`,body:`mars`,title:`Hẻm núi siêu dài`,kid:`Hẻm núi Valles Marineris dài khoảng 4 000 km, hơn gấp đôi chiều dài nước Việt Nam từ Bắc vào Nam, có chỗ sâu tới 7 km.`,adult:`Hệ thống hẻm núi dài khoảng 4 000 km, rộng tới 200 km, sâu tới 7 km; hình thành chủ yếu do vỏ bị kéo căng và nứt khi vùng Tharsis phồng lên, sau đó bị nước và sạt lở mở rộng.`,where:{lat:-13.9,lon:300.8},source:`NASA; ESA Mars Express`},{id:`mars-sunset`,body:`mars`,title:`Hoàng hôn màu xanh`,kid:`Ban ngày bầu trời Sao Hỏa màu cam bụi, nhưng lúc hoàng hôn, quanh Mặt Trời lại xanh lam — ngược hẳn với Trái Đất!`,adult:`Hạt bụi mịn cỡ 1–1,5 µm tán xạ ánh sáng xanh chủ yếu theo hướng gần đi thẳng, nên quầng quanh Mặt Trời ngả xanh khi ánh sáng xuyên lớp bụi dày lúc chiều tà. Xe Curiosity chụp được hoàng hôn xanh ở miệng hố Gale (nơi điểm sáng này) năm 2015.`,where:{lat:-5.4,lon:137.8},demo:`sky-color`,source:`NASA/JPL Curiosity (2015)`},{id:`mars-phobos`,body:`mars`,title:`Mặt trăng sắp vỡ`,kid:`Mặt trăng nhỏ Phobos đang tiến lại gần Sao Hỏa từng chút một. Hàng chục triệu năm nữa nó sẽ bị kéo vỡ thành một chiếc vành đai, hoặc rơi xuống.`,adult:`Phobos quay quanh Sao Hỏa nhanh hơn Sao Hỏa tự quay (7 giờ 39 phút so với 24 giờ 37 phút), nên chỗ phồng thủy triều nằm phía sau và hãm nó lại: quỹ đạo hạ khoảng 1,8 m mỗi thế kỷ. Sau khoảng 30–50 triệu năm, nó sẽ vỡ ra hoặc đâm xuống.`,where:{moon:`phobos`},source:`NASA`},{id:`jupiter-giant`,body:`jupiter`,title:`Khổng lồ nhất`,kid:`Hơn 1 300 Trái Đất mới lấp đầy được Sao Mộc. Nó nặng gấp hơn hai lần tất cả các hành tinh khác cộng lại.`,adult:`Thể tích gấp 1 321 lần, khối lượng gấp 318 lần Trái Đất, bằng 2,5 lần tổng khối lượng mọi hành tinh còn lại. Chủ yếu là hydro và heli, giống thành phần Mặt Trời.`,where:{u:.62,lat:12},demo:`lineup`,source:`NASA Jupiter Fact Sheet`},{id:`jupiter-grs`,body:`jupiter`,title:`Cơn bão to hơn Trái Đất`,kid:`Vết Đỏ Lớn là một cơn bão khổng lồ, to hơn cả Trái Đất, đã thổi suốt gần 200 năm. Dạo này nó đang nhỏ dần.`,adult:`Xoáy nghịch ở khoảng 22° Nam, được quan sát liên tục từ năm 1831; vết Cassini thấy năm 1665 có thể là cùng một cơn bão nhưng còn tranh luận. Bề ngang từng khoảng 40 000 km vào cuối thế kỷ 19, nay chỉ còn khoảng 14 000 km, vẫn lớn hơn đường kính Trái Đất (12 742 km).`,where:{u:.244,lat:-22},debated:!0,source:`NASA/Hubble; Sánchez-Lavega và cs. (2024)`},{id:`jupiter-io`,body:`jupiter`,title:`Io: mặt trăng núi lửa`,kid:`Mặt trăng Io có nhiều núi lửa đang phun nhất Hệ Mặt Trời. Sao Mộc bóp nặn Io liên tục như bé nặn đất sét, làm ruột nó nóng chảy.`,adult:`Io có hơn 400 núi lửa hoạt động. Cộng hưởng quỹ đạo 1:2:4 với Europa và Ganymede giữ quỹ đạo Io hơi dẹt, nên lực thủy triều của Sao Mộc co giãn nó liên tục, sinh nhiệt (làm nóng thủy triều).`,where:{moon:`io`},demo:`go:scope:jupiter`,source:`NASA Juno; Galileo`},{id:`jupiter-europa`,body:`jupiter`,title:`Europa: biển ngầm dưới băng`,kid:`Dưới lớp băng của mặt trăng Europa có cả một đại dương nước mặn, nhiều nước hơn tất cả biển trên Trái Đất. Đây là một trong những nơi đáng tìm sự sống nhất!`,adult:`Đại dương sâu khoảng 60–150 km dưới lớp băng dày khoảng 15–25 km (ước tính còn khác nhau), được giữ lỏng nhờ làm nóng thủy triều. Tàu Europa Clipper (phóng 10/2024) dự kiến tới năm 2030, tàu JUICE của châu Âu tới năm 2031.`,where:{moon:`europa`},debated:!0,source:`NASA Europa Clipper; ESA JUICE`},{id:`jupiter-ganymede`,body:`jupiter`,title:`Ganymede: mặt trăng to hơn hành tinh`,kid:`Ganymede là mặt trăng lớn nhất Hệ Mặt Trời, còn to hơn cả Sao Thủy! Nó là mặt trăng duy nhất có từ trường riêng.`,adult:`Đường kính 5 268 km (Sao Thủy: 4 879 km), nhưng nhẹ hơn Sao Thủy vì chứa nhiều băng. Là vệ tinh duy nhất có từ trường tự sinh; có thể có đại dương ngầm. JUICE sẽ vào quỹ đạo quanh Ganymede năm 2034.`,where:{moon:`ganymede`},source:`NASA; ESA JUICE`},{id:`saturn-float`,body:`saturn`,title:`Nổi được trên nước`,kid:`Sao Thổ nhẹ hơn nước nếu so cùng kích thước. Nếu có cái chậu nước đủ to, Sao Thổ sẽ nổi lềnh bềnh!`,adult:`Khối lượng riêng trung bình 0,687 g/cm³, thấp nhất trong các hành tinh, thấp hơn nước (1 g/cm³). Dĩ nhiên không có "chậu" nào đủ to, và Sao Thổ cũng không phải quả bóng rắn để nổi thật.`,where:{u:.3,lat:18},source:`NASA Saturn Fact Sheet`},{id:`saturn-rings`,body:`saturn`,title:`Vành đai rộng mà mỏng`,kid:`Vành đai Sao Thổ rộng tới mức xếp được gần 6 Trái Đất, nhưng phần lớn chỉ dày khoảng 10 mét, mỏng hơn cả một tòa nhà. Nó làm từ vô số cục băng to nhỏ.`,adult:`Các vành chính (D–A) trải từ khoảng 67 000 đến 137 000 km tính từ tâm, nhưng phần lớn chỉ dày khoảng 10 m (có chỗ tới ~1 km). Thành phần trên 95% là băng nước. Tuổi của vành còn tranh luận: dữ liệu Cassini gợi ý chỉ vài trăm triệu năm, một số mô hình cho rằng già bằng Sao Thổ.`,where:{ring:1.85,ang:35},demo:`go:scope:saturn`,debated:!0,source:`NASA Cassini`},{id:`saturn-hexagon`,body:`saturn`,title:`Cơn bão sáu cạnh`,kid:`Ở cực Bắc Sao Thổ có một cơn bão hình lục giác. Mỗi cạnh dài hơn cả Trái Đất!`,adult:`Luồng gió xiết hình lục giác quanh cực Bắc ở khoảng 78° Bắc, mỗi cạnh khoảng 14 500 km, tồn tại ít nhất từ khi Voyager chụp năm 1981. Dạng sóng đứng của dòng phun; vì sao bền vững tới vậy vẫn đang được nghiên cứu.`,where:{lat:80,lon:40},debated:!0,source:`NASA Cassini`},{id:`saturn-titan`,body:`saturn`,title:`Titan: mưa khí đốt`,kid:`Titan có mây, mưa, sông và hồ y như Trái Đất, nhưng thứ chảy trong đó là khí đốt hóa lỏng, vì ở đây lạnh tới −180 °C.`,adult:`Khí quyển chủ yếu là nitơ, dày hơn Trái Đất (áp suất mặt đất ~1,5 bar). Chu trình "nước" ở đây là mêtan và êtan lỏng. Tàu bay trực thăng Dragonfly của NASA dự kiến phóng năm 2028, tới Titan năm 2034.`,where:{moon:`titan`},source:`NASA Cassini–Huygens; Dragonfly`},{id:`saturn-enceladus`,body:`saturn`,title:`Enceladus phun nước vào vũ trụ`,kid:`Mặt trăng nhỏ Enceladus có những mạch phun nước từ biển ngầm bắn thẳng lên vũ trụ, như vòi phun khổng lồ.`,adult:`Các mạch phun ở vùng "sọc hổ" quanh cực Nam đưa hơi nước và hạt băng ra không gian, tạo nên vành E. Tàu Cassini bay xuyên qua và phát hiện muối, phân tử hữu cơ, khí hydro và cả phốt phát (công bố 2023).`,where:{moon:`enceladus`},source:`NASA Cassini; Postberg và cs., Nature (2023)`},{id:`uranus-roll`,body:`uranus`,title:`Hành tinh nằm lăn`,kid:`Sao Thiên Vương nằm nghiêng hẳn sang một bên, như quả bóng lăn trên đường đi quanh Mặt Trời.`,adult:`Trục quay nghiêng 97,8°. Giả thuyết được ủng hộ nhiều là một hoặc vài va chạm lớn thời Hệ Mặt Trời còn trẻ; một số mô hình khác giải thích bằng cộng hưởng quỹ đạo với một vệ tinh đã mất. Vấn đề còn tranh luận.`,where:{lat:75,lon:30},debated:!0,source:`NASA`},{id:`uranus-seasons`,body:`uranus`,title:`42 năm ngày, 42 năm đêm`,kid:`Vì nằm lăn, mỗi cực của Sao Thiên Vương có 42 năm liền ánh sáng, rồi 42 năm liền bóng tối.`,adult:`Một năm dài 84 năm Trái Đất. Quanh các điểm chí, một cực hướng gần thẳng về Mặt Trời trong nhiều năm. Điểm phân gần nhất là năm 2007, điểm chí Bắc kế tiếp khoảng năm 2028.`,where:{lat:-60,lon:160},source:`NASA`},{id:`uranus-cold`,body:`uranus`,title:`Khí quyển lạnh nhất`,kid:`Sao Thiên Vương lạnh tới khoảng −224 °C, lạnh hơn cả Sao Hải Vương ở xa hơn!`,adult:`Nhiệt độ thấp nhất đo được khoảng 49 K (−224 °C). Sao Thiên Vương tỏa ra rất ít nhiệt từ bên trong, khác hẳn Sao Hải Vương; vì sao như vậy còn tranh luận (có thể liên quan tới va chạm làm nghiêng trục).`,where:{lat:5,lon:260},debated:!0,source:`NASA`},{id:`uranus-smell`,body:`uranus`,title:`Mùi trứng thối`,kid:`Mây của Sao Thiên Vương có khí hydro sulfua — thứ khí có mùi trứng thối. Ngửi chắc chẳng thích chút nào!`,adult:`Hydro sulfua (H₂S) được phát hiện trong tầng mây trên cùng năm 2018 nhờ kính Gemini North (Irwin và cs.). Điều này cho thấy mây ở đây khác mây amoniac của Sao Mộc, Sao Thổ.`,where:{lat:30,lon:110},source:`Irwin và cs., Nature Astronomy (2018)`},{id:`uranus-herschel`,body:`uranus`,title:`Tìm ra nhờ kính thiên văn`,kid:`Sao Thiên Vương là hành tinh đầu tiên được tìm ra bằng kính thiên văn, năm 1781. Các mặt trăng của nó mang tên nhân vật trong kịch của Shakespeare.`,adult:`William Herschel phát hiện ngày 13/3/1781, lúc đầu tưởng là sao chổi. Vệ tinh được đặt tên theo nhân vật của Shakespeare và Alexander Pope (Titania, Oberon, Miranda, Ariel…).`,where:{lat:-25,lon:300},source:`NASA`},{id:`neptune-math`,body:`neptune`,title:`Tìm ra bằng toán học`,kid:`Người ta thấy Sao Thiên Vương chạy lệch đường, liền tính ra phải có một hành tinh khác kéo nó. Chĩa kính thiên văn vào đúng chỗ đã tính — và tìm thấy Sao Hải Vương!`,adult:`Urbain Le Verrier (và độc lập là John Couch Adams) tính vị trí từ nhiễu loạn quỹ đạo Sao Thiên Vương. Đêm 23/9/1846, Johann Galle ở Berlin tìm thấy hành tinh cách vị trí dự đoán chưa tới 1°. Đây là chiến thắng của định luật hấp dẫn Newton.`,where:{lat:20,lon:40},source:`NASA`},{id:`neptune-wind`,body:`neptune`,title:`Gió mạnh nhất Hệ Mặt Trời`,kid:`Gió trên Sao Hải Vương thổi nhanh tới khoảng 2 000 km/giờ, nhanh hơn máy bay phản lực. Vết tối này là một cơn bão khổng lồ tàu Voyager 2 đã chụp.`,adult:`Gió tới khoảng 2 100 km/h (≈ 580 m/s). Vết Tối Lớn được Voyager 2 chụp năm 1989, to cỡ Trái Đất; tới năm 1994 kính Hubble thấy nó đã biến mất, các vết tối mới xuất hiện rồi tan dần.`,where:{u:.33,lat:-20},source:`NASA Voyager 2; Hubble`},{id:`neptune-year`,body:`neptune`,title:`Một năm dài 165 năm`,kid:`Sao Hải Vương đi một vòng quanh Mặt Trời mất gần 165 năm. Từ lúc được tìm ra, nó mới đi hết vòng đầu tiên vào năm 2011!`,adult:`Chu kỳ quỹ đạo 164,8 năm; hoàn thành vòng đầu tiên kể từ khi được phát hiện vào tháng 7/2011. Ánh sáng Mặt Trời mất hơn 4 giờ mới tới nơi.`,where:{lat:-50,lon:220},demo:`race`,source:`NASA`},{id:`neptune-triton`,body:`neptune`,title:`Triton quay ngược`,kid:`Mặt trăng lớn nhất Triton đi ngược chiều với các mặt trăng khác. Có lẽ ngày xưa nó là khách lạ bị Sao Hải Vương "bắt cóc" về. Trên Triton còn có mạch phun khí lạnh.`,adult:`Quỹ đạo nghịch hành, có lẽ là thiên thể vành đai Kuiper bị bắt giữ. Lực thủy triều đang kéo nó vào dần; sau vài tỉ năm sẽ vượt giới hạn Roche và vỡ thành vành đai (ước tính thời gian còn tranh luận). Voyager 2 (1989) chụp được mạch phun nitơ trên bề mặt −235 °C.`,where:{moon:`triton`},debated:!0,source:`NASA Voyager 2`},{id:`pluto-heart`,body:`pluto`,title:`Có trái tim băng`,kid:`Trên Diêm Vương có một vùng băng hình trái tim khổng lồ, rộng gần bằng chiều dài nước Việt Nam. Tàu New Horizons chụp được năm 2015.`,adult:`Vùng Tombaugh Regio rộng khoảng 1 600 km. Thùy Tây là đồng bằng băng nitơ Sputnik Planitia, không có hố va chạm nào, nghĩa là bề mặt rất trẻ (dưới khoảng 10 triệu năm) và băng vẫn đang đối lưu chậm. Ảnh trong mô phỏng được tô lại theo ảnh New Horizons.`,where:{lat:18,lon:180},source:`NASA New Horizons (2015)`},{id:`pluto-dance`,body:`pluto`,title:`Hai bạn nhảy múa`,kid:`Mặt trăng Charon to bằng nửa Diêm Vương. Hai bạn nắm tay nhau quay quanh một điểm ở giữa, nằm bên ngoài Diêm Vương, và lúc nào cũng nhìn mặt nhau. Bé nhìn kỹ: Diêm Vương đang lắc lư đấy!`,adult:`Charon nặng khoảng 12% Diêm Vương nên khối tâm chung cách tâm Diêm Vương khoảng 2 100 km, ở ngoài bề mặt (bán kính 1 188 km). Hai thiên thể khóa thủy triều lẫn nhau: cùng chu kỳ 6,39 ngày, luôn quay một mặt vào nhau. Mô phỏng vẽ đúng tỉ lệ khoảng cách và khối tâm.`,where:{moon:`charon`},source:`NASA New Horizons`},{id:`pluto-dwarf`,body:`pluto`,title:`Hành tinh lùn`,kid:`Diêm Vương từng là hành tinh thứ chín. Năm 2006, các nhà thiên văn xếp nó vào nhóm hành tinh lùn, vì nó sống chung với rất nhiều "hàng xóm" băng giá trong vành đai Kuiper.`,adult:`Ngày 24/8/2006, Hiệp hội Thiên văn Quốc tế (IAU) định nghĩa hành tinh phải "dọn sạch" vùng quỹ đạo của mình; Diêm Vương không thỏa điều kiện này nên thành hành tinh lùn. Định nghĩa vẫn còn có nhà khoa học phản đối.`,where:{lat:-30,lon:90},debated:!0,source:`IAU (2006)`},{id:`pluto-jump`,body:`pluto`,title:`Bé nhảy cao gần 5 mét`,kid:`Diêm Vương hút rất yếu. Ở nhà bé nhảy cao 30 cm thì ở đây bé nhảy được gần 5 mét, cao hơn cả ngôi nhà hai tầng!`,adult:`Trọng lực bề mặt 0,62 m/s², bằng khoảng 6% Trái Đất. Với cùng vận tốc bật nhảy, độ cao tỉ lệ nghịch với g: 30 cm × 9,81/0,62 ≈ 4,7 m. Thời gian bay lơ lửng dài gấp khoảng 16 lần.`,where:{lat:-10,lon:300},source:`NASA Pluto Fact Sheet`}],gd={sun:[`Tôi không phải hành tinh, tôi là một ngôi sao.`,`Ánh sáng của tôi đi hơn 8 phút mới tới chỗ bé.`,`Không ai được nhìn thẳng vào tôi!`],mercury:[`Một ngày của tôi dài bằng hai năm.`,`Ban ngày tôi nóng bỏng, ban đêm tôi lạnh cóng.`,`Tôi ở gần Mặt Trời nhất.`],venus:[`Ở chỗ tôi, Mặt Trời mọc đằng Tây.`,`Mây của tôi làm bằng axit, và tôi nóng nhất.`,`Ông bà gọi tôi là Sao Mai, Sao Hôm.`],earth:[`Tôi có một mặt trăng.`,`Phần lớn mặt tôi phủ nước xanh.`,`Bé đang sống trên tôi đấy!`],moon:[`Tôi không tự phát sáng.`,`Có 12 người đã đi bộ trên mặt tôi.`,`Tết Trung thu, mọi người ngắm tôi tròn vành vạnh.`],mars:[`Tôi có ngọn núi cao nhất Hệ Mặt Trời.`,`Robot đang chạy trên mặt tôi.`,`Tôi đỏ vì đất của tôi bị gỉ sắt.`],jupiter:[`Tôi có hơn 100 mặt trăng.`,`Trên tôi có cơn bão đỏ to hơn Trái Đất.`,`Tôi là hành tinh to nhất.`],saturn:[`Nếu có chậu nước đủ to, tôi sẽ nổi.`,`Ở cực Bắc của tôi có cơn bão hình sáu cạnh.`,`Tôi đeo chiếc vành đai băng rất đẹp.`],uranus:[`Mây của tôi có mùi trứng thối.`,`Tôi màu xanh ngọc và rất lạnh.`,`Tôi nằm nghiêng, lăn quanh Mặt Trời.`],neptune:[`Người ta tìm ra tôi nhờ làm toán.`,`Gió của tôi thổi nhanh nhất.`,`Tôi là hành tinh xa Mặt Trời nhất.`],pluto:[`Tôi lạnh lắm, ở tận vành đai Kuiper.`,`Tôi nhỏ xíu, nay được gọi là hành tinh lùn.`,`Trên mặt tôi có một trái tim băng khổng lồ.`]},_d=e=>hd.filter(t=>t.body===e),vd=e=>pd.find(t=>t.id===e),yd=e=>hd.find(t=>t.id===e),bd=e=>document.getElementById(e),xd={globe:`<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>`,zenith:`<circle cx="12" cy="6" r="2.6"/><path d="M12 1.5v1M7.5 6h-1M17.5 6h-1M12 11v9M8 20h8"/>`,phen:`<path d="M4 17a8 8 0 0 1 16 0M7 17a5 5 0 0 1 10 0"/><path d="M5 5l3 3M19 4l-4 4"/>`,forge:`<circle cx="10" cy="14" r="6.5"/><path d="M4 12.6c3.6 1.3 8.4 1.3 12 0"/><path d="M15 3l2 2-1.5 1.5 2 2L19 7l2 2-3 3-6-6z"/>`,exo:`<circle cx="7" cy="12" r="3.2"/><ellipse cx="7" cy="12" rx="14" ry="6" transform="rotate(-18 7 12)"/><circle cx="18.5" cy="8.6" r="1.6"/>`,land:`<path d="M3 20h18"/><path d="M4 9l4.5 1.6L15 4.5l2 .7-3.6 7.2 4.7 1.7c1 .4 1.4 1.3 1 2l-.3.4-13-4.7z"/>`,search:`<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>`,nebula:`<path d="M4 14c0-4 3-7 7-7 2.5 0 3.5 1.5 5.5 1.5S20 7 20 10c0 4-4 7-9 7-4 0-7-1-7-3z"/><circle cx="10" cy="12" r="1.3"/><path d="M17 3.5v2M16 4.5h2"/>`,install:`<rect x="6" y="2.5" width="12" height="19" rx="2.2"/><path d="M12 7v7M9 11.5l3 3 3-3M10 18.5h4"/>`,sky:`<path d="M3 18h18M5 18c1.5-4 4-6 7-6s5.5 2 7 6"/><path d="M6 6l.01 0M11 4l.01 0M17 7l.01 0M14 9l.01 0M8 10l.01 0"/>`,scope:`<path d="M3 14l11-6 2 4-11 6zM14 8l4-2 2 4-4 2M9 17l-2 5M10 16.5l3 5.5"/>`,genesis:`<circle cx="12" cy="12" r="2.5"/><path d="M4 12c0-3 3.6-5 8-5s8 2 8 5-3.6 5-8 5-8-2-8-5z"/><path d="M12 3v2M12 19v2"/>`,web:`<circle cx="5" cy="6" r="1.6"/><circle cx="18" cy="5" r="1.6"/><circle cx="12" cy="12" r="2"/><circle cx="6" cy="18" r="1.6"/><circle cx="19" cy="17" r="1.6"/><path d="M6.3 7l4.4 3.9M16.7 6.2l-3.4 4.4M7.2 16.9l3.4-3.6M13.6 13.2l4 2.9"/>`,tour:`<path d="M5 19l4-11 10-4-4 10-11 5z"/><circle cx="12" cy="12" r="1.6"/>`,ask:`<path d="M9.2 9a3 3 0 1 1 4 2.8c-.8.3-1.2 1-1.2 1.8V15M12 18.5v.01"/><circle cx="12" cy="12" r="9.5"/>`,quiz:`<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h6"/>`,secret:`<path d="M12 3l1.9 5.2L19 10l-5.1 1.8L12 17l-1.9-5.2L5 10l5.1-1.8z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>`,passport:`<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3.2"/><path d="M9 17h6"/>`,guess:`<circle cx="12" cy="12" r="7"/><path d="M10 10.2a2 2 0 1 1 2.6 1.9c-.4.1-.6.5-.6.9v.5M12 15.6v.01"/>`,earthhist:`<circle cx="12" cy="12" r="9.5"/><path d="M5 8.5c3 1 4-1.5 7-.5s2 4 5 3.5M4 15c2.5-.5 4 1.5 6.5 1s3-2.5 7-1.5"/>`,stars:`<circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="6.5" stroke-dasharray="2 2.2"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3"/>`,photos:`<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-5 4 4 3-3 4 4"/>`,gaia:`<circle cx="12" cy="12" r="3.4"/><path d="M12 5.2v-2M12 20.8v-2M5.2 12h-2M20.8 12h-2"/><ellipse cx="12" cy="12" rx="9" ry="3.4" transform="rotate(-20 12 12)"/>`,collide:`<circle cx="6.5" cy="13" r="3.5"/><circle cx="17.5" cy="11" r="3.5"/><path d="M11 6l1 3 1-3M12 16v3"/>`,gravity:`<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(-20 12 12)"/><path d="M5 19.5c3-2 11-2 14 0"/>`,postcard:`<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M13 9h5M13 12h5M13 15h3"/><rect x="5.5" y="8" width="5" height="5"/>`},Sd=class{constructor({universe:e,hud:t,demos:n,ask:r,tour:i,quiz:a,skyUI:o,hunt:s,gravityUI:c,goStars:l,goEarth:u}){this.goEarth=u,this.goStars=l,this.hunt=s,this.gravityUI=c,this.u=e,this.hud=t,this.demos=n,this.ask=r,this.tour=i,this.quiz=a,this.skyUI=o;let d=document.createElement(`div`);d.className=`explore`,d.id=`explore`,d.hidden=!0,d.innerHTML=`<div class="explore-card glass" role="dialog" aria-modal="true" aria-labelledby="ex-title">
      <header class="ex-head">
        <div><p class="kicker">Mọi thứ trong đài quan sát</p><h2 id="ex-title">Khám phá</h2></div>
        <button class="icon-btn" id="ex-close" aria-label="Đóng"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </header>
      <div class="ex-body" id="ex-body"></div>
    </div>`,document.body.appendChild(d),this.el=d,d.addEventListener(`click`,e=>e.target===d&&this.close()),bd(`ex-close`).onclick=()=>this.close(),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&!d.hidden&&this.close()})}modes(){let e=this.hud.kid;return[{id:`sky`,icon:`sky`,title:e?`Ngắm bầu trời đêm`:`Bầu trời & chòm sao`,text:e?`Đứng ở sân nhà nhìn lên trời: tìm chòm sao, Mặt Trăng, các hành tinh.`:`Bầu trời thật nhìn từ Huế, Hà Nội, TP.HCM… theo đúng giờ: 5 000 sao, 88 chòm sao, hành tinh, Mặt Trăng có pha.`,go:()=>this.u.enterMode(`sky`)},{id:`scope`,icon:`scope`,title:`Kính thiên văn`,text:e?`Nhìn qua thị kính: hố Mặt Trăng, vành Sao Thổ, 4 mặt trăng của Sao Mộc.`:`Thị kính tròn 10×–1500×, tự bám thiên thể: Sao Thổ đúng độ mở vành, 4 vệ tinh Galileo đúng vị trí, tinh vân, thiên hà.`,go:()=>this.u.enterMode(`sky`).then(()=>this.skyUI.setScope(!0))},{id:`genesis`,icon:`genesis`,title:e?`Hệ Mặt Trời ra đời`:`Lịch sử Hệ Mặt Trời`,text:e?`Xem đám mây bụi khí co lại thành Mặt Trời và các hành tinh, rồi Trái Đất thay đổi tới hôm nay.`:`4,568 tỷ năm từ lúc tinh vân tiền Mặt Trời sụp đổ tới nay, theo các mô hình được chấp nhận (có ghi rõ chỗ còn tranh luận).`,go:()=>this.u.enterMode(`genesis`)},{id:`web`,icon:`web`,title:e?`Bay ra ngoài vũ trụ`:`Vũ trụ ngoài Ngân Hà`,text:e?`Ra khỏi Ngân Hà để thấy các thiên hà khác và tấm lưới khổng lồ của vũ trụ.`:`Nhóm Địa phương, Cụm Xử Nữ, Laniakea, mạng vũ trụ và vỏ bức xạ nền ở rìa vũ trụ quan sát được.`,go:()=>this.u.goLevel(`local`)},{id:`gravity`,icon:`gravity`,title:e?`Bé làm Thần Hấp Dẫn`:`Phòng thí nghiệm Hấp dẫn`,text:e?`Cho Trái Đất béo lên, phanh Trái Đất, làm Mặt Trời biến mất… rồi xem chuyện gì xảy ra!`:`Tích phân N vật thật từ vị trí hôm nay: Trái Đất béo dần (đá hay khí), phanh Trái Đất 65 ngày, Mặt Trời biến mất 8 phút 20 giây, đổi khối lượng Mặt Trời.`,go:()=>this.goGravity(`grow`)},{id:`earthhist`,icon:`earthhist`,title:e?`Trái Đất ngày xưa`:`Trái Đất qua các kỷ`,text:e?`Xem lục địa trôi, siêu lục địa Pangaea, Trái Đất quả cầu tuyết, thời khủng long và thời băng hà.`:`4,54 tỷ năm trên một quả địa cầu: 540 triệu năm → nay là địa hình cổ thật (PALEOMAP PaleoDEM, 109 khung), mực nước biển, băng hà, độ dài ngày; trước đó là minh họa.`,go:()=>this.goEarth(`today`)},{id:`stars`,icon:`stars`,title:e?`Cuộc đời các ngôi sao`:`Phòng thí nghiệm Sao`,text:e?`Xem Mặt Trời già đi thành khổng lồ đỏ, chọn ngôi sao to nhỏ, bóc "củ hành" bên trong sao nặng, xem sao nổ tung và sao neutron đụng nhau tạo ra vàng.`:`Vòng đời Mặt Trời (Schröder & Smith 2008) và các hành tinh, chọn khối lượng sao 0,05–300 M☉ xem kết cục trên biểu đồ H–R, củ hành nguyên tố, ba vụ nổ (sụp lõi, loại Ia, kilonova), sao neutron cận cảnh và bảng "nguyên tố từ đâu tới".`,go:()=>this.goStars(`sun`)},{id:`secret`,icon:`passport`,title:e?`Tủ huy hiệu & Hộ chiếu`:`Huy hiệu & Bí mật các hành tinh`,text:e?`Xem các huy hiệu Đồng, Bạc, Vàng bé đã có, và tìm bí mật trên các hành tinh để đóng dấu hộ chiếu.`:`14 bộ huy hiệu 3 bậc + 5 huy hiệu đặc biệt; 52 bí mật trên 11 thiên thể; tiến độ lưu trên máy này.`,go:()=>this.hunt.passport.open()},{id:`guess`,icon:`guess`,title:`Đoán xem tôi là ai?`,text:e?`Hành tinh tự kể 3 gợi ý, bé đoán xem đó là ai.`:`Trò đố 3 gợi ý cho từng thiên thể, chấm sao theo số gợi ý đã dùng.`,go:()=>this.hunt.guess.open()},{id:`postcard`,icon:`postcard`,title:`Bưu thiếp vũ trụ`,text:e?`Chụp cảnh đang xem thành bưu thiếp "Gửi từ Sao Thổ" để in hoặc gửi ông bà.`:`Chụp khung hình hiện tại, ghép tem và lời nhắn; tải PNG, in hoặc chia sẻ.`,go:()=>this.hunt.postcard.open()},{id:`tour`,icon:`tour`,title:`Chuyến du hành`,text:e?`Tàu tự bay và kể chuyện từ Trái Đất ra tới Ngân Hà.`:`Chuyến bay có thuyết minh qua các cấp độ.`,go:()=>this.tour.start()},{id:`ask`,icon:`ask`,title:`Góc "Vì sao?"`,text:e?`Hơn 70 câu hỏi: vì sao có ngày đêm, vì sao trăng khuyết…`:`Thư viện câu hỏi, đoán – xem mô phỏng – giải thích – nghĩ tiếp.`,go:()=>this.ask.open()},{id:`quiz`,icon:`quiz`,title:`Đố vui`,text:e?`Trả lời đúng để nhận pháo giấy!`:`Câu đố nhanh cho học sinh.`,go:()=>this.quiz.open()},...this.extra?this.extra(e):[]]}places(){let e=this.u;return[[`Trái Đất`,()=>e.goLevel(`earth`)],[`Thủy triều`,()=>e.goLevel(`tide`)],[`Mặt Trăng`,()=>e.select(`moon`)],[`Trạm ISS`,()=>e.select(`iss`)],[`Mặt Trời`,()=>this.solar(`sun`)],[`Sao Hỏa`,()=>e.select(`mars`)],[`Vành đai tiểu hành tinh`,()=>e.select(`mainbelt`)],[`Sao Mộc`,()=>e.select(`jupiter`)],[`Nhóm Trojan`,()=>e.select(`trojans`)],[`Sao Thổ`,()=>e.select(`saturn`)],[`Vành đai Kuiper`,()=>e.select(`kuiper`)],[`Diêm Vương`,()=>e.select(`pluto`)],[`Sao chổi Halley`,()=>e.select(`halley`)],[`Tàu Voyager 1`,()=>e.select(`voyager`)],[`Đám mây Oort`,()=>e.select(`oort`)],[`Sao lân cận`,()=>e.goLevel(`near`)],[`Ngân Hà`,()=>e.goLevel(`galaxy`)],[`Hố đen Sgr A*`,()=>e.select(`sgra`)],[`Hố đen gần nhất (Gaia BH21)`,()=>e.select(`gaia-bh21`)],[`Đám Mây Magellan`,()=>e.select(`lmc`)],[`Thiên hà Tiên Nữ`,()=>e.select(`m31`)],[`Nhóm Địa phương`,()=>e.goLevel(`local`)],[`Cụm Xử Nữ`,()=>e.select(`virgo`)],[`Siêu đám Laniakea`,()=>e.goLevel(`laniakea`)],[`Vùng Hút Lớn`,()=>e.select(`lan-ga-r`)],[`Mạng vũ trụ`,()=>e.goLevel(`web`)],[`Rìa vũ trụ quan sát được`,()=>e.select(`observable`)]]}goGravity(e){this.gravityUI.start(e),this.u.enterMode(`gravity`)}secretChips(){let e=this.hunt.progress;return pd.map(t=>{let n=e.countBody(t.id),r=e.totalBody(t.id);return`<button class="chip sec-chip${n===r?` done`:``}" data-body="${t.id}"><span class="sw-dot" style="--c:${t.color}"></span>${t.name} <small>${n}/${r}</small></button>`}).join(``)}solar(e){this.u.realm===`solar`?this.u.select(e):this.u.switchRealm(`solar`,e,null,null,!0)}render(){let e=this.hud.kid,t=Object.entries(this.demos.defs).map(([e,t])=>({id:e,title:t.title})),n=e=>`<svg viewBox="0 0 24 24">${xd[e]}</svg>`,r=this.modes(),i=[{id:`sky`,title:`Ngắm bầu trời`,sub:e?`Tối nay trên trời có gì?`:`Bầu trời thật nhìn từ Việt Nam`,ids:[`sky`,`scope`,`nebula`,`photos`,`phen`]},{id:`earth`,title:e?`Trái Đất của chúng mình`:`Trái Đất`,sub:e?`Các nước, ngày không bóng, Trái Đất ngày xưa`:`Quả địa cầu, thiên đỉnh, địa chất`,ids:[`land`,`polglobe`,`weather`,`zenith`,`earthhist`]},{id:`lab`,title:`Phòng thí nghiệm`,sub:e?`Bé thử thay đổi vũ trụ xem chuyện gì xảy ra`:`Mô phỏng vật lý: thử “nếu… thì…”`,ids:[`collide`,`hypo`,`exo`,`forge`,`gravity`,`stars`]},{id:`story`,title:e?`Chuyện của vũ trụ`:`Câu chuyện vũ trụ`,sub:e?`Xem vũ trụ từ lúc sinh ra tới rìa xa nhất`:`Lịch sử và quy mô lớn`,ids:[`genesis`,`hypo`,`gaia`,`web`,`laniakea`,`tour`]},{id:`play`,title:`Học mà chơi`,sub:e?`Hỏi, đoán, sưu tầm huy hiệu`:`Hỏi – đáp, trò chơi, sưu tầm`,ids:[`ask`,`secret`,`quiz`,`guess`,`postcard`]}],a=e=>`<button class="ex-mode m-${e.id}" data-i="${r.indexOf(e)}">${n(e.icon)}<b>${e.title}</b><span>${e.text}</span></button>`,o=new Set,s=i.map(e=>{let t=e.ids.map(e=>r.find(t=>t.id===e)).filter(Boolean);return t.forEach(e=>o.add(e.id)),t.length?`<section class="ex-sec ex-${e.id}"><h3>${e.title}<small>${e.sub}</small></h3><div class="ex-modes">${t.map(a).join(``)}</div></section>`:``}).join(``),c=r.filter(e=>!o.has(e.id)&&e.id!==`search`),l=[[`earth`,`Trái Đất`],[`tide`,`Thủy triều`],[`solar`,`Hệ Mặt Trời`],[`near`,`Sao lân cận`],[`galaxy`,`Ngân Hà`],[`local`,`Nhóm Địa phương`],[`laniakea`,`Laniakea`],[`web`,`Mạng vũ trụ`]];bd(`ex-body`).innerHTML=`
      <button class="ex-search" id="ex-search">${n(`search`)}<span>${e?`Gõ tên hành tinh, ngôi sao, một nước… để bay tới`:`Tìm hành tinh, sao, chòm sao, hiện tượng, nước, câu hỏi…`}</span><kbd>/</kbd></button>
      <section class="ex-sec ex-fly"><h3>${e?`Bay ra xa dần`:`Bay qua 8 cấp độ`}<small>${e?`Mỗi bước, vũ trụ to ra hàng nghìn lần`:`Mỗi cấp lớn hơn cấp trước hàng nghìn lần · phím 1–8`}</small></h3>
        <div class="ex-ladder">${l.map(([e,t],n)=>`<button class="ex-lv" data-lv="${e}"><i>${n+1}</i>${t}</button>`).join(`<span class="ex-arrow" aria-hidden="true"></span>`)}</div>
        <details class="ex-more"><summary>${e?`Đi tới một nơi cụ thể`:`Đi tới nơi cụ thể`} (${this.places().length})</summary>
          <div class="ex-chips" id="ex-places">${this.places().map(([e],t)=>`<button class="chip" data-i="${t}">${e}</button>`).join(``)}</div></details>
      </section>
      ${s}
      ${c.length?`<section class="ex-sec"><h3>Khác</h3><div class="ex-modes">${c.map(a).join(``)}</div></section>`:``}
      <section class="ex-sec ex-details"><h3>${e?`Chọn nhanh`:`Chọn nhanh trong từng phòng`}</h3>
      <details class="ex-more"><summary>${e?`Hạ cánh xuống…`:`Hạ cánh xuống Trái Đất`}</summary>
      <div class="ex-chips" id="ex-land">${[[`hue`,`Huế`],[`hanoi`,`Hà Nội`],[`hcm`,`TP. Hồ Chí Minh`],[`hoang-sa`,`Hoàng Sa (Việt Nam)`],[`truong-sa`,`Trường Sa (Việt Nam)`],[`hue:sunset`,e?`Ngắm hoàng hôn ở Huế`:`Hoàng hôn ở Huế`],[`hanoi:sunrise`,`Bình minh ở Hà Nội`]].map(([t,n])=>`<button class="chip" data-l="${t}">${t.includes(`:`)?n:(e?`Hạ cánh: `:`Hạ cánh xuống `)+n}</button>`).join(``)}</div></details>
      <details class="ex-more"><summary>${e?`Bé làm Thần Hấp Dẫn`:`Phòng thí nghiệm Hấp dẫn`}</summary>
      <div class="ex-chips" id="ex-grav">${[[`grow`,`Trái Đất béo dần`],[`squeeze`,`Bóp nhỏ Trái Đất → hố đen`],[`brake`,`Phanh Trái Đất`],[`vanish`,`Mặt Trời biến mất`],[`sunmass`,`Đổi khối lượng Mặt Trời`]].map(([e,t])=>`<button class="chip" data-g="${e}">${t}</button>`).join(``)}</div></details>
      <details class="ex-more"><summary>${e?`Cuộc đời các ngôi sao`:`Phòng thí nghiệm Sao`}</summary>
      <div class="ex-chips" id="ex-stars">${[[`sun`,`Vòng đời Mặt Trời`],[`0.12`,`Sao lùn đỏ Proxima`],[`2.06`,`Sirius A`],[`15`,`Sao 15 M☉ → sao neutron`],[`40`,`Sao 40 M☉ → hố đen`],[`onion`,`Củ hành nguyên tố`],[`boom:ns`,`Sao neutron cận cảnh`],[`boom:cc`,`Siêu tân tinh sụp lõi`],[`boom:ia`,`Siêu tân tinh loại Ia`],[`boom:kn`,`Kilonova: vàng từ đâu ra`],[`collide`,`Trò va chạm: chọn 2 thẻ`],[`collide:bh-bh`,`Hai hố đen va nhau`],[`collide:gw170817`,`GW170817: sao neutron va nhau`],[`collide:star-smbh`,`Hố đen xé sao`],[`@elements`,`Nguyên tố từ đâu tới?`]].map(([e,t])=>`<button class="chip" data-s="${e}">${t}</button>`).join(``)}</div></details>
      <details class="ex-more"><summary>${e?`Trái Đất ngày xưa`:`Trái Đất qua các kỷ`}</summary>
      <div class="ex-chips" id="ex-ehist">${[[`snowball`,`Quả cầu tuyết`],[`cambrian`,`Kỷ Cambri`],[`pangaea`,`Pangaea`],[`chicxulub`,`Thời khủng long`],[`himalaya`,`Ấn Độ đâm châu Á`],[`ice-age`,`Băng hà: đi bộ sang Borneo`],[`today`,`Hôm nay`]].map(([e,t])=>`<button class="chip" data-e="${e}">${t}</button>`).join(``)}</div></details>
      <details class="ex-more"><summary>${e?`Tìm bí mật ở…`:`Bí mật các hành tinh`}</summary>
      <div class="ex-chips" id="ex-secrets">${this.secretChips()}</div></details>
      <details class="ex-more"><summary>${e?`Thí nghiệm mô phỏng`:`Thí nghiệm mô phỏng (`+t.length+`)`}</summary>
      <div class="ex-chips" id="ex-demos">${t.map(e=>`<button class="chip" data-id="${e.id}">${e.title}</button>`).join(``)}</div></details>
      </section>
      <p class="ex-tip">${e?`Mẹo: bấm vào tên các hành tinh trên màn hình để bay tới. Phím 1–8 để đổi cấp.`:`Phím tắt: 1–8 đổi cấp · Space dừng/chạy · / tìm kiếm · E Khám phá · ? Vì sao · M bản đồ · Z thiên đỉnh · H ẩn giao diện · F toàn màn hình`}</p>
      ${this.footer?this.footer():``}`,bd(`ex-search`).onclick=()=>this.run(()=>(r.find(e=>e.id===`search`)||{go:()=>{}}).go()),bd(`ex-body`).querySelectorAll(`.ex-lv`).forEach(e=>e.onclick=()=>this.run(()=>this.u.goLevel(e.dataset.lv))),bd(`ex-body`).querySelectorAll(`.ex-mode`).forEach(e=>e.onclick=()=>this.run(r[+e.dataset.i].go)),bd(`ex-land`).querySelectorAll(`button`).forEach(e=>e.onclick=()=>this.run(()=>this.demos.onGo(`land:`+e.dataset.l))),bd(`ex-grav`).querySelectorAll(`button`).forEach(e=>e.onclick=()=>this.run(()=>this.goGravity(e.dataset.g))),bd(`ex-ehist`).querySelectorAll(`button`).forEach(e=>e.onclick=()=>this.run(()=>this.goEarth(e.dataset.e))),bd(`ex-stars`).querySelectorAll(`button`).forEach(e=>e.onclick=()=>this.run(()=>e.dataset.s===`@elements`?this.demos.onGo(`elements`):this.goStars(e.dataset.s))),bd(`ex-secrets`).querySelectorAll(`button`).forEach(e=>e.onclick=()=>this.run(()=>this.hunt.go(e.dataset.body,{open:!1})));let u=this.places();bd(`ex-places`).querySelectorAll(`button`).forEach(e=>e.onclick=()=>this.run(u[+e.dataset.i][1])),bd(`ex-demos`).querySelectorAll(`button`).forEach(e=>e.onclick=()=>this.run(()=>this.demos.run(e.dataset.id)))}run(e){this.close(),this.demos.stop(!0),this.ask.close(),this.tour.active&&this.tour.exit(),e()}open(){this.render(),this.el.hidden=!1,this.el.querySelector(`#ex-search`).focus()}close(){this.el.hidden=!0}toggle(){this.el.hidden?this.open():this.close()}},Cd=`dtv3d.passport.v1`,wd=class{constructor(){this.data={found:{},badges:{},name:``,kg:20,guessBest:0};try{let e=localStorage.getItem(Cd);e&&Object.assign(this.data,JSON.parse(e))}catch{}this.listeners=new Set}save(){try{localStorage.setItem(Cd,JSON.stringify(this.data))}catch{}this.listeners.forEach(e=>e(this))}onChange(e){this.listeners.add(e)}has(e){return!!this.data.found[e]}foundSet(){return new Set(Object.keys(this.data.found))}add(e){if(this.data.found[e])return{fresh:!1,badge:null};this.data.found[e]=Date.now();let t=hd.find(t=>t.id===e),n=null;return t&&this.countBody(t.body)===this.totalBody(t.body)&&!this.data.badges[t.body]&&(this.data.badges[t.body]=Date.now(),n=t.body),this.save(),{fresh:!0,badge:n}}countBody(e){return hd.filter(t=>t.body===e&&this.data.found[t.id]).length}totalBody(e){return hd.filter(t=>t.body===e).length}get total(){return hd.length}get count(){return hd.filter(e=>this.data.found[e.id]).length}get badgeCount(){return pd.filter(e=>this.data.badges[e.id]).length}hasBadge(e){return!!this.data.badges[e]}get allDone(){return this.badgeCount===pd.length}get name(){return this.data.name||``}set name(e){this.data.name=String(e||``).slice(0,40),this.save()}get kg(){return this.data.kg||20}set kg(e){let t=Math.max(3,Math.min(200,Number(e)||20));t!==this.data.kg&&(this.data.kg=t,this.save())}setGuessBest(e){e>(this.data.guessBest||0)&&(this.data.guessBest=e,this.save())}reset(){this.data.found={},this.data.badges={},this.save()}},Td=Math.PI/180;function Ed(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.18,`rgba(255,255,255,0.85)`),n.addColorStop(.45,`rgba(255,255,255,0.22)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),t.globalCompositeOperation=`lighter`;for(let[e,n]of[[115.2,3],[3,115.2]]){let r=t.createRadialGradient(64,64,0,64,64,57.6);r.addColorStop(0,`rgba(255,255,255,0.9)`),r.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=r,t.fillRect((128-e)/2,(128-n)/2,e,n)}let r=new Fe(e);return r.colorSpace=Te,r}function Dd(e,t,n,r=new L){let i=e*Math.PI*2,a=t*Td;return r.set(-Math.cos(i)*Math.cos(a),Math.sin(a),Math.sin(i)*Math.cos(a)).multiplyScalar(n)}var Od=class{constructor(e,t,n){this.solar=e,this.moonlets=t,this.onOpen=n,this.tex=Ed(),this.built=new Map,this.active=null,this.found=new Set,this.kid=!1,this.v=new L,this.c=new L,this.n=new L}host(e){let t=this.solar;if(e===`sun`)return{surface:t.sunMesh,frame:t.sunMesh,radius:()=>t.sunR,center:t.sunNode};if(e===`earth`)return{surface:t.earth.spin,frame:t.earth.spin,radius:()=>1,center:t.earth.root};if(e===`moon`)return{surface:t.earth.moon,frame:t.earth.moon,radius:()=>t.earth.moonRadius,center:t.earth.moonRoot};let n=t.planets.find(t=>t.data.id===e);return n?{surface:n.mesh,frame:n.body,radius:()=>n.radius,center:n.mesh,planet:n}:null}build(e){if(this.built.has(e))return this.built.get(e);let t=this.host(e),n=[];return t&&(hd.filter(t=>t.body===e).forEach((r,i)=>{let a=r.where,o,s=new L,c=null;if(a.moon){if(c=this.moonlets.get(a.moon),!c)return;o=c.root}else a.ring?(o=t.frame,s.set(Math.cos(a.ang*Td)*a.ring,0,-Math.sin(a.ang*Td)*a.ring)):(o=t.surface,Dd(a.u===void 0?((a.lon-(fd[e]||0))/360%1+1)%1:a.u,a.lat,a.alt||1.03,s));let l=new ee({map:this.tex,color:new V(2.4,1.7,.7),blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),u=new ot(l);u.position.copy(s),u.renderOrder=20,o.add(u);let d=document.createElement(`button`);d.type=`button`,d.className=`secret-dot`,d.innerHTML=`<span></span>`,d.addEventListener(`pointerdown`,e=>e.stopPropagation()),d.addEventListener(`click`,e=>{e.stopPropagation(),this.onOpen&&this.onOpen(r)});let f=new bt(d);u.add(f);let p={sec:r,sprite:u,mat:l,el:d,obj:f,local:s,moon:c,normal:s.clone().normalize(),i,surface:!a.moon&&!a.ring};this.hide(p),n.push(p)}),this.built.set(e,n),this.refresh(e)),n}flash(e){this.flashId=e,this.flashUntil=performance.now()+4500}setFound(e){this.found=e;for(let e of this.built.keys())this.refresh(e)}refresh(e){for(let t of this.built.get(e)||[]){let e=this.found.has(t.sec.id);t.el.classList.toggle(`found`,e),t.el.setAttribute(`aria-label`,e?`Bí mật đã mở: ${t.sec.title}`:`Một bí mật chưa mở — bấm để xem`),t.el.title=e?t.sec.title:`Bí mật chưa mở`,t.mat.color.setRGB(...e?[.5,1.25,1.6]:[2.4,1.7,.7])}}setActive(e){if(e!==this.active){if(this.active)for(let e of this.built.get(this.active)||[])this.hide(e);this.active=e,e&&this.build(e)}}hide(e){e.sprite.visible=!1,e.obj.visible=!1}worldPos(e,t){let n=this.build(e.body).find(t=>t.sec.id===e.id);return n?(n.sprite.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(n.sprite.matrixWorld)):null}centerOf(e,t){let n=this.host(e);return n.center.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(n.center.matrixWorld)}radiusOf(e){let t=this.host(e);return t?t.radius():1}update(t,n){let r=this.active;if(!r)return;let i=this.built.get(r);if(!i)return;let a=this.host(r).radius(),o=t.position,s=this.centerOf(r,this.c),c=o.distanceTo(s),l=c>a*(r===`sun`?14:34);for(let u of i){if((u.moon?c>Math.max(a*34,u.moon.root.position.length()*4.5):l)||u.moon&&!u.moon.root.visible){this.hide(u);continue}let i=this.v;u.sprite.updateWorldMatrix(!0,!1),i.setFromMatrixPosition(u.sprite.matrixWorld);let d=Hs(o,i,s,a*.995),f=1;if(u.surface){this.n.copy(i).sub(s).normalize();let t=o.clone().sub(i).normalize();f=e.smoothstep(this.n.dot(t),-.05,.3)}if(u.moon){let e=this.moonlets.worldOf(u.sec.where.moon,new L);if(e){let n=new L(0,1,0).applyQuaternion(t.quaternion),r=o.clone().sub(e.pos).normalize().multiplyScalar(e.r*.4).addScaledVector(n,e.r*1.1);u.sprite.position.copy(r.applyQuaternion(u.moon.root.getWorldQuaternion(new ut).invert()))}}if(d||f<.04){this.hide(u);continue}let p=u.sprite.parent.matrixWorld.getMaxScaleOnAxis(),m=u.moon?Math.max(this.moonlets.visRadius(u.moon)*.9,a*.12):a*(r===`sun`?.1:.15),h=this.found.has(u.sec.id),g=h?.8:1+.18*Math.sin(n*3.2+u.i*1.7);this.flashId===u.sec.id&&performance.now()<this.flashUntil&&(g=1.6+.5*Math.sin(n*9)),u.sprite.scale.setScalar(m*g/p),u.mat.opacity=f*(h?.65:1),u.sprite.visible=!0,u.obj.visible=!0,u.el.style.opacity=String(Math.min(1,f*1.2)),u.el.style.pointerEvents=f>.35?`auto`:`none`}}},kd=e=>document.getElementById(e),Ad=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function jd(e,t,n=64){let r=pd.find(t=>t.id===e),i=t?r.color:`#56607a`,a=`bg-${e}-${+!!t}`,o=Array.from({length:24},(e,t)=>{let n=t/24*Math.PI*2;return`<circle cx="${(32+Math.cos(n)*29).toFixed(2)}" cy="${(32+Math.sin(n)*29).toFixed(2)}" r="3.2"/>`}).join(``),s=r.ring?`<ellipse cx="32" cy="32" rx="19" ry="5.5" fill="none" stroke="${t?`#fff3d0`:`#8a93a8`}" stroke-width="2" transform="rotate(-18 32 32)" opacity=".85"/>`:``,c=e===`sun`?Array.from({length:12},(e,t)=>{let n=t/12*Math.PI*2;return`<path d="M${32+Math.cos(n)*15} ${32+Math.sin(n)*15}L${32+Math.cos(n)*19} ${32+Math.sin(n)*19}" stroke="${i}" stroke-width="2.4" stroke-linecap="round"/>`}).join(``):``;return`<svg class="badge-svg${t?` on`:``}" width="${n}" height="${n}" viewBox="0 0 64 64" aria-hidden="true">
    <defs><radialGradient id="${a}" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#fff" stop-opacity="${t?.55:.15}"/><stop offset=".35" stop-color="${i}"/><stop offset="1" stop-color="${t?`#1a1f33`:`#262b3a`}"/></radialGradient></defs>
    <g fill="${t?`#2a2140`:`#1b2030`}">${o}</g>
    <circle cx="32" cy="32" r="28" fill="${t?`#2a2140`:`#1b2030`}" stroke="${t?`#ffd36a`:`#3a4256`}" stroke-width="1.5" stroke-dasharray="${t?`0`:`3 3`}"/>
    ${c}<circle cx="32" cy="32" r="${e===`sun`?12:13}" fill="url(#${a})"/>${s}
  </svg>`}var Md=class{constructor({progress:e,hud:t,speech:n,onGo:r,onOpenSecret:i,onGuess:a,onPostcard:o}){this.progress=e,this.hud=t,this.speech=n,this.onGo=r,this.onOpenSecret=i,this.onGuess=a,this.onPostcard=o;let s=document.createElement(`div`);s.className=`explore passport`,s.id=`passport`,s.hidden=!0,s.innerHTML=`<div class="explore-card glass pp-card" role="dialog" aria-modal="true" aria-labelledby="pp-title">
      <header class="ex-head pp-head">
        <div class="pp-id">
          <p class="kicker">Đài Thiên Văn 3D · Hộ chiếu vũ trụ</p>
          <h2 id="pp-title">Hộ chiếu của <input id="pp-name" maxlength="40" placeholder="tên bé" aria-label="Tên nhà du hành"></h2>
          <p class="pp-sum" id="pp-sum"></p>
        </div>
        <button class="icon-btn" id="pp-close" aria-label="Đóng"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </header>
      <div class="ex-body pp-body" id="pp-body"></div>
      <footer class="pp-foot">
        <button class="chip solid" id="pp-guess">Đoán xem tôi là ai?</button>
        <button class="chip ghost" id="pp-post">Gửi bưu thiếp</button>
        <span class="pp-sp"></span>
        <button class="chip ghost pp-reset" id="pp-reset">Làm lại từ đầu</button>
      </footer>
    </div>`,document.body.appendChild(s),this.el=s,s.addEventListener(`click`,e=>e.target===s&&this.close()),kd(`pp-close`).onclick=()=>this.close(),kd(`pp-name`).addEventListener(`change`,e=>this.progress.name=e.target.value.trim()),kd(`pp-guess`).onclick=()=>{this.close(),this.onGuess&&this.onGuess()},kd(`pp-post`).onclick=()=>{this.close(),this.onPostcard&&this.onPostcard()},kd(`pp-reset`).onclick=e=>{let t=e.currentTarget;t.dataset.armed?(this.progress.reset(),delete t.dataset.armed,t.textContent=`Làm lại từ đầu`,this.render(),this.hud.toast(`Đã xóa tiến độ, hộ chiếu như mới`)):(t.dataset.armed=`1`,t.textContent=`Bấm lần nữa để xóa hết`,setTimeout(()=>{delete t.dataset.armed,t.textContent=`Làm lại từ đầu`},4e3))},window.addEventListener(`keydown`,e=>{e.key===`Escape`&&!s.hidden&&this.close()})}render(){let e=this.progress,t=this.hud.kid;kd(`pp-name`).value=e.name,kd(`pp-sum`).innerHTML=`<b>${e.count}</b>/${e.total} bí mật · <b>${e.badgeCount}</b>/${pd.length} huy hiệu hành tinh${e.data.guessBest?` · Đoán xem tôi là ai: <b>${e.data.guessBest}</b> sao`:``}`;let n=pd.map(n=>{let r=_d(n.id),i=r.filter(t=>e.has(t.id)).length,a=e.hasBadge(n.id),o=r.map(t=>`<i class="${e.has(t.id)?`on`:``}" style="--c:${n.color}"></i>`).join(``),s=r.map(n=>e.has(n.id)?`<li><button class="pp-sec on" data-id="${n.id}"><span class="pp-chk">✓</span>${Ad(n.title)}</button></li>`:`<li><button class="pp-sec" data-id="${n.id}" data-go="1"><span class="pp-chk">?</span>${t?`Bí mật chưa mở`:`Chưa mở — bay tới tìm`}</button></li>`).join(``);return`<section class="pp-page${a?` done`:``}" style="--c:${n.color}">
        <div class="pp-top">${jd(n.id,a,58)}<div><h3>${n.name}</h3><p class="pp-badge">${a?Ad(n.badge):`${i}/${r.length} con dấu`}</p><div class="pp-stamps">${o}</div></div></div>
        <ul class="pp-list">${s}</ul>
        <button class="chip ghost pp-fly" data-body="${n.id}">${i===r.length?`Thăm lại`:`Bay tới tìm`}</button>
      </section>`}).join(``),r=e.allDone?`<div class="pp-hero">${jd(`sun`,!0,46)}<p><b>Nhà thám hiểm Hệ Mặt Trời!</b> ${t?`Bé đã tìm đủ mọi bí mật. Giỏi quá!`:`Đã mở toàn bộ bí mật.`}</p></div>`:`<p class="pp-tip">${t?`Bay tới một hành tinh, tìm các đốm sáng lấp lánh ✦ và chạm vào để mở bí mật. Mỗi bí mật được đóng một con dấu!`:`Chọn một thiên thể, bật "Tìm bí mật" trong bảng thông tin; các điểm sáng nằm trên bề mặt, vành đai hoặc vệ tinh. Tiến độ lưu trên máy này.`}</p>`,i={star:[`Người thắp sáng ngôi sao mới`,`#ff8a5a`],bh:[`Người tạo hố đen`,`#c9a7ff`],ring:[`Người tạo vành đai`,`#ffd98a`],save:[`Người cứu Trái Đất`,`#6fe0a8`],sunlife:[`Người chứng kiến Mặt Trời về già`,`#ffd36a`],sn:[`Người thấy siêu tân tinh`,`#9fd8ff`]},a=e.data.lab||{},o=`<div class="pp-lab"><p class="kicker">Huy hiệu Phòng thí nghiệm Hấp dẫn và Sao</p><div>${Object.entries(i).map(([e,[t,n]])=>`<span class="pp-labb${a[e]?` on`:``}" style="--c:${n}">${a[e]?`★`:`☆`} ${t}</span>`).join(``)}</div></div>`,s=Zl();kd(`pp-body`).innerHTML=`${s?s.html():``}${r}${o}<div class="pp-grid">${n}</div>`,kd(`pp-body`).querySelectorAll(`.pp-fly`).forEach(e=>e.onclick=()=>this.go(()=>this.onGo(e.dataset.body))),kd(`pp-body`).querySelectorAll(`.pp-sec`).forEach(e=>e.onclick=()=>this.go(()=>e.dataset.go?this.onGo(e.dataset.id,!0):this.onOpenSecret(e.dataset.id)))}go(e){this.close(),e()}open(){this.render(),this.el.hidden=!1,this.el.querySelector(`.pp-fly`)?.focus({preventScroll:!0})}close(){this.el.hidden=!0}toggle(){this.el.hidden?this.open():this.close()}},Nd=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Pd=`<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>`,Fd=null;function Id(e){try{Fd=Fd||new(window.AudioContext||window.webkitAudioContext);let t=Fd.currentTime,n=Fd.createGain();if(n.connect(Fd.destination),e===`stamp`){let e=Fd.createOscillator();e.type=`triangle`,e.frequency.setValueAtTime(180,t),e.frequency.exponentialRampToValueAtTime(60,t+.18),n.gain.setValueAtTime(.35,t),n.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(n),e.start(t),e.stop(t+.25)}else[880,1175,1568].forEach((e,n)=>{let r=Fd.createOscillator(),i=Fd.createGain();r.type=`sine`,r.frequency.value=e,i.gain.setValueAtTime(0,t+n*.12),i.gain.linearRampToValueAtTime(.18,t+n*.12+.02),i.gain.exponentialRampToValueAtTime(.001,t+n*.12+.6),r.connect(i).connect(Fd.destination),r.start(t+n*.12),r.stop(t+n*.12+.65)})}catch{}}var Ld=class{constructor({hud:e,speech:t,progress:n,onDemo:r,onNext:i,onPassport:a}){this.hud=e,this.speech=t,this.progress=n,this.onDemo=r,this.onNext=i,this.onPassport=a;let o=document.createElement(`section`);o.className=`secret-card glass`,o.hidden=!0,o.setAttribute(`aria-live`,`polite`),document.getElementById(`hud`).appendChild(o),this.el=o,this.sec=null}show(e,{fresh:t=!1,badge:n=null}={}){this.sec=e;let r=vd(e.body),i=this.hud.kid,a=_d(e.body),o=a.indexOf(e)+1,s=a.filter(e=>!this.progress.has(e.id)).length;this.el.style.setProperty(`--c`,r.color),this.el.innerHTML=`
      <button class="icon-btn sc-x" aria-label="Đóng thẻ"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      <p class="sc-kicker"><span class="sw-dot" style="--c:${r.color}"></span>${r.name} · Bí mật ${o}/${a.length}</p>
      <h3 class="sc-title">${Nd(e.title)}${e.debated?` <span class="badge warm">Còn tranh luận</span>`:``}</h3>
      <p class="sc-kid">${Nd(e.kid)}</p>
      <div class="sc-adult"${i?` hidden`:``}><p>${Nd(e.adult)}</p><p class="sc-src">Nguồn: ${Nd(e.source)}${e.updated?` · cập nhật ${Nd(e.updated)}`:``}</p></div>
      <div class="sc-actions">
        <button class="chip ghost sc-speak">${Pd}Nghe đọc</button>
        ${i?`<button class="chip ghost sc-more-btn">Kể thêm</button>`:``}
        ${e.demo?`<button class="chip ghost sc-demo">Xem mô phỏng</button>`:``}
        <button class="chip ghost sc-pp">Hộ chiếu ${this.progress.count}/${this.progress.total}</button>
        <button class="chip solid sc-next">${s?`Bí mật tiếp (còn ${s})`:`Hành tinh khác →`}</button>
      </div>
      ${t?`<div class="sc-stamp" aria-hidden="true"><span>ĐÃ ĐÓNG DẤU</span><b>${Nd(r.short.toUpperCase())}</b></div>`:``}
      ${n?`<div class="sc-badge-win">${jd(e.body,!0,72)}<div><p>Huy hiệu mới!</p><b>${Nd(r.badge)}</b></div></div>`:``}`,this.el.hidden=!1,this.el.classList.remove(`pop`),this.el.offsetWidth,this.el.classList.add(`pop`);let c=()=>this.speech.speak(i?`${e.title}. ${e.kid}`:`${e.title}. ${e.kid} ${e.adult}`);this.el.querySelector(`.sc-x`).onclick=()=>this.hide(),this.el.querySelector(`.sc-speak`).onclick=c;let l=this.el.querySelector(`.sc-more-btn`);l&&(l.onclick=()=>{let t=this.el.querySelector(`.sc-adult`);t.hidden=!t.hidden,l.textContent=t.hidden?`Kể thêm`:`Thu gọn`,t.hidden||this.speech.speak(e.adult)});let u=this.el.querySelector(`.sc-demo`);if(u&&(u.onclick=()=>{this.hide(),this.onDemo&&this.onDemo(e.demo)}),this.el.querySelector(`.sc-pp`).onclick=()=>this.onPassport&&this.onPassport(),this.el.querySelector(`.sc-next`).onclick=()=>this.onNext&&this.onNext(e),t&&Id(`stamp`),n&&setTimeout(()=>Id(`badge`),450),i){let i=n?` Bé đã tìm đủ bí mật của ${r.name} và nhận huy hiệu ${r.badge}!`:``;setTimeout(()=>this.sec===e&&!this.el.hidden&&this.speech.speak(`${e.title}. ${e.kid}${i}`),t?500:150)}}hide(){this.el.hidden||(this.el.hidden=!0,this.sec=null,this.speech.stop())}get open(){return!this.el.hidden}};function Rd(e,{idle:t=[`refresh`,`render`,`update`],stub:n={},after:r=null,name:i=`panel`}={}){let a=null,o=null,s=[],c=new Map,l={},u=()=>o||(o=e().then(e=>{a=e;for(let[e,t]of s)e in l||(l[e]=a[e]),a[e]=t;return r&&r(a),a},e=>{throw o=null,e})),d=new Map;return new Proxy({},{get(e,r){if(r===`__ensure`)return u;if(r===`__loaded`)return!!a;if(r===`__name`)return i;if(a){let e=a[r];if(typeof e!=`function`)return e;let t=d.get(r);return t&&t.f===e||d.set(r,t={f:e,g:e.bind(a)}),t.g}if(typeof r!=`symbol`&&r!==`then`&&r!==`toJSON`)return c.has(r)?c.get(r):r in n?n[r]:t.includes(r)?()=>void 0:(...e)=>u().then(t=>(typeof l[r]==`function`?l[r]:t[r]).apply(t,e))},set(e,t,n){return a?a[t]=n:(s.push([t,n]),c.set(t,n)),!0},has(e,t){return a?t in a:t in n}})}var zd=e=>document.getElementById(e),Bd=e=>e.map(e=>[Math.random(),e]).sort((e,t)=>e[0]-t[0]).map(e=>e[1]),Vd=class{constructor({speech:e,progress:t,onFly:n,confetti:r}){this.speech=e,this.progress=t,this.onFly=n,this.confetti=r;let i=document.createElement(`div`);i.className=`quiz guess`,i.hidden=!0,i.innerHTML=`<div class="quiz-card" role="dialog" aria-modal="true" aria-labelledby="gw-q">
      <p class="quiz-count" id="gw-count"></p>
      <h2 class="quiz-q" id="gw-q">Đoán xem tôi là ai?</h2>
      <ol class="gw-hints" id="gw-hints"></ol>
      <div class="gw-opts" id="gw-opts"></div>
      <p class="quiz-feedback" id="gw-fb"></p>
      <div class="quiz-actions">
        <button class="chip ghost" id="gw-close">Đóng</button>
        <button class="chip ghost" id="gw-hint">Nghe gợi ý tiếp</button>
        <button class="chip ghost" id="gw-fly" hidden>Bay tới thăm</button>
        <button class="chip solid" id="gw-next" hidden>Câu tiếp</button>
      </div>
    </div>`,document.body.appendChild(i),this.el=i,zd(`gw-close`).onclick=()=>this.close(),zd(`gw-hint`).onclick=()=>this.hint(),zd(`gw-next`).onclick=()=>this.next(),zd(`gw-fly`).onclick=()=>{let e=this.cur.id;this.close(),this.onFly&&this.onFly(e)},window.addEventListener(`keydown`,e=>{e.key===`Escape`&&!i.hidden&&this.close()})}open(){this.round=Bd(pd.filter(e=>gd[e.id])).slice(0,5),this.i=-1,this.stars=0,this.el.hidden=!1,this.next()}close(){this.el.hidden=!0,this.speech.stop()}next(){if(this.i++,zd(`gw-fb`).textContent=``,zd(`gw-next`).hidden=zd(`gw-fly`).hidden=!0,this.i>=this.round.length)return this.finish();this.cur=this.round[this.i],this.h=0,this.done=!1,zd(`gw-q`).textContent=`Đoán xem tôi là ai?`,zd(`gw-count`).textContent=`Câu ${this.i+1} / ${this.round.length} · ${`★`.repeat(this.stars)||`☆`}`;let e=Bd(pd.filter(e=>e.id!==this.cur.id)).slice(0,3),t=Bd([this.cur,...e]);zd(`gw-opts`).innerHTML=t.map(e=>`<button data-id="${e.id}" style="--c:${e.color}"><span class="gw-dot"></span>${e.name}</button>`).join(``),zd(`gw-opts`).querySelectorAll(`button`).forEach(e=>e.onclick=()=>this.answer(e)),zd(`gw-hints`).innerHTML=``,zd(`gw-hint`).hidden=!1,this.showHint()}showHint(){let e=gd[this.cur.id],t=document.createElement(`li`);t.textContent=e[this.h],zd(`gw-hints`).appendChild(t),this.speech.speak((this.h===0?`Đoán xem tôi là ai? `:``)+e[this.h]),zd(`gw-hint`).hidden=this.h>=e.length-1}hint(){this.done||this.h>=gd[this.cur.id].length-1||(this.h++,this.showHint())}answer(e){if(!this.done){if(e.dataset.id===this.cur.id){this.done=!0;let t=Math.max(1,3-this.h);this.stars+=t,e.classList.add(`right`),zd(`gw-opts`).querySelectorAll(`button`).forEach(e=>e.disabled=!0),zd(`gw-q`).textContent=`Tôi là ${this.cur.name}!`,zd(`gw-fb`).textContent=`Đúng rồi! +${`★`.repeat(t)}`,this.speech.speak(`Đúng rồi! Tôi là ${this.cur.name}.`),zd(`gw-count`).textContent=`Câu ${this.i+1} / ${this.round.length} · ${`★`.repeat(this.stars)}`,zd(`gw-hint`).hidden=!0,zd(`gw-next`).hidden=!1,zd(`gw-fly`).hidden=!1,zd(`gw-next`).textContent=this.i===this.round.length-1?`Xem kết quả`:`Câu tiếp`,this.confetti&&this.confetti(24)}else{e.classList.add(`wrong`),e.disabled=!0;let t=this.h<gd[this.cur.id].length-1;zd(`gw-fb`).textContent=t?`Chưa đúng. Nghe thêm gợi ý nhé!`:`Chưa đúng, thử lại nào!`,t?(this.h++,setTimeout(()=>!this.done&&!this.el.hidden&&this.showHint(),700)):this.speech.speak(`Chưa đúng, thử lại nào!`)}}}finish(){let e=this.round.length*3;this.progress.setGuessBest(this.stars),zd(`gw-count`).textContent=`Kết quả`,zd(`gw-q`).textContent=`Bé được ${this.stars} / ${e} ngôi sao!`,zd(`gw-hints`).innerHTML=``,zd(`gw-opts`).innerHTML=``;let t=document.createElement(`button`);t.textContent=`Chơi lại`,t.onclick=()=>this.open(),zd(`gw-opts`).appendChild(t),zd(`gw-hint`).hidden=!0;let n=this.stars>=e-2?`Bé hiểu các hành tinh như bạn thân rồi!`:`Tìm thêm bí mật trong Hộ chiếu rồi chơi lại nhé!`;zd(`gw-fb`).textContent=n,this.speech.speak(`${zd(`gw-q`).textContent} ${n}`),this.stars>=e-2&&this.confetti&&this.confetti(80)}},Hd=9.81,Ud=.3,Wd=(e,t=0)=>new Intl.NumberFormat(`vi-VN`,{maximumFractionDigits:t,minimumFractionDigits:t}).format(e),Gd=e=>e>=1?`${Wd(e,+(e<10))} m`:`${Wd(e*100,0)} cm`;function Kd(e,t){let n=vd(e);if(!n)return null;let r=n.g/Hd;return{ratio:r,feel:t*r,jump:Ud/r,gas:[`jupiter`,`saturn`,`uranus`,`neptune`].includes(e),sun:e===`sun`}}var qd=`<svg class="wj-kid" viewBox="0 0 24 40" aria-hidden="true"><circle cx="12" cy="7" r="5.2"/><path d="M12 12.5v13M12 16l-6 5M12 16l6 5M12 25.5l-5 11M12 25.5l5 11"/></svg>`;function Jd(e,t,n){let r=Kd(e,t);if(!r)return``;let i=vd(e).name;if(!n){let e=r.sun?` (không có mặt đất để đứng)`:r.gas?` (ở tầng mây, áp suất 1 bar)`:``;return`<div class="wj adult"><p>Trọng lực <b>${Wd(r.ratio,r.ratio<.1?3:2)} g</b>${e}: người ${Wd(t)} kg đứng lên cân thấy <b>${Wd(r.feel,+(r.feel<10))} kg</b>; cú nhảy 30 cm ở nhà thành <b>${Gd(r.jump)}</b>.</p></div>`}let a=Math.min(70,r.jump*33),o=r.jump*33>70,s=Math.max(.4,Math.min(3.2,.6*(Hd/(r.sun?274:vd(e).g))**.55)),c=r.sun?`trên Mặt Trời`:r.gas?`ở tầng mây ${i}`:`trên ${i}`,l=r.sun?`Mặt Trời không có mặt đất, lại nóng 5 500 °C, nên không ai đứng được. Nhưng nếu đứng được, bé sẽ bẹp dí như bị đè!`:r.gas?`${i} là quả cầu khí, không có mặt đất. Nếu lơ lửng ở tầng mây, bé cảm thấy:`:`Đứng ${c}, bé cảm thấy:`;return`<div class="wj kid" style="--jh:${a}px;--jd:${s}s">
    <div class="wj-head"><span class="wj-t">Cân của bé · Bé nhảy cao</span>
      <label class="wj-in">Ở nhà bé nặng <input type="number" id="wj-kg" min="3" max="200" value="${Math.round(t)}" inputmode="numeric"> kg</label></div>
    <p class="wj-msg">${l}</p>
    <div class="wj-grid">
      <div class="wj-nums">
        <div class="wj-num"><small>Nặng như</small><b>${Wd(r.feel,+(r.feel<10))} kg</b></div>
        <div class="wj-num"><small>Nhảy cao</small><b>${r.sun?`—`:Gd(r.jump)}</b></div>
      </div>
      <div class="wj-stage" aria-hidden="true">
        <i class="wj-home" title="Ở nhà: 30 cm"></i>
        <div class="wj-fig${r.sun?` flat`:``}">${qd}</div>
        ${o?`<span class="wj-over">↑ ${Gd(r.jump)}</span>`:``}
      </div>
    </div>
    <p class="wj-note">Khối lượng của bé không đổi; cân chỉ đo lực hút của ${r.sun?`Mặt Trời`:i}. Vạch vàng là độ cao bé nhảy ở nhà.</p>
  </div>`}function Yd(e,t){let n=e.querySelector(`#wj-kg`);n&&(n.addEventListener(`change`,()=>t(parseFloat(n.value))),n.addEventListener(`keydown`,e=>e.key===`Enter`&&n.blur()))}var Xd=1/86400,Zd=(e,t=0)=>new Intl.NumberFormat(`vi-VN`,{maximumFractionDigits:t,minimumFractionDigits:t}).format(e),Qd=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),$d={iss:`Trạm Vũ trụ ISS`,halley:`sao chổi Halley`,voyager:`tàu Voyager 1`,mainbelt:`vành đai tiểu hành tinh`,trojans:`nhóm Trojan của Sao Mộc`,kuiper:`vành đai Kuiper`,lineup:`Hệ Mặt Trời`},ef=class{constructor({universe:e,time:t,hud:n,speech:r,quiz:i,demos:a,tour:o}){this.u=e,this.time=t,this.hud=n,this.speech=r,this.quiz=i,this.demos=a,this.tour=o,this.progress=new wd,this.on=!1,this.adultOn=!1,this.pending=null,this.savedRate=null,this.v1=new L,this.v2=new L;let s=e.solar;this.markers=new Od(s,s.moonlets,e=>this.open(e)),this.markers.setFound(this.progress.foundSet()),this.card=new Ld({hud:n,speech:r,progress:this.progress,onDemo:e=>a.run(e),onNext:e=>this.next(e),onPassport:()=>this.passport.open()}),this.passport=new Md({progress:this.progress,hud:n,speech:r,onGo:e=>this.go(e,{open:!1}),onOpenSecret:e=>this.go(e,{open:!0}),onGuess:()=>this.guess.open(),onPostcard:()=>this.postcard.open()}),this.postcard=Rd(()=>pn(()=>import(`./Postcard-sZqCUd06.js`).then(e=>new e.Postcard({hud:n,progress:this.progress,capture:()=>this.capture()})),[],import.meta.url),{name:`postcard`}),this.guess=new Vd({speech:r,progress:this.progress,onFly:e=>this.go(e,{open:!1}),confetti:e=>i.confetti(e)}),this.progress.onChange(()=>this.markers.setFound(this.progress.foundSet())),n.infoExtra=e=>this.infoHtml(e),n.onInfoRender=e=>this.bindInfo(e),e.on(`select`,()=>this.card.hide()),e.on(`mode`,()=>this.card.hide())}setKid(e){this.on=e?!0:this.adultOn,this.markers.kid=e}currentBody(){let e=this.u;return e.mode||e.realm!==`solar`?null:vd(e.selected)?e.selected:null}update(e,t){let n=this.demos.active||this.tour&&this.tour.active,r=this.on&&!n?this.currentBody():null;r!==this.markers.active&&this.activeChanged(r),this.markers.setActive(r),this.markers.update(this.u.engine.camera,t);let i=this.pending,a=this.u;i&&!a.switching&&!a.rig.fly&&a.realm===`solar`&&!a.mode&&(i.stage===1?(i.stage=2,this.flyToward(i.body,i.sec)):(this.pending=null,this.hud.mobile&&this.hud.mobile.matches&&document.getElementById(`info`).classList.add(`collapsed`),i.sec&&i.open?this.open(i.sec):i.sec&&(this.markers.flash(i.sec.id),this.hud.toast(this.hud.kid?`Đốm sáng ✦ ở ngay trước mặt bé, chạm vào nhé!`:`Điểm bí mật đang nhấp nháy trước mặt`,3200)))),i&&performance.now()-i.t0>3e4&&(this.pending=null)}activeChanged(e){if(e&&!this.markers.active){let e=Math.abs(this.time.rate);e>1/1440+1e-12&&(this.savedRate=e,this.time.setRate(Xd),this.hud.toast(this.hud.kid?`Thời gian chạy chậm lại để bé dễ chạm vào đốm sáng`:`Đồng hồ chuyển về thời gian thực khi tìm bí mật`,2600))}else!e&&this.savedRate&&(Math.abs(Math.abs(this.time.rate)-Xd)<1e-12&&this.time.setRate(this.savedRate),this.savedRate=null);if(e&&this.hud.kid&&!this.pending){let t=vd(e),n=this.progress.countBody(e),r=this.progress.totalBody(e);setTimeout(()=>{this.markers.active===e&&this.hud.toast(n<r?`${t.name} có ${r} bí mật — tìm các đốm sáng ✦ nhé!`:`Bé đã tìm đủ bí mật của ${t.name} rồi!`,3200)},2600)}}open(e){let t=this.progress.add(e.id);if(this.card.show(e,t),t.fresh&&this.hud.renderInfo(),t.badge){setTimeout(()=>this.quiz.confetti(70),300);let e=vd(t.badge);this.hud.toast(`Huy hiệu mới: ${e.badge}!`,3600),this.progress.allDone&&setTimeout(()=>this.hud.toast(`Bé đã thành Nhà thám hiểm Hệ Mặt Trời!`,4200),3800)}}firstUnfound(e){return _d(e).find(e=>!this.progress.has(e.id))||null}go(e,{open:t=!0}={}){let n=yd(e),r=n?n.body:e;if(!vd(r))return;this.on=!0,this.hud.kid||(this.adultOn=!0),this.card.hide(),this.demos.stop(!0);let i=n||this.firstUnfound(r),a=this.u;this.pending={body:r,sec:i,open:!!n&&t,stage:2,t0:performance.now()},a.realm!==`solar`||a.mode?(this.pending.stage=1,a.select(r)):this.flyToward(r,i),this.hud.renderInfo()}flyToward(e,t){let n=this.u,r=n.bodyIn(`solar`,e);if(!r)return;let i=n.focusDistance(`solar`,r),a=null;if(t){let o=this.markers.centerOf(e,this.v1),s=t.where;if(s.moon){let t=n.solar.moonlets.worldOf(s.moon,this.v2);if(t){let r=t.pos.clone().sub(o);if(r.lengthSq()<1e-9)return n.select(e);i=Math.max(i,r.length()*3.1),r.normalize();let s=new L(0,1,0),c=new L().crossVectors(s,r).normalize(),l=e=>r.clone().multiplyScalar(.72).addScaledVector(c,.6*e).addScaledVector(s,-.14).normalize();a=l(1);let u=a.clone().negate(),d=new L().crossVectors(u,s);r.clone().addScaledVector(a,-r.dot(a)).dot(d)>0&&(a=l(-1))}}else{let r=this.markers.worldPos(t,this.v2);if(r){if(a=r.clone().sub(o).normalize(),e!==`sun`&&!s.ring){let e=a.clone(),t=o.clone().negate().normalize();for(let n=.55;n>.01;n*=.6){let r=e.clone().addScaledVector(t,n).normalize();if(r.dot(e)>=.88){a=r;break}}}if(s.ring){let t=n.solar.planets.find(t=>t.data.id===e),r=new L(0,1,0).applyQuaternion(t.tilt.getWorldQuaternion(new ut));r.dot(o.clone().negate())<0&&r.negate(),a.multiplyScalar(.8).addScaledVector(r,.75).addScaledVector(o.clone().negate().normalize(),.25),i=Math.max(i,t.radius*8.5)}}}if(a){a.normalize();let e=r.node.getWorldPosition(new L);e.distanceToSquared(o)>1e-10&&(a=o.clone().addScaledVector(a,i).sub(e),i=a.length(),a.normalize());let t=Math.hypot(a.x,a.z);if(t<.34){let r=n.engine.camera.position.clone().sub(e).setY(0),i=t>1e-4?new L(a.x,0,a.z).normalize():r.lengthSq()?r.normalize():new L(1,0,0);a.set(i.x*.34,Math.sign(a.y||1)*.94,i.z*.34)}a.normalize()}}n.select(e,{dir:a,dist:i,duration:2.2})}next(e){let t=_d(e.body),n=t.indexOf(e),r=[...t.slice(n+1),...t.slice(0,n)].find(e=>!this.progress.has(e.id));if(r)return this.go(r.id,{open:!this.hud.kid});let i=pd.findIndex(t=>t.id===e.body),a=[...pd.slice(i+1),...pd.slice(0,i)].find(e=>this.progress.countBody(e.id)<this.progress.totalBody(e.id));this.card.hide(),a?this.go(a.id,{open:!1}):this.passport.open()}infoHtml(e){let t=vd(e);if(!t||this.u.realm!==`solar`)return``;let n=this.hud.kid,r=_d(e),i=r.filter(e=>this.progress.has(e.id)).length,a=r.map(e=>`<i class="${this.progress.has(e.id)?`on`:``}"></i>`).join(``),o=this.on?`<p class="ix-hint">${n?`Chạm vào các đốm sáng ✦ trên hành tinh. Xoay hành tinh để tìm cả mặt sau nhé!`:`Điểm vàng: chưa mở · điểm xanh: đã mở. Xoay để tìm điểm ở mặt sau; điểm có thể nằm trên vành đai hoặc vệ tinh.`}</p>`:``,s=`<div class="ix-secret" style="--c:${t.color}">
      <div class="ix-row"><span class="ix-t">${n?`Bí mật của ${t.name}`:`Bí mật các hành tinh`}</span><span class="ix-stamps">${a}</span><span class="ix-n">${i}/${r.length}</span></div>
      <div class="ix-actions">
        <button class="chip ${this.on?`on`:`solid`}" data-act="hunt">${this.on?`Đang tìm ✦`:`Tìm bí mật`}</button>
        <button class="chip ghost" data-act="passport">Hộ chiếu</button>
        <button class="chip ghost" data-act="postcard">Bưu thiếp</button>
      </div>${o}</div>`;return s+=Jd(e,n?this.progress.kg:60,n),!n&&md[e]&&(s+=`<h3>Bí mật thêm</h3><ul class="ix-more">${md[e].map(e=>`<li>${Qd(e)}</li>`).join(``)}</ul>`),s}bindInfo(e){e.querySelectorAll(`[data-act]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.act;t===`hunt`?this.on?(this.on=!1,this.hud.kid||(this.adultOn=!1),this.card.hide(),this.hud.renderInfo()):this.go(this.u.selected,{open:!1}):t===`passport`?this.passport.open():t===`postcard`&&this.postcard.open()}}),Yd(e,e=>{this.progress.kg=e,this.hud.renderInfo()})}placeName(){let e=this.u;if(e.mode===`sky`)return`bầu trời Việt Nam`;if(e.mode===`genesis`)return`Hệ Mặt Trời thuở sơ khai`;if(e.realm===`near`)return`những ngôi sao hàng xóm`;if(e.realm===`galaxy`)return`Dải Ngân Hà`;if(e.realm===`cosmos`)return`ngoài Ngân Hà`;let t=vd(e.selected);return t?t.name:$d[e.selected]||`Hệ Mặt Trời`}message(e){if(!vd(e))return`Vũ trụ rộng lắm, đẹp lắm! Con gửi ông bà tấm ảnh chụp từ đây. Thương ông bà nhiều!`;let t=_d(e),n=(t.find(e=>this.progress.has(e.id))||t[0]).kid.split(/(?<=[.!?])\s+/)[0],r=Kd(e,this.progress.kg);return`${n}${r&&!r.sun&&!r.gas&&e!==`earth`?` Ở đây con nhảy cao được ${r.jump>=1?`${Zd(r.jump,1)} m`:`${Zd(r.jump*100)} cm`} đấy!`:``} Thương ông bà nhiều!`}capture(){let e=this.u.mode?null:this.currentBody()||(vd(this.u.selected)?this.u.selected:null),t=this.markers.active;this.markers.setActive(null);let n=this.u.engine;n.render();let r=n.renderer.domElement.toDataURL(`image/jpeg`,.92);return t&&this.markers.setActive(t),{url:r,place:this.placeName(),body:e,message:this.message(e)}}},tf=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),nf=class{constructor({id:e,kicker:t=``,title:n=``,wide:r=!1}){let i=document.createElement(`div`);i.className=`explore tool-ov`,i.id=e,i.hidden=!0,i.innerHTML=`<div class="explore-card glass tool-card${r?` wide`:``}" role="dialog" aria-modal="true" aria-labelledby="${e}-title">
      <header class="ex-head">
        <div><p class="kicker" data-k>${tf(t)}</p><h2 id="${e}-title" data-t>${tf(n)}</h2></div>
        <div class="tool-head-actions" data-actions></div>
        <button class="icon-btn" data-close aria-label="Đóng"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </header>
      <div class="ex-body tool-body" data-body></div>
    </div>`,document.body.appendChild(i),this.el=i,this.body=i.querySelector(`[data-body]`),this.actions=i.querySelector(`[data-actions]`),i.addEventListener(`pointerdown`,e=>e.target===i&&this.close()),i.querySelector(`[data-close]`).onclick=()=>this.close(),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&!i.hidden&&this.close()})}setTitle(e,t){this.el.querySelector(`[data-k]`).textContent=e,this.el.querySelector(`[data-t]`).textContent=t}get isOpen(){return!this.el.hidden}open(){this.el.hidden=!1,this.body.scrollTop=0,this.onOpen&&this.onOpen()}close(){this.el.hidden||(this.el.hidden=!0,this.onClose&&this.onClose())}toggle(){this.el.hidden?this.open():this.close()}},rf={bb:{n:`Vụ Nổ Lớn`,kid:`Vụ Nổ Lớn`,c:`#6fa8ff`,go:null,note:`Ba phút đầu tiên của vũ trụ: chỉ tạo ra hydro, heli và một chút liti.`},low:{n:`Sao nhỏ về già`,kid:`Sao nhỏ già đi`,c:`#ffd166`,go:`stars:pn`,note:`Sao cỡ Mặt Trời tới ~8 M☉ ở giai đoạn khổng lồ đỏ cuối đời (nhánh AGB): bắt neutron chậm (quá trình s), rồi thổi vỏ ra thành tinh vân hành tinh.`},massive:{n:`Sao nặng nổ`,kid:`Sao to nổ tung`,c:`#ff7a59`,go:`stars:boom:cc`,note:`Sao trên ~8 M☉ đốt tới sắt, lõi sụp và nổ thành siêu tân tinh suy sụp lõi (loại II, Ib, Ic).`},wd:{n:`Sao lùn trắng nổ`,kid:`Sao lùn trắng nổ`,c:`#c3f04d`,go:`stars:boom:ia`,note:`Siêu tân tinh loại Ia: sao lùn trắng nổ tung hoàn toàn; "nhà máy sắt" lớn nhất vũ trụ.`},nsm:{n:`Sao neutron va nhau`,kid:`Sao neutron đụng nhau`,c:`#ffcf33`,go:`stars:boom:kn`,note:`Kilonova: quá trình r (bắt neutron rất nhanh). Đã xác nhận nhờ GW170817 (2017). Một phần quá trình r có thể đến từ siêu tân tinh hiếm — tỉ lệ còn tranh luận.`,debated:!0},cr:{n:`Tia vũ trụ`,kid:`Tia vũ trụ`,c:`#d58cff`,go:null,note:`Hạt năng lượng cao bay trong Ngân Hà đập vỡ hạt nhân cacbon, oxy thành liti, beri, bo.`},decay:{n:`Do urani, thori phân rã`,kid:`Sinh ra từ urani phân rã`,c:`#9aa6b8`,go:null,note:`Không có đồng vị bền; trên Trái Đất chỉ còn vì urani, thori liên tục phân rã ra.`},human:{n:`Con người tạo ra`,kid:`Người tạo ra`,c:`#6b7688`,go:null,note:`Không còn trong tự nhiên lâu dài (phân rã hết); con người tạo ra trong lò phản ứng, máy gia tốc.`}},af=[[`H`,`Hydro`,`bb`],[`He`,`Heli`,`bb`],[`Li`,`Liti`,`bb cr low`],[`Be`,`Beri`,`cr`],[`B`,`Bo`,`cr`],[`C`,`Cacbon`,`low massive`],[`N`,`Nitơ`,`low massive`],[`O`,`Oxy`,`massive`],[`F`,`Flo`,`low massive`],[`Ne`,`Neon`,`massive`],[`Na`,`Natri`,`massive low`],[`Mg`,`Magie`,`massive`],[`Al`,`Nhôm`,`massive`],[`Si`,`Silic`,`massive wd`],[`P`,`Photpho`,`massive`],[`S`,`Lưu huỳnh`,`massive wd`],[`Cl`,`Clo`,`massive wd`],[`Ar`,`Agon`,`massive wd`],[`K`,`Kali`,`massive wd`],[`Ca`,`Canxi`,`massive wd`],[`Sc`,`Scandi`,`massive`],[`Ti`,`Titan`,`massive wd`],[`V`,`Vanadi`,`wd massive`],[`Cr`,`Crom`,`wd massive`],[`Mn`,`Mangan`,`wd massive`],[`Fe`,`Sắt`,`wd massive`],[`Co`,`Coban`,`massive wd`],[`Ni`,`Niken`,`wd massive`],[`Cu`,`Đồng`,`massive low`],[`Zn`,`Kẽm`,`massive low`],[`Ga`,`Gali`,`massive low`],[`Ge`,`Gecmani`,`massive low`],[`As`,`Asen`,`massive nsm`],[`Se`,`Selen`,`massive nsm`],[`Br`,`Brom`,`massive nsm`],[`Kr`,`Krypton`,`massive low`],[`Rb`,`Rubiđi`,`massive low nsm`],[`Sr`,`Stronti`,`low massive`],[`Y`,`Ytri`,`low massive`],[`Zr`,`Zirconi`,`low massive`],[`Nb`,`Niobi`,`low massive`],[`Mo`,`Molypđen`,`low nsm`],[`Tc`,`Tecneti`,`human`],[`Ru`,`Rutheni`,`nsm low`],[`Rh`,`Rhođi`,`nsm low`],[`Pd`,`Palađi`,`nsm low`],[`Ag`,`Bạc`,`nsm low`],[`Cd`,`Cađimi`,`low nsm`],[`In`,`Indi`,`low nsm`],[`Sn`,`Thiếc`,`low nsm`],[`Sb`,`Antimon`,`nsm low`],[`Te`,`Telu`,`nsm`],[`I`,`Iot`,`nsm`],[`Xe`,`Xenon`,`nsm low`],[`Cs`,`Xesi`,`nsm low`],[`Ba`,`Bari`,`low nsm`],[`La`,`Lantan`,`low nsm`],[`Ce`,`Xeri`,`low nsm`],[`Pr`,`Praseođim`,`low nsm`],[`Nd`,`Neođim`,`low nsm`],[`Pm`,`Prometi`,`human`],[`Sm`,`Samari`,`nsm low`],[`Eu`,`Europi`,`nsm`],[`Gd`,`Gađolini`,`nsm low`],[`Tb`,`Tecbi`,`nsm`],[`Dy`,`Đysprosi`,`nsm`],[`Ho`,`Honmi`,`nsm`],[`Er`,`Ecbi`,`nsm low`],[`Tm`,`Tuli`,`nsm low`],[`Yb`,`Ytecbi`,`nsm low`],[`Lu`,`Luteti`,`nsm low`],[`Hf`,`Hafni`,`low nsm`],[`Ta`,`Tantan`,`low nsm`],[`W`,`Vonfram`,`low nsm`],[`Re`,`Reni`,`nsm low`],[`Os`,`Osmi`,`nsm`],[`Ir`,`Iriđi`,`nsm`],[`Pt`,`Bạch kim`,`nsm`],[`Au`,`Vàng`,`nsm`],[`Hg`,`Thủy ngân`,`low nsm`],[`Tl`,`Tali`,`low nsm`],[`Pb`,`Chì`,`low nsm`],[`Bi`,`Bitmut`,`low nsm`],[`Po`,`Poloni`,`decay`],[`At`,`Astatin`,`decay`],[`Rn`,`Rađon`,`decay`],[`Fr`,`Franxi`,`decay`],[`Ra`,`Rađi`,`decay`],[`Ac`,`Actini`,`decay`],[`Th`,`Thori`,`nsm`],[`Pa`,`Protactini`,`decay`],[`U`,`Urani`,`nsm`]];function of(e){return e===1?[1,1]:e===2?[1,18]:e<=10?[2,e<=4?e-2:e+8]:e<=18?[3,e<=12?e-10:e]:e<=36?[4,e-18]:e<=54?[5,e-36]:e>=57&&e<=71?[9,e-57+3]:e>=89&&e<=103?[10,e-89+3]:e<=56?[6,e-54]:e<=86?[6,e-68]:[7,e-86]}var sf=af.map(([e,t,n],r)=>{let i=r+1,[a,o]=of(i);return{Z:i,sym:e,name:t,src:n.split(` `),row:a,col:o}}),cf=[{sym:`O`,pct:65,kid:`Oxy trong nước và mọi tế bào`,from:`massive`},{sym:`C`,pct:18,kid:`Cacbon làm khung cho mọi chất trong cơ thể`,from:`low`},{sym:`H`,pct:10,kid:`Hydro trong nước: có từ lúc vũ trụ mới ra đời`,from:`bb`},{sym:`N`,pct:3,kid:`Nitơ trong thịt, tóc, móng tay`,from:`low`},{sym:`Ca`,pct:1.5,kid:`Canxi làm xương, răng chắc khỏe`,from:`massive`},{sym:`P`,pct:1,kid:`Photpho trong xương và trong gen`,from:`massive`},{sym:`Fe`,pct:.006,kid:`Sắt trong máu chở oxy đi khắp người`,from:`wd`},{sym:`I`,pct:2e-5,kid:`Iot (trong muối iot) giúp bé lớn lên`,from:`nsm`}],lf=e=>new Intl.NumberFormat(`vi-VN`,{maximumSignificantDigits:2}).format(e),uf=class{constructor({hud:e,speech:t,onGo:n}){this.hud=e,this.speech=t,this.onGo=n,this.view=`table`,this.filter=null,this.modal=new nf({id:`elements`,kicker:`Lò luyện nguyên tố`,title:`Nguyên tố từ đâu tới?`,wide:!0}),this.modal.el.classList.add(`et-ov`)}get kid(){return this.hud.kid}open(e=`table`){this.view=e,this.sel=null,this.render(),this.modal.open()}render(){let e=this.kid,t=this.modal.body;this.modal.setTitle(`Lò luyện nguyên tố`,this.view===`body`?e?`Cơ thể bé từ đâu tới?`:`Cơ thể người từ đâu tới?`:`Nguyên tố từ đâu tới?`),t.innerHTML=`<div class="et-tabs"><button class="chip${this.view===`table`?` on`:``}" data-v="table">Bảng tuần hoàn</button><button class="chip${this.view===`body`?` on`:``}" data-v="body">${e?`Cơ thể bé`:`Cơ thể người`}</button></div>`+(this.view===`body`?this.bodyHtml():this.tableHtml()),t.querySelectorAll(`[data-v]`).forEach(e=>e.onclick=()=>{this.view=e.dataset.v,this.render()}),t.querySelectorAll(`[data-z]`).forEach(e=>e.onclick=()=>this.pick(+e.dataset.z)),t.querySelectorAll(`[data-f]`).forEach(e=>e.onclick=()=>{this.filter=this.filter===e.dataset.f?null:e.dataset.f,this.render()}),t.querySelectorAll(`[data-go]`).forEach(e=>e.onclick=()=>{this.modal.close(),this.onGo&&this.onGo(e.dataset.go)}),this.sel&&this.pick(this.sel,!0)}tableHtml(){let e=this.kid,t=Object.entries(rf).map(([t,n])=>`<button class="et-src${this.filter===t?` on`:``}" data-f="${t}"><i style="background:${n.c}"></i>${e?n.kid:n.n}${n.debated&&!e?` *`:``}</button>`).join(``),n=sf.map(e=>{let t=rf[e.src[0]],n=this.filter&&!e.src.includes(this.filter),r=e.src.slice(1).map(e=>`<i style="background:${rf[e].c}"></i>`).join(``);return`<button class="et-c${n?` dim`:``}${this.sel===e.Z?` on`:``}" data-z="${e.Z}" style="grid-row:${e.row};grid-column:${e.col};--c:${t.c}" title="${tf(e.name)}"><small>${e.Z}</small><b>${e.sym}</b><span class="et-dots">${r}</span></button>`}).join(``);return`<p class="et-lead">${e?`Mỗi ô là một nguyên tố. Màu cho biết nó được "nấu" ở đâu trong vũ trụ. Chạm vào một ô để xem!`:`Màu ô = nguồn gốc chính; chấm nhỏ = nguồn phụ đáng kể. Bấm chú giải để lọc, bấm ô để xem chi tiết và bay tới vụ nổ.`}</p>
      <div class="et-legend">${t}</div>
      <div class="et-grid">${n}<span class="et-mark" style="grid-row:6;grid-column:3">57–71</span><span class="et-mark" style="grid-row:7;grid-column:3">89–92</span></div>
      <div class="et-detail" id="et-detail">${e?`Chạm vào một ô nhé!`:`Chọn một nguyên tố.`}</div>
      <p class="gl-hint">${e?`Lúc vũ trụ mới ra đời chỉ có hydro và heli. Mọi thứ khác đều được các ngôi sao nấu ra!`:`Giản lược theo bảng nguồn gốc nguyên tố của Jennifer A. Johnson (2017, cập nhật 2019; Science 363, 474): chỉ ghi nguồn chính và phụ, không ghi tỉ lệ. * Phần quá trình r gán cho sao neutron va nhau; một phần có thể từ siêu tân tinh hiếm — tỉ lệ còn tranh luận. Nguyên tố 93 trở lên chỉ có trong phòng thí nghiệm.`}</p>`}pick(e,t=!1){let n=sf[e-1];if(!n)return;let r=this.kid;this.sel=e,this.modal.body.querySelectorAll(`.et-c`).forEach(t=>t.classList.toggle(`on`,+t.dataset.z===e));let i=this.modal.body.querySelector(`#et-detail`);if(!i)return;let a=n.src.map((e,t)=>{let n=rf[e];return`<li><i style="background:${n.c}"></i><div><b>${t===0?r?`Chủ yếu từ: `:`Nguồn chính: `:r?`Một phần từ: `:`Nguồn phụ: `}${r?n.kid:n.n}</b>${n.debated&&!r?` <span class="badge warm">Tỉ lệ còn tranh luận</span>`:``}<p>${n.note}</p>${n.go?`<button class="chip" data-go="${n.go}">▶ ${r?`Xem ở đâu`:`Xem trong mô phỏng`}</button>`:``}</div></li>`}).join(``);i.innerHTML=`<div class="et-big" style="--c:${rf[n.src[0]].c}"><small>${n.Z}</small><b>${n.sym}</b></div><div><h3>${n.name}</h3><ul class="et-srcs">${a}</ul></div>`,i.querySelectorAll(`[data-go]`).forEach(e=>e.onclick=()=>{this.modal.close(),this.onGo&&this.onGo(e.dataset.go)}),!t&&r&&this.speech&&this.speech.say(`${n.name}: ${rf[n.src[0]].kid}.`,{flush:!0})}bodyHtml(){let e=this.kid,t=cf.map(t=>{let n=sf.find(e=>e.sym===t.sym),r=rf[t.from],i=Math.max(1.5,Math.sqrt(t.pct/65)*100);return`<li><button class="et-c" data-z="${n.Z}" style="--c:${r.c}"><small>${n.Z}</small><b>${n.sym}</b></button><div><b>${n.name}</b> <span class="et-pct">${t.pct>=.1?lf(t.pct)+` %`:e?`rất ít`:lf(t.pct)+` %`}</span><div class="et-bar"><i style="width:${i}%;background:${r.c}"></i></div><p>${t.kid}. <span style="color:${r.c}">← ${e?r.kid:r.n}</span></p></div></li>`}).join(``);return`<p class="et-lead">${e?`Cơ thể bé được làm từ những nguyên tố đã có từ rất lâu trước khi có Trái Đất. Bé được làm từ bụi sao đấy!`:`Thành phần cơ thể người theo khối lượng (số tròn trong sách sinh lý học) và nơi các nguyên tố đó được tạo ra.`}</p>
      <ul class="et-body">${t}</ul>
      <div class="et-detail" id="et-detail"></div>
      <div class="et-go"><button class="chip" data-go="stars:boom:cc">💥 ${e?`Xem sao to nổ`:`Siêu tân tinh sụp lõi`}</button><button class="chip" data-go="stars:boom:ia">⚪ ${e?`Xem nhà máy sắt`:`Siêu tân tinh loại Ia`}</button><button class="chip" data-go="stars:boom:kn">✨ ${e?`Xem lò đúc vàng`:`Kilonova`}</button><button class="chip" data-go="stars:onion">🧅 ${e?`Củ hành của sao`:`Củ hành nguyên tố`}</button></div>
      <p class="gl-hint">${e?`Thanh màu cho biết mỗi chất chiếm nhiều hay ít (vẽ theo căn bậc hai để chất ít vẫn nhìn thấy).`:`Thanh vẽ theo căn bậc hai tỉ lệ khối lượng. Cacbon và nitơ: phần lớn từ sao nhỏ về già, phần còn lại từ sao nặng (Johnson 2019).`}</p>`}},df=[{id:`mode`,vi:`Chế độ & công cụ`,en:`Modes & tools`},{id:`body`,vi:`Hành tinh & vệ tinh`,en:`Planets & moons`},{id:`star`,vi:`Sao`,en:`Stars`},{id:`cons`,vi:`Chòm sao`,en:`Constellations`},{id:`deep`,vi:`Tinh vân & thiên hà`,en:`Nebulae & galaxies`},{id:`exo`,vi:`Ngoại hành tinh`,en:`Exoplanets`},{id:`phen`,vi:`Hiện tượng`,en:`Phenomena`},{id:`geo`,vi:`Nước & địa danh`,en:`Countries & places`},{id:`ask`,vi:`Câu hỏi "Vì sao?"`,en:`Why? questions`},{id:`demo`,vi:`Thí nghiệm`,en:`Experiments`}];function ff(e){return String(e??``).toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g,``).replace(/đ/g,`d`).replace(/[^a-z0-9\s*+]/g,` `).replace(/\s+/g,` `).trim()}var pf=[],mf=[],hf=!1;function gf(e){return e._vi=ff(e.vi),e._en=ff(e.en||``),e._kid=ff(e.kid||``),e._keys=ff(e.keys||``),e._all=`${e._vi} ${e._en} ${e._kid} ${e._keys}`,e}var _f={add(...e){for(let t of e.flat())t&&t.vi&&t.go&&pf.push(gf({rank:5,...t}))},provide(e){mf.push(e),hf=!1},build(){if(!hf){hf=!0;for(let e of mf.splice(0))try{this.add(e()||[])}catch(e){console.warn(`Registry: nguồn mục lỗi`,e)}}},all(){return this.build(),pf},byGroup(e){return this.all().filter(t=>t.group===e)},search(e,t=60){this.build();let n=ff(e);if(!n)return[];let r=n.split(` `),i=[];for(let e of pf){let t=0,a=!0;for(let n of r){let r=vf(e._vi,n)||vf(e._en,n)||vf(e._kid,n),i=!r&&vf(e._keys,n);if(!r&&!i){a=!1;break}t+=r||i*.5}a&&(e._vi===n||e._en===n?t+=12:e._vi.startsWith(n)||e._en.startsWith(n)?t+=6:e._all.includes(n)&&(t+=2),t-=e.rank*.35+e._vi.length*.01,i.push({it:e,score:t}))}return i.sort((e,t)=>t.score-e.score),i.slice(0,t).map(e=>e.it)}};function vf(e,t){if(!e)return 0;let n=e.indexOf(t);if(n<0)return 0;let r=n===0||e[n-1]===` `,i=n+t.length===e.length||e[n+t.length]===` `;return r&&i?2:r?1.5:+(t.length>=3)}var yf=[[`Io`,`jupiter`],[`Europa`,`jupiter`],[`Ganymede`,`jupiter`],[`Callisto`,`jupiter`],[`Titan`,`saturn`],[`Enceladus`,`saturn`],[`Phobos`,`mars`],[`Deimos`,`mars`],[`Triton`,`neptune`],[`Charon`,`pluto`]];function bf({universe:e,hud:t,explore:n,ask:r,demos:i,skyUI:a,go:o}){_f.provide(()=>{let e=t.kid;t.kid=!1;let r=n.modes();t.kid=!0;let i=n.modes();return t.kid=e,r.map((e,t)=>({id:`mode:`+e.id,group:`mode`,vi:e.title,kid:i[t].title,keys:e.text,hint:e.text.length>90?e.text.slice(0,88)+`…`:e.text,go:e.go,rank:2,color:`#a28bff`}))}),_f.provide(()=>{let t=[];t.push({id:`sun`,group:`body`,vi:Wt.name,en:`Sun`,hint:Wt.type,color:Wt.color,go:(t=>()=>e.realm===`solar`?e.select(t):e.switchRealm(`solar`,t,null,null,!0))(`sun`),rank:1,keys:`ngoi sao thai duong`}),t.push({id:`moon`,group:`body`,vi:Gt.name,en:`Moon`,hint:Gt.type,color:Gt.color,go:()=>e.select(`moon`),rank:1,keys:`trang chi hang nguyet`});for(let n of Kt)t.push({id:n.id,group:`body`,vi:n.name,en:ln(n.name),hint:n.type,color:n.color,go:()=>e.select(n.id),rank:1,keys:n.dwarf?`hanh tinh lun pluto`:`hanh tinh planet`});for(let[n,r]of yf)t.push({id:`moonlet:`+n,group:`body`,vi:n,hint:`Vệ tinh của ${Kt.find(e=>e.id===r).name}`,color:`#c9ccd6`,go:()=>e.select(r),keys:`ve tinh mat trang moon`});for(let[e,r]of n.places())t.some(t=>t.vi===e)||t.push({id:`place:`+e,group:e.includes(`Thiên hà`)||e.includes(`Cụm`)||e.includes(`Siêu đám`)||e.includes(`Magellan`)||e.includes(`vũ trụ`)||e.includes(`Hố đen`)?`deep`:`body`,vi:e,en:ln(e),go:r,rank:3,color:`#9cc4ff`});return t}),_f.provide(()=>{let n=cn.map(n=>({id:`near:`+n.id,group:`star`,vi:n.name,en:ln(n.name),hint:`Cách ${String(n.dist).replace(`.`,`,`)} năm ánh sáng · lớp ${n.spec} · bay tới`,color:t.starCss(n.temp),go:()=>e.select(n.id),rank:3,keys:n.note}));return Ju.named.forEach(([,,e],t)=>{let r=e.split(` (`)[0];n.push({id:`sky:s:`+t,group:`star`,vi:e,en:r===e?``:r,hint:`Sao sáng trên bầu trời · ngắm từ mặt đất`,color:`#cfd8ff`,go:()=>o(`sky:s:`+t),rank:4})}),n}),_f.provide(()=>Ju.cons.map(e=>({id:`cons:`+e.id,group:`cons`,vi:e.vn,en:e.la,kid:e.kid,keys:e.id,hint:`Chòm sao ${e.la} (${e.id})${e.kid?` · `+e.kid:``}`,color:`#8fb0ff`,go:()=>o(`sky:c:`+e.id),rank:e.rank||3}))),_f.provide(()=>qu.map(e=>({id:`dso:`+e.id,group:`deep`,vi:e.name,en:ln(e.name),hint:`${e.kind} · xem qua kính thiên văn`,color:`#ffc6e0`,go:()=>o(`scope:`+e.id),rank:3,keys:e.id}))),Tu(e=>_f.add(e.map(e=>({id:`q:`+e.id,group:`ask`,vi:e.q,keys:e.keys,color:`#6fe0a8`,go:()=>r.open(e.id),rank:6})))),_f.provide(()=>Object.entries(i.defs).map(([e,t])=>({id:`demo:`+e,group:`demo`,vi:t.title,color:`#ffb547`,go:()=>i.run(e),rank:6})))}var xf=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Sf=[`Sao Mộc`,`Orion`,`Thiên đỉnh`,`Nhật thực`,`Việt Nam`,`Hoàng Sa`,`TRAPPIST-1`,`Hố đen`],Cf=class{constructor({hud:e,run:t}){this.hud=e,this.run=t,this.group=``,this.cur=0,this.res=[];let n=document.createElement(`div`);n.className=`search-ov`,n.hidden=!0,n.innerHTML=`<div class="search-card glass" role="dialog" aria-modal="true" aria-label="Tìm kiếm">
      <form class="search-form" autocomplete="off">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
        <input id="search-input" type="search" enterkeyhint="search" spellcheck="false" aria-label="Tìm hành tinh, sao, chòm sao, hiện tượng, nước">
        <button type="button" class="chip ghost" id="search-lang" title="Đổi cách hiện tên: Việt · Anh / Tiếng Việt / English"></button>
        <button type="button" class="icon-btn" id="search-close" aria-label="Đóng"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </form>
      <div class="search-groups" id="search-groups"></div>
      <div class="search-res" id="search-res" role="listbox"></div>
    </div>`,document.body.appendChild(n),this.el=n,this.input=n.querySelector(`#search-input`),this.box=n.querySelector(`#search-res`),n.addEventListener(`pointerdown`,e=>e.target===n&&this.close()),n.querySelector(`#search-close`).onclick=()=>this.close(),n.querySelector(`form`).onsubmit=e=>{e.preventDefault(),this.choose(this.cur)},n.querySelector(`#search-lang`).onclick=()=>{un.next(),this.syncLang(),this.render()},this.input.addEventListener(`input`,()=>this.render()),this.input.addEventListener(`keydown`,e=>{e.key===`ArrowDown`||e.key===`ArrowUp`?(e.preventDefault(),this.move(e.key===`ArrowDown`?1:-1)):e.key===`Escape`&&this.close()}),window.addEventListener(`keydown`,e=>{(e.key===`k`||e.key===`K`)&&(e.ctrlKey||e.metaKey)?(e.preventDefault(),this.toggle()):e.key===`/`&&!(e.target instanceof Element&&e.target.closest(`input, textarea, select`))&&(e.preventDefault(),this.open())})}syncLang(){this.el.querySelector(`#search-lang`).textContent=fn[un.current||un.get()]}open(e=``){this.input.placeholder=this.hud.kid?`Bé muốn tìm gì? Ví dụ: sao mộc, nhật thực…`:`Tìm hành tinh, sao, chòm sao, hiện tượng, nước… (gõ không dấu cũng được)`,this.el.hidden=!1,this.input.value=e,this.syncLang(),this.render(),this.input.focus(),this.input.select()}close(){this.el.hidden=!0,this.input.blur()}toggle(){this.el.hidden?this.open():this.close()}get isOpen(){return!this.el.hidden}render(){let e=this.input.value,t=e=>un.current===`en`?e.en:e.vi,n;n=ff(e)?_f.search(e,200):this.group?_f.byGroup(this.group).slice().sort((e,t)=>e.rank-t.rank||e.vi.localeCompare(t.vi,`vi`)):[];let r=new Map;for(let e of n)r.set(e.group,(r.get(e.group)||0)+1);this.group&&ff(e)&&(n=n.filter(e=>e.group===this.group));let i=df.filter(t=>!ff(e)||r.has(t.id)||t.id===this.group);if(this.el.querySelector(`#search-groups`).innerHTML=`<button class="chip${this.group?``:` on`}" data-g="">Tất cả</button>`+i.map(e=>`<button class="chip${e.id===this.group?` on`:``}" data-g="${e.id}">${xf(t(e))}${r.has(e.id)?` <small>${r.get(e.id)}</small>`:``}</button>`).join(``),this.el.querySelectorAll(`#search-groups button`).forEach(e=>e.onclick=()=>{this.group=e.dataset.g,this.render(),this.input.focus()}),this.res=n.slice(0,80),this.cur=0,!this.res.length){this.box.innerHTML=ff(e)?`<p class="search-empty">Chưa tìm thấy “${xf(e)}”. Thử tên khác hoặc gõ tiếng Anh xem sao.</p>`:`<p class="search-empty">${this.hud.kid?`Bé thử bấm một gợi ý nhé:`:`Gợi ý:`}</p><div class="search-sug">${Sf.map(e=>`<button class="chip">${e}</button>`).join(``)}</div>`,this.box.querySelectorAll(`.search-sug button`).forEach(e=>e.onclick=()=>{this.input.value=e.textContent,this.render(),this.input.focus()});return}let a=Object.fromEntries(df.map(e=>[e.id,e]));this.box.innerHTML=this.res.map((e,n)=>`<button class="search-item${n===0?` cur`:``}" role="option" data-i="${n}"><span class="si-dot" style="--c:${e.color||`#7cc8ff`}"></span><span class="si-name">${dn(xf(this.hud.kid&&e.kid?e.kid:e.vi),xf(e.en||``))}${e.hint?`<small>${xf(e.hint)}</small>`:``}</span><span class="si-group">${xf(t(a[e.group]||{vi:``,en:``}))}</span></button>`).join(``),this.box.querySelectorAll(`.search-item`).forEach(e=>e.onclick=()=>this.choose(+e.dataset.i)),this.box.scrollTop=0}move(e){let t=this.res.length;t&&(this.cur=(this.cur+e+t)%t,this.box.querySelectorAll(`.search-item`).forEach((e,t)=>{e.classList.toggle(`cur`,t===this.cur),t===this.cur&&e.scrollIntoView({block:`nearest`})}))}choose(e){let t=this.res[e];t&&(this.close(),this.run(()=>t.go()))}},wf={COUNTRIES:[],GEO_FEATURES:[],CITIES:[],ready:!1},Tf=[],Ef=null;function Df(){return Ef||(Ef=Promise.all([pn(()=>import(`./countries-BRoqerX0.js`),[],import.meta.url),pn(()=>import(`./features-B9K-vQ8H.js`),[],import.meta.url)]).then(([e,t])=>(wf.COUNTRIES=e.COUNTRIES,wf.GEO_FEATURES=t.GEO_FEATURES,wf.CITIES=t.CITIES,wf.ready=!0,Tf.splice(0).forEach(e=>e(wf)),wf),e=>{throw Ef=null,e}))}function Of(e){wf.ready?e(wf):Tf.push(e)}var kf=[{id:`hoang-sa`,vi:`Quần đảo Hoàng Sa (Việt Nam)`,en:`Hoang Sa (Paracel) Islands, Vietnam`,short:`Quần đảo Hoàng Sa`,lat:16.5,lon:112,admin:`Đặc khu Hoàng Sa, thành phố Đà Nẵng`,kid:`Quần đảo Hoàng Sa là của Việt Nam, nằm giữa Biển Đông, cách Đà Nẵng khoảng 350 km. Đảo được tạo nên từ san hô qua hàng triệu năm.`,adult:`Quần đảo san hô của Việt Nam ở Biển Đông, gồm hai nhóm An Vĩnh (phía đông) và Lưỡi Liềm (phía tây), với hơn 30 đảo, bãi đá, cồn san hô; thuộc đặc khu Hoàng Sa, thành phố Đà Nẵng.`,islands:[[`Đảo Phú Lâm`,16.83,112.33],[`Đảo Hoàng Sa`,16.53,111.6],[`Đảo Tri Tôn`,15.78,111.2],[`Đảo Linh Côn`,16.67,112.73],[`Đảo Quang Hòa`,16.45,111.71],[`Đá Bắc`,17.1,111.5],[`Đá Bông Bay`,16.03,112.52]]},{id:`truong-sa`,vi:`Quần đảo Trường Sa (Việt Nam)`,en:`Truong Sa (Spratly) Islands, Vietnam`,short:`Quần đảo Trường Sa`,lat:10,lon:114,admin:`Đặc khu Trường Sa, tỉnh Khánh Hòa`,kid:`Quần đảo Trường Sa là của Việt Nam, gồm rất nhiều đảo nhỏ, bãi đá và rạn san hô giữa Biển Đông. Các chú bộ đội ngày đêm canh giữ biển đảo ở đây.`,adult:`Quần đảo san hô của Việt Nam ở phía nam Biển Đông với hơn 100 đảo, đá, bãi cạn trải trên vùng biển rộng; thuộc đặc khu Trường Sa, tỉnh Khánh Hòa. Đảo Trường Sa (Trường Sa Lớn) là trung tâm hành chính.`,islands:[[`Đảo Trường Sa`,8.645,111.92],[`Đảo Song Tử Tây`,11.43,114.33],[`Đảo Nam Yết`,10.18,114.37],[`Đảo Sinh Tồn`,9.88,114.33],[`Đảo Sơn Ca`,10.38,114.48],[`Đảo An Bang`,7.89,112.92],[`Đảo Ba Bình`,10.38,114.37],[`Đảo Thị Tứ`,11.05,114.28],[`Đá Tây`,8.85,112.22],[`Đảo Trường Sa Đông`,8.93,112.35],[`Đảo Phan Vinh`,8.97,113.7],[`Đá Tốc Tan`,8.82,113.98],[`Đá Chữ Thập`,9.55,112.89],[`Đá Vành Khăn`,9.9,115.53],[`Đảo Song Tử Đông`,11.46,114.35],[`Đảo Sinh Tồn Đông`,9.9,114.56],[`Đá Lát`,8.67,111.67]]}],Af=[[`Hà Nội`,21.03,105.85,1],[`Hải Phòng`,20.86,106.68,1],[`Huế`,16.46,107.59,1],[`Đà Nẵng`,16.05,108.2,1],[`TP. Hồ Chí Minh`,10.78,106.7,1],[`Cần Thơ`,10.03,105.78,1],[`Tuyên Quang`,21.82,105.21],[`Cao Bằng`,22.67,106.26],[`Lai Châu`,22.4,103.46],[`Lào Cai`,21.72,104.9],[`Thái Nguyên`,21.59,105.84],[`Điện Biên`,21.39,103.02],[`Lạng Sơn`,21.85,106.76],[`Sơn La`,21.33,103.91],[`Phú Thọ`,21.32,105.4],[`Bắc Ninh`,21.28,106.2],[`Quảng Ninh`,20.95,107.08],[`Hưng Yên`,20.65,106.05],[`Ninh Bình`,20.25,105.97],[`Thanh Hóa`,19.81,105.78],[`Nghệ An`,18.67,105.69],[`Hà Tĩnh`,18.34,105.9],[`Quảng Trị`,17.47,106.62],[`Quảng Ngãi`,15.12,108.8],[`Gia Lai`,13.77,109.22],[`Đắk Lắk`,12.67,108.04],[`Khánh Hòa`,12.24,109.19],[`Lâm Đồng`,11.94,108.44],[`Đồng Nai`,10.95,106.82],[`Tây Ninh`,10.54,106.41],[`Vĩnh Long`,10.25,105.97],[`Đồng Tháp`,10.36,106.36],[`An Giang`,10.01,105.08],[`Cà Mau`,9.18,105.15]].map(([e,t,n,r])=>({vi:e,lat:t,lon:n,city:!!r})),jf=[{vi:`Cột cờ Lũng Cú (cực Bắc)`,en:`Lung Cu`,lat:23.36,lon:105.32,kind:`point`},{vi:`Mũi Cà Mau (Đất Mũi)`,en:`Cape Ca Mau`,lat:8.6,lon:104.72,kind:`point`},{vi:`A Pa Chải (cực Tây)`,en:`A Pa Chai`,lat:22.4,lon:102.14,kind:`point`},{vi:`Mũi Đôi (cực Đông đất liền)`,en:`Mui Doi`,lat:12.65,lon:109.46,kind:`point`},{vi:`Đỉnh Fansipan`,en:`Fansipan`,lat:22.3,lon:103.78,kind:`mountain`},{vi:`Vịnh Hạ Long`,en:`Ha Long Bay`,lat:20.9,lon:107.2,kind:`sea`},{vi:`Vịnh Bắc Bộ`,en:`Gulf of Tonkin`,lat:19.8,lon:107.6,kind:`sea`},{vi:`Phá Tam Giang`,en:`Tam Giang Lagoon`,lat:16.58,lon:107.52,kind:`sea`},{vi:`Đồng bằng sông Hồng`,en:`Red River Delta`,lat:20.6,lon:106.2,kind:`land`},{vi:`Đồng bằng sông Cửu Long`,en:`Mekong Delta`,lat:9.9,lon:105.6,kind:`land`},{vi:`Tây Nguyên`,en:`Central Highlands`,lat:13.2,lon:108,kind:`mountain`},{vi:`Đảo Phú Quốc`,en:`Phu Quoc`,lat:10.23,lon:103.96,kind:`island`},{vi:`Côn Đảo`,en:`Con Dao`,lat:8.68,lon:106.6,kind:`island`},{vi:`Đảo Lý Sơn`,en:`Ly Son`,lat:15.38,lon:109.12,kind:`island`},{vi:`Đảo Cồn Cỏ`,en:`Con Co`,lat:17.16,lon:107.34,kind:`island`},{vi:`Đảo Bạch Long Vĩ`,en:`Bach Long Vi`,lat:20.13,lon:107.73,kind:`island`},{vi:`Đảo Phú Quý`,en:`Phu Quy`,lat:10.53,lon:108.94,kind:`island`},{vi:`Quần đảo Thổ Chu`,en:`Tho Chu`,lat:9.3,lon:103.48,kind:`island`},{vi:`Đảo Cát Bà`,en:`Cat Ba`,lat:20.78,lon:107,kind:`island`}],Mf=Math.PI/180;function Nf(e){let t=window.__EMBED&&window.__EMBED[e];if(t){let e=t.slice(t.indexOf(`,`)+1),n=atob(e),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return Promise.resolve(r.buffer)}return fetch(Ut(e)).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.arrayBuffer()})}var Pf=new V(`#ffffff`),Ff=[`#e8b96a`,`#8fc98a`,`#e59a8c`,`#b9a3e3`,`#f0d27a`,`#7fc6c2`,`#e3a6c8`,`#a8c66c`,`#d9a37a`];function If(e,t,n=1,r=new L){let i=(t+180)/360*Math.PI*2,a=e*Mf;return r.set(-Math.cos(i)*Math.cos(a)*n,Math.sin(a)*n,Math.sin(i)*Math.cos(a)*n)}function Lf(e){return{lat:e.y*180-90,lon:e.x*360-180}}var Rf=class{constructor({universe:e,hud:t}){this.u=e,this.hud=t,this.earth=e.solar.earth,this.style=`sat`,this.pol=0,this.night=0,this.labelsOn=!0,this.allNames=!1;try{this.allNames=localStorage.getItem(`dtv-allnames`)===`1`}catch{}this.selected=null,this.listeners={country:[],click:[],style:[]},this.ready=!1,this.loading=null;let n=this.earth.surface.material.uniforms,r=new a(new Uint8Array([0,0,0,255]),1,1);r.needsUpdate=!0,n.idMap.value=r,n.palMap.value=this.makePalette(),this.U=n,this.byIndex=new Map,Of(()=>this.onGeoData()),Df().catch(e=>console.warn(`Chưa tải được dữ liệu các nước`,e));let i=[];for(let e of kf)for(let[,t,n]of e.islands)i.push(...If(t,n,1.0022).toArray());let o=new q;o.setAttribute(`position`,new C(i,3)),this.islandMat=new it({color:`#ffd76a`,size:3.2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1}),this.islands=new fe(o,this.islandMat),this.islands.renderOrder=5,this.earth.spin.add(this.islands),this.pin=new K(new F(.008,12,8),new Xe({color:new V(3.2,2.2,.5)})),this.pin.visible=!1,this.earth.spin.add(this.pin),this.pinItem=null,this.buildLabelItems(),this.layer=document.createElement(`div`),this.layer.id=`geo-labels`,document.getElementById(`labels`).appendChild(this.layer),this.frame=0,this.v1=new L,this.v2=new L,this.v3=new L,this.camKey=``,this.earth.pin.remove(this.earth.pinLabel),this.earth.pinLabel.element.remove(),this.lastYaw=this.earth.spin.rotation.y,this.qFollow=new ut,e.on(`surface`,e=>this.onSurface(e)),e.on(`select`,()=>this.selectCountry(null,{silent:!0}));let s=e.engine.renderer.domElement,c=0;s.addEventListener(`pointermove`,e=>{if(this.style!==`pol`||!this.ready||e.pointerType===`touch`||!this.active())return;let t=performance.now();if(t-c<60)return;c=t;let n=this.countryAtScreen(e.clientX,e.clientY),r=n?n.i:-1;r!==this.U.uHover.value&&(this.U.uHover.value=r,this.camKey=``)})}onGeoData(){this.byIndex=new Map(wf.COUNTRIES.map(e=>[e.i,e])),this.U.palMap.value=this.makePalette();for(let e of this.items||[])e.el&&e.el.remove();this.buildLabelItems(),this.camKey=``}on(e,t){this.listeners[e].push(t)}emit(e,...t){this.listeners[e].forEach(e=>e(...t))}makePalette(){let e=new Uint8Array(1024),t=new V;for(let n of wf.COUNTRIES)t.set(Ff[(n.col-1)%Ff.length]).lerp(Pf,.12).convertSRGBToLinear(),n.a3===`ATA`&&t.setRGB(.78,.84,.9),e.set([t.r*255,t.g*255,t.b*255,255],n.i*4);let n=new a(e,256,1);return n.magFilter=n.minFilter=ve,n.needsUpdate=!0,n}load(){if(this.loading)return this.loading;let e=new Promise((e,t)=>{new D().load(Ut(`countries_id.webp`),t=>{t.magFilter=t.minFilter=ve,t.generateMipmaps=!1,t.colorSpace=``,t.wrapS=Ie,this.U.idMap.value=t,this.U.uIdSize.value.set(t.image.width,t.image.height);let n=document.createElement(`canvas`);n.width=t.image.width,n.height=t.image.height;let r=n.getContext(`2d`,{willReadFrequently:!0});r.drawImage(t.image,0,0);let i=r.getImageData(0,0,n.width,n.height).data,a=new Uint8Array(n.width*n.height);for(let e=0;e<a.length;e++)a[e]=i[e*4];this.ids=a,this.idW=n.width,this.idH=n.height,e()},void 0,t)}),t=Nf(`borders.bin`).then(e=>this.buildBorders(e)).catch(e=>console.warn(`Không tải được đường biên — vẫn hiện bản đồ màu`,e));return this.loading=Promise.all([e,t,Df()]).then(()=>{this.ready=!0}).catch(e=>{throw console.warn(`Không tải được bản đồ các nước`,e),this.loading=null,e}),this.loading}buildBorders(e){let t=new DataView(e),n=t.getUint32(0,!0),r=4+n*2;r%4&&(r+=2);let i=new Uint16Array(n),a=0;for(let e=0;e<n;e++)a+=Math.max(0,(i[e]=t.getUint16(4+e*2,!0))-1);let o=new Float32Array(a*6),s=0,c=new L,l=new L,u=(e,n)=>If(t.getUint16(e+2,!0)/65535*180-90,t.getUint16(e,!0)/65535*360-180,1.0012,n);for(let e=0;e<n;e++){u(r,c);for(let t=1;t<i[e];t++)u(r+t*4,l),o[s++]=c.x,o[s++]=c.y,o[s++]=c.z,o[s++]=l.x,o[s++]=l.y,o[s++]=l.z,c.copy(l);r+=i[e]*4}let d=new q;d.setAttribute(`position`,new Be(o,3)),this.borderMat=new m({color:`#10203a`,transparent:!0,opacity:0,depthWrite:!1}),this.borders=new f(d,this.borderMat),this.borders.renderOrder=4,this.borders.visible=!1,this.earth.spin.add(this.borders)}setAllNames(e){this.allNames=!!e,this.camKey=``;try{localStorage.setItem(`dtv-allnames`,e?`1`:`0`)}catch{}}setStyle(e){e!==this.style&&(this.style=e,e===`pol`?this.load().catch(()=>{this.hud.toast(`Chưa tải được bản đồ các nước — kiểm tra mạng rồi thử lại`,3600),this.setStyle(`sat`)}):this.U.uHover.value=-1,this.emit(`style`,e))}active(){let e=this.u;return!e.mode&&e.realm===`solar`&&!this.earth.tideMode&&this.camDist<14}countryAtUV(e){if(!this.ids)return null;let t=Math.min(this.idW-1,Math.max(0,Math.floor(e.x*this.idW))),n=Math.min(this.idH-1,Math.max(0,Math.floor((1-e.y)*this.idH))),r=this.ids[n*this.idW+t];if(!r)for(let e=1;e<=2&&!r;e++)for(let i=-e;i<=e&&!r;i++)for(let a=-e;a<=e&&!r;a++){let e=n+i,o=(t+a+this.idW)%this.idW;e>=0&&e<this.idH&&(r=this.ids[e*this.idW+o])}return r?this.byIndex.get(r):null}countryAtScreen(e,t){let n=this.rc||(this.rc=new Ve);n.setFromCamera(new h(e/window.innerWidth*2-1,-(t/window.innerHeight)*2+1),this.u.engine.camera);let r=n.intersectObject(this.earth.surface,!1)[0];return r&&r.uv?this.countryAtUV(r.uv):null}onSurface(e){if(!e.uv)return;let t=Lf(e.uv),n=this.style===`pol`?this.countryAtUV(e.uv):null;this.emit(`click`,{...t,country:n}),this.style===`pol`&&this.ready&&this.selectCountry(n?n.a3:null)}selectCountry(e,{silent:t=!1,fly:n=!1}={}){let r=e?wf.COUNTRIES.find(t=>t.a3===e):null;r!==this.selected&&(this.selected=r,this.U.uSel.value=r?r.i:-1,this.camKey=``,r&&n&&this.goTo(r.lat,r.lon,{dist:this.distFor(r)}),(!t||r)&&this.emit(`country`,r))}distFor(t){let n=Math.sqrt(Math.max(t.area,2e3))/6371;return e.clamp(1.12+n*2.4,1.16,3.2)}worldDir(e,t,n=new L){return this.earth.spin.updateWorldMatrix(!0,!1),If(e,t,1,n).transformDirection(this.earth.spin.matrixWorld)}goTo(e,t,{dist:n=2.1,duration:r}={}){let i=this.u,a=()=>{let a=this.worldDir(e,t);i.engine.controls.minDistance=0,i.engine.controls.maxDistance=1/0,i.selected=`earth`,i.rig.flyTo(this.earth.root,n,{dir:a,duration:r,onArrive:()=>i.applyLimits()}),i.rig.fly.ground=!0};if(i.mode&&i.exitMode(),this.earth.tideMode=!1,i.realm!==`solar`){let r=i.switchRealm(`solar`,`earth`,n,this.worldDir(e,t),!0);r&&r.then&&r.then(a)}else i.selected!==`earth`&&i.emit(`select`,`earth`,`solar`),a()}setPin(e,t,n){If(e,t,1.002,this.pin.position),this.pin.visible=!0,this.pinItem&&this.pinItem.el&&this.pinItem.el.remove(),this.pinItem={vi:n,en:``,lat:e,lon:t,cls:`pinned`,maxD:99,minD:0,prio:500,p:If(e,t,1.004)},this.camKey=``}clearPin(){this.pin.visible=!1,this.pinItem&&this.pinItem.el&&this.pinItem.el.remove(),this.pinItem=null,this.camKey=``}buildLabelItems(){let e=[],t=t=>e.push({minD:0,en:``,...t,p:If(t.lat,t.lon,1.003)}),n=new Set;for(let e of wf.GEO_FEATURES){let r=e.vi+Math.round(e.lat/30)+Math.round(e.lon/40);n.has(r)||(n.add(r),e.kind===`continent`?t({...e,cls:`continent`,maxD:14,minD:2.3,prio:100}):e.kind===`ocean`?t({...e,cls:`ocean`,maxD:14,minD:1.5,prio:96}):e.kind===`sea`?t({...e,cls:`sea`,maxD:e.rank<=1?4.6:2.8,prio:(e.vi===`Biển Đông`?88:62)-e.rank*5}):t({...e,cls:e.kind===`island`?`island`:`relief`,maxD:e.rank<=1?3.6:2.3,prio:44-e.rank*6}))}for(let e of wf.COUNTRIES){let n=e.rank,r=n<=2?8:n<=3?5:n<=4?3.5:n<=5?2.5:n<=6?1.9:1.55;t({vi:e.vi,en:e.en,lat:e.lat,lon:e.lon,cls:e.a3===`VNM`?`country vn`:`country`,maxD:e.a3===`VNM`?12:r,prio:(e.a3===`VNM`?99:90)-n*7,country:e})}for(let e of kf){t({vi:e.vi,en:e.en,lat:e.lat,lon:e.lon,cls:`vn-sea`,maxD:7,prio:97,vn:e});for(let[n,r,i]of e.islands)t({vi:n,lat:r,lon:i,cls:`island`,maxD:1.42,prio:52})}for(let e of wf.CITIES)e.a3!==`VNM`&&t({vi:e.vi,en:e.en,lat:e.lat,lon:e.lon,city:!0,a3:e.a3,cls:e.cap?`city cap`:`city`,maxD:e.rank<=1?2.7:e.rank<=3?2:1.55,prio:(e.cap?50:42)-e.rank*2});for(let e of Af)t({vi:e.vi,lat:e.lat,lon:e.lon,cls:e.vi===`Hà Nội`?`city cap`:`city`,maxD:e.city?2.6:1.5,prio:e.vi===`Hà Nội`?75:e.city?66:54});for(let e of jf)t({vi:e.vi,en:e.en,lat:e.lat,lon:e.lon,cls:e.kind===`sea`?`sea`:e.kind===`island`?`island`:`relief`,maxD:1.45,prio:48});e.sort((e,t)=>t.prio-e.prio),this.items=e}makeEl(e){let t=document.createElement(e.country||e.vn?`button`:`div`);return t.className=`geo ${e.cls}`,t.innerHTML=`<span>${e.vi}</span>${e.en&&e.en!==e.vi?`<em class="en">${e.en}</em>`:``}`,e.country?(t.type=`button`,t.addEventListener(`pointerdown`,e=>e.stopPropagation()),t.onclick=t=>{t.stopPropagation(),this.style!==`pol`&&this.setStyle(`pol`),this.load().then(()=>this.selectCountry(e.country.a3,{fly:!0}))}):e.vn&&(t.type=`button`,t.addEventListener(`pointerdown`,e=>e.stopPropagation()),t.onclick=t=>{t.stopPropagation(),this.goTo(e.lat,e.lon,{dist:1.3}),this.emit(`country`,{special:e.vn})}),this.layer.appendChild(t),e.el=t,e.w=0,t}updateLabels(e){let t=this.labelsOn&&this.active();if(this.layer.style.display=t?``:`none`,!t)return;let n=this.earth.spin.matrixWorld.elements,r=e.quaternion,i=`${e.position.x.toFixed(4)},${e.position.y.toFixed(4)},${e.position.z.toFixed(4)},${r.x.toFixed(4)},${r.y.toFixed(4)},${r.z.toFixed(4)},${r.w.toFixed(4)},${n[0].toFixed(4)},${n[8].toFixed(4)},${n[12].toFixed(3)},${this.style},${document.body.className.length}`;if(i===this.camKey)return;this.camKey=i,e.updateMatrixWorld();let a=this.camDist,o=window.innerWidth,s=window.innerHeight,c=this.hud.kid,l=!document.body.classList.contains(`lang-vi`),u=c?26:o<760?34:70,d=[],f=this.v3.setFromMatrixPosition(this.earth.root.matrixWorld),p=0,m=this.pinItem?[this.pinItem,...this.items]:this.items,h=this.earth.spin.matrixWorld;for(let t of m){let n=a<t.maxD&&a>t.minD&&p<u;if(n&&this.style===`sat`&&t.cls.startsWith(`city`)&&a>2&&t.prio<60&&(n=!1),n&&t.country&&!this.allNames&&t.country.a3!==`VNM`){let e=this.selected&&this.selected.a3===t.country.a3,r=this.U.uHover.value===t.country.i;!e&&!r&&(n=!1)}n&&!this.allNames&&t.city&&t.a3!==`VNM`&&!(this.selected&&this.selected.a3===t.a3)&&(n=!1);let r=0,i=0;if(n){let a=this.v1.copy(t.p).applyMatrix4(h),c=a.x-f.x,l=a.y-f.y,u=a.z-f.z,d=e.position.x-a.x,p=e.position.y-a.y,m=e.position.z-a.z;(c*d+l*p+u*m)/(Math.hypot(c,l,u)*Math.hypot(d,p,m))>.16?(a.project(e),r=(a.x*.5+.5)*o,i=(-a.y*.5+.5)*s,(a.z>1||r<-40||r>o+40||i<60||i>s-40)&&(n=!1)):n=!1}if(n){t.el||this.makeEl(t),t.w&&t.kidW===c&&t.enW===l||(t.el.style.display=``,t.w=t.el.offsetWidth||60,t.h=t.el.offsetHeight||16,t.kidW=c,t.enW=l);let e=r-t.w/2-4,a=r+t.w/2+4,o=i-t.h/2-2,s=i+t.h/2+2;for(let t of d)if(e<t[2]&&a>t[0]&&o<t[3]&&s>t[1]){n=!1;break}n&&(d.push([e,o,a,s]),t.el.style.display=``,t.el.style.transform=`translate(${Math.round(r-t.w/2)}px,${Math.round(i-t.h/2)}px)`,p++)}!n&&t.el&&t.el.style.display!==`none`&&(t.el.style.display=`none`)}}followGround(e,t,n){let r=this.earth.spin.rotation.y,i=r-this.lastYaw;this.lastYaw=r,i-=Math.round(i/(Math.PI*2))*Math.PI*2;let a=this.u.rig,o=this.style===`pol`||this.selected||this.pinItem||this.camDist<2.7||a.fly&&a.fly.ground;if(!i||!o||!this.active()||this.u.selected!==`earth`||!this.u.engine.controls.enabled||Math.abs(i)>Math.max(e,.016)*1.1)return;let s=this.v1.set(0,1,0).transformDirection(this.earth.spin.matrixWorld),c=this.qFollow.setFromAxisAngle(s,i);a.fly?(a.fly.endDir.applyQuaternion(c).normalize(),a.fly.rot.setFromUnitVectors(a.fly.startDir,a.fly.endDir)):(t.position.sub(n).applyQuaternion(c).add(n),t.quaternion.premultiply(c))}update(t,n){let r=this.v3.setFromMatrixPosition(this.earth.root.matrixWorld);this.camDist=n.position.distanceTo(r),this.followGround(t,n,r),this.camDist=n.position.distanceTo(r);let i=this.style===`pol`&&this.ready?1:0,a=+(this.style===`night`),o=Math.min(1,t*3.2);this.pol+=(i-this.pol)*o,this.night+=(a-this.night)*o,Math.abs(i-this.pol)<.002&&(this.pol=i),Math.abs(a-this.night)<.002&&(this.night=a),this.U.uPol.value=this.pol,this.U.uNightAll.value=this.night;let s=.18+.82*e.smoothstep(this.camDist,1.08,1.45);this.earth.cloudIntent=(1-this.pol)*(1-this.night*.85);let c=this.earth.cloudVol&&this.earth.atmoQ.cloud?1:0;if(this.earth.clouds.material.uniforms.uOpacity.value=this.earth.cloudIntent*e.lerp(s,1,c*(1-e.smoothstep(this.camDist,1.03,1.08))),this.borders){let t=1-e.smoothstep(this.camDist,1.6,3.2),n=Math.max(this.pol*.85,(1-this.pol)*t*.4*!!this.labelsOn*(1-this.earth.inAtmo));this.borderMat.opacity=n,this.borderMat.color.set(this.pol>.5?`#16243f`:`#dfe9ff`),this.borders.visible=n>.01&&!this.earth.tideMode}let l=e.clamp((this.camDist-1)/1.6,.004,1);this.pin.scale.setScalar(l*1.2),this.earth.pin.visible=this.camDist>2.3&&!this.labelsOn||this.camDist>3.2,this.earth.pin.scale.setScalar(l),this.U.uFill.value=this.labelsOn&&this.active()?(1-e.smoothstep(this.camDist,1.9,3.1))*(1-this.earth.inAtmo):0;let u=(1-e.smoothstep(this.camDist,2.4,4.5))*!this.earth.tideMode*(1-this.earth.inAtmo);this.islandMat.opacity=u,this.islands.visible=u>.01,!this.loading&&this.camDist<2.2&&this.active()&&this.load().catch(()=>{}),this.updateLabels(n)}},zf={lon0:100,lat0:4,lon1:120,lat1:24},Bf=class{constructor({earth:e,renderer:t,quality:n}){this.earth=e,this.U=e.surface.material.uniforms;let r=t.capabilities.maxTextureSize,i=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);this.can8k=r>=8192&&(i?n===`high`:n!==`low`),this.canPatch=r>=4096,this.maxAniso=t.capabilities.getMaxAnisotropy(),this.state={detail:`idle`,patch:`idle`},this.k={detail:0,patch:0};let a=zf;this.U.uPatchBox.value.set((a.lon0+180)/360,(a.lat0+90)/180,(a.lon1+180)/360,(a.lat1+90)/180)}load(e,t,n){this.state[e]=`loading`,location.protocol===`file:`&&!(window.__EMBED&&window.__EMBED[t])?this.state[e]=`none`:new D().load(Ut(t),t=>{t.colorSpace=Te,t.anisotropy=Math.min(8,this.maxAniso),e===`patch`&&(t.wrapS=t.wrapT=ye),this.U[n].value=t,this.state[e]=`ready`},void 0,()=>this.state[e]=`none`)}update(t,n,r){let i=r&&n<3.2;i&&this.can8k&&this.state.detail===`idle`&&this.load(`detail`,`earth_day_8k.webp`,`detailMap`),i&&this.canPatch&&n<2.4&&this.state.patch===`idle`&&this.load(`patch`,`earth_vn.webp`,`patchMap`);let a={detail:this.state.detail===`ready`?1-e.smoothstep(n,2.2,3.2):0,patch:this.state.patch===`ready`?1-e.smoothstep(n,1.6,2.4):0},o=Math.min(1,t*2.5);for(let e of[`detail`,`patch`])this.k[e]+=(a[e]-this.k[e])*o,Math.abs(a[e]-this.k[e])<.002&&(this.k[e]=a[e]);this.U.uDetail.value=this.k.detail,this.U.uPatch.value=this.k.patch}},Vf=6371,Hf={exag:2,imgMax:14,demMax:11,minDraw:6,sources:[{id:`eox`,url:(e,t,n)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2020_3857/default/g/${e}/${n}/${t}.jpg`,max:14,credit:`Ảnh vệ tinh: Sentinel-2 cloudless 2020 © EOX IT Services (CC BY-NC-SA 4.0, chứa dữ liệu Copernicus Sentinel)`},{id:`esri`,url:(e,t,n)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${e}/${n}/${t}`,max:17,credit:`Ảnh vệ tinh: Esri World Imagery (Esri, Maxar, Earthstar Geographics)`}],dem:(e,t,n)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${e}/${t}/${n}.png`,demCredit:`Độ cao: Terrain Tiles – Mapzen, AWS Open Data (SRTM, GMTED2010, ETOPO1)`},Uf=Math.PI/180,Wf=(e,t)=>Math.atan(Math.sinh(Math.PI*(1-2*e/t)))/Uf;function Gf(e,t,n,r){let i=(t+180)/360*Math.PI*2,a=e*Uf;return r.set(-Math.cos(i)*Math.cos(a)*n,Math.sin(a)*n,Math.sin(i)*Math.cos(a)*n)}function Kf(){return new J({uniforms:{map:{value:null},uRect:{value:new ae(0,0,1,1)},uSun:{value:new L(1e5,0,0)},uOpacity:{value:0},uNightK:{value:1},uRadius:{value:1},uAlt:{value:1}},transparent:!0,depthWrite:!0,vertexShader:pt+`
      attribute vec3 aUp;
      varying vec2 vUv; varying vec3 vNw; varying vec3 vUpW; varying vec3 vPw;
      void main(){
        vUv = uv;
        mat3 m = mat3(modelMatrix);
        vNw = normalize(m * normal);
        vUpW = normalize(m * aUp);
        vec4 pw = modelMatrix * vec4(position, 1.0);
        vPw = pw.xyz;
        gl_Position = projectionMatrix * viewMatrix * pw;
      `+ht+`}`,fragmentShader:mt+`
      uniform sampler2D map; uniform vec4 uRect; uniform vec3 uSun; uniform float uOpacity; uniform float uNightK; uniform float uRadius; uniform float uAlt;
      varying vec2 vUv; varying vec3 vNw; varying vec3 vUpW; varying vec3 vPw;
      void main(){
        vec3 tex = texture2D(map, uRect.xy + vUv * uRect.zw).rgb;
        vec3 N = normalize(vNw), U = normalize(vUpW);
        vec3 L = normalize(uSun - vPw);
        float ndl0 = dot(U, L), ndl = dot(N, L);
        float dayAmt = smoothstep(-0.16, 0.2, ndl0);
        // bóng địa hình kiểu bản đồ (nguồn sáng tây bắc) để núi, thung lũng luôn nổi rõ, kể cả lúc trưa nắng đứng bóng
        vec3 east = normalize(cross(vec3(0.0, 1.0, 0.0), U) + vec3(1e-5));
        vec3 north = cross(U, east);
        vec3 Lmap = normalize(U * 0.55 + north * 0.6 - east * 0.6);
        float hill = clamp(1.0 + 1.4 * (dot(N, Lmap) - dot(U, Lmap)), 0.6, 1.5);
        float sun = max(ndl, 0.0) * 0.85 + 0.15 * max(ndl0, 0.0);
        vec3 col = tex * (0.25 + 1.05 * sun) * hill * 1.08;
        // hơi xanh khí quyển ở phía xa và lúc ngày
        vec3 V = normalize(cameraPosition - vPw);
        float rim = pow(1.0 - max(dot(U, V), 0.0), 3.0);
        col = mix(col, vec3(0.32, 0.55, 0.95) * 0.7, rim * 0.45 * dayAmt);
        float sunset = smoothstep(-0.2, 0.0, ndl0) * smoothstep(0.3, 0.02, ndl0);
        col += vec3(1.0, 0.42, 0.12) * sunset * 0.12;
        // ban đêm: tối dần như quả cầu nền (vẫn giữ chút ánh sáng để đọc được địa hình)
        col *= mix(0.07 * uNightK + 0.02, 1.0, dayAmt);
        // sương xa (phối cảnh khí quyển): núi ở xa nhạt dần thành màu trời, không còn đen kịt ngược sáng
        // chỉ phần đường nhìn dài hơn độ cao (nhìn xiên về chân trời), và chỉ khi máy quay đã xuống thấp
        float dist = length(cameraPosition - vPw) / uRadius;
        float haze = (1.0 - exp(-max(dist - uAlt * 1.15, 0.0) / 0.06)) * 0.8 * (1.0 - smoothstep(0.015, 0.06, uAlt));
        vec3 sky = vec3(0.52, 0.68, 0.92) * (0.12 + 0.88 * dayAmt) + vec3(1.0, 0.5, 0.2) * sunset * 0.25;
        col = mix(col, sky, haze);
        // ảnh vệ tinh chụp ban ngày: phía đêm nhường chỗ cho quả cầu nền (có đèn thành phố) thay vì thành mảng đen
        float alpha = uOpacity * smoothstep(-0.06, 0.12, ndl0);
        if (alpha < 0.01) discard; // không ghi độ sâu chỗ trong suốt
        gl_FragColor = vec4(col, alpha);
      `+vt+`}`})}var qf=class{constructor({earth:e,renderer:t,mobile:n=!1}){this.earth=e,this.renderer=t,this.mobile=n,this.group=new g,this.group.name=`terrain-tiles`,this.group.renderOrder=1,e.spin.add(this.group),this.tiles=new Map,this.queue=[],this.loading=0,this.maxLoads=n?8:16,this.maxCache=n?200:380,this.canvas=null,this.retryAt=0,this.src=0,this.fails=0,this.okCount=0,this.disabled=typeof location<`u`&&/claude\.ai|claudeusercontent|anthropic/.test(location.hostname),this.enabled=!0,this.coverage=0,this.fade=0,this.t=0,this.camL=new L,this.inv=new $e,this.frustum=new O,this.pm=new $e,this.v=new L,this.v2=new L,this.sphere=new ct,this.listeners=[],this.status=`idle`}on(e){this.listeners.push(e)}emit(){for(let e of this.listeners)e(this.status)}setStatus(e){this.status!==e&&(this.status=e,this.emit())}credit(){return`${Hf.sources[this.src].credit} · ${Hf.demCredit} · độ cao phóng đại ${Hf.exag} lần`}key(e,t,n){return`${e}/${t}/${n}`}get(e,t,n,r=!0){let i=this.key(e,t,n),a=this.tiles.get(i);return!a&&r&&(a={k:i,z:e,x:t,y:n,img:`idle`,tex:null,dem:`idle`,h:null,mesh:null,demUsed:-1,used:0,a:0},this.tiles.set(i,a)),a}request(e,t,n){let r=e[t];if(r===`queued`){e[t+`Q`].prio=n;return}if(r!==`idle`)return;e[t]=`queued`;let i={t:e,kind:t,prio:n};e[t+`Q`]=i,this.queue.push(i)}pump(){if(this.queue.length)for(this.queue.sort((e,t)=>e.prio-t.prio);this.loading<this.maxLoads&&this.queue.length;){let{t:e,kind:t}=this.queue.shift();e[t]===`queued`&&this.tiles.get(e.k)===e&&(this.t-e.used>2.5?e[t]=`idle`:t===`img`?this.loadImg(e):this.loadDem(e))}}loadImg(e){e.img=`loading`,this.loading++;let t=Hf.sources[this.src],n=new Image;n.crossOrigin=`anonymous`,n.decoding=`async`,n.onload=()=>{if(this.loading--,this.tiles.get(e.k)!==e)return;let t=new c(n);t.colorSpace=Te,t.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),t.wrapS=t.wrapT=ye,t.generateMipmaps=!0,t.minFilter=Ge,t.needsUpdate=!0,e.tex=t,e.img=`ready`,this.fails=0,this.okCount++,this.setStatus(`ok`)},n.onerror=()=>{this.loading--,this.fails++,e.tries=(e.tries||0)+1,e.img=e.tries>=2?`none`:`idle`,this.fails>=4&&this.okCount===0&&(this.src<Hf.sources.length-1?(this.src++,this.fails=0):(this.disabled=!0,this.retryAt=performance.now()+12e4,this.setStatus(`offline`)))},n.src=t.url(e.z,e.x,e.y)}loadDem(e){e.dem=`loading`,this.loading++;let t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{this.loading--,this.tiles.get(e.k)===e&&(this.decodeQ||(this.decodeQ=[])).push(()=>this.decodeDem(e,t))},t.onerror=()=>{this.loading--,e.dem=`none`},t.src=Hf.dem(e.z,e.x,e.y)}decodeDem(e,t){try{this.canvas||(this.canvas=document.createElement(`canvas`),this.canvas.width=this.canvas.height=256,this.ctx=this.canvas.getContext(`2d`,{willReadFrequently:!0}));let n=this.ctx;n.clearRect(0,0,256,256),n.drawImage(t,0,0,256,256);let r=n.getImageData(0,0,256,256).data,i=new Float32Array(65536);for(let e=0,t=0;e<i.length;e++,t+=4)i[e]=r[t]*256+r[t+1]+r[t+2]/256-32768;e.h=i,e.dem=`ready`}catch{e.dem=`none`}}ancestor(e,t){let n=e.z,r=e.x,i=e.y;for(;n>=0;){let e=this.tiles.get(this.key(n,r,i));if(e&&e[t]===`ready`)return e;n--,r>>=1,i>>=1}return null}buildMesh(e,t){let n=2**e.z,r=e.z>=9?32:e.z>=7?24:16,i=(r+1)*(r+1),a=4*r,o=new Float32Array((i+a)*3),s=new Float32Array((i+a)*3),c=new Float32Array((i+a)*2),l=0,u=0,d=1;if(t){let n=e.z-t.z;d=1/2**n,l=(e.x-(t.x<<n))*d,u=(e.y-(t.y<<n))*d}let f=Hf.exag/Vf/1e3,p=this.v,m=(e.x+.5)/n*360-180,h=Wf(e.y+.5,n),g=Gf(h,m,1,new L),_=0;for(let i=0;i<=r;i++){let a=i/r,m=Wf(e.y+a,n);for(let i=0;i<=r;i++){let h=i/r,v=(e.x+h)/n*360-180,y=0;t&&t.h&&(y=Math.max(0,Jf(t.h,l+h*d,u+a*d))),Gf(m,v,1,p),s[_*3]=p.x,s[_*3+1]=p.y,s[_*3+2]=p.z,p.multiplyScalar(1.000025+y*f).sub(g),o[_*3]=p.x,o[_*3+1]=p.y,o[_*3+2]=p.z,c[_*2]=h,c[_*2+1]=1-a,_++}}let v=[];for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t,i=n+1,a=n+r+1,o=a+1;v.push(n,a,i,i,a,o)}let y=new q;y.setAttribute(`position`,new Be(o.subarray(0,i*3),3)),y.setIndex(v),y.computeVertexNormals();let b=new Float32Array((i+a)*3);b.set(y.getAttribute(`normal`).array),y.dispose();let x=[];for(let e=0;e<r;e++)x.push(e);for(let e=0;e<r;e++)x.push(e*(r+1)+r);for(let e=r;e>0;e--)x.push(r*(r+1)+e);for(let e=r;e>0;e--)x.push(e*(r+1));let S=2*Math.PI*Vf/n*Math.cos(h*Uf),C=Math.max(.6,S*.03)/Vf;for(let e=0;e<a;e++){let t=x[e],n=i+e,r=s[t*3],a=s[t*3+1],l=s[t*3+2];o[n*3]=o[t*3]-r*C,o[n*3+1]=o[t*3+1]-a*C,o[n*3+2]=o[t*3+2]-l*C,s[n*3]=r,s[n*3+1]=a,s[n*3+2]=l,b[n*3]=b[t*3],b[n*3+1]=b[t*3+1],b[n*3+2]=b[t*3+2],c[n*2]=c[t*2],c[n*2+1]=c[t*2+1]}for(let e=0;e<a;e++){let t=x[e],n=x[(e+1)%a],r=i+e,o=i+(e+1)%a;v.push(t,r,n,n,r,o,t,n,r,n,o,r)}let w=new q;w.setAttribute(`position`,new Be(o,3)),w.setAttribute(`normal`,new Be(b,3)),w.setAttribute(`aUp`,new Be(s,3)),w.setAttribute(`uv`,new Be(c,2)),w.setIndex(v),w.computeBoundingSphere(),e.mesh?(e.mesh.geometry.dispose(),e.mesh.geometry=w):(e.mesh=new K(w,Kf()),e.mesh.frustumCulled=!1,e.mesh.renderOrder=1,e.mesh.position.copy(g),e.mesh.visible=!1),e.demUsed=t?t.z:-1}plan(t){let n=this.earth.spin;n.updateWorldMatrix(!0,!1),this.inv.copy(n.matrixWorld).invert();let r=this.camL.copy(t.position).applyMatrix4(this.inv),i=r.length(),a=new L().setFromMatrixScale(n.matrixWorld).x;this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.pm);let o=this.renderer.domElement.height/2/Math.tan(t.fov*Uf/2),s=Math.acos(Math.min(1,1/i)),c=r.clone().normalize(),l=this.mobile?100:190,u=this.v,d=this.v2,f,p,m=(t,l)=>{f=new Map,p=0;let m=(l,h,g)=>{let _=2**l,v=(h+.5)/_*360-180,y=Wf(g+.5,_);if(Math.abs(y)>84)return;Gf(y,v,1,u);let b=Wf(g,_),x=Wf(g+1,_),S=360/_*Uf*Math.cos(Math.min(Math.abs(b),Math.abs(x))*Uf),C=Math.abs(b-x)*Uf,w=.5*Math.hypot(S,C),T=Math.acos(e.clamp(u.dot(c),-1,1));if(T-w>s+.02||(d.copy(u).applyMatrix4(n.matrixWorld),this.sphere.set(d,w*1.15*a+1e-6),l>=3&&!this.frustum.intersectsSphere(this.sphere)))return;let E=2*w,D=d.copy(r).sub(u),O=Math.max(D.length()-E*.5,(i-1)*.6,1e-5),k=Math.max(.12,Math.abs(D.normalize().dot(u))),A=E/O*o*Math.sqrt(k),j=this.key(l,h,g),M=l>=Hf.minDraw?this.tiles.get(j):null,N=l<Hf.imgMax&&A>t*(M&&M.split?.8:1.2);f.set(j,{z:l,x:h,y:g,a:T,split:N}),N?(m(l+1,h*2,g*2),m(l+1,h*2+1,g*2),m(l+1,h*2,g*2+1),m(l+1,h*2+1,g*2+1)):l>=Hf.minDraw&&p++};for(let e=0;e<4;e++)for(let t=0;t<4;t++)m(2,e,t)},h=this.mobile?300:230;m(h);for(let e=0;e<10&&p>l;e++)m(h*=1.15);for(let[e,t]of f){if(t.z<Hf.minDraw)continue;let e=this.get(t.z,t.x,t.y);e.split=t.split,e.used=this.t}this.nodes=f,this.leafCount=p,this.lodWant=h}prepare(e,t){e.used=this.t,this.request(e,`img`,t);let n=e.img===`ready`?e:e.img===`none`?this.ancestor(e,`img`):null,r=Math.max(0,e.z-Hf.demMax),i=r?this.get(e.z-r,e.x>>r,e.y>>r):e;i.used=this.t,this.request(i,`dem`,t-1);let a=i.dem===`ready`||i.dem===`none`;if(!n||n.z<Hf.minDraw-1||!e.mesh&&!a)return!1;let o=i.dem===`ready`?i:this.ancestor(i,`dem`),s=o?o.z:-1;if(!e.mesh||a&&e.demUsed!==s){if(this.builds<this.maxBuilds)this.buildMesh(e,o),this.builds++;else if(!e.mesh)return!1}let c=e.mesh.material.uniforms;if(c.map.value!==n.tex){c.map.value=n.tex;let t=e.z-n.z,r=1/2**t,i=(e.x-(n.x<<t))*r,a=(e.y-(n.y<<t))*r;c.uRect.value.set(i,1-a-r,r,r)}return!0}resolve(e,t,n,r){let i=this.key(e,t,n),a=this.nodes.get(i);if(!a)return!0;let o=e+Math.min(a.a,.5)*8,s=r.length;if(a.split){let i=!0;for(let a=0;a<4;a++)i=this.resolve(e+1,t*2+(a&1),n*2+(a>>1),r)&&i;if(i)return!0;if(e<Hf.minDraw)return!1}if(e<Hf.minDraw)return!0;let c=this.get(e,t,n);return this.prepare(c,o)?(r.length=s,r.push(c),!0):!a.split&&this.coverKids(e,t,n,r,2)?!0:(e===Hf.minDraw&&this.holes++,!1)}coverKids(e,t,n,r,i){let a=r.length;for(let o=0;o<4;o++){let s=e+1,c=t*2+(o&1),l=n*2+(o>>1),u=this.tiles.get(this.key(s,c,l));if(u&&u.mesh&&u.mesh.material.uniforms.map.value)u.used=this.t,r.push(u);else if(!(i>1&&this.coverKids(s,c,l,r,i-1)))return r.length=a,!1}return!0}update(e,t,n,r){if(this.t+=e,this.disabled&&this.retryAt&&performance.now()>this.retryAt){this.disabled=!1,this.retryAt=0,this.fails=0,this.src=0;for(let e of this.tiles.values())e.img===`none`&&!e.tex&&(e.img=`idle`)}let i=this.enabled&&!this.disabled&&r>.01&&n<2;if(this.fade+=((i?r:0)-this.fade)*Math.min(1,e*3),!i&&this.fade<.01){this.group.visible&&(this.group.visible=!1,this.coverage=0);return}if(this.group.visible=!0,i&&(this.t-(this.lastSel||0)>.18||!this.nodes)&&(this.lastSel=this.t,this.plan(t),this.okCount===0&&this.status!==`offline`&&this.setStatus(`loading`)),this.decodeQ)for(let e=0;e<(this.mobile?2:3)&&this.decodeQ.length;e++)this.decodeQ.shift()();this.builds=0,this.maxBuilds=this.mobile?2:4,this.holes=0;let a=[];if(this.nodes)for(let e=0;e<4;e++)for(let t=0;t<4;t++)this.resolve(2,e,t,a);this.pump();let o=this.earth.surface.material.uniforms,s=new L().setFromMatrixScale(this.earth.spin.matrixWorld).x,c=Math.max(0,n-1),l=o.uNightK?o.uNightK.value:1,u=new Set;for(let e of a){u.add(e.k),e.mesh.parent||this.group.add(e.mesh);let t=e.mesh.material.uniforms;t.uOpacity.value=this.fade,t.uSun.value.copy(o.uSun.value),t.uRadius.value=s,t.uAlt.value=c,t.uNightK.value=l,e.mesh.visible=!0}for(let e of this.tiles.values())e.mesh&&e.mesh.visible&&!u.has(e.k)&&(e.mesh.visible=!1);this.drawCount=a.length;let d=0;if(this.nodes)for(let e of this.nodes.values())e.z===Hf.minDraw&&d++;this.coverage=d?(d-this.holes)/d*this.fade:0,this.tiles.size>this.maxCache&&this.evict()}evict(){let e=[...this.tiles.values()].sort((e,t)=>e.used-t.used),t=e.length-Math.floor(this.maxCache*.8);for(let n=0;n<t;n++){let t=e[n];if(this.t-t.used<1)break;t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose()),t.tex&&t.tex.dispose(),this.tiles.delete(t.k)}}groundKm(t){let n=Math.asin(e.clamp(t.y,-1,1))/Uf,r=Math.atan2(t.z,-t.x)/Uf-180;r<-180&&(r+=360);for(let e=Hf.demMax;e>=3;e--){let t=2**e,i=(r+180)/360*t,a=(1-Math.log(Math.tan(Math.PI/4+n*Uf/2))/Math.PI)/2*t,o=Math.floor(i),s=Math.floor(a),c=this.tiles.get(this.key(e,o,s));if(c&&c.dem===`ready`)return Math.max(0,Jf(c.h,i-o,a-s))/1e3*Hf.exag}return 0}};function Jf(e,t,n){let r=Math.min(254.999,Math.max(0,t*255)),i=Math.min(254.999,Math.max(0,n*255)),a=r|0,o=i|0,s=r-a,c=i-o,l=o*256+a;return(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+256]*(1-s)+e[l+257]*s)*c}var Yf=[{id:`hue`,vi:`Huế`,lat:16.4637,lon:107.5909,head:80,kid:`Huế`},{id:`hanoi`,vi:`Hà Nội`,lat:21.0285,lon:105.8542,head:110,kid:`Hà Nội`},{id:`hcm`,vi:`TP. Hồ Chí Minh`,lat:10.7769,lon:106.7009,head:120,kid:`TP. Hồ Chí Minh`},{id:`hoang-sa`,vi:`Hoàng Sa (Việt Nam)`,lat:16.53,lon:111.6,head:270,kid:`Hoàng Sa (Việt Nam)`},{id:`truong-sa`,vi:`Trường Sa (Việt Nam)`,lat:8.645,lon:111.92,head:270,kid:`Trường Sa (Việt Nam)`}],Xf=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Zf=()=>wf.COUNTRIES.find(e=>e.a3===`VNM`),Qf=`<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>`;function $f(e){try{if(e.tz)return new Intl.DateTimeFormat(`vi-VN`,{timeZone:e.tz,hour:`2-digit`,minute:`2-digit`,weekday:`long`}).format(new Date)}catch{}let t=new Date(Date.now()+Math.round(e.lon/15)*36e5);return`khoảng ${String(t.getUTCHours()).padStart(2,`0`)}:${String(t.getUTCMinutes()).padStart(2,`0`)} (ước theo kinh độ)`}var ep=e=>e>=1e9?`${Q(e/1e9,2)} tỷ`:e>=1e6?`${Q(e/1e6,1)} triệu`:e>=1e3?`${Q(e/1e3,0)} nghìn`:Q(e);function tp(e){let t=Zf();if(!t)return``;let n=e.area/t.area;return e.a3===`VNM`?``:n>=1.15?`rộng gấp khoảng ${Q(n,+(n<10))} lần Việt Nam`:n>.87?`rộng gần bằng Việt Nam`:`nhỏ hơn Việt Nam khoảng ${Q(1/n,+(1/n<10))} lần`}function np(e,{map:t,zenith:n}){return{html(t){let n=e.cap,r=tp(e),i=`${e.vi}${n?`, thủ đô là ${n.vi}`:``}. ${e.cont}. ${r?`Nước này ${r}.`:``} Dân số khoảng ${ep(e.pop)} người.`;return t?`<h2><span class="sw" style="--c:#ffd76a"></span>${Xf(e.vi)}</h2>
          <p class="en-line en">Tiếng Anh: <b>${Xf(e.en)}</b></p>
          <p class="lead">${e.a3===`VNM`?`Đây là Việt Nam, đất nước hình chữ S của chúng ta, có cả hai quần đảo Hoàng Sa và Trường Sa ngoài Biển Đông.`:`Đây là ${Xf(e.vi)}, ở ${Xf(e.cont)}.`}</p>
          <ul class="facts">
            ${n?`<li><span>Thủ đô: <b>${Xf(n.vi)}</b>. Bây giờ ở đó là ${Xf($f(n))}.</span></li>`:``}
            <li><span>Có khoảng <b>${ep(e.pop)}</b> người sinh sống.</span></li>
            ${r?`<li><span>${Xf(e.vi)} ${r}.</span></li>`:``}
          </ul>
          <div class="cc-actions">${n?`<button class="chip solid" data-cap="1">Bay tới thủ đô</button>`:``}<button class="chip ghost" data-clear="1">Bỏ chọn</button></div>
          <button class="speak-btn" data-say="${Xf(i)}">${Qf}Nghe đọc</button>`:`<p class="eyebrow">${Xf(e.type)}${e.sov?` · thuộc ${Xf(e.sov)}`:``} · ${Xf(e.cont)}</p>
        <h2><span class="sw" style="--c:#ffd76a"></span>${Xf(e.vi)}</h2>
        <p class="en-line en">Tiếng Anh: <b>${Xf(e.en)}</b>${e.a2?` · mã ${e.a2}`:``}</p>
        ${e.a3===`VNM`?`<p class="lead">Lãnh thổ Việt Nam gồm đất liền, các đảo và hai quần đảo Hoàng Sa, Trường Sa trên Biển Đông.</p>`:``}
        <h3>Thông tin</h3>
        <dl class="kv">
          ${n?`<dt>Thủ đô</dt><dd>${Xf(n.vi)}${n.en===n.vi?``:` · ${Xf(n.en)}`}</dd><dt>Giờ ở thủ đô lúc này</dt><dd>${Xf($f(n))}</dd>`:``}
          <dt>Diện tích</dt><dd>${Q(e.area)} km²</dd>
          ${r?`<dt>So với Việt Nam</dt><dd>${r}</dd>`:``}
          <dt>Dân số (${e.popYear})</dt><dd>${ep(e.pop)}</dd>
          <dt>Mật độ</dt><dd>${e.area>0?Q(e.pop/e.area,+(e.pop/e.area<10)):`—`} người/km²</dd>
        </dl>
        <div class="cc-actions">
          ${n?`<button class="chip solid" data-cap="1">Bay tới thủ đô</button><button class="chip ghost" data-zen="1">Thiên đỉnh ở thủ đô</button>`:``}
          <button class="chip ghost" data-clear="1">Bỏ chọn</button>
        </div>
        <p class="ex-tip">Ranh giới, tên và dân số: Natural Earth 1:50m (phạm vi công cộng), dân số ước tính năm ${e.popYear}. Diện tích tính từ đa giác bản đồ nên có thể lệch vài phần trăm so với số liệu chính thức${e.a3===`VNM`?` (riêng Việt Nam dùng số chính thức 331 345 km²)`:``}.</p>`},bind(r){let i=e=>r.querySelector(e);i(`[data-cap]`)&&(i(`[data-cap]`).onclick=()=>{t.setPin(e.cap.lat,e.cap.lon,e.cap.vi),t.goTo(e.cap.lat,e.cap.lon,{dist:1.22})}),i(`[data-zen]`)&&(i(`[data-zen]`).onclick=()=>n.open({name:`${e.cap.vi} (${e.vi})`,lat:e.cap.lat,lon:e.cap.lon,tz:Math.round(e.cap.lon/15)})),i(`[data-clear]`)&&(i(`[data-clear]`).onclick=()=>t.selectCountry(null))}}}function rp(e,{map:t,zenith:n}){return{html(t){let n=`${e.short}. ${e.kid}`;return`<p class="eyebrow">Việt Nam · Biển Đông</p>
        <h2><span class="sw" style="--c:#ffd76a"></span>${Xf(e.short)}</h2>
        <p class="en-line en">Tiếng Anh: <b>${Xf(e.en)}</b></p>
        <p class="lead">${Xf(t?e.kid:e.adult)}</p>
        <h3>${t?`Bé có biết?`:`Thông tin`}</h3>
        <dl class="kv"><dt>Thuộc</dt><dd>${Xf(e.admin)}</dd><dt>Vị trí</dt><dd>khoảng ${e.lat.toFixed(1).replace(`.`,`,`)}° Bắc, ${e.lon.toFixed(1).replace(`.`,`,`)}° Đông</dd></dl>
        <h3>Một số đảo, đá</h3>
        <div class="ex-chips">${e.islands.map(([e],t)=>`<button class="chip" data-isl="${t}">${Xf(e)}</button>`).join(``)}</div>
        <div class="cc-actions"><button class="chip ghost" data-zen="1">Thiên đỉnh ở đây</button></div>
        <button class="speak-btn${t?``:` small`}" data-say="${Xf(n)}">${Qf}Nghe đọc</button>`},bind(r){r.querySelectorAll(`[data-isl]`).forEach(n=>n.onclick=()=>{let[r,i,a]=e.islands[+n.dataset.isl];t.setPin(i,a,r),t.goTo(i,a,{dist:1.12})}),r.querySelector(`[data-zen]`).onclick=()=>n.open({name:e.short,lat:e.lat,lon:e.lon,tz:7})}}}var ip=class{constructor({map:e,hud:t,speech:n}){this.map=e,this.hud=t,this.speech=n,this.active=!1;let r=document.createElement(`div`);r.className=`geoquiz glass`,r.hidden=!0,document.getElementById(`hud`).appendChild(r),this.el=r,e.on(`click`,e=>this.active&&this.answer(e))}pool(){let e=this.hud.kid?3:4.5;return wf.COUNTRIES.filter(t=>t.type===`Quốc gia`&&t.rank<=e&&t.area>2e4)}start(){this.active=!0,this.round=0,this.score=0,this.tries=0,this.used=new Set,this.map.setStyle(`pol`),this.map.load().then(()=>this.next()).catch(()=>this.stop())}next(){if(this.round>=5)return this.finish();let e=this.pool().filter(e=>!this.used.has(e.a3));this.target=this.round===0&&!this.used.size?wf.COUNTRIES.find(e=>e.a3===`VNM`):e[Math.floor(Math.random()*e.length)],this.used.add(this.target.a3),this.round++,this.tries=0,this.map.selectCountry(null,{silent:!0}),this.render(),this.hud.kid&&this.speech.speak(`Bé hãy tìm nước ${this.target.vi}`)}render(e=``){let t=this.target;this.el.hidden=!1,this.el.innerHTML=`<p class="gq-count">Câu ${this.round}/5 · đúng ${this.score}</p>
      <p class="gq-q">Bấm vào nước: <b>${Xf(t.vi)}</b> <em class="en">${Xf(t.en)}</em></p>
      <p class="gq-msg">${e||`Gợi ý: nước này ở ${Xf(t.cont)}. Xoay quả địa cầu rồi bấm vào.`}</p>
      <div class="gq-actions"><button class="chip ghost" id="gq-hint">Chỉ cho tôi</button><button class="chip ghost" id="gq-stop">Thôi chơi</button></div>`,this.el.querySelector(`#gq-stop`).onclick=()=>this.stop(),this.el.querySelector(`#gq-hint`).onclick=()=>{this.tries=9,this.map.selectCountry(t.a3,{fly:!0,silent:!0}),this.render(`Đây là ${Xf(t.vi)}. Bấm vào nó để sang câu tiếp.`)}}answer(e){let t=this.target;e.country&&e.country.a3===t.a3?(this.tries===0&&(this.score++,Gl(`geo`)),this.map.selectCountry(t.a3,{silent:!0}),this.render(`Đúng rồi! ${Xf(t.vi)}${t.cap?`, thủ đô ${Xf(t.cap.vi)}`:``}.`),this.hud.kid&&this.speech.speak(`Đúng rồi! ${t.vi}`),setTimeout(()=>this.active&&this.next(),1700)):(this.tries++,this.render(e.country?`Đó là ${Xf(e.country.vi)}. Thử lại nhé!`:`Đó là biển. Thử lại nhé!`))}finish(){this.active=!1,this.el.innerHTML=`<p class="gq-q">Bạn tìm đúng ngay lần đầu <b>${this.score}/5</b> nước.</p><p class="gq-msg">${this.score>=4?`Xuất sắc — nhà địa lý nhí!`:`Xoay quả địa cầu nhiều hơn là nhớ ngay thôi.`}</p>
      <div class="gq-actions"><button class="chip solid" id="gq-again">Chơi lại</button><button class="chip ghost" id="gq-stop">Đóng</button></div>`,this.el.querySelector(`#gq-again`).onclick=()=>this.start(),this.el.querySelector(`#gq-stop`).onclick=()=>this.stop(),this.hud.kid&&this.speech.speak(`Bé tìm đúng ${this.score} trên 5 nước.`)}stop(){this.active=!1,this.el.hidden=!0}},ap=[{g:`Tỉnh, thành phố`,list:[[`Hà Nội`,21.03,105.85],[`Huế`,16.46,107.59],[`Đà Nẵng`,16.05,108.2],[`TP. Hồ Chí Minh`,10.78,106.7],[`Hải Phòng`,20.86,106.68],[`Cần Thơ`,10.03,105.78],[`An Giang`,10.01,105.08],[`Bắc Ninh`,21.27,106.19],[`Cà Mau`,9.18,105.15],[`Cao Bằng`,22.67,106.26],[`Đắk Lắk`,12.67,108.04],[`Điện Biên`,21.39,103.02],[`Đồng Nai`,10.95,106.82],[`Đồng Tháp`,10.36,106.36],[`Gia Lai`,13.78,109.22],[`Hà Tĩnh`,18.34,105.91],[`Hưng Yên`,20.65,106.05],[`Khánh Hòa`,12.24,109.19],[`Lai Châu`,22.4,103.46],[`Lâm Đồng`,11.94,108.44],[`Lạng Sơn`,21.85,106.76],[`Lào Cai`,21.72,104.91],[`Nghệ An`,18.67,105.69],[`Ninh Bình`,20.25,105.97],[`Phú Thọ`,21.32,105.4],[`Quảng Ngãi`,15.12,108.8],[`Quảng Ninh`,20.95,107.08],[`Quảng Trị`,17.47,106.62],[`Sơn La`,21.33,103.91],[`Tây Ninh`,10.54,106.41],[`Thái Nguyên`,21.59,105.85],[`Thanh Hóa`,19.81,105.78],[`Tuyên Quang`,21.82,105.21],[`Vĩnh Long`,10.25,105.97]]},{g:`Biển đảo và điểm cực`,list:[[`Quần đảo Hoàng Sa`,16.53,111.6],[`Quần đảo Trường Sa (đảo Trường Sa Lớn)`,8.645,111.92],[`Đảo Song Tử Tây`,11.43,114.33],[`Đảo Phú Quốc`,10.22,103.96],[`Côn Đảo`,8.68,106.6],[`Đảo Lý Sơn`,15.38,109.12],[`Đảo Bạch Long Vĩ`,20.13,107.73],[`Cột cờ Lũng Cú (cực Bắc)`,23.36,105.32],[`Đất Mũi Cà Mau (cực Nam)`,8.56,104.83]]},{g:`Thế giới`,list:[[`Xích đạo (Quito)`,-.18,-78.47,-5],[`Singapore`,1.35,103.82,8],[`Bangkok`,13.75,100.5,7],[`Mecca`,21.42,39.83,3],[`Honolulu (Hawaii)`,21.31,-157.86,-10],[`Tokyo`,35.68,139.69,9],[`Paris`,48.86,2.35,1],[`Sydney`,-33.87,151.21,10],[`Syene / Aswan (Eratosthenes)`,24.09,32.9,2]]}],op=`dtv-place`,sp=new Set,cp={name:`Huế`,lat:16.46,lon:107.59,tz:7};try{let e=JSON.parse(localStorage.getItem(op)||`null`);e&&isFinite(e.lat)&&isFinite(e.lon)&&(cp=e)}catch{}var lp=e=>Math.round(e/15),up={get:()=>cp,set(e){cp={name:e.name||`Điểm tự chọn`,lat:+e.lat,lon:+e.lon,tz:isFinite(e.tz)?+e.tz:lp(+e.lon)};try{localStorage.setItem(op,JSON.stringify(cp))}catch{}sp.forEach(e=>e(cp))},onChange(e){sp.add(e)},all(){return ap.flatMap(e=>e.list.map(([t,n,r,i])=>({name:t,lat:n,lon:r,tz:i??7,group:e.g})))},nearest(e,t){let n=null,r=1/0;for(let i of this.all()){let a=dp(e,t,i.lat,i.lon);a<r&&(r=a,n=i)}return{place:n,km:r}}};function dp(e,t,n,r){let i=Math.PI/180,a=Math.sin(e*i)*Math.sin(n*i)+Math.cos(e*i)*Math.cos(n*i)*Math.cos((t-r)*i);return Math.acos(Math.max(-1,Math.min(1,a)))*6371}function fp(e,t){let n=(e,t,n)=>{let r=Math.abs(e),i=Math.floor(r),a=Math.round((r-i)*60);return`${a===60?i+1:i}°${String(a===60?0:a).padStart(2,`0`)}′ ${e>=0?t:n}`};return`${n(e,`B`,`N`)}, ${n(t,`Đ`,`T`)}`}var pp=e=>document.getElementById(e),mp=[`sat`,`pol`,`night`],hp={continent:`Châu lục`,ocean:`Đại dương`,sea:`Biển, vịnh`,island:`Đảo`,range:`Dãy núi`,desert:`Sa mạc`,river:`Sông`,lake:`Hồ`,peninsula:`Bán đảo`,plateau:`Cao nguyên`,plain:`Đồng bằng`},gp={on:!1,fade:0};function _p({universe:e,hud:t,speech:n,time:r,zenith:i}){let o=new Rf({universe:e,hud:t}),s=new Bf({earth:e.solar.earth,renderer:e.engine.renderer,quality:e.engine.quality}),c=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent),l=new qf({earth:e.solar.earth,renderer:e.engine.renderer,mobile:c||e.engine.quality===`low`}),u=pp(`terrain-credit`),d=!1;l.on(e=>{e===`offline`&&!d&&o.camDist<1.5&&(d=!0,t.toast(t.kid?`Muốn xem núi non thật rõ thì máy cần nối mạng Internet nhé!`:`Không tải được ảnh vệ tinh chi tiết (cần Internet; trang xem thử trên claude.ai chặn ảnh ngoài). Đang dùng ảnh nhúng sẵn.`,4200))});let f=Rd(()=>pn(()=>import(`./Landing-BnpV1CSB.js`).then(i=>new i.Landing({universe:e,hud:t,speech:n,time:r,terrain:l})),__vite__mapDeps([25,1,26,4,27]),import.meta.url),{name:`landing`,stub:{active:!1}}),p=pp(`atmo-q`),m=t=>{t!==`auto`&&!ja[t]&&(t=`auto`),Pa(t);let n=Ia(e.engine,t);return e.solar.earth.setAtmoQuality(n),p&&(p.value=t),n};p&&(p.value=Na(),p.onchange=e=>{let n=m(e.target.value);t.toast(`Khí quyển: ${n.vi}${e.target.value===`auto`?` (tự chọn theo máy)`:``}${n.cloud?` · có mây khối`:` · mây phẳng, nhẹ máy`}`,2600)});let h=Rd(()=>Promise.all([pn(()=>import(`./WeatherLayer-DM-AF0XN.js`),__vite__mapDeps([28,1,2]),import.meta.url),pn(()=>import(`./WeatherUI-CwuxfAEA.js`),[],import.meta.url)]).then(([n,r])=>new r.WeatherUI({layer:new n.WeatherLayer({earth:e.solar.earth,mobile:c||e.engine.quality===`low`}),hud:t,onFly:()=>o.goTo(16,112,{dist:2.6})})),{name:`weather`,idle:[`frame`,`refresh`,`render`,`update`],stub:{active:!1}}),g=new a(new Uint8Array(4),1,1);g.needsUpdate=!0;let _=null;pp(`eb-weather`).onclick=()=>h.toggle();let v=new ip({map:o,hud:t,speech:n}),y=pp(`earth-bar`),b={map:o,zenith:{open:e=>{up.set(e),i.open()}}},x=[...y.querySelectorAll(`[data-style]`)];x.forEach(e=>e.onclick=()=>o.setStyle(e.dataset.style)),o.on(`style`,e=>{x.forEach(t=>t.classList.toggle(`on`,t.dataset.style===e)),document.body.classList.toggle(`pol-map`,e===`pol`),e!==`pol`&&(o.selectCountry(null),v.active&&v.stop()),e===`pol`&&t.toast(t.kid?`Quả địa cầu các nước: bé bấm vào một nước để biết tên nhé!`:`Quả địa cầu các nước · bấm vào một nước để xem thông tin`,3200)}),pp(`eb-zenith`).onclick=()=>i.open();let S=pp(`eb-tilt`);try{localStorage.getItem(`dtv-tilt`)===`0`&&(S.checked=!1)}catch{}e.tiltOn=S.checked,S.onchange=t=>{e.tiltOn=t.target.checked;try{localStorage.setItem(`dtv-tilt`,t.target.checked?`1`:`0`)}catch{}};let C=pp(`eb-names`);C.checked=o.allNames,C.onchange=e=>o.setAllNames(e.target.checked),pp(`eb-quiz`).onclick=()=>v.active?v.stop():v.start(),o.on(`country`,e=>{e?e.special?t.showCard(rp(e.special,b)):(t.showCard(np(e,b)),t.mobile&&t.mobile.matches&&t.toast(`${e.vi} · ${e.en} — mở bảng thông tin để xem thêm`,2600)):t.clearCard()}),o.on(`click`,({lat:e,lon:n})=>{if(h.active&&o.style!==`pol`){let r=up.nearest(e,n),i=r.km<40?r.place.name:r.km<150?`gần ${r.place.name}`:fp(e,n);if(t.showCard(h.pointCard(e,n,i)),t.mobile&&t.mobile.matches){let r=h.readout(e,n);t.toast(`${i}${r?` · `+r:``} — mở bảng thông tin để xem dự báo 7 ngày`,4200)}return}if(o.style===`pol`||v.active)return;let r=up.nearest(e,n);t.toast(`${fp(e,n)}${r.km<150?` · gần ${r.place.name}`:``}`,2600)}),t.onLabels=e=>{o.labelsOn=e,o.camKey=``};let w=()=>{e.mode&&e.exitMode(),e.solar.earth.tideMode&&e.goLevel(`earth`)},T=(e,t,n,r=1.35)=>{w(),n&&o.setPin(e,t,n),o.goTo(e,t,{dist:r})},E={async weather(e){let t={storm:[16,118,2.3],cold:[34,108,2.6],monsoon:[18,100,2.8]}[e]||[16.46,107.59,2.4];await h.__ensure(),h.active||h.toggle(!0),h.L.layers.field=e===`cold`?`temp`:e===`storm`?null:h.L.layers.field,h.sync&&h.sync(),T(t[0],t[1],``,t[2])},globe(e){let[t,n,i,a]=String(e||``).split(`,`),o=parseFloat(t),s=parseFloat(n);if(!isFinite(o)||!isFinite(s))return T(16.46,107.59,``,2.4);isFinite(+i)&&+i>0&&(r.jd=It(+i),r.playing&&r.toggle(),r.emit()),T(o,s,a?decodeURIComponent(a):``,2.3)},country(e){w(),o.setStyle(`pol`),o.load().then(()=>o.selectCountry(e||`VNM`,{fly:!0})).catch(()=>{})},map(e){w(),T(16.46,107.59,``,2.7),o.setStyle(mp.includes(e)?e:`pol`)},place(e){let[t,n,...r]=String(e).split(`,`);T(parseFloat(t),parseFloat(n),decodeURIComponent(r.join(`,`)),1.3)},vn(e){(e===`hoang-sa`||e===`truong-sa`)&&Wl(`vn`,e,{ms:1e4,acts:1});let n=kf.find(t=>t.id===e)||kf[0];T(n.lat,n.lon,``,1.3),t.showCard(rp(n,b))},land(e){let t=String(e||`hue`),n=Yf.find(e=>e.id===t.split(`:`)[0]);if(n||!/^-?[\d.]+,/.test(t)){let[e,r]=t.split(`:`);return f.start(n||Yf[0],{when:r||(e===t&&!n?e:void 0)})}let[r,i,a,o,s]=t.split(`,`),c=parseFloat(r),l=parseFloat(i);if(!isFinite(c)||!isFinite(l))return f.start(Yf[0]);let u=up.nearest(c,l),d=o?decodeURIComponent(o):u&&u.km<40?u.place.name:fp(c,l);f.start({id:`custom`,vi:d,kid:d,lat:c,lon:l,head:90},{when:a||void 0,head:isFinite(parseFloat(s))?parseFloat(s):void 0})},geoquiz(){w(),(e.selected!==`earth`||e.realm!==`solar`)&&T(16.46,107.59,``,2.6),v.start()}};_f.add({id:`tool:pol`,group:`mode`,vi:`Quả địa cầu các nước`,en:`Political globe`,kid:`Quả địa cầu các nước`,keys:`ban do chinh tri quoc gia bien gioi the gioi dia ly`,hint:`Mỗi nước một màu, bấm để xem thủ đô, dân số, diện tích`,color:`#8fc98a`,go:()=>E.map(`pol`),rank:2},{id:`tool:night`,group:`mode`,vi:`Trái Đất ban đêm`,en:`Earth at night`,keys:`den thanh pho dem`,hint:`Đèn thành phố trên toàn cầu`,color:`#ffd76a`,go:()=>E.map(`night`),rank:3},{id:`tool:land`,group:`mode`,vi:`Hạ cánh xuống Trái Đất`,en:`Land on Earth (sky from below)`,kid:`Hạ cánh xuống Trái Đất`,keys:`ha canh bay xuong bau troi xanh hoang hon binh minh khi quyen tan xa rayleigh mie may chan troi`,hint:`Từ quỹ đạo xuống 2 km: trời xanh, hoàng hôn, mây khối`,color:`#7fc8ff`,go:()=>E.land(`hue`),rank:1},...Yf.map(e=>({id:`land:`+e.id,group:`mode`,vi:`Hạ cánh xuống `+e.vi,keys:`ha canh bau troi `+e.id.replace(`-`,` `),hint:`Bầu trời nhìn từ độ cao 2 km`,color:`#7fc8ff`,go:()=>E.land(e.id),rank:2})),{id:`land:sunset`,group:`mode`,vi:`Ngắm hoàng hôn ở Huế`,en:`Sunset over Hue`,keys:`hoang hon chieu toi mat troi lan do cam`,hint:`Hạ cánh lúc Mặt Trời còn cao 2°`,color:`#ffb547`,go:()=>E.land(`hue:sunset`),rank:2},{id:`tool:geoquiz`,group:`mode`,vi:`Trò chơi: Tìm nước trên quả địa cầu`,en:`Find the country`,keys:`do vui dia ly quoc gia`,hint:`5 câu, bấm đúng nước được hỏi`,color:`#8fc98a`,go:()=>E.geoquiz(),rank:3}),_f.provide(()=>{let e=[];for(let t of kf)e.push({id:`vn:`+t.id,group:`geo`,vi:t.vi,en:t.en,keys:`${t.id} paracel spratly bien dong dao quan dao ${t.islands.map(e=>e[0]).join(` `)}`,hint:t.admin,color:`#ffd76a`,go:()=>E.vn(t.id),rank:0});for(let t of wf.COUNTRIES)e.push({id:`country:`+t.a3,group:`geo`,vi:t.vi,en:t.en,keys:`${t.a3} ${t.cap?t.cap.vi+` `+t.cap.en:``} nuoc quoc gia`,hint:`${t.type} · ${t.cont}${t.cap?` · thủ đô `+t.cap.vi:``}`,color:`#8fc98a`,go:()=>E.country(t.a3),rank:t.a3===`VNM`?0:1+t.rank*.6});for(let t of Af)e.push({id:`vnp:`+t.vi,group:`geo`,vi:t.vi,keys:`tinh thanh pho viet nam`,hint:t.city?`Thành phố trực thuộc trung ương · Việt Nam`:`Tỉnh · Việt Nam`,color:`#ff8a7a`,go:()=>T(t.lat,t.lon,t.vi,1.14),rank:2});for(let t of jf)e.push({id:`vnx:`+t.vi,group:`geo`,vi:t.vi,en:t.en,keys:`viet nam dia danh`,hint:`Địa danh Việt Nam`,color:`#ff8a7a`,go:()=>T(t.lat,t.lon,t.vi,1.12),rank:3});for(let t of kf)for(let[n,r,i]of t.islands)e.push({id:`vni:`+n,group:`geo`,vi:n,keys:t.short,hint:t.short+` · Việt Nam`,color:`#ffd76a`,go:()=>T(r,i,n,1.1),rank:3});for(let t of wf.CITIES){if(t.a3===`VNM`)continue;let n=wf.COUNTRIES.find(e=>e.a3===t.a3);e.push({id:`city:${t.vi}:${t.a3}`,group:`geo`,vi:t.vi,en:t.en,keys:`thanh pho`,hint:`${t.cap?`Thủ đô`:`Thành phố`}${n?` · `+n.vi:``}`,color:`#cfd8ff`,go:()=>T(t.lat,t.lon,t.vi,1.2),rank:4+t.rank*.3})}let t=new Set;for(let n of wf.GEO_FEATURES)t.has(n.vi)||(t.add(n.vi),e.push({id:`geo:`+n.vi,group:`geo`,vi:n.vi,en:n.en,hint:hp[n.kind]||`Địa danh`,color:`#7fc6c2`,go:()=>T(n.lat,n.lon,n.kind===`continent`||n.kind===`ocean`?``:n.vi,n.kind===`continent`||n.kind===`ocean`?3:1.5),rank:3+n.rank}));return e});let D=0;return{map:o,quiz:v,routes:E,goPlace:T,cycleStyle(){!e.mode&&e.realm===`solar`&&e.selected===`earth`&&o.active()?o.setStyle(mp[(mp.indexOf(o.style)+1)%mp.length]):E.map(`pol`)},detail:s,terrain:l,weather:h,landing:f,setAtmoQuality:m,update(t,n){o.update(t,n);let r=!e.mode&&e.realm===`solar`&&!e.solar.earth.tideMode;if(s.update(t,o.camDist,r),l.update(t,n,o.camDist,r&&e.selected===`earth`?(1-o.pol)*(1-o.night):0),l.coverage>.02){let t=e.solar.earth.clouds.material.uniforms.uOpacity;t.value*=1-.95*l.coverage}let i=null,a=h.__loaded?h.L:gp;if(a.on){let t=e.solar.earth.spin;t.updateWorldMatrix(!0,!1),i=n.position.clone().applyMatrix4(t.matrixWorld.clone().invert()),a.setView(i)}if(a!==gp&&a.update(t,o.camDist,r&&e.selected===`earth`&&o.style!==`pol`,i),a.fade>.01){e.solar.earth.clouds.material.uniforms.uOpacity.value*=1-a.fade;let t=e.solar.earth.surface.material.uniforms.brcMap;a.fade>.5&&t.value!==g&&(_=t.value,t.value=g)}else _&&(e.solar.earth.surface.material.uniforms.brcMap.value=_,_=null);e.solar.earth.applyCloudLOD(a.fade);let c=.02;if(l.coverage>.5){let e=n.position.clone().applyMatrix4(l.inv).normalize();c=(l.groundKm(e)+12)/6371}let d=e.earthMinAlt??.02;e.earthMinAlt=c>d?d+(c-d)*Math.min(1,t*1.5):c,e.selected===`earth`&&e.realm===`solar`&&!e.mode&&(e.groundAlt??9)<100/6371&&Gl(`low`,`earth`);let f=l.coverage>.05&&o.camDist<1.6;if(u&&u.hidden===f&&(u.hidden=!f,f&&(u.textContent=l.credit())),D++%4)return;h.frame(!e.mode&&e.realm===`solar`&&!e.switching);let p=o.active()&&e.selected===`earth`&&!e.switching&&o.camDist<9;y.hidden===p&&(y.hidden=!p,document.body.classList.toggle(`earth-bar-on`,p),!p&&v.active&&v.stop())}}}var vp=Object.freeze({name:`Võ Lê Tấn Hữu`,role:`Tác giả, thiết kế nội dung và định hướng khoa học`,place:`Huế, Việt Nam`,since:2026,email:`tanhuuk33hh@gmail.com`,emailNote:`Mời góp ý những chỗ chưa đúng và trao đổi ý tưởng để Đài Thiên Văn 3D hoàn thiện hơn.`,website:``,message:`Đài Thiên Văn 3D được làm để các em học sinh và mọi người yêu khoa học khám phá vũ trụ miễn phí, bằng tiếng Việt.`,license:`CC BY-NC-SA 4.0`,licenseNote:`Được dùng miễn phí cho học tập, giảng dạy, phi thương mại; khi chia sẻ hoặc sửa đổi phải ghi tên tác giả và giữ nguyên giấy phép.`,tools:`Three.js, Vite; lập trình với sự hỗ trợ của trợ lý AI Claude (Anthropic).`}),yp=`© ${vp.since}${new Date().getFullYear()>vp.since?`–`+new Date().getFullYear():``} ${vp.name}`,bp=`dtv-author`;function xp(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0).toString(36)}var Sp=class{constructor({hud:e,speech:t}){this.hud=e,this.speech=t,this.sum=xp(vp.name+vp.since),this.modal=new nf({id:`author`,kicker:`Đài Thiên Văn 3D`,title:`Tác giả`}),_f.add({id:`tool:author`,group:`mode`,vi:`Tác giả`,en:`About the author`,keys:`tac gia gioi thieu ban quyen ${vp.name}`,hint:`${vp.name} · ${vp.license}`,color:`#ffd36a`,go:()=>this.open(),rank:4}),this.stampPage(),this.guard(),console.info(`%cĐài Thiên Văn 3D%c\n${yp} · ${vp.license}\n${vp.licenseNote}`,`font:700 16px sans-serif;color:#ffb547`,`font:12px sans-serif`)}open(){this.modal.open(),this.render()}render(){let e=vp,t=this.hud.kid;this.modal.body.innerHTML=`
      <div class="au-card" data-sig="${bp}">
        <div class="au-mark" aria-hidden="true"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="10" class="lo-sun"/><ellipse cx="60" cy="60" rx="46" ry="17" class="lo-path"/><circle cx="106" cy="60" r="4.5" class="lo-planet"/></svg></div>
        <div>
          <p class="kicker">${t?`Người làm ra Đài Thiên Văn 3D`:tf(e.role)}</p>
          <h3 class="au-name">${tf(e.name)}</h3>
          ${e.place?`<p class="au-place">${tf(e.place)}</p>`:``}
        </div>
      </div>
      ${e.message?`<p class="ph-text au-msg">${tf(e.message)}</p>`:``}
      <dl class="kv au-kv">
        ${e.email?`<dt>Góp ý, trao đổi</dt><dd><a href="mailto:${tf(e.email)}?subject=G%C3%B3p%20%C3%BD%20%C4%90%C3%A0i%20Thi%C3%AAn%20V%C4%83n%203D">${tf(e.email)}</a></dd>`:``}
        ${e.website?`<dt>Trang chính thức</dt><dd><a href="${tf(e.website)}" target="_blank" rel="noopener">${tf(e.website.replace(/^https?:\/\//,``))}</a></dd>`:``}
        <dt>Bản quyền</dt><dd>${tf(yp)}</dd>
        <dt>Giấy phép</dt><dd>${tf(e.license)}</dd>
      </dl>
      ${e.email&&e.emailNote?`<p class="au-mail">${tf(e.emailNote)} <a class="chip solid" href="mailto:${tf(e.email)}?subject=G%C3%B3p%20%C3%BD%20%C4%90%C3%A0i%20Thi%C3%AAn%20V%C4%83n%203D">Gửi góp ý</a></p>`:``}
      <p class="tool-note">${tf(e.licenseNote)}</p>
      ${t?``:`<h3>Công cụ và dữ liệu</h3><p class="tool-note">${tf(e.tools)} Dữ liệu và ảnh của bên thứ ba (NASA, JPL, Natural Earth, PALEOMAP, NASA Exoplanet Archive…) giữ nguyên giấy phép của nguồn — xem tệp README đi kèm mã nguồn.</p>`}
      <p class="au-sum">Mã kiểm tra: ${this.sum}</p>`}stampPage(){let e=(e,t)=>{let n=document.querySelector(`meta[name="${e}"]`);n||(n=document.createElement(`meta`),n.name=e,document.head.appendChild(n)),n.content=t};e(`author`,vp.name),e(`copyright`,`${yp} · ${vp.license}`)}footerHTML(){return`<p class="ex-author" data-sig="${bp}">Đài Thiên Văn 3D · <button class="linkish" data-author>Tác giả và góp ý</button></p>`}guard(){let e=()=>{let e=document.querySelector(`.top-actions`)||document.getElementById(`btn-full`)?.parentElement;if(!e)return;let t=document.getElementById(`btn-author`);t&&t.parentElement===e||(t=document.createElement(`button`),t.id=`btn-author`,t.className=`icon-btn`,t.title=`Tác giả: ${vp.name}`,t.setAttribute(`aria-label`,`Tác giả`),t.innerHTML=`<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 20c1.2-3.8 4-5.6 7.2-5.6s6 1.8 7.2 5.6"/></svg>`,e.insertBefore(t,document.getElementById(`btn-full`))),t.onclick=()=>this.open(),getComputedStyle(t).display===`none`&&!document.body.classList.contains(`hud-off`)&&t.style.setProperty(`display`,`grid`,`important`),xp(vp.name+vp.since)!==this.sum&&location.reload()};e(),new MutationObserver(()=>{clearTimeout(this.t),this.t=setTimeout(e,400)}).observe(document.body,{childList:!0,subtree:!0}),document.addEventListener(`click`,e=>{e.target instanceof Element&&e.target.closest(`[data-author]`)&&this.open()})}},Cp=new Set([`laniakea`,`lan-virgo-sc`,`lan-ga-r`,`lan-hc`,`lan-pi`,`lan-south-sc`,`lan-pp`,`lan-zoa`,`lan-motion`]),wp=[[`Siêu đám Laniakea`,`≈ 520 triệu`,`Tully và cs., Nature 2014`,`Lưu vực hút chứa Ngân Hà; định nghĩa theo dòng chảy`],[`Bức tường Sloan (Sloan Great Wall)`,`≈ 1,4 tỷ`,`Gott và cs., 2003 (khảo sát SDSS)`,`Từng là cấu trúc lớn nhất được biết`],[`Quipu`,`> 1,3 tỷ (> 400 Mpc), ≈ 2 × 10¹⁷ Mặt Trời`,`Böhringer và cs., Astronomy & Astrophysics 2025`,`Lớn nhất trong vũ trụ GẦN (130 – 250 Mpc), vẽ bằng đám thiên hà phát tia X`],[`Vòng Lớn (Big Ring)`,`≈ 1,3 tỷ`,`Lopez và cs., 2024`,`Còn tranh luận — có thể là ngẫu nhiên thống kê`],[`Cung Khổng Lồ (Giant Arc)`,`≈ 3,3 tỷ`,`Lopez và cs., 2021`,`Còn tranh luận`],[`Bức tường Vĩ đại Vũ Tiên – Bắc Miện`,`≈ 10 tỷ`,`Horváth và cs., 2014 (từ chớp tia gamma)`,`Rất tranh luận — dữ liệu thưa, nhiều nhóm nghi ngờ`]],Tp=class{constructor({hud:e,speech:t,universe:n}){this.hud=e,this.speech=t,this.u=n,this.modal=new nf({id:`laniakea-panel`,kicker:`Cấp 7 · Siêu đám thiên hà`,title:`Laniakea — "bầu trời bao la"`,wide:!0}),_f.add({id:`tool:laniakea`,group:`deep`,vi:`Tìm hiểu Siêu đám Laniakea`,en:`Laniakea Supercluster`,keys:`laniakea sieu dam supercluster great attractor vung hut lon luu vuc dong chay shapley quipu cau truc lon nhat`,hint:`Siêu đám chứa Ngân Hà · 520 triệu năm ánh sáng · bay tới và tìm hiểu`,color:`#ffb38a`,go:()=>this.go(!0),rank:2}),_f.add({id:`tool:biggest`,group:`deep`,vi:`Cấu trúc lớn nhất vũ trụ`,en:`Largest structures`,keys:`lon nhat quipu sloan great wall hercules corona borealis giant arc big ring`,hint:`So sánh Laniakea, Bức tường Sloan, Quipu…`,color:`#ffb38a`,go:()=>this.open(`lon-nhat`),rank:3})}go(e=!1,t){this.u.goLevel(`laniakea`),e&&setTimeout(()=>this.open(t),1400)}has(e){return Cp.has(e)}infoHtml(e){if(!Cp.has(e)||!this.u.cosmos.lan)return``;let t=this.u.cosmos.lan.show,n=this.hud.kid,r=(e,n)=>`<button class="chip${t[e]?` on`:``}" data-lan="${e}" aria-pressed="${t[e]}">${n}</button>`;return`<div class="lan-tools">
      <button class="chip solid" data-lan-open>${n?`Nghe kể về Laniakea`:`Tìm hiểu đầy đủ`}</button>
      <div class="ex-chips">${r(`lines`,n?`Dòng chảy`:`Đường dòng`)}${r(`envelope`,n?`Biên giới`:`Ranh giới lưu vực`)}${r(`neighbors`,n?`Nước láng giềng`:`Dòng láng giềng`)}${r(`zoa`,n?`Tấm rèm Ngân Hà`:`Vùng bị che khuất`)}</div>
      <p class="tool-note">${n?`Đường cam chảy về Laniakea, đường xanh chảy sang nước khác. Mũi tên vàng: Ngân Hà đang bay về đâu.`:`Cam: dòng chảy về Vùng Hút Lớn · xanh: sang láng giềng · vàng: hướng trôi thật của Nhóm Địa phương (lưỡng cực CMB). Hình dạng là mô hình minh họa.`}</p>
    </div>`}bindInfo(e){let t=this.u.cosmos&&this.u.cosmos.lan;if(!t)return;e.querySelectorAll(`[data-lan]`).forEach(e=>{e.onclick=()=>{let n=e.dataset.lan;t.setShow(n,!t.show[n]),e.classList.toggle(`on`,t.show[n]),e.setAttribute(`aria-pressed`,String(t.show[n]))}});let n=e.querySelector(`[data-lan-open]`);n&&(n.onclick=()=>this.open())}open(e){if(this.modal.open(),this.render(),e){let t=this.modal.body.querySelector(`#lan-${e}`);t&&t.scrollIntoView({block:`start`})}}render(){let e=this.hud.kid;this.modal.body.innerHTML=e?this.kidHtml():this.adultHtml(),this.modal.body.querySelectorAll(`[data-say]`).forEach(e=>e.onclick=()=>this.speech.speak(e.dataset.say)),this.modal.body.querySelectorAll(`[data-fly]`).forEach(e=>e.onclick=()=>{this.modal.close();let t=e.dataset.fly;t===`level:web`?this.u.goLevel(`web`):t===`level:local`?this.u.goLevel(`local`):this.u.select(t)})}kidHtml(){let e=`Nhà của bé ở Trái Đất. Trái Đất quay quanh Mặt Trời. Mặt Trời là một trong hàng tỷ ngôi sao của Ngân Hà. Ngân Hà sống trong một khu phố nhỏ tên là Nhóm Địa phương. Và khu phố ấy lại nằm trong một đất nước khổng lồ của các thiên hà, tên là Laniakea, nghĩa là bầu trời bao la. Ở đất nước này, khoảng một trăm nghìn thiên hà cùng trôi về một nơi gọi là Vùng Hút Lớn, giống như các dòng suối cùng chảy ra một con sông.`;return`
      <p class="ph-text">${e} <button class="chip speak-btn" data-say="${e}">Nghe đọc</button></p>
      <h3>Địa chỉ vũ trụ của bé</h3>
      <ol class="lan-addr">${[[`Trái Đất`,`ngôi nhà`],[`Hệ Mặt Trời`,`gia đình`],[`Ngân Hà`,`thành phố sao`],[`Nhóm Địa phương`,`khu phố`],[`Laniakea`,`đất nước`],[`Vũ trụ quan sát được`,`cả thế giới bé thấy được`]].map(([e,t])=>`<li><b>${e}</b> <span>— ${t}</span></li>`).join(``)}</ol>
      <h3>Vì sao thiên hà lại "chảy"?</h3>
      <p class="ph-text">Chỗ nào có nhiều thiên hà và vật chất tối thì lực hút mạnh hơn. Các thiên hà xung quanh bị kéo dần về đó, rất rất chậm theo mắt người, nhưng thật ra nhanh hàng trăm km mỗi giây! Ngân Hà của chúng ta đang bay khoảng 600 km mỗi giây.</p>
      <h3>Tấm rèm Ngân Hà</h3>
      <p class="ph-text">Vùng Hút Lớn nằm ngay sau dải sáng Ngân Hà trên bầu trời. Bụi và sao che mất, nên các nhà khoa học phải dùng "mắt đặc biệt" như tia X và sóng vô tuyến để nhìn xuyên qua.</p>
      <h3>Laniakea có phải to nhất không?</h3>
      <p class="ph-text">Chưa phải đâu! Người ta còn tìm thấy những chuỗi đám thiên hà dài gấp đôi, gấp ba, như "Quipu" — tên lấy từ chiếc dây thắt nút để đếm số của người Inca. Và cả mạng lưới thiên hà còn lớn hơn nữa.</p>
      <h3>Nghĩ tiếp nhé</h3>
      <p class="ph-text">Nếu Ngân Hà đang bay 600 km mỗi giây, sao ta không thấy gió thổi? (Gợi ý: cả Trái Đất, Mặt Trời và mọi thứ quanh ta cùng bay theo.)</p>
      <p class="ex-chips"><button class="chip" data-fly="lan-ga-r">Bay tới Vùng Hút Lớn</button><button class="chip" data-fly="lan-motion">Ngân Hà bay về đâu?</button><button class="chip" data-fly="level:web">Bay xa hơn: mạng vũ trụ</button></p>`}adultHtml(){return`
      <p class="ph-text"><b>Laniakea</b> (tiếng Hawaii: <i>lani</i> — trời, <i>ākea</i> — bao la) là siêu đám thiên hà chứa Ngân Hà, do nhóm Cosmicflows công bố năm 2014. Điểm mới không nằm ở việc "tìm thấy" thêm thiên hà, mà ở <b>cách định nghĩa</b>: một siêu đám là một <b>lưu vực hút</b> — vùng mà mọi thiên hà bên trong đều đang trôi về cùng một chỗ.</p>
      <dl class="kv">${Ys.stats.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)}</dl>

      <h3 id="lan-dia-chi">Địa chỉ vũ trụ</h3>
      <div class="tool-table"><table><thead><tr><th>Cấp</th><th>Cỡ</th></tr></thead><tbody>
        <tr><td>Trái Đất</td><td>12 742 km</td></tr>
        <tr><td>Hệ Mặt Trời (tới đám mây Oort)</td><td>≈ 3 năm ánh sáng</td></tr>
        <tr><td>Ngân Hà (đĩa sao)</td><td>≈ 100 000 năm ánh sáng</td></tr>
        <tr><td>Nhóm Địa phương</td><td>≈ 10 triệu năm ánh sáng</td></tr>
        <tr><td>Siêu đám Xử Nữ (nhánh của Laniakea)</td><td>≈ 110 triệu năm ánh sáng</td></tr>
        <tr><td><b>Siêu đám Laniakea</b></td><td><b>≈ 520 triệu năm ánh sáng</b></td></tr>
        <tr><td>Có thể: lưu vực Shapley (2024, còn tranh luận)</td><td>lớn gấp ~10 lần thể tích Laniakea</td></tr>
        <tr><td>Vũ trụ quan sát được</td><td>≈ 93 tỷ năm ánh sáng</td></tr>
      </tbody></table></div>

      <h3 id="lan-dong-chay">Vẽ ranh giới bằng dòng chảy</h3>
      <p class="ph-text">Mỗi thiên hà có hai chuyển động: trôi ra xa do vũ trụ giãn nở (định luật Hubble) và một <b>vận tốc lạ</b> (peculiar velocity) do lực hút của các vùng đặc xung quanh. Đo khoảng cách độc lập với độ dịch đỏ (Tully–Fisher, sao biến quang Cepheid, siêu tân tinh Ia…) rồi trừ đi phần giãn nở sẽ còn lại vận tốc lạ. Từ ≈ 8 000 vận tốc như vậy, nhóm của Tully dựng lại trường vận tốc và vẽ các <b>đường dòng</b>. Giống như nước mưa trên sườn núi: nơi các đường dòng tách sang hai phía là "đường phân thủy" — ranh giới của Laniakea.</p>
      <p class="tool-note">Trong cảnh này: vị trí các đám thiên hà theo tọa độ thiên hà (l, b) và khoảng cách thật; đường dòng và mặt ranh giới tính từ một mô hình lực hút đơn giản (vài vùng hút dạng Plummer, lực tắt dần ở xa) được chỉnh để có cỡ giống bản đồ thật — <b>không phải</b> tái dựng từ dữ liệu Cosmicflows. Mũi tên vàng là số đo thật.</p>

      <h3 id="lan-cau-truc">Các phần của Laniakea</h3>
      <ul class="ph-list">
        <li><b>Siêu đám Xử Nữ</b> — nhánh có Nhóm Địa phương, tâm là Cụm Xử Nữ (≈ 54 triệu năm ánh sáng). Trước 2014 được gọi là "Siêu đám Địa phương".</li>
        <li><b>Siêu đám Trường Xà – Bán Nhân Mã</b> — đông thiên hà nhất, nối thẳng với Vùng Hút Lớn.</li>
        <li><b>Siêu đám Khổng Tước – Ấn Đệ An</b> — bức tường thiên hà dài ≈ 215 triệu năm ánh sáng.</li>
        <li><b>Siêu đám Phương Nam</b> — Cụm Lò Luyện, nhóm Kiếm Ngư, đám mây Ba Giang.</li>
        <li><b>Vùng Hút Lớn</b> — nơi các dòng chảy đổ về, quanh Cụm Củ Xích (Abell 3627), cách ta ≈ 220 – 250 triệu năm ánh sáng.</li>
      </ul>
      <p class="ex-chips"><button class="chip" data-fly="lan-virgo-sc">Siêu đám Xử Nữ</button><button class="chip" data-fly="lan-ga-r">Vùng Hút Lớn</button><button class="chip" data-fly="lan-hc">Trường Xà – Bán Nhân Mã</button><button class="chip" data-fly="lan-pi">Khổng Tước – Ấn Đệ An</button><button class="chip" data-fly="lan-pp">Láng giềng Anh Tiên – Song Ngư</button></p>

      <h3 id="lan-che-khuat">Vì sao Vùng Hút Lớn khó thấy?</h3>
      <p class="ph-text">Nó nằm ngay sau mặt phẳng Ngân Hà (vĩ độ thiên hà gần 0°). Bụi, khí và sao của đĩa Ngân Hà che khoảng 1/5 bầu trời đối với ánh sáng nhìn thấy — gọi là <b>vùng bị che khuất</b> (bật "Vùng bị che khuất" để xem nêm ±10°). Tia X (khí nóng trong đám thiên hà), sóng vô tuyến 21 cm của hydro và hồng ngoại giúp lộ ra Cụm Củ Xích và Bức tường Củ Xích phía sau.</p>

      <h3 id="lan-chuyen-dong">Ngân Hà đang trôi bao nhanh?</h3>
      <p class="ph-text">Bức xạ nền vi sóng (CMB) phía trước ấm hơn, phía sau lạnh hơn khoảng 0,1 % do hiệu ứng Doppler. Từ "lưỡng cực" này, Nhóm Địa phương chuyển động ≈ 627 ± 22 km/s về phía (l 276°, b 30°) — tức khoảng 20 tỷ km mỗi năm. Lực kéo tới từ Vùng Hút Lớn, Siêu đám Shapley xa hơn, cộng với "lực đẩy" biểu kiến của các khoảng trống phía sau (Dipole Repeller, Hoffman và cs., 2017).</p>

      <h3 id="lan-so-phan">Laniakea có tồn tại mãi?</h3>
      <p class="ph-text">Không. Laniakea <b>không bị ràng buộc hấp dẫn</b>: dưới tác dụng của năng lượng tối, phần lớn các nhánh của nó sẽ bị kéo xa nhau dần. Chỉ những cấu trúc nhỏ hơn, đặc hơn như Nhóm Địa phương hay Cụm Xử Nữ mới giữ được nhau lâu dài.</p>

      <h3 id="lan-2024">Cập nhật 2024: có thể còn lớn hơn</h3>
      <p class="ph-text">Với dữ liệu Cosmicflows-4 (≈ 56 000 thiên hà), Valade và cộng sự (<i>Nature Astronomy</i>, 9/2024) tính lưu vực hút theo xác suất. Kết quả nghiêng nhẹ về khả năng Laniakea chỉ là một phần của <b>lưu vực Shapley</b> rộng gấp khoảng 10 lần thể tích. Đây là kết luận theo xác suất, sai số khoảng cách còn lớn — <b>còn tranh luận</b>, chưa thay thế hẳn Laniakea.</p>

      <h3 id="lan-lon-nhat">Laniakea có phải cấu trúc lớn nhất?</h3>
      <p class="ph-text">Không. Laniakea là cấu trúc lớn nhất <b>chứa chúng ta</b> được định nghĩa rõ, nhưng đã có nhiều cấu trúc dài hơn được công bố. Cách định nghĩa "một cấu trúc" khác nhau giữa các nhóm, và mô hình chuẩn dự đoán ở thang trên khoảng một tỷ năm ánh sáng vũ trụ gần như đều nhau, nên các cấu trúc dài hơn thế vẫn đang được kiểm chứng.</p>
      <div class="tool-table"><table><thead><tr><th>Cấu trúc</th><th>Chiều dài (năm ánh sáng)</th><th>Công bố</th><th>Ghi chú</th></tr></thead><tbody>
        ${wp.map(e=>`<tr>${e.map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``)}
      </tbody></table></div>
      <p class="tool-note">Lớn hơn tất cả là chính <b>mạng vũ trụ</b> — tấm lưới sợi và khoảng trống trải khắp vũ trụ quan sát được, nhưng nó không phải "một vật".</p>
      <p class="ex-chips"><button class="chip" data-fly="level:web">Bay tới mạng vũ trụ</button><button class="chip" data-fly="shapley">Siêu đám Shapley</button><button class="chip" data-fly="coma">Cụm Hậu Phát</button></p>

      <h3>Nguồn</h3>
      <ul class="ph-list tool-note">
        <li>Tully R. B., Courtois H., Hoffman Y., Pomarède D. — <i>The Laniakea supercluster of galaxies</i>, Nature 513 (2014) 71–73.</li>
        <li>Valade A. và cs. — <i>Identification of basins of attraction in the local Universe</i>, Nature Astronomy 8 (2024) 1610.</li>
        <li>Böhringer H. và cs. — <i>Unveiling the largest structures in the nearby Universe: Discovery of the Quipu superstructure</i>, A&amp;A (2025), arXiv:2501.19236.</li>
        <li>Kogut A. và cs. — <i>Dipole anisotropy in the COBE DMR first-year sky maps</i>, ApJ 419 (1993) 1.</li>
        <li>Hoffman Y. và cs. — <i>The dipole repeller</i>, Nature Astronomy 1 (2017) 0036.</li>
      </ul>`}},Ep=`./gaia/`,Dp=8,Op=null;async function kp(e){let t=await fetch(e,{cache:`no-cache`});if(!t.ok)return null;let n=await t.text();return n.trim().startsWith(`{`)?JSON.parse(n):null}async function Ap(e){let t=await fetch(e);if(!t.ok||(t.headers.get(`content-type`)||``).includes(`text/html`))return null;let n=await t.arrayBuffer();return!n.byteLength||n.byteLength%32?null:new Float32Array(n)}function jp(){return Op||(Op=(async()=>{let e=await kp(Ep+`manifest.json`);if(!e||!e.parts)return null;let t={};await Promise.all([`near`,`cepheids`,`ob`].filter(t=>e.parts[t]).map(async e=>{try{let n=await Ap(Ep+e+`.bin`);n&&(t[e]=n)}catch(t){console.warn(`[gaia] không đọc được`,e,t)}}));let n=Object.fromEntries(Object.entries(t).map(([e,t])=>[e,t.length/Dp]));return{manifest:e,release:e.release||``,parts:t,counts:n,sky:e.parts.sky?Ep+`sky_gal.webp`:null,skyEqu:e.parts.sky?Ep+`sky_equ.webp`:null}})().catch(e=>(console.info(`[gaia] chưa có dữ liệu Gaia:`,e&&e.message),null)),Op)}function Mp(e){return e?/dr4/i.test(e)?`Gaia DR4`:/dr3/i.test(e)?`Gaia DR3`:e:`Gaia`}var Np=`https://tanhuu-dx.github.io/DaiThienVan3D/`,Pp=()=>location.protocol===`file:`||!!window.__EMBED;function Fp(e){let t=`<a href="${Np}" target="_blank" rel="noopener">bản web</a>`;return e?`Tệp này không mang theo phần này. Nhờ bố mẹ mở ${t} hoặc bản mang đi nhé!`:`Bản HTML một tệp không mang dữ liệu tải thêm (để tệp gọn, gửi được qua Zalo/email). Mở ${t} (cần mạng lần đầu, sau đó dùng được khi mất mạng) hoặc <b>bản mang đi</b> (giải nén <code>DaiThienVan3D-mang-di.zip</code>, nháy đúp <code>Mo-Dai-Thien-Van.bat</code>) để xem đủ.`}var Ip=`docs/HUONG-DAN-LAY-GAIA.md`,Lp=class{constructor({universe:e,hud:t,speech:n,ask:r,go:i}){this.u=e,this.hud=t,this.speech=n,this.ask=r,this.go=i,this.data=void 0,this.counts={near:0,cepheids:0,ob:0,nearLocal:0},this.modal=new nf({id:`gaia-panel`,kicker:`Ngân Hà · dữ liệu ESA/Gaia`,title:`Gaia DR4 — tấm bản đồ Ngân Hà`,wide:!0}),_f.add({id:`tool:gaia`,group:`deep`,vi:`Gaia DR4: bản đồ Ngân Hà`,en:`Gaia DR4 Milky Way map`,kid:`Vệ tinh Gaia đếm sao`,keys:`gaia dr4 esa ban do ngan ha thi sai parallax ho den ngu dormant black hole sao gan cepheid sao ob nhanh xoan 2 ty sao`,hint:`Hố đen ngủ · sao thật quanh Mặt Trời · thị sai`,color:`#7fd4ff`,go:()=>this.open(),rank:2}),_f.add({id:`tool:gaia-bh`,group:`deep`,vi:`Hố đen gần Trái Đất nhất (Gaia BH21)`,en:`Nearest black hole`,kid:`Hố đen gần mình nhất`,keys:`ho den gan nhat gan trai dat nhat gaia bh21 bh1 bh3 ho den ngu nearest black hole 650 nam anh sang`,hint:`≈ 650 năm ánh sáng · Gaia DR4`,color:`#7fd4ff`,go:()=>this.fly(`bh21`),rank:2}),_f.provide(()=>jc.map(e=>({id:`gaia-`+e.id,group:`deep`,vi:e.name,en:e.name,keys:`${e.id} gaia ho den ngu dormant black hole ${e.cons||``}`,hint:`Hố đen ngủ · ${Q(e.d)} năm ánh sáng · ${String(e.massTxt).replace(/ \(.*\)/,``)} Mặt Trời`,color:`#7fd4ff`,go:()=>this.fly(e.id),rank:3}))),e.on(`select`,e=>{this.has(e)&&Wl(`gaiabh`,e.slice(5),{ms:8e3,acts:1,alive:()=>this.u.selected===e})}),e.on(`realm`,e=>{(e===`galaxy`||e===`near`)&&this.ensure()}),e.on(`mode`,e=>{e===`sky`&&this.skyOn&&this.setSky(!0)})}async ensure(){if(this.data===void 0&&(this._p=this._p||jp(),this.data=await this._p),!this.data)return null;let e=this.data.parts;return this.u._galaxy&&!this._gAttached&&(this._gAttached=!0,Object.assign(this.counts,this.u._galaxy.gaia.attach(e))),this.u._near&&!this._nAttached&&e.near&&(this._nAttached=!0,this.counts.nearLocal=this.u._near.gaia.attach(e.near)),this.skyOn&&this.setSky(!0),this.data}setSky(e){if(this.skyOn=!!e,!this.data||!this.data.sky)return!1;e&&!this._skyTex&&(this._skyTex=new D().load(this.data.sky)),this.skies=this.skies||{};for(let[t,n]of[[`solar`,this.u.solar&&this.u.solar.scene],[`near`,this.u._near&&this.u._near.scene]])n&&(e&&!this.skies[t]&&(this.skies[t]=new $c(this._skyTex),n.add(this.skies[t].mesh)),this.skies[t]&&(this.skies[t].mesh.visible=this.skyOn));if(this.u._sky){if(e&&!this.skies.dome){let e=(e,t,n,r)=>{let i=Is(Math.atan2(t,e)*180/Math.PI,Math.asin(Math.max(-1,Math.min(1,n)))*180/Math.PI);return r.set(i.x,i.y,i.z)};this.skies.dome=new $c(this._skyTex,{toLocal:e,radius:1020,additive:!0,opacity:.55}),this.u._sky.attachGaiaSky(this.skies.dome)}this.skies.dome&&(this.skies.dome.mesh.visible=this.skyOn)}return!0}has(e){return typeof e==`string`&&e.startsWith(`gaia-`)}fly(e){this.modal.close();let t=jc.some(t=>t.id===e)?e:`bh21`;this.u.select(`gaia-`+t),this.u.galaxy&&this.u.galaxy.gaia.setShow(`bh`,!0),this.ensure()}route(e){if(e===`bh`)return this.fly(`bh21`);if(e===`bubble`)return this.viewBubble();if(e===`arms`)return this.viewArms();if(e===`sky`)return this.viewSky();if(e===`drift`)return this.viewDrift(1e5);if(e===`parallax`)return this.ask&&this.ask.open(`gaia-thi-sai`);this.open(e)}viewBubble(){this.modal.close(),this.u.select(`sunG`,{dist:5200}),this.ensure().then(e=>!e&&this.missing())}async viewSky(){this.modal.close();let e=await this.ensure();if(!e||!e.sky)return this.missing();this.u.realm!==`near`&&this.u.realm!==`solar`&&(this.u.endLanding(),this.u.mode&&this.u.exitMode(),this.u.switchRealm(`near`,`sun`,40)),setTimeout(()=>{this.ensure(),this.setSky(!0),this.hud.toast(this.hud.kid?`Bầu trời do vệ tinh Gaia vẽ từ hàng tỷ ngôi sao`:`Bầu trời ${Mp(e.release)}: mật độ sao + màu BP−RP (ESA/Gaia/DPAC)`,3600)},this.u.realm===`near`||this.u.realm===`solar`?0:2600)}viewArms(){this.modal.close(),this.u.select(`gc`,{dist:9e4}),this.ensure().then(e=>!e&&this.missing())}async viewDrift(e){this.modal.close(),this.u.realm!==`near`&&(this.u.endLanding(),this.u.mode&&this.u.exitMode(),this.u.switchRealm(`near`,`sun`,60));let t=await this.ensure();if(!t||!t.parts.near)return this.missing();setTimeout(()=>{this.ensure(),this.u._near&&this.u._near.gaia.driftTo(e);let t=this.hud.kid;this.hud.toast(e===0?t?`Các ngôi sao đã về chỗ hôm nay`:`Gaia · vị trí hôm nay`:t?`Các ngôi sao sau ${Q(Math.abs(e))} năm ${e>0?`nữa`:`trước`}`:`Gaia · ${e>0?`+`:`−`}${Q(Math.abs(e))} năm (chuyển động thẳng đều, gần đúng)`,3600)},this.u.realm===`near`?0:2600)}missing(){if(Pp())return this.hud.toast(this.hud.kid?`Tệp này không mang dữ liệu sao Gaia — mở bản web hoặc bản mang đi nhé`:`Bản HTML một tệp không có dữ liệu Gaia — mở bản web hoặc bản mang đi`,4200);this.hud.toast(this.hud.kid?`Máy này chưa có dữ liệu sao Gaia — nhờ người lớn tải nhé`:`Chưa có dữ liệu Gaia trên máy — xem ${Ip}`,4200)}open(e){Wl(`mode`,`gaia`,{ms:3e4,acts:3,alive:()=>this.modal.isOpen}),this.modal.open(),this.render(),this.ensure().then(()=>this.modal.el&&!this.modal.el.hidden&&this.render(e))}status(){let e=this.hud.kid;if(this.data===void 0)return`<p class="tool-note">${e?`Đang tìm dữ liệu Gaia…`:`Đang kiểm tra thư mục gaia/…`}</p>`;if(!this.data&&Pp())return`<p class="tool-note">${e?`Bé vẫn xem được phần hố đen bên dưới. `:`Phần hố đen ngủ bên dưới vẫn dùng được. `}${Fp(e)}</p>`;if(!this.data)return e?`<p class="tool-note">Máy này chưa có dữ liệu sao của Gaia, nên bé mới xem được phần hố đen. Nhờ bố mẹ hoặc thầy cô tải giúp nhé!</p>`:`<p class="tool-note"><b>Chưa có dữ liệu sao Gaia trên máy này.</b> Phần hố đen ngủ bên dưới vẫn dùng được (số liệu đã công bố). Để bật bong bóng sao thật, sao trôi và nhánh xoắn: chạy <code>py -3.14 scripts\\prepare-gaia.py</code> trong thư mục dự án (hướng dẫn: <code>${Ip}</code>), rồi <code>npm run build</code> và tải lại trang. Bản HTML một tệp không mang theo dữ liệu này.</p>`;let t=this.data.counts,n=Mp(this.data.release);return this.data.manifest.starter?e?`<p class="tool-note">Máy đang dùng <b>gói sao khởi đầu</b>: ${Q(t.near||0)} ngôi sao gần mình, khoảng cách do Gaia đo. Bé bấm các nút bên dưới để bay đi xem nhé!</p>`:`<p class="tool-note">Đang dùng <b>gói Gaia khởi đầu</b> đi kèm bản web: ${Q(t.near||0)} sao gần (≤ 1 100 năm ánh sáng), ${Q(t.ob||0)} sao nóng O–B, ${Q(t.cepheids||0)} Cepheid cổ điển sáng — sao sáng hơn cấp ≈ 9 lấy từ danh mục mở AT-HYG v3.2 (CC BY-SA 4.0), trong đó khoảng cách, chuyển động riêng và phần lớn vận tốc xuyên tâm là số đo <b>${n}</b>; độ sáng theo Hipparcos, màu đổi gần đúng từ B−V. Muốn dữ liệu Gaia đầy đủ (nhiều sao mờ hơn): chạy <code>py -3.14 scripts\\prepare-gaia.py</code> trên máy có mạng (<code>${Ip}</code>).</p>`:`<p class="tool-note">Đã nạp <b>${n}</b>${/dr4/i.test(this.data.release)?``:` (kho Gaia chưa có bảng DR4 khi tải nên script dùng DR3)`}: ${Q(t.near||0)} sao gần, ${Q(t.cepheids||0)} Cepheid, ${Q(t.ob||0)} sao nóng OB · tải ngày ${this.data.manifest.parts?.near?.queried||this.data.manifest.parts?.ob?.queried||`—`}.</p>`}render(e){let t=this.hud.kid,n=this.modal.body;n.innerHTML=(t?this.kidHtml():this.adultHtml())+`<p class="tool-note">Dữ liệu: ESA/Gaia/DPAC (CC BY-SA 3.0 IGO). Hố đen ngủ: ${Mc.credit}.</p>`,n.querySelectorAll(`[data-say]`).forEach(e=>e.onclick=()=>this.speech.speak(e.dataset.say)),n.querySelectorAll(`[data-bh]`).forEach(e=>e.onclick=()=>this.fly(e.dataset.bh)),n.querySelectorAll(`[data-gg]`).forEach(e=>e.onclick=()=>{let t=e.dataset.gg;t===`drift+`?this.viewDrift(1e5):t===`drift-`?this.viewDrift(-1e5):t===`drift0`?this.viewDrift(0):t===`bubble`?this.viewBubble():t===`arms`?this.viewArms():t===`gaia4`?(this.modal.close(),this.go(`exo3d:gaia-4:b`)):t===`hole`?(this.modal.close(),this.go(`gravity:blackhole`)):(t===`parallax`||t===`bhq`||t===`drift-q`)&&(this.modal.close(),this.ask.open({parallax:`gaia-thi-sai`,bhq:`ho-den-ngu`,"drift-q":`chom-sao-doi-hinh`}[t]))});let r=n.querySelector(`[data-gsky]`);if(r&&(r.onclick=()=>{this.setSky(!this.skyOn),r.classList.toggle(`on`,this.skyOn),r.setAttribute(`aria-pressed`,String(this.skyOn)),this.skyOn&&this.u.realm!==`solar`&&this.u.realm!==`near`&&this.hud.toast(this.hud.kid?`Bay về Hệ Mặt Trời, Sao lân cận hoặc mở Bầu trời đêm để thấy bầu trời Gaia`:`Bầu trời Gaia hiện ở cấp Hệ Mặt Trời, Sao lân cận và chế độ Bầu trời`,3200)}),n.querySelectorAll(`[data-gt]`).forEach(e=>e.onclick=()=>{let t=e.dataset.gt,n=this.u.galaxy.gaia,r=t===`bh`?!n.showBH:!n.show[t];n.setShow(t,r),e.classList.toggle(`on`,r),e.setAttribute(`aria-pressed`,String(r))}),e){let t=n.querySelector(`#gaia-${e}`);t&&t.scrollIntoView({block:`start`})}}skyChip(e){let t=this.data===void 0||this.data&&this.data.sky;return`<button class="chip${this.skyOn&&t?` on`:``}" data-gsky aria-pressed="${!!(this.skyOn&&t)}"${t?``:` disabled title="Cần ảnh bầu trời Gaia (phần sky của script)"`}>${e}</button>`}bhTable(){return`<div class="tool-table"><table><thead><tr><th>Tên</th><th>Khối lượng (M☉)</th><th>Cách ta (năm ánh sáng)</th><th>Sao bạn</th><th>Chu kỳ</th><th>Ghi chú</th></tr></thead><tbody>${jc.map(e=>`<tr><td><button class="chip" data-bh="${e.id}">${e.name}</button></td><td>${e.massTxt}</td><td>${Q(e.d)}</td><td>${e.companion}</td><td>${e.period}</td><td>${e.release}${e.pos===`illus`?` · hướng minh họa`:e.pos===`cons`?` · vị trí gần đúng`:``}</td></tr>`).join(``)}</tbody></table></div>`}dataButtons(){let e=this.data===null?` disabled title="Cần dữ liệu Gaia trên máy"`:``,t=this.u._galaxy&&this.u._galaxy.gaia;return{dis:e,tg:(e,n)=>{let r=t?e===`bh`?t.showBH:t.show[e]:!0;return t?`<button class="chip${r?` on`:``}" data-gt="${e}" aria-pressed="${r}">${n}</button>`:``}}}adultHtml(){let{dis:e,tg:t}=this.dataButtons();return`
      ${this.status()}
      <p class="ph-text"><b>Gaia</b> là kính thiên văn không gian của Cơ quan Vũ trụ châu Âu (ESA), phóng ngày 19/12/2013, đứng ở điểm Lagrange L2 cách Trái Đất 1,5 triệu km. Nó không chụp ảnh đẹp mà <b>đo</b>: vị trí, độ sáng, màu, khoảng cách (bằng thị sai) và chuyển động của từng ngôi sao. Bản phát hành thứ tư <b>DR4</b> (2/12/2026) dùng 66 tháng quan sát (25/7/2014 – 20/1/2020), gần 2,8 tỷ nguồn sáng, khoảng 1 500 tỷ lần đo — chừng 400 TB dữ liệu.</p>

      <h3 id="gaia-bh">Hố đen "ngủ" — không phát sáng, chỉ lộ ra nhờ sao bạn</h3>
      <p class="ph-text">Phần lớn hố đen gốc sao không hút khí nên tối hẳn. Gaia đo được ngôi sao bạn chao một vòng nhỏ xíu trên trời quanh một "vật vô hình" nặng hơn hẳn nó — từ quỹ đạo suy ra khối lượng (định luật Kepler). DR4 công bố <b>${Mc.newDR4} hố đen mới</b>, nâng tổng số hố đen Gaia tìm thấy lên <b>${Mc.total}</b>, cùng <b>${Mc.candidates} ứng viên</b> (${Mc.candBinary} trong hệ đôi, ${Mc.candLens} từ vi thấu kính hấp dẫn). Bấm tên để bay tới (kích thước vẽ phóng đại; đường mảnh nối từ Mặt Trời):</p>
      ${this.bhTable()}
      <p class="tool-note">Đủ 26 hố đen theo bảng của bài DR4 (Gaia Collaboration 2026): vị trí lấy từ mã nguồn Gaia, khoảng cách từ thị sai, khối lượng sao bạn và hố đen từ quỹ đạo. Còn tranh luận: một bài chưa bình duyệt (El-Badry, 12/2026) đề xuất Gaia BH27 chỉ cách ≈ 420 năm ánh sáng — chưa vẽ cho tới khi được xác nhận; 111 ứng viên cũng chưa vẽ.</p>
      <p class="ex-chips"><button class="chip" data-gg="hole">Nhìn cận cảnh một hố đen (dò tia sáng)</button><button class="chip" data-gg="bhq">Vì sao? Gaia "thấy" hố đen tối đen thế nào</button>${t(`bh`,`Hiện hố đen ngủ`)}</p>

      <h3 id="gaia-data">Sao thật quanh Mặt Trời</h3>
      <p class="ph-text"><b>Bong bóng ~1 000 năm ánh sáng:</b> các sao sáng hơn cấp G 13 có thị sai > 3 mili-giây cung (sai số < 10 %) — vẽ đúng vị trí 3D. <b>Sao trôi:</b> mỗi sao di chuyển theo vận tốc Gaia đo (chuyển động riêng + vận tốc xuyên tâm khi có), tua ± 100 000 năm ở cấp Sao lân cận — các chòm sao quen thuộc méo dần. Đây là chuyển động thẳng đều gần đúng, bỏ qua lực hút của Ngân Hà (sai lệch nhỏ trên 100 000 năm).</p>
      <p class="ph-text"><b>Nhánh xoắn từ sao trẻ:</b> sao biến quang Cepheid cổ điển (đo được khoảng cách nhờ quan hệ chu kỳ – độ sáng) và sao nóng loại O, B chỉ sống vài chục triệu năm nên chưa kịp rời nơi sinh — chúng vạch ra các nhánh xoắn thật. Mô hình xoắn ốc nền vẫn là minh họa.</p>
      <p class="ex-chips"><button class="chip solid" data-gg="bubble"${e}>Bay tới bong bóng Gaia</button><button class="chip" data-gg="arms"${e}>Xem nhánh xoắn từ sao trẻ</button><button class="chip" data-gg="drift-"${e}>Sao 100 000 năm trước</button><button class="chip" data-gg="drift0"${e}>Hôm nay</button><button class="chip" data-gg="drift+"${e}>Sao 100 000 năm sau</button></p>
      <p class="ex-chips">${t(`near`,`Sao gần`)}${t(`cepheids`,`Cepheid`)}${t(`ob`,`Sao OB`)}${this.skyChip(`Bầu trời Gaia làm nền`)}</p>

      <h3 id="gaia-planets">Ngoại hành tinh Gaia</h3>
      <p class="ph-text">Hành tinh kéo ngôi sao vẽ một vòng nhỏ trên trời; Gaia đo được vòng ấy (trắc tinh — astrometry) và suy ra <b>khối lượng thật</b> của hành tinh. DR4 có khoảng <b>9 600 ứng viên</b> (≈ 8 200 từ đo vị trí, ≈ 1 000 từ quá cảnh, vài chục từ vận tốc xuyên tâm; khoảng 550 được ESA coi là gần như chắc chắn), tăng từ 297 ở DR3 — phần lớn là hành tinh khí cách sao 1–3 AU, đúng vùng mà quá cảnh và vận tốc xuyên tâm khó thấy. Ứng viên chưa phải hành tinh đã xác nhận.</p>
      <p class="ex-chips"><button class="chip solid" data-gg="gaia4">Bay tới Gaia-4 b (xác nhận 2025)</button></p>

      <h3 id="gaia-parallax">Đo khoảng cách bằng thị sai</h3>
      <p class="ph-text">Trái Đất đi nửa vòng quanh Mặt Trời (cách nhau 2 AU), một ngôi sao gần lệch nhẹ so với nền sao xa. Góc lệch nửa vòng là <b>thị sai p</b>; khoảng cách d (parsec) = 1 / p (giây cung). Gaia đo góc nhỏ tới vài chục micro-giây cung — cỡ một đồng xu trên Mặt Trăng nhìn từ Trái Đất.</p>
      <p class="ex-chips"><button class="chip solid" data-gg="parallax">Tự đo thị sai (thí nghiệm nhỏ)</button><button class="chip" data-gg="drift-q">Vì sao? Chòm sao có đổi hình không</button></p>`}kidHtml(){let e=`Gaia là một vệ tinh của châu Âu, bay rất xa Trái Đất. Mỗi ngày nó nhìn trời và ghi lại chỗ đứng của hàng tỷ ngôi sao. Nhờ vậy, các nhà khoa học vẽ được tấm bản đồ Ngân Hà, và còn tìm ra những hố đen đang "ngủ", không phát sáng, chỉ lộ ra vì ngôi sao bạn cứ bị kéo lắc lư.`,t=jc.map(e=>`<button class="chip" data-bh="${e.id}">${e.name} · ${Q(e.d)} năm ánh sáng</button>`).join(``),n=this.data===null?` disabled`:``;return`
      <p class="ph-text">${e} <button class="chip speak-btn" data-say="${e}">Nghe đọc</button></p>
      <h3>Những hố đen đang ngủ</h3>
      <p class="ph-text">Gaia tìm được ${Mc.total} hố đen như thế. Hố đen gần mình nhất cách 650 năm ánh sáng: rất rất xa, nên bé yên tâm nhé! Bấm để bay tới (gần trước, xa sau):</p>
      <p class="ex-chips">${t}</p>
      <p class="ex-chips"><button class="chip" data-gg="hole">Xem hố đen thật gần</button><button class="chip" data-gg="bhq">Hố đen tối đen, sao biết nó ở đó?</button></p>
      <h3>Các ngôi sao có đứng yên không?</h3>
      <p class="ph-text">Không đâu! Ngôi sao nào cũng đang chạy, chỉ là quá xa nên mình không thấy. Gaia đo được chúng chạy hướng nào, nhanh bao nhiêu.</p>
      ${this.status()}
      <p class="ex-chips">${this.skyChip(`Bầu trời do Gaia vẽ`)}<button class="chip" data-gg="drift-"${n}>Trời sao 100 000 năm trước</button><button class="chip" data-gg="drift+"${n}>Trời sao 100 000 năm sau</button><button class="chip" data-gg="drift-q">Chòm sao có đổi hình không?</button></p>
      <h3>Hành tinh khổng lồ kéo ngôi sao</h3>
      <p class="ph-text">Gaia còn thấy những ngôi sao bị hành tinh khổng lồ kéo vẽ vòng tròn nhỏ xíu. Nó đã tìm ra hàng nghìn hành tinh có thể như thế!</p>
      <p class="ex-chips"><button class="chip" data-gg="gaia4">Bay tới hành tinh Gaia-4 b</button></p>
      <h3>Đo xa bằng cách nháy mắt</h3>
      <p class="ph-text">Bé giơ ngón tay trước mặt, nhắm mắt trái rồi mắt phải: ngón tay như nhảy sang bên. Gaia làm y như vậy với các ngôi sao!</p>
      <p class="ex-chips"><button class="chip solid" data-gg="parallax">Thử đo như Gaia</button></p>`}infoHtml(e){if(!this.has(e))return``;let t=this.hud.kid;return`<div class="lan-tools"><p class="ex-chips"><button class="chip solid" data-gaia-open>${t?`Vệ tinh Gaia tìm ra nó`:`Bảng Gaia DR4`}</button><button class="chip" data-gaia-close>${t?`Bay thật gần: xem sao bạn chạy vòng`:`Cận cảnh: hố đen và sao bạn (quỹ đạo Kepler)`}</button><button class="chip" data-gaia-hole>${t?`Thử biến Trái Đất thành hố đen`:`Phòng Hấp dẫn: hố đen có đĩa sáng`}</button></p></div>`}bindInfo(e){let t=e.querySelector(`[data-gaia-open]`);t&&(t.onclick=()=>this.open(`bh`));let n=e.querySelector(`[data-gaia-hole]`);n&&(n.onclick=()=>this.go(`gravity:blackhole`));let r=e.querySelector(`[data-gaia-close]`);r&&(r.onclick=()=>this.closeup(this.u.selected))}closeup(e){let t=String(e||`bh1`).replace(/^gaia-/,``);this.modal.close(),this.u.galaxy&&this.u.galaxy.gaia.setShow(`bh`,!0),this.u.select(`gaia-`+(jc.some(e=>e.id===t)?t:`bh1`),{dist:16})}refresh(){this.modal.el&&!this.modal.el.hidden&&this.render()}},Rp=`py -3.14 scripts\\prepare-photos.py`,zp={carina:[[`select:photo-carina`,`Vị trí thật trong Ngân Hà`]],"milky-way-core":[[`select:photo-milky-way-core`,`Vị trí thật quanh tâm Ngân Hà`],[`select:sgra`,`Hố đen Sgr A*`]],lmc:[[`select:photo-lmc`,`Vị trí thật trên Magellan Lớn`]],"fornax-a":[[`select:photo-fornax-a`,`Vị trí thật (65 triệu ly)`]],"abell-3128":[[`select:photo-abell-3128`,`Vị trí thật (800 triệu ly)`]],orion:[[`select:photo-orion`,`Vị trí thật trong nhánh Lạp Hộ`],[`scope:m42`,`Ngắm M42 qua kính thiên văn`]]},Bp={carina:`Một đám mây khí khổng lồ, nơi hàng nghìn ngôi sao con đang ra đời.`,lmc:`Một thiên hà nhỏ đi theo Ngân Hà của mình, có hơn chục triệu ngôi sao trong ảnh này.`,"fornax-a":`Một thiên hà to đã "ăn" nhiều thiên hà nhỏ, nên trông mờ ảo như bóng ma.`,"abell-3128":`Một "thành phố" có vài trăm thiên hà, mỗi chấm là cả một thiên hà đấy!`,"milky-way-core":`Giữa nhà của mình — Ngân Hà — sao đông như kiến, có tới 300 triệu ngôi sao trong ảnh.`,orion:`Lò ấp sao gần Trái Đất nhất. Ở Việt Nam, mùa đông bé nhìn thấy nó ở chòm Lạp Hộ.`},Vp=class{constructor({hud:e,speech:t,go:n}){this.hud=e,this.speech=t,this.go=n,this.photos=void 0,this.modal=new nf({id:`photo-panel`,kicker:`Ảnh thật · NASA, STScI, Caltech/IPAC`,title:`Ảnh mới từ kính viễn vọng`,wide:!0}),_f.add({id:`tool:photos`,group:`deep`,vi:`Ảnh mới từ kính viễn vọng (Roman)`,en:`New telescope images (Roman)`,kid:`Ảnh đẹp mới chụp từ vũ trụ`,keys:`anh moi kinh vien vong roman nasa anh that carina thuyen de magellan fornax abell loi ngan ha lap ho m42 hinh anh dep`,hint:`Kính Nancy Grace Roman · 7/12/2026`,color:`#ffd27f`,go:()=>this.open(),rank:2}),_f.provide(()=>rc.map(e=>({id:ic(e),group:`deep`,vi:e.name,en:`Roman image: `+e.photo,keys:`anh that roman ${e.photo.replace(/-/g,` `)} ${e.short} dat theo toa do`,hint:`Ảnh thật · đặt theo tọa độ`,color:e.color,go:()=>this.goPlace(e.photo),rank:3})))}async goPlace(e){let t=await ec();if(!t||!t.some(t=>t.id===e))return this.open(e);this.go(`select:photo-`+e)}has(e){return typeof e==`string`&&e.startsWith(`photo-`)}infoHtml(e){let t=this.hud.kid;return`<p class="ex-chips"><button class="chip solid" data-photo-open="${e.slice(6)}">${t?`Xem ảnh thật thật to`:`Mở ảnh gốc (phóng to)`}</button><button class="chip" data-photo-all>${t?`Các ảnh khác`:`Cả 6 ảnh Roman`}</button></p>`}bindInfo(e){let t=e.querySelector(`[data-photo-open]`);t&&(t.onclick=()=>this.open(t.dataset.photoOpen));let n=e.querySelector(`[data-photo-all]`);n&&(n.onclick=()=>this.open())}async open(e){this.modal.open(),this.render(),this.photos===void 0&&(this.photos=await ec()),this.render(),e&&this.view(e)}render(){let e=this.hud.kid,t=this.modal.body;this.photos===void 0?t.innerHTML=`<p class="tool-note">Đang tìm ảnh…</p>`:!this.photos&&Pp()?t.innerHTML=`<p class="ph-text">${e?`Kính viễn vọng Roman vừa gửi về những tấm ảnh vũ trụ tuyệt đẹp!`:`Sáu ảnh đầu tiên của kính <b>Nancy Grace Roman</b> (NASA, 7/12/2026).`}</p><p class="tool-note">${Fp(e)}</p>`:this.photos?(t.innerHTML=`
      <p class="ph-text">${e?`Bấm vào ảnh để xem thật to. Lăn chuột hoặc chụm hai ngón để phóng to!`:`Ảnh thật, mới công bố. Bấm để xem lớn (lăn chuột / chụm hai ngón để phóng, kéo để di chuyển).`}</p>
      <div class="ph-grid">${this.photos.map(t=>`<button class="ph-card" data-ph="${t.id}">
            <img src="${Zs+t.thumb}" alt="${t.title}" loading="lazy">
            <span class="ph-cap"><b>${t.title}</b><small>${e?Bp[t.id]||``:`${t.dist} · ${t.note}`}</small></span>
          </button>`).join(``)}</div>
      <p class="tool-note">Ảnh: ${[...new Set(this.photos.map(e=>e.credit))].join(`; `)}. Ảnh được thu nhỏ từ bản gốc (tối đa ${Math.max(...this.photos.map(e=>e.width))} điểm ảnh; gốc tới ${Q(Math.max(...this.photos.map(e=>e.fullWidth||0)))}).</p>`,t.querySelectorAll(`[data-ph]`).forEach(e=>e.onclick=()=>this.view(e.dataset.ph))):t.innerHTML=e?`<p class="ph-text">Kính viễn vọng Roman vừa gửi về những tấm ảnh vũ trụ tuyệt đẹp! Máy này chưa có ảnh — nhờ bố mẹ hoặc thầy cô tải giúp nhé.</p>`:`<p class="ph-text">Ngày 7/12/2026 NASA công bố 6 ảnh đầu tiên của kính <b>Nancy Grace Roman</b> (phóng 8/2026): phức hợp tinh vân Thuyền Để (Carina) một tỷ điểm ảnh, lõi Đám Mây Magellan Lớn, Fornax A, đám thiên hà Abell 3128, lõi Ngân Hà và tinh vân Lạp Hộ. Ảnh của NASA dùng tự do cho giáo dục nếu ghi công.</p>
           <p class="tool-note"><b>Máy này chưa có ảnh.</b> Chạy <code>${Rp}</code> trong thư mục dự án (cần Pillow), rồi <code>npm run build</code> và mở lại. Ảnh nằm ở <code>public/photos/</code>, không đưa vào bản HTML một tệp để tệp không phình to.</p>`}view(e){let t=this.photos&&this.photos.find(t=>t.id===e);if(!t)return;let n=this.hud.kid,r=zp[t.id]||[],i=n?`${t.title}. ${Bp[t.id]||``}`:`${t.title}. ${t.note}`,a=this.modal.body;a.innerHTML=`
      <p class="ex-chips"><button class="chip" data-back>← Tất cả ảnh</button>${r.map((e,t)=>`<button class="chip${t?``:` solid`}" data-where="${t}">${n?t?e[1]:`Tìm trong mô hình`:(t?``:`Tìm trong mô hình: `)+e[1]}</button>`).join(``)}<button class="chip speak-btn" data-say>Nghe đọc</button></p>
      <div class="ph-view"><img src="${Zs+t.file}" alt="${t.title}" draggable="false"></div>
      <p class="ph-text"><b>${t.title}</b> · ${t.dist}. ${n?Bp[t.id]||``:t.note}</p>
      <p class="tool-note">Ảnh: ${t.credit} (kính Nancy Grace Roman, công bố ${t.released.split(`-`).reverse().join(`/`)}). Bản trong ứng dụng ${Q(t.width)}×${Q(t.height)}${t.fullWidth?`, gốc ${Q(t.fullWidth)}×${Q(t.fullHeight)}`:``}.</p>`,a.querySelector(`[data-back]`).onclick=()=>this.render(),a.querySelector(`[data-say]`).onclick=()=>this.speech.speak(i),a.querySelectorAll(`[data-where]`).forEach(e=>e.onclick=()=>{this.modal.close(),this.go(r[+e.dataset.where][0])}),this.panZoom(a.querySelector(`.ph-view`))}panZoom(e){let t=e.querySelector(`img`),n=1,r=0,i=0,a=new Map,o=null,s=()=>t.style.transform=`translate(${r}px, ${i}px) scale(${n})`,c=(t,a,o)=>{let c=e.getBoundingClientRect(),l=a-c.left-c.width/2,u=o-c.top-c.height/2,d=Math.min(12,Math.max(1,n*t));r=l-(l-r)*d/n,i=u-(u-i)*d/n,n=d,n===1&&(r=i=0),s()};e.addEventListener(`wheel`,e=>{e.preventDefault(),c(Math.exp(-e.deltaY*.0015),e.clientX,e.clientY)},{passive:!1}),e.addEventListener(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),a.set(t.pointerId,[t.clientX,t.clientY]),o=null}),e.addEventListener(`pointermove`,e=>{if(!a.has(e.pointerId))return;let t=a.get(e.pointerId);if(a.set(e.pointerId,[e.clientX,e.clientY]),a.size===1&&n>1)r+=e.clientX-t[0],i+=e.clientY-t[1],s();else if(a.size===2){let[e,t]=[...a.values()],n=Math.hypot(e[0]-t[0],e[1]-t[1]);o&&c(n/o,(e[0]+t[0])/2,(e[1]+t[1])/2),o=n}});let l=e=>{a.delete(e.pointerId),o=null};e.addEventListener(`pointerup`,l),e.addEventListener(`pointercancel`,l),e.addEventListener(`dblclick`,()=>{n=1,r=i=0,s()})}},Hp=e=>document.getElementById(e);function Up(e){Hp(`loader-text`).textContent=e,Hp(`loader-fill`).style.width=`0`}function Wp(){try{return!!document.createElement(`canvas`).getContext(`webgl2`)}catch{return!1}}async function Gp(){if(!Wp()){Up(`Trình duyệt hoặc máy này chưa hỗ trợ WebGL2. Hãy dùng Chrome, Edge hoặc Firefox bản mới.`);return}un.apply();let e=new Ao(Hp(`app`),Hp(`labels`)),t=[`Đang nạp bản đồ Trái Đất…`,`Đang nạp mây và đại dương…`,`Đang nạp bầu trời sao…`,`Sắp xong…`],n=new an(e.renderer,e=>{Hp(`loader-fill`).style.width=`${Math.round(e*100)}%`,Hp(`loader-text`).textContent=t[Math.min(3,Math.floor(e*4))]});n.quality=e.quality,n.atmoQuality=Ia(e).id;let r=new No,i=new fl(e,n,r,Hp(`warp`)),a=new Ol,o=new Dl({universe:i,time:r,speech:a});i.onLoadError=()=>o.toast(navigator.onLine===!1?`Chưa tải được chế độ này vì đang mất mạng. Hãy mở lại khi có mạng (hoặc dùng bản mang đi).`:`Chưa tải được chế độ này — hãy thử lại.`,5e3),window.addEventListener(`unhandledrejection`,e=>/Không tải được chế độ|Failed to fetch dynamically imported module|error loading dynamically imported module/i.test(String(e.reason&&e.reason.message))&&e.preventDefault());let s=(e,t)=>(...n)=>i.modeReady(e)?t(...n):i.loadMode(e).then(()=>t(...n),t=>(console.error(t),i.onLoadError(e,t))),c=new tu(a,e=>{e===`tide`?i.goLevel(`tide`):e===`galaxy`?i.goLevel(`galaxy`):i.select(e)}),l=new Ql({hud:o,speech:a,confetti:e=>c.confetti(e)});i.on(`level`,e=>Rl.includes(e)&&Wl(`level`,e,{ms:2e4,alive:()=>i.level===e})),i.on(`select`,e=>zl.includes(e)&&Wl(`body`,e,{ms:15e3,alive:()=>i.selected===e})),i.on(`mode`,e=>e&&Wl(`mode`,e,{ms:45e3,acts:3,alive:()=>i.mode===e}));let u=new Ml(i,r,a,{onFinish:()=>c.open()});Hp(`btn-tour`).onclick=()=>{a.hasVietnamese||o.toast(`Máy chưa có giọng đọc tiếng Việt — bé đọc chữ trên màn hình nhé`,4200),u.start()},Hp(`btn-quiz`).onclick=()=>c.open();let d=new _u({universe:i,time:r,hud:o}),f=new Gu({hud:o,demos:d,speech:a});d.onStop=()=>o.toast(o.kid?`Bé muốn hỏi thêm gì nữa không?`:`Đã kết thúc thí nghiệm`,2e3),Hp(`btn-ask`).onclick=()=>f.toggle(),Hp(`btn-ask-kid`).onclick=()=>f.open(),window.addEventListener(`hashchange`,()=>location.hash===`#vi-sao`&&f.open()),location.hash===`#vi-sao`&&f.open(),Hp(`ladder`).addEventListener(`click`,()=>d.stop(!0),!0),Hp(`body-list`).addEventListener(`click`,()=>d.stop(!0),!0),u.onStart=()=>{d.stop(!0),f.close()};let p=[],m=(e,t)=>i.mode===t&&e.onMode&&e.onMode(t),h=(e,t,n={})=>{let r=Rd(t,{name:e,...n});return p.push(r),r},g=new dd({universe:i,time:r,hud:o,speech:a}),_=h(`genesis`,()=>pn(()=>import(`./GenesisUI-D-loGlZJ.js`).then(e=>new e.GenesisUI({universe:i,hud:o,speech:a})),__vite__mapDeps([29,13]),import.meta.url),{after:e=>m(e,`genesis`)}),v=new ef({universe:i,time:r,hud:o,speech:a,quiz:c,demos:d,tour:u});o.onMode=e=>{v.setKid(e),o.renderInfo()},v.setKid(o.kid),o.renderInfo();let y=h(`gravity`,()=>pn(()=>import(`./GravityPanel-BGZ-kDAJ.js`).then(e=>new e.GravityPanel({universe:i,hud:o,speech:a,quiz:c,progress:v.progress,onStars:()=>C(`sun`),onCollide:()=>C(`collide:bh-bh`)})),__vite__mapDeps([30,4,16,31]),import.meta.url),{after:e=>{e.start=s(`gravity`,e.start.bind(e)),m(e,`gravity`)}}),b=new uf({hud:o,speech:a,onGo:e=>k(e)}),x=h(`stars`,()=>pn(()=>import(`./StarPanel-D-Q0dzsa.js`).then(e=>new e.StarPanel({universe:i,hud:o,speech:a,quiz:c,progress:v.progress,onGravity:()=>{y.start(`grow`),i.enterMode(`gravity`)},onElements:e=>b.open(e),onGo:e=>k(e)})),__vite__mapDeps([32,6,18,16,31]),import.meta.url),{after:e=>m(e,`stars`)});i.on(`mode`,e=>{let t={gravity:y,stars:x,hypo:ee,exo3d:F,genesis:_,earthhist:T}[e];t&&!t.__loaded&&t.__ensure().catch(t=>i.onLoadError(e,t))}),_f.add({id:`tool:elements`,group:`mode`,vi:`Nguyên tố từ đâu tới?`,en:`Origin of the elements`,kid:`Cơ thể bé từ đâu tới?`,keys:`nguyen to bang tuan hoan nguon goc vang sat canxi bui sao co the be lo luyen`,hint:`Bảng tuần hoàn tô màu theo nơi nguyên tố được tạo ra`,color:`#ffcf33`,go:()=>b.open(),rank:2});for(let[e,t,n,r]of[[`ns`,`Sao neutron, sao xung cận cảnh`,`Sao neutron như ngọn hải đăng`,`sao neutron sao xung pulsar hai dang tu truong`],[`cc`,`Siêu tân tinh sụp lõi`,`Sao to nổ tung`,`sieu tan tinh sup loi neutrino loai II no sao`],[`ia`,`Siêu tân tinh loại Ia`,`Sao lùn trắng nổ tung`,`sieu tan tinh loai ia sao lun trang niken sat ngon nen chuan`],[`kn`,`Kilonova: hai sao neutron va nhau`,`Hai sao neutron đụng nhau tạo ra vàng`,`kilonova sao neutron va nhau vang bach kim song hap dan gw170817 chirp`]])_f.add({id:`boom:`+e,group:`mode`,vi:t,kid:n,keys:r,hint:`Phòng thí nghiệm Sao · Ba vụ nổ`,color:`#ff9a5a`,go:()=>C(`boom:`+e),rank:3});_f.add({id:`tool:collide`,group:`mode`,vi:`Trò va chạm: chọn 2 thẻ, bấm Va chạm!`,en:`Cosmic collisions game`,kid:`Trò va chạm vũ trụ`,keys:`va cham dam nhau song hap dan ho den va nhau hai ho den nhap kilonova sao neutron sao lun trang xe sao tde chon 2 the gravitational waves collision merger`,hint:`Phòng thí nghiệm Sao · 7 thẻ, 28 cặp, sự kiện thật`,color:`#ff9a5a`,go:()=>C(`collide`),rank:2});for(let[e,t,n,r]of[[`gw150914`,`GW150914: hai hố đen va nhau (2015)`,`Lần đầu nghe hai hố đen va nhau`,`gw150914 ligo song hap dan ho den va nhau nhap 2015 nobel`],[`gw170817`,`GW170817: hai sao neutron va nhau (2017)`,`Hai sao neutron đụng nhau tạo ra vàng`,`gw170817 kilonova sao neutron va nhau vang song hap dan 2017`],[`gw250114`,`GW250114: tín hiệu hố đen rõ nhất (2025)`,`Tiếng chíp rõ nhất`,`gw250114 hawking dien tich ho den song hap dan 2025`],[`gw231123`,`GW231123: vụ nhập hố đen nặng nhất`,`Hai hố đen nặng nhất va nhau`,`gw231123 ho den nang nhat song hap dan 2023`]])_f.add({id:`collide:`+e,group:`mode`,vi:t,kid:n,keys:r,hint:`Kho xem lại · sự kiện thật`,color:`#7fd0ff`,go:()=>C(`collide:`+e),rank:3});let S=s(`stars`,w),C=e=>x.__ensure().then(()=>S(e),e=>(console.error(e),i.onLoadError(`stars`,e)));function w(e){/^p\d/.test(e||``)&&(x.lab.pop3=!0,e=e.slice(1));let t=parseFloat(e);/^boom/.test(e||``)?x.start(`boom`,e.split(`:`)[1]||`ns`):/^collide/.test(e||``)?x.start(`collide`,e.split(`:`)[1]||void 0):isFinite(t)?x.start(`star`,t):e===`rg`||e===`pn`?x.start(`sun`,void 0,e):x.start(e===`onion`?`onion`:e===`star`?`star`:`sun`,e===`star`?15:void 0),i.enterMode(`stars`)}let T=h(`earthhist`,()=>pn(()=>import(`./EarthHistoryUI-o1JRkzKv.js`).then(e=>new e.EarthHistoryUI({universe:i,hud:o,speech:a})),__vite__mapDeps([33,20]),import.meta.url),{after:e=>{e.start=s(`earthhist`,e.start.bind(e)),m(e,`earthhist`)}}),E=e=>{T.start(e),i.enterMode(`earthhist`)};_.onEarthHistory=E;let D=new Sd({universe:i,hud:o,demos:d,ask:f,tour:u,quiz:c,skyUI:g,hunt:v,gravityUI:y,goStars:C,goEarth:E}),O=o.onMode;o.onMode=e=>{O(e),y.refresh(),x.refresh(),T.refresh(),_.refresh()},Hp(`btn-passport-kid`).onclick=()=>v.passport.open();let k=e=>{let[t,...n]=e.split(`:`),a=n.join(`:`);t===`sky`||t===`sky-fast`?i.enterMode(`sky`).then(()=>{g.setScope(!1,!0),a&&g.pick(a),t===`sky-fast`&&r.setRate(1/24)}):t===`scope`?i.enterMode(`sky`).then(()=>{g.sel=a,i.sky.altOf(a)<8&&g.waitRise(a),g.setScope(!0)}):t===`genesis`?i.enterMode(`genesis`).then(()=>_.jumpTo(a)):t===`gravity`?(y.start(a||`grow`),i.enterMode(`gravity`)):t===`stars`?C(a||`sun`):t===`earth-history`?E(a||`today`):t===`secret`?v.go(a,{open:!0}):t===`passport`?v.passport.open():t===`guess`?v.guess.open():t===`select`?i.select(a):t===`level`?i.goLevel(a):A[t]&&A[t](a)};d.onGo=k;let A={};A.elements=e=>b.open(e===`body`?`body`:`table`);let j=new Cf({hud:o,run:e=>D.run(e)});Hp(`btn-search`).onclick=()=>j.toggle();{let e=j.open.bind(j);j.open=(...t)=>(Cu().catch(()=>{}),p.forEach(e=>e.__ensure().then(()=>j.el&&!j.el.hidden&&j.render(),()=>{})),e(...t))}Tu(()=>j.el&&!j.el.hidden&&j.render()),bf({universe:i,hud:o,explore:D,ask:f,demos:d,skyUI:g,go:k});let M=h(`zenith`,()=>pn(()=>import(`./ZenithPanel-D-dGSSTG.js`).then(e=>new e.ZenithPanel({hud:o,speech:a,go:k})),__vite__mapDeps([34,27]),import.meta.url)),N=h(`phen`,()=>pn(()=>import(`./PhenomenaPanel-BP8IV55I.js`).then(e=>new e.PhenomenaPanel({hud:o,speech:a,go:k,demos:d,ask:f})),__vite__mapDeps([35,4,7,27]),import.meta.url)),P=h(`exo`,()=>pn(()=>import(`./ExoPanel-DhzGlI3L.js`).then(e=>new e.ExoPanel({hud:o,speech:a})),__vite__mapDeps([36,23]),import.meta.url),{stub:{modal:{isOpen:!1,close(){}}}}),F=h(`exo3d`,()=>pn(()=>import(`./Exo3DPanel-B0SFKnt2.js`).then(e=>new e.Exo3DPanel({universe:i,hud:o,speech:a,onPanel:e=>P.openPanel(e),onHow:()=>P.openPanel(`@how`),onPostcard:()=>v.postcard.open()})),__vite__mapDeps([37,23,24,1,31]),import.meta.url),{stub:{active:!1},after:e=>m(e,`exo3d`)});{let e=o.onMode;o.onMode=t=>{e&&e(t),F.active&&F.render()}}P.on3D=(e,t)=>F.open(e,t),P.onForge=e=>F.openForge(e);let I=new Sp({hud:o,speech:a}),ee=h(`hypo`,()=>pn(()=>import(`./HypoPanel-DvLDLOot.js`).then(e=>new e.HypoPanel({universe:i,hud:o,speech:a,go:k})),__vite__mapDeps([38,31]),import.meta.url),{stub:{active:!1},after:e=>m(e,`hypo`)}),te=new Tp({hud:o,speech:a,universe:i}),ne=new Lp({universe:i,hud:o,speech:a,ask:f,go:k}),L=new Vp({hud:o,speech:a,go:k});ec();{let e=document.getElementById(`tg-gaiasky`);e.onchange=async()=>{ne.skyOn=e.checked;let t=await ne.ensure();if(e.checked&&(!t||!t.sky))return e.checked=!1,ne.skyOn=!1,ne.missing();ne.setSky(e.checked)};let t=document.getElementById(`tg-gaiabh`);t.onchange=()=>i.galaxy.gaia.setShow(`bh`,t.checked);let n=document.getElementById(`tg-photos`);n.onchange=()=>{L.showIn3D=n.checked,i._galaxy&&i._galaxy.photos.setVisible(n.checked),i._cosmos&&i._cosmos.photos.setVisible(n.checked),i._galaxy&&(i._galaxy.nebHidden=!n.checked),i._galaxy&&i._galaxy.nebulae&&i._galaxy.nebulae.setVisible(n.checked),i._cosmos&&i._cosmos.nebulae&&i._cosmos.nebulae.setVisible(n.checked)},i.onNebulae=e=>{e.setVisible(L.showIn3D!==!1),i.realm===e.realm&&o.refreshRail()},i.on(`realm`,()=>{n.checked=L.showIn3D!==!1,n.onchange(),i._galaxy&&(t.checked=i._galaxy.gaia.showBH)})}let R=null;window.addEventListener(`beforeinstallprompt`,e=>{re.__loaded||(e.preventDefault(),R=e)});let re=h(`install`,()=>pn(()=>import(`./AppInstall-DGhE9Xpj.js`).then(e=>new e.AppInstall({hud:o})),[],import.meta.url),{after:e=>{R&&!e.prompt&&(e.prompt=R)}}),ie=h(`nebula`,()=>pn(()=>import(`./NebulaPanel-UWZM4nGS.js`).then(e=>new e.NebulaPanel({hud:o,speech:a,go:k})),__vite__mapDeps([39,8]),import.meta.url));{let e=o.infoExtra,t=o.onInfoRender;o.infoExtra=t=>(te.has(t)&&i.realm===`cosmos`?te.infoHtml(t):``)+(ne.has(t)&&i.realm===`galaxy`?ne.infoHtml(t):``)+(L.has(t)&&(i.realm===`galaxy`||i.realm===`cosmos`)?L.infoHtml(t):``)+(String(t).startsWith(`neb-`)?`<p class="ex-chips"><button class="chip solid" data-neb-open="${String(t).slice(4)}">${o.kid?`Xem tinh vân này`:`Mở trong Vườn tinh vân`}</button></p>`:``)+(e?e(t):``),o.onInfoRender=e=>{t&&t(e),te.bindInfo(e),ne.bindInfo(e),L.bindInfo(e);let n=e.querySelector(`[data-neb-open]`);n&&(n.onclick=()=>ie.open(n.dataset.nebOpen))}}for(let[e,t]of[[`zenith`,M],[`phen`,N],[`exo`,P]]){let n=t.open.bind(t);t.open=(...r)=>(Wl(`mode`,e,{ms:3e4,acts:3,alive:()=>!!(t.modal&&t.modal.isOpen)}),n(...r))}Gl(`secret`,null,v.progress.count),v.progress.onChange(e=>Gl(`secret`,null,e.count)),D.footer=()=>I.footerHTML();let ae=_p({universe:i,hud:o,speech:a,time:r,zenith:M});Object.assign(A,ae.routes,{zenith:e=>M.open(e),phen:e=>N.open(e),almanac:()=>N.open(`@lich`),exo:e=>P.open(e),life:e=>F.openForge(e||void 0),author:()=>I.open(),laniakea:e=>te.go(!0,e||void 0),gaia:e=>ne.route(e||void 0),photos:e=>L.open(e||void 0),gaiabh:e=>String(e||``).endsWith(`:gan`)?ne.closeup(e.split(`:`)[0]):ne.fly(e||`bh21`),exo3d:e=>{let[t,n]=String(e||``).split(`:`);F.open(t||void 0,n||void 0)},collide:e=>C(`collide`+(e?`:`+e:``)),hypo:e=>{let[t,n]=String(e||``).split(`:`);ee.open(t||void 0,n||void 0)},search:e=>j.open(e?decodeURIComponent(e):``),install:()=>re.open(),nebula:e=>ie.open(e||void 0),neb3d:e=>e===`tarantula`?i.cosmos.nebulaeReady.then(()=>i.select(`neb-tarantula`)):i.galaxy.nebulaeReady.then(()=>i.select(i.galaxy.bodies.has(`neb-`+e)?`neb-`+e:`photo-`+e))}),D.extra=e=>[{id:`land`,icon:`land`,title:e?`Hạ cánh xuống Trái Đất`:`Hạ cánh: bầu trời nhìn từ thấp`,text:e?`Bay từ vũ trụ xuống còn 2 km trên Huế, Hà Nội, Hoàng Sa, Trường Sa… Xem bầu trời xanh, hoàng hôn đỏ cam và mây bồng bềnh.`:`Từ quỹ đạo xuống ~2 km: khí quyển tán xạ Rayleigh + Mie + ozon, mây khối, chân trời cong thành phẳng; đặt bình minh, trưa, hoàng hôn, đêm theo giờ thật tại chỗ.`,go:()=>k(`land:hue`)},{id:`polglobe`,icon:`globe`,title:`Quả địa cầu các nước`,text:e?`Mỗi nước một màu. Bé bấm vào để biết tên nước, thủ đô, rồi chơi trò tìm nước.`:`Kiểu hiển thị chính trị: biên giới, tên Việt – Anh, thủ đô, dân số, diện tích; Hoàng Sa, Trường Sa; nhãn hiện dần khi phóng gần.`,go:()=>k(`map:pol`)},{id:`weather`,icon:`phen`,title:e?`Mây và gió thật`:`Thời tiết thật trên quả địa cầu`,text:e?`Mây vệ tinh, gió thổi, bão và không khí lạnh đang ở đâu — hiện ngay trên quả địa cầu (cần mạng).`:`Ảnh mây vệ tinh 10 phút/lần (Himawari, GOES), hạt gió, nhiệt độ, mưa, tâm bão ước tính; xem trước dự báo 3 ngày.`,go:()=>ae.weather.toggle(!0)},{id:`zenith`,icon:`zenith`,title:e?`Ngày bé không có bóng`:`Mặt Trời lên thiên đỉnh`,text:e?`Có ngày giữa trưa cái bóng của bé trốn mất. Chọn nơi bé ở để biết đó là ngày nào!`:`Nhập tỉnh thành hoặc tọa độ → ngày, giờ Mặt Trời đứng bóng đúng đỉnh đầu; và ngược lại: thời điểm → nơi đang thiên đỉnh.`,go:()=>M.open()},{id:`phen`,icon:`phen`,title:e?`Chuyện gì trên trời?`:`Hiện tượng & lịch thiên văn`,text:e?`Cầu vồng, sao băng, nhật thực… vì sao có, và sắp tới có gì để xem.`:`Từ điển hiện tượng trong và ngoài Trái Đất kèm mô phỏng; lịch 12 tháng tới cho nơi bạn ở.`,go:()=>N.open()},{id:`exo`,icon:`exo`,title:e?`Hành tinh của những ngôi sao khác`:`Thế giới khác — ngoại hành tinh`,text:e?`Bay tới bảy hành tinh quanh ngôi sao đỏ bé xíu, hành tinh có hai mặt trời… rồi vào Xưởng tự chế tạo một hành tinh và xem nó biến hình!`:`20 hệ sao có thật trong 3D (quỹ đạo Kepler, số liệu NASA, đường cong ánh sáng quá cảnh); Xưởng chế tạo hành tinh 3D; năm cách tìm ngoại hành tinh (có đo vị trí của Gaia).`,go:()=>F.open()},{id:`hypo`,icon:`genesis`,title:e?`Phòng giả thuyết: các hành tinh ra đời thế nào?`:`Phòng giả thuyết hình thành hành tinh`,text:e?`Vì sao Sao Hỏa bé tí, Sao Thiên Vương nằm nghiêng, Triton quay ngược? Xem các nhà khoa học đoán và tự kiểm tra!`:`Sao Thủy nhiều sắt, Sao Kim quay ngược, Sao Hỏa nhỏ (Grand Tack — N vật), Triton bị bắt (3 vật), hành tinh khí thứ 5 bị văng (N vật)… kèm bằng chứng ủng hộ / chưa khớp.`,go:()=>ee.open()},{id:`collide`,icon:`collide`,title:e?`Trò va chạm: chọn 2 thẻ!`:`Va chạm vũ trụ: chọn 2 thẻ`,text:e?`Cho hai hố đen, hai sao neutron, hành tinh với ngôi sao… đâm vào nhau xem chuyện gì xảy ra! Nghe tiếng "chíp" của sóng hấp dẫn.`:`7 thẻ, 28 cặp: hố đen nhập (Peters 1964, ngân), kilonova, siêu tân tinh Ia, xé sao (TDE), sao nuốt hành tinh; kho xem lại GW150914, GW170817, GW250114, GW231123.`,go:()=>C(`collide`)},{id:`photos`,icon:`photos`,title:e?`Ảnh mới từ vũ trụ`:`Ảnh mới từ kính viễn vọng`,text:e?`Kính viễn vọng Roman vừa chụp tinh vân, thiên hà và trái tim Ngân Hà. Bé phóng to xem từng ngôi sao nhé!`:`Sáu ảnh đầu tiên của kính Nancy Grace Roman (NASA, 7/12/2026): Carina một tỷ điểm ảnh, lõi Magellan Lớn, Fornax A, Abell 3128, lõi Ngân Hà, Lạp Hộ — phóng to, tìm trong mô hình.`,go:()=>L.open()},{id:`gaia`,icon:`gaia`,title:e?`Vệ tinh Gaia và hố đen đang ngủ`:`Gaia DR4: bản đồ Ngân Hà`,text:e?`Một vệ tinh ghi lại chỗ đứng của hàng tỷ ngôi sao, tìm ra cả hố đen không phát sáng gần mình nhất. Bé thử đo xa như Gaia nhé!`:`Hố đen "ngủ" (26 hố đen, gần nhất ≈ 650 năm ánh sáng); sao thật quanh Mặt Trời và sao trôi ± 100 000 năm, nhánh xoắn từ Cepheid và sao OB; bầu trời Gaia; thí nghiệm thị sai.`,go:()=>ne.open()},{id:`laniakea`,icon:`web`,title:e?`Đất nước của Ngân Hà`:`Siêu đám Laniakea`,text:e?`Một trăm nghìn thiên hà cùng trôi về một nơi như dòng sông. Ngân Hà của bé ở gần biên giới!`:`Lưu vực hút 520 triệu năm ánh sáng: đường dòng về Vùng Hút Lớn, ranh giới, vùng bị che khuất, chuyển động 627 km/s; so sánh với Quipu, Bức tường Sloan.`,go:()=>te.go(!0)},{id:`forge`,icon:`forge`,title:`Xưởng chế tạo hành tinh`,text:e?`Bé làm kỹ sư: chọn ngôi sao, kéo hành tinh gần xa, nặng nhẹ — xem nó đóng băng, có biển hay sôi sùng sục. Có thử thách nhận huy hiệu!`:`Hành tinh 3D đổi hình theo mô hình cân bằng năng lượng, giữ khí, khóa thủy triều; đứng trên bề mặt nhìn ngôi sao đúng cỡ góc; tua 1 tỷ năm (minh họa).`,go:()=>F.openForge()},{id:`nebula`,icon:`nebula`,title:`Vườn tinh vân`,text:e?`Những đám mây màu hồng, xanh trong vũ trụ: nơi sao em bé ra đời, áo choàng của sao già, mảnh vỡ sao nổ. Bé xem vì sao chúng có màu nhé!`:`14 tinh vân đẹp (Lạp Hộ, Cột Trụ Sáng Tạo, Mắt Mèo, Con Cua…): vì sao sáng, vì sao có màu, vị trí trong Ngân Hà, ngắm từ Việt Nam lúc nào; ngắm qua kính thiên văn.`,go:()=>ie.open()},{id:`install`,icon:`install`,title:e?`Cài lên máy, mất mạng vẫn chơi`:`Cài đặt ứng dụng · dùng khi mất mạng`,text:e?`Cài Đài Thiên Văn lên điện thoại hay máy tính như một trò chơi. Không có mạng vẫn mở được!`:`Cài như ứng dụng (điện thoại, máy tính), lưu sẵn mã và ảnh để mở khi không có mạng; lưu thêm ảnh nét cao, ảnh kính viễn vọng trước khi mang đi.`,go:()=>re.open()},{id:`search`,icon:`search`,title:`Tìm kiếm`,text:e?`Gõ tên hành tinh, ngôi sao, chòm sao hay một nước để bay tới.`:`Hành tinh, sao, chòm sao, hiện tượng, nước, thành phố, câu hỏi — gõ tiếng Việt không dấu hoặc tiếng Anh (phím /).`,go:()=>j.open()}];let z=o.onMode;o.onMode=e=>{z(e),M.refresh(),N.refresh(),P.refresh(),ee.active&&ee.render(),F.active&&F.render(),ne.refresh(),ie.refresh()},Hp(`btn-explore`).onclick=()=>D.toggle(),Hp(`btn-explore-kid`).onclick=()=>D.open(),Hp(`btn-sky-kid`).onclick=()=>i.enterMode(`sky`),i.on(`mode`,e=>{d.stop(!0),e&&(f.close(),u.active&&u.exit()),o.setLevel(e||i.level),e||o.onRealm(i.realm)}),location.hash===`#hoc-sinh`&&o.setMode(!0);let oe=()=>{let e=location.hash;e===`#bau-troi`?i.enterMode(`sky`):e===`#kinh-thien-van`?i.enterMode(`sky`).then(()=>g.setScope(!0)):e===`#lich-su`?i.enterMode(`genesis`):e===`#kham-pha`?D.open():e===`#vu-tru`?i.goLevel(`web`):e===`#laniakea`?i.goLevel(`laniakea`):e===`#gia-thuyet`?ee.open():e===`#ngoai-hanh-tinh-3d`?F.open():e===`#bi-mat`||e===`#ho-chieu`?v.passport.open():e===`#hap-dan`?i.enterMode(`gravity`):e===`#vong-doi-sao`||e===`#sao`?C(`sun`):e===`#cu-hanh`?C(`onion`):e===`#vu-no-sao`||e===`#sao-neutron`?C(e===`#sao-neutron`?`boom:ns`:`boom:cc`):e===`#kilonova`?C(`boom:kn`):e===`#va-cham`||e===`#song-hap-dan`?C(e===`#song-hap-dan`?`collide:gw150914`:`collide`):e===`#nguyen-to`?b.open():e===`#gaia`?ne.open():e===`#anh-moi`?L.open():e===`#ho-den-ngu`||e===`#ho-den-gan-nhat`?ne.fly(`bh21`):e===`#thi-sai`?f.open(`gaia-thi-sai`):e===`#trai-dat-cac-ky`?E(`today`):e===`#thien-dinh`?M.open():e===`#ha-canh`||e===`#bau-troi-xanh`?k(`land:hue`):e===`#hoang-hon`?k(`land:hue:sunset`):e===`#hien-tuong`?N.open():e===`#lich-hien-tuong`?N.open(`@lich`):e===`#cac-nuoc`?k(`map:pol`):e===`#hoang-sa`||e===`#truong-sa`?k(`vn:`+e.slice(1)):e===`#tim-kiem`?j.open():e===`#ngoai-hanh-tinh`?F.open():e===`#xuong-hanh-tinh`?F.openForge():e===`#tac-gia`?I.open():e===`#su-song`?F.openForge():e===`#cai-dat`?re.open():e===`#tinh-van`&&ie.open()};window.addEventListener(`hashchange`,oe),window.addEventListener(`keydown`,e=>{e.target instanceof Element&&e.target.closest(`input, textarea`)||(e.code===`Space`?(e.preventDefault(),r.toggle()):e.key===`h`||e.key===`H`?o.toggleHud():e.key===`f`||e.key===`F`?Hp(`btn-full`).click():e.key===`p`||e.key===`P`?v.passport.toggle():e.key===`e`||e.key===`E`?D.toggle():e.key===`g`||e.key===`G`?i.mode===`gravity`?i.exitMode(!0):i.enterMode(`gravity`):e.key===`s`||e.key===`S`?i.mode===`stars`?i.exitMode(!0):C(`sun`):e.key===`?`?f.toggle():e.key===`m`||e.key===`M`?ae.cycleStyle():e.key===`x`||e.key===`X`?P.modal.isOpen?P.modal.close():i.mode===`exo3d`?i.exitMode(!0):F.open():e.key===`z`||e.key===`Z`?M.__loaded?(M.modal.toggle(),M.modal.isOpen&&M.render()):M.open():/^[1-8]$/.test(e.key)&&i.goLevel([`earth`,`tide`,`solar`,`near`,`galaxy`,`local`,`laniakea`,`web`][e.key-1]))});let se=async()=>{let e=await pl.fetchISS();e&&(i.solar.earth.setISSFix(e),o.issStatus={live:!0,alt:e.alt,vel:e.vel})};se(),setInterval(se,15e3);let ce=0,le=()=>{let e=i.solar.earth.eclipse,t=performance.now();t-ce<2e4||(e.solar>.15?(o.toast(o.kid?`Ồ! Mặt Trăng đang che Mặt Trời — nhật thực!`:`Nhật thực: bóng Mặt Trăng đang quét qua Trái Đất`,4e3),ce=t):e.lunar>.4&&(o.toast(o.kid?`Mặt Trăng chuyển màu đỏ — nguyệt thực!`:`Nguyệt thực: Mặt Trăng đi vào bóng Trái Đất`,4e3),ce=t))};await Promise.race([n.ready(),new Promise(e=>setTimeout(e,2e4))]),await e.warm(i.solar.scene);let ue=e=>window.requestIdleCallback?window.requestIdleCallback(e,{timeout:3e3}):setTimeout(e,1200);setTimeout(()=>ue(()=>i.prewarm()),1500),setTimeout(()=>ue(()=>Cu().catch(()=>{})),2500);let de=(e=0)=>e<p.length&&ue(()=>p[e].__ensure().catch(()=>{}).finally(()=>setTimeout(()=>de(e+1),150)));setTimeout(()=>de(),3500),setTimeout(()=>ue(()=>re.start()),4e3),Hp(`loader`).classList.add(`done`),setTimeout(oe,300),setTimeout(()=>Hp(`loader`).remove(),1e3);let fe=performance.now(),pe=0,me=0,he=0,ge=0,_e={scene:null,slow:0,fast:0,ceil:e.maxPixelRatio};e.renderer.setAnimationLoop(()=>{let t=performance.now(),n=(t-fe)/1e3;fe=t;let a=Math.min(n,.1);if(pe+=a,r.tick(a),i.update(a,pe,n),d.update(n),v.update(n,pe),ae.update(n,e.camera),i.mode===`sky`?g.update(n):i.mode===`genesis`?_.update(n):i.mode===`gravity`?y.update(n):i.mode===`stars`?x.update(n):i.mode===`earthhist`?T.update(n):i.mode===`hypo`?ee.update(n):i.mode===`exo3d`&&F.update(n),e.render(),ge++,he+=a,he>2){let t=ge/he;if(window.__fps=t,ge=0,he=0,!window.__fixedQuality&&!i.switching){let n=i.mode||i.realm;n!==_e.scene&&Object.assign(_e,{scene:n,slow:0,fast:0,ceil:e.maxPixelRatio}),_e.slow=t<26?_e.slow+1:0,_e.fast=t>57?_e.fast+1:0,pe>4&&_e.slow>=2&&e.pixelRatio>.75?(_e.ceil=e.pixelRatio-.25,e.setPixelRatio(Math.max(.75,_e.ceil)),_e.slow=0):_e.fast>=3&&e.pixelRatio<Math.min(_e.ceil,e.maxPixelRatio)&&(e.setPixelRatio(Math.min(_e.ceil,e.maxPixelRatio,e.pixelRatio+.25)),_e.fast=0)}}me++%10==0&&(o.tickClock(),le())}),window.__sim={ach:l,engine:e,universe:i,time:r,hud:o,tour:u,quiz:c,demos:d,ask:f,skyUI:g,genesisUI:_,explore:D,hunt:v,gravityUI:y,starUI:x,ehUI:T,hypoUI:ee,exo3d:F,search:j,zenith:M,phen:N,exo:P,author:I,earthTools:ae,gaiaPanel:ne,photos:L,appInstall:re,nebula:ie}}Gp().catch(e=>{console.error(e),Up(`Có lỗi khi khởi động mô phỏng: `+e.message)});export{Os as A,Pc as C,Ms as D,Fs as E,ds as F,Uo as I,Lo as L,fs as M,ps as N,Is as O,ss as P,Ro as R,Nc as S,Ps as T,qu as _,up as a,Wl as b,Yf as c,ff as d,nf as f,Ku as g,Ju as h,ap as i,As as j,Ns as k,If as l,vd as m,Pp as n,fp as o,tf as p,Fp as r,lp as s,Np as t,_f as u,vu as v,xc as w,Q as x,Gl as y,bo as z};