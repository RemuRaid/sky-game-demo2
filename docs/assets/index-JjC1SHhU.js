import{U as pn,c as Ol,N as hn,S as fi,V as Ht,C as ze,F as xs,M as Hn,a as Ie,R as Bl,e as dt,w as ot,l as to,b as Ss,W as no,d as mn,f as Mt,L as gi,H as Vn,D as st,B as Vt,g as Xi,h as Fa,p as Gl,i as bn,j as Ti,k as Hl,m as nn,O as Ms,n as ft,E as Vl,o as Nt,P as ki,A as zl,q as Ka,r as Mn,s as vi,t as Ai,u as qi,v as li,x as wa,y as kl,z as Wl,G as Yi,I as Xt,J as _r,K as _i,Q as io,T as Xl,X as ql,Y as Ni,Z as Yl,_ as Kl,$ as $l,a0 as Zl,a1 as jl,a2 as Ql,a3 as Jl,a4 as ec,a5 as tc,a6 as nc,a7 as ic,a8 as ac,a9 as rc,aa as oc,ab as sc,ac as lc,ad as cc,ae as $a,af as ua,ag as fc,ah as ni,ai as dc,aj as uc,ak as Cr,al as pc,am as wr,an as hc,ao as mc,ap as _c,aq as gc,ar as Ke,as as vc,at as xc,au as Yt,av as Si,aw as _a,ax as Sc,ay as En,az as Gi,aA as Fn,aB as Mc,aC as Es,aD as Ts,aE as As,aF as Pa,aG as bs,aH as Rs,aI as Cs,aJ as Rn,aK as Ec,aL as Tc,aM as Ac,aN as bc,aO as ws,aP as Rc,aQ as Cc,aR as wc,aS as Za,aT as ja,aU as Qa,aV as Ja,aW as ao,aX as ro,aY as oo,aZ as so,a_ as lo,a$ as co,b0 as fo,b1 as uo,b2 as po,b3 as ho,b4 as mo,b5 as _o,b6 as go,b7 as vo,b8 as xo,b9 as So,ba as Mo,bb as Eo,bc as To,bd as Ao,be as bo,bf as Ro,bg as Co,bh as wo,bi as Po,bj as yo,bk as Lo,bl as Do,bm as Uo,bn as Io,bo as No,bp as Fo,bq as Pc,br as yc,bs as Lc,bt as Dc,bu as Uc,bv as Ic,bw as Nc,bx as Fc,by as Oo,bz as Oc,bA as ga,bB as Bc,bC as Bo,bD as Go,bE as gr,bF as Ps,bG as Gc,bH as Oa,bI as Hc,bJ as Vc,bK as ys,bL as ea,bM as vr,bN as Ls,bO as Ds,bP as zc,bQ as Us,bR as Is,bS as Ns,bT as Pr,bU as Fs,bV as Os,bW as Bs,bX as Ho,bY as Gs,bZ as er,b_ as tr,b$ as kc,c0 as Wc,c1 as Vo,c2 as Gt,c3 as Xc,c4 as Ki,c5 as bi,c6 as on,c7 as qc,c8 as Yc,c9 as Kc,ca as $c,cb as Zc,cc as jc,cd as Qc,ce as Jc,cf as ef,cg as tf,ch as nf,ci as af,cj as Ri,ck as ta,cl as rf,cm as of,cn as tn,co as sf,cp as Ve,cq as yr,cr as Ft,cs as Lr,ct as Wn,cu as na,cv as Dr,cw as lf,cx as Hs,cy as cf,cz as ff,cA as df,cB as uf,cC as Vs,cD as pf,cE as hf,cF as mf,cG as zo,cH as _f}from"./three-core-BTpXubYa.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=t(a);fetch(a.href,r)}})();function zs(){let e=null,n=!1,t=null,i=null;function a(r,o){t(r,o),i=e.requestAnimationFrame(a)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function gf(e){const n=new WeakMap;function t(f,m){const h=f.array,S=f.usage,E=h.byteLength,d=e.createBuffer();e.bindBuffer(m,d),e.bufferData(m,h,S),f.onUploadCallback();let g;if(h instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=e.HALF_FLOAT;else if(h instanceof Uint16Array)f.isFloat16BufferAttribute?g=e.HALF_FLOAT:g=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=e.SHORT;else if(h instanceof Uint32Array)g=e.UNSIGNED_INT;else if(h instanceof Int32Array)g=e.INT;else if(h instanceof Int8Array)g=e.BYTE;else if(h instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:f.version,size:E}}function i(f,m,h){const S=m.array,E=m.updateRanges;if(e.bindBuffer(h,f),E.length===0)e.bufferSubData(h,0,S);else{E.sort((g,x)=>g.start-x.start);let d=0;for(let g=1;g<E.length;g++){const x=E[d],y=E[g];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,E[d]=y)}E.length=d+1;for(let g=0,x=E.length;g<x;g++){const y=E[g];e.bufferSubData(h,y.start*S.BYTES_PER_ELEMENT,S,y.start,y.count)}m.clearUpdateRanges()}m.onUploadCallback()}function a(f){return f.isInterleavedBufferAttribute&&(f=f.data),n.get(f)}function r(f){f.isInterleavedBufferAttribute&&(f=f.data);const m=n.get(f);m&&(e.deleteBuffer(m.buffer),n.delete(f))}function o(f,m){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const S=n.get(f);(!S||S.version<f.version)&&n.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const h=n.get(f);if(h===void 0)n.set(f,t(f,m));else if(h.version<f.version){if(h.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,f,m),h.version=f.version}}return{get:a,remove:r,update:o}}var vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xf=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Af=`#ifdef USE_AOMAP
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
#endif`,bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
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
#endif`,Cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lf=`#ifdef USE_IRIDESCENCE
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
#endif`,Df=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,zf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ad=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rd=`#ifdef USE_GRADIENTMAP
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
}`,od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cd=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,fd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,md=`PhysicalMaterial material;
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
#endif`,_d=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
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
}`,gd=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vd=`#if defined( RE_IndirectDiffuse )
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
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ed=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ad=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cd=`#if defined( USE_POINTS_UV )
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
#endif`,wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ld=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`#ifdef USE_MORPHTARGETS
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
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hd=`#ifdef USE_NORMALMAP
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
#endif`,Vd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$d=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,eu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,tu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,nu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,iu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,au=`#ifdef USE_SKINNING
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
#endif`,ru=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ou=`#ifdef USE_SKINNING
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
#endif`,su=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,du=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uu=`#ifdef USE_TRANSMISSION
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
#endif`,pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_u=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vu=`uniform sampler2D t2D;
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
}`,xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Su=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tu=`#include <common>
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
}`,Au=`#if DEPTH_PACKING == 3200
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
}`,bu=`#define DISTANCE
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
}`,Ru=`#define DISTANCE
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
void main () {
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
}`,Cu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pu=`uniform float scale;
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
}`,yu=`uniform vec3 diffuse;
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
}`,Lu=`#include <common>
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
}`,Du=`uniform vec3 diffuse;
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
}`,Uu=`#define LAMBERT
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
}`,Iu=`#define LAMBERT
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
}`,Nu=`#define MATCAP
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
}`,Fu=`#define MATCAP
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
}`,Ou=`#define NORMAL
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
}`,Bu=`#define NORMAL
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
}`,Gu=`#define PHONG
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
}`,Hu=`#define PHONG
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
}`,Vu=`#define STANDARD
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
}`,zu=`#define STANDARD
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
}`,ku=`#define TOON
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
}`,Wu=`#define TOON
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
}`,Xu=`uniform float size;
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
}`,qu=`uniform vec3 diffuse;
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
}`,Yu=`#include <common>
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
}`,Ku=`uniform vec3 color;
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
}`,$u=`uniform float rotation;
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
}`,Zu=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:vf,alphahash_pars_fragment:xf,alphamap_fragment:Sf,alphamap_pars_fragment:Mf,alphatest_fragment:Ef,alphatest_pars_fragment:Tf,aomap_fragment:Af,aomap_pars_fragment:bf,batching_pars_vertex:Rf,batching_vertex:Cf,begin_vertex:wf,beginnormal_vertex:Pf,bsdfs:yf,iridescence_fragment:Lf,bumpmap_pars_fragment:Df,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Nf,clipping_planes_vertex:Ff,color_fragment:Of,color_pars_fragment:Bf,color_pars_vertex:Gf,color_vertex:Hf,common:Vf,cube_uv_reflection_fragment:zf,defaultnormal_vertex:kf,displacementmap_pars_vertex:Wf,displacementmap_vertex:Xf,emissivemap_fragment:qf,emissivemap_pars_fragment:Yf,colorspace_fragment:Kf,colorspace_pars_fragment:$f,envmap_fragment:Zf,envmap_common_pars_fragment:jf,envmap_pars_fragment:Qf,envmap_pars_vertex:Jf,envmap_physical_pars_fragment:fd,envmap_vertex:ed,fog_vertex:td,fog_pars_vertex:nd,fog_fragment:id,fog_pars_fragment:ad,gradientmap_pars_fragment:rd,lightmap_pars_fragment:od,lights_lambert_fragment:sd,lights_lambert_pars_fragment:ld,lights_pars_begin:cd,lights_toon_fragment:dd,lights_toon_pars_fragment:ud,lights_phong_fragment:pd,lights_phong_pars_fragment:hd,lights_physical_fragment:md,lights_physical_pars_fragment:_d,lights_fragment_begin:gd,lights_fragment_maps:vd,lights_fragment_end:xd,logdepthbuf_fragment:Sd,logdepthbuf_pars_fragment:Md,logdepthbuf_pars_vertex:Ed,logdepthbuf_vertex:Td,map_fragment:Ad,map_pars_fragment:bd,map_particle_fragment:Rd,map_particle_pars_fragment:Cd,metalnessmap_fragment:wd,metalnessmap_pars_fragment:Pd,morphinstance_vertex:yd,morphcolor_vertex:Ld,morphnormal_vertex:Dd,morphtarget_pars_vertex:Ud,morphtarget_vertex:Id,normal_fragment_begin:Nd,normal_fragment_maps:Fd,normal_pars_fragment:Od,normal_pars_vertex:Bd,normal_vertex:Gd,normalmap_pars_fragment:Hd,clearcoat_normal_fragment_begin:Vd,clearcoat_normal_fragment_maps:zd,clearcoat_pars_fragment:kd,iridescence_pars_fragment:Wd,opaque_fragment:Xd,packing:qd,premultiplied_alpha_fragment:Yd,project_vertex:Kd,dithering_fragment:$d,dithering_pars_fragment:Zd,roughnessmap_fragment:jd,roughnessmap_pars_fragment:Qd,shadowmap_pars_fragment:Jd,shadowmap_pars_vertex:eu,shadowmap_vertex:tu,shadowmask_pars_fragment:nu,skinbase_vertex:iu,skinning_pars_vertex:au,skinning_vertex:ru,skinnormal_vertex:ou,specularmap_fragment:su,specularmap_pars_fragment:lu,tonemapping_fragment:cu,tonemapping_pars_fragment:fu,transmission_fragment:du,transmission_pars_fragment:uu,uv_pars_fragment:pu,uv_pars_vertex:hu,uv_vertex:mu,worldpos_vertex:_u,background_vert:gu,background_frag:vu,backgroundCube_vert:xu,backgroundCube_frag:Su,cube_vert:Mu,cube_frag:Eu,depth_vert:Tu,depth_frag:Au,distance_vert:bu,distance_frag:Ru,equirect_vert:Cu,equirect_frag:wu,linedashed_vert:Pu,linedashed_frag:yu,meshbasic_vert:Lu,meshbasic_frag:Du,meshlambert_vert:Uu,meshlambert_frag:Iu,meshmatcap_vert:Nu,meshmatcap_frag:Fu,meshnormal_vert:Ou,meshnormal_frag:Bu,meshphong_vert:Gu,meshphong_frag:Hu,meshphysical_vert:Vu,meshphysical_frag:zu,meshtoon_vert:ku,meshtoon_frag:Wu,points_vert:Xu,points_frag:qu,shadow_vert:Yu,shadow_frag:Ku,sprite_vert:$u,sprite_frag:Zu},oe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},un={basic:{uniforms:Gt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Gt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Gt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Gt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Gt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new ze(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Gt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Gt([oe.points,oe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Gt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Gt([oe.common,oe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Gt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Gt([oe.sprite,oe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Gt([oe.common,oe.displacementmap,{referencePosition:{value:new Ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Gt([oe.lights,oe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};un.physical={uniforms:Gt([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const pa={r:0,b:0,g:0},Kn=new Ls,ju=new Hn;function Qu(e,n,t,i,a,r){const o=new ze(0);let f=a===!0?0:1,m,h,S=null,E=0,d=null;function g(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){const T=M.backgroundBlurriness>0;b=n.get(b,T)}return b}function x(M){let b=!1;const T=g(M);T===null?c(o,f):T&&T.isColor&&(c(T,1),b=!0);const U=e.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(M,b){const T=g(b);T&&(T.isCubeTexture||T.mapping===Oa)?(h===void 0&&(h=new nn(new ea(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:vr(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Kn.copy(b.backgroundRotation),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ju.makeRotationFromEuler(Kn)),h.material.toneMapped=Mt.getTransfer(T.colorSpace)!==ft,(S!==T||E!==T.version||d!==e.toneMapping)&&(h.material.needsUpdate=!0,S=T,E=T.version,d=e.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(m===void 0&&(m=new nn(new Rn(2,2),new Yt({name:"BackgroundMaterial",uniforms:vr(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(m)),m.material.uniforms.t2D.value=T,m.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,m.material.toneMapped=Mt.getTransfer(T.colorSpace)!==ft,T.matrixAutoUpdate===!0&&T.updateMatrix(),m.material.uniforms.uvTransform.value.copy(T.matrix),(S!==T||E!==T.version||d!==e.toneMapping)&&(m.material.needsUpdate=!0,S=T,E=T.version,d=e.toneMapping),m.layers.enableAll(),M.unshift(m,m.geometry,m.material,0,0,null))}function c(M,b){M.getRGB(pa,ys(e)),t.buffers.color.setClear(pa.r,pa.g,pa.b,b,r)}function l(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),f=b,c(o,f)},getClearAlpha:function(){return f},setClearAlpha:function(M){f=M,c(o,f)},render:x,addToRenderList:y,dispose:l}}function Ju(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=d(null);let r=a,o=!1;function f(C,G,H,V,q){let O=!1;const F=E(C,V,H,G);r!==F&&(r=F,h(r.object)),O=g(C,V,H,q),O&&x(C,V,H,q),q!==null&&n.update(q,e.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,T(C,G,H,V),q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(q).buffer))}function m(){return e.createVertexArray()}function h(C){return e.bindVertexArray(C)}function S(C){return e.deleteVertexArray(C)}function E(C,G,H,V){const q=V.wireframe===!0;let O=i[G.id];O===void 0&&(O={},i[G.id]=O);const F=C.isInstancedMesh===!0?C.id:0;let ie=O[F];ie===void 0&&(ie={},O[F]=ie);let re=ie[H.id];re===void 0&&(re={},ie[H.id]=re);let Ae=re[q];return Ae===void 0&&(Ae=d(m()),re[q]=Ae),Ae}function d(C){const G=[],H=[],V=[];for(let q=0;q<t;q++)G[q]=0,H[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:H,attributeDivisors:V,object:C,attributes:{},index:null}}function g(C,G,H,V){const q=r.attributes,O=G.attributes;let F=0;const ie=H.getAttributes();for(const re in ie)if(ie[re].location>=0){const Re=q[re];let _e=O[re];if(_e===void 0&&(re==="instanceMatrix"&&C.instanceMatrix&&(_e=C.instanceMatrix),re==="instanceColor"&&C.instanceColor&&(_e=C.instanceColor)),Re===void 0||Re.attribute!==_e||_e&&Re.data!==_e.data)return!0;F++}return r.attributesNum!==F||r.index!==V}function x(C,G,H,V){const q={},O=G.attributes;let F=0;const ie=H.getAttributes();for(const re in ie)if(ie[re].location>=0){let Re=O[re];Re===void 0&&(re==="instanceMatrix"&&C.instanceMatrix&&(Re=C.instanceMatrix),re==="instanceColor"&&C.instanceColor&&(Re=C.instanceColor));const _e={};_e.attribute=Re,Re&&Re.data&&(_e.data=Re.data),q[re]=_e,F++}r.attributes=q,r.attributesNum=F,r.index=V}function y(){const C=r.newAttributes;for(let G=0,H=C.length;G<H;G++)C[G]=0}function c(C){l(C,0)}function l(C,G){const H=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;H[C]=1,V[C]===0&&(e.enableVertexAttribArray(C),V[C]=1),q[C]!==G&&(e.vertexAttribDivisor(C,G),q[C]=G)}function M(){const C=r.newAttributes,G=r.enabledAttributes;for(let H=0,V=G.length;H<V;H++)G[H]!==C[H]&&(e.disableVertexAttribArray(H),G[H]=0)}function b(C,G,H,V,q,O,F){F===!0?e.vertexAttribIPointer(C,G,H,q,O):e.vertexAttribPointer(C,G,H,V,q,O)}function T(C,G,H,V){y();const q=V.attributes,O=H.getAttributes(),F=G.defaultAttributeValues;for(const ie in O){const re=O[ie];if(re.location>=0){let Ae=q[ie];if(Ae===void 0&&(ie==="instanceMatrix"&&C.instanceMatrix&&(Ae=C.instanceMatrix),ie==="instanceColor"&&C.instanceColor&&(Ae=C.instanceColor)),Ae!==void 0){const Re=Ae.normalized,_e=Ae.itemSize,We=n.get(Ae);if(We===void 0)continue;const mt=We.buffer,_t=We.type,X=We.bytesPerElement,ee=_t===e.INT||_t===e.UNSIGNED_INT||Ae.gpuType===ws;if(Ae.isInterleavedBufferAttribute){const ae=Ae.data,Ne=ae.stride,Ce=Ae.offset;if(ae.isInstancedInterleavedBuffer){for(let ye=0;ye<re.locationSize;ye++)l(re.location+ye,ae.meshPerAttribute);C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ye=0;ye<re.locationSize;ye++)c(re.location+ye);e.bindBuffer(e.ARRAY_BUFFER,mt);for(let ye=0;ye<re.locationSize;ye++)b(re.location+ye,_e/re.locationSize,_t,Re,Ne*X,(Ce+_e/re.locationSize*ye)*X,ee)}else{if(Ae.isInstancedBufferAttribute){for(let ae=0;ae<re.locationSize;ae++)l(re.location+ae,Ae.meshPerAttribute);C.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let ae=0;ae<re.locationSize;ae++)c(re.location+ae);e.bindBuffer(e.ARRAY_BUFFER,mt);for(let ae=0;ae<re.locationSize;ae++)b(re.location+ae,_e/re.locationSize,_t,Re,_e*X,_e/re.locationSize*ae*X,ee)}}else if(F!==void 0){const Re=F[ie];if(Re!==void 0)switch(Re.length){case 2:e.vertexAttrib2fv(re.location,Re);break;case 3:e.vertexAttrib3fv(re.location,Re);break;case 4:e.vertexAttrib4fv(re.location,Re);break;default:e.vertexAttrib1fv(re.location,Re)}}}}M()}function U(){v();for(const C in i){const G=i[C];for(const H in G){const V=G[H];for(const q in V){const O=V[q];for(const F in O)S(O[F].object),delete O[F];delete V[q]}}delete i[C]}}function P(C){if(i[C.id]===void 0)return;const G=i[C.id];for(const H in G){const V=G[H];for(const q in V){const O=V[q];for(const F in O)S(O[F].object),delete O[F];delete V[q]}}delete i[C.id]}function D(C){for(const G in i){const H=i[G];for(const V in H){const q=H[V];if(q[C.id]===void 0)continue;const O=q[C.id];for(const F in O)S(O[F].object),delete O[F];delete q[C.id]}}}function p(C){for(const G in i){const H=i[G],V=C.isInstancedMesh===!0?C.id:0,q=H[V];if(q!==void 0){for(const O in q){const F=q[O];for(const ie in F)S(F[ie].object),delete F[ie];delete q[O]}delete H[V],Object.keys(H).length===0&&delete i[G]}}}function v(){Y(),o=!0,r!==a&&(r=a,h(r.object))}function Y(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:f,reset:v,resetDefaultState:Y,dispose:U,releaseStatesOfGeometry:P,releaseStatesOfObject:p,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:c,disableUnusedAttributes:M}}function ep(e,n,t){let i;function a(h){i=h}function r(h,S){e.drawArrays(i,h,S),t.update(S,i,1)}function o(h,S,E){E!==0&&(e.drawArraysInstanced(i,h,S,E),t.update(S,i,E))}function f(h,S,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,S,0,E);let g=0;for(let x=0;x<E;x++)g+=S[x];t.update(g,i,1)}function m(h,S,E,d){if(E===0)return;const g=n.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<h.length;x++)o(h[x],S[x],d[x]);else{g.multiDrawArraysInstancedWEBGL(i,h,0,S,0,d,0,E);let x=0;for(let y=0;y<E;y++)x+=S[y]*d[y];t.update(x,i,1)}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=f,this.renderMultiDrawInstances=m}function tp(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const D=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(D){return!(D!==Mn&&i.convert(D)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(D){const p=D===Vn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(D!==pn&&i.convert(D)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Fn&&!p)}function m(D){if(D==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const S=m(h);S!==h&&(ot("WebGLRenderer:",h,"not supported, using",S,"instead."),h=S);const E=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),U=e.getParameter(e.MAX_SAMPLES),P=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:m,textureFormatReadable:o,textureTypeReadable:f,precision:h,logarithmicDepthBuffer:E,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:c,maxAttributes:l,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:T,maxSamples:U,samples:P}}function np(e){const n=this;let t=null,i=0,a=!1,r=!1;const o=new gc,f=new Ke,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(E,d){const g=E.length!==0||d||i!==0||a;return a=d,i=E.length,g},this.beginShadows=function(){r=!0,S(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(E,d){t=S(E,d,0)},this.setState=function(E,d,g){const x=E.clippingPlanes,y=E.clipIntersection,c=E.clipShadows,l=e.get(E);if(!a||x===null||x.length===0||r&&!c)r?S(null):h();else{const M=r?0:i,b=M*4;let T=l.clippingState||null;m.value=T,T=S(x,d,b,g);for(let U=0;U!==b;++U)T[U]=t[U];l.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function h(){m.value!==t&&(m.value=t,m.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function S(E,d,g,x){const y=E!==null?E.length:0;let c=null;if(y!==0){if(c=m.value,x!==!0||c===null){const l=g+y*4,M=d.matrixWorldInverse;f.getNormalMatrix(M),(c===null||c.length<l)&&(c=new Float32Array(l));for(let b=0,T=g;b!==y;++b,T+=4)o.copy(E[b]).applyMatrix4(M,f),o.normal.toArray(c,T),c[T+3]=o.constant}m.value=c,m.needsUpdate=!0}return n.numPlanes=y,n.numIntersection=0,c}}const On=4,ko=[.125,.215,.35,.446,.526,.582],Qn=20,ip=256,Fi=new Ms,Wo=new ze;let nr=null,ir=0,ar=0,rr=!1;const ap=new Ie;class Xo{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,a=100,r={}){const{size:o=256,position:f=ap}=r;nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),ar=this._renderer.getActiveMipmapLevel(),rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(n,i,a,m,f),t>0&&this._blur(m,0,0,t),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ko(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(nr,ir,ar),this._renderer.xr.enabled=rr,n.scissorTest=!1,hi(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Ki||n.mapping===bi?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),ar=this._renderer.getActiveMipmapLevel(),rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:Vn,format:Mn,colorSpace:Fa,depthBuffer:!1},a=qo(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qo(n,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=rp(r)),this._blurMaterial=sp(r,n,t),this._ggxMaterial=op(r,n,t)}return a}_compileMaterial(n){const t=new nn(new bn,n);this._renderer.compile(t,Fi)}_sceneToCubeUV(n,t,i,a,r){const m=new ki(90,1,t,i),h=[1,-1,1,1,1,1],S=[1,1,1,-1,-1,-1],E=this._renderer,d=E.autoClear,g=E.toneMapping;E.getClearColor(Wo),E.toneMapping=hn,E.autoClear=!1,E.state.buffers.depth.getReversed()&&(E.setRenderTarget(a),E.clearDepth(),E.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new nn(new ea,new on({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,c=y.material;let l=!1;const M=n.background;M?M.isColor&&(c.color.copy(M),n.background=null,l=!0):(c.color.copy(Wo),l=!0);for(let b=0;b<6;b++){const T=b%3;T===0?(m.up.set(0,h[b],0),m.position.set(r.x,r.y,r.z),m.lookAt(r.x+S[b],r.y,r.z)):T===1?(m.up.set(0,0,h[b]),m.position.set(r.x,r.y,r.z),m.lookAt(r.x,r.y+S[b],r.z)):(m.up.set(0,h[b],0),m.position.set(r.x,r.y,r.z),m.lookAt(r.x,r.y,r.z+S[b]));const U=this._cubeSize;hi(a,T*U,b>2?U:0,U,U),E.setRenderTarget(a),l&&E.render(y,m),E.render(n,m)}E.toneMapping=g,E.autoClear=d,n.background=M}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===Ki||n.mapping===bi;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ko()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yo());const r=a?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const f=r.uniforms;f.envMap.value=n;const m=this._cubeSize;hi(t,0,0,3*m,2*m),i.setRenderTarget(t),i.render(o,Fi)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let r=1;r<a;r++)this._applyGGXFilter(n,r-1,r);t.autoClear=i}_applyGGXFilter(n,t,i){const a=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,f=this._lodMeshes[i];f.material=o;const m=o.uniforms,h=i/(this._lodMeshes.length-1),S=t/(this._lodMeshes.length-1),E=Math.sqrt(h*h-S*S),d=0+h*1.25,g=E*d,{_lodMax:x}=this,y=this._sizeLods[i],c=3*y*(i>x-On?i-x+On:0),l=4*(this._cubeSize-y);m.envMap.value=n.texture,m.roughness.value=g,m.mipInt.value=x-t,hi(r,c,l,3*y,2*y),a.setRenderTarget(r),a.render(f,Fi),m.envMap.value=r.texture,m.roughness.value=0,m.mipInt.value=x-i,hi(n,c,l,3*y,2*y),a.setRenderTarget(n),a.render(f,Fi)}_blur(n,t,i,a,r){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,a,"latitudinal",r),this._halfBlur(o,n,i,i,a,"longitudinal",r)}_halfBlur(n,t,i,a,r,o,f){const m=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&dt("blur direction must be either latitudinal or longitudinal!");const S=3,E=this._lodMeshes[a];E.material=h;const d=h.uniforms,g=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Qn-1),y=r/x,c=isFinite(r)?1+Math.floor(S*y):Qn;c>Qn&&ot(`sigmaRadians, ${r}, is too large and will clip, as it requested ${c} samples when the maximum is set to ${Qn}`);const l=[];let M=0;for(let D=0;D<Qn;++D){const p=D/y,v=Math.exp(-p*p/2);l.push(v),D===0?M+=v:D<c&&(M+=2*v)}for(let D=0;D<l.length;D++)l[D]=l[D]/M;d.envMap.value=n.texture,d.samples.value=c,d.weights.value=l,d.latitudinal.value=o==="latitudinal",f&&(d.poleAxis.value=f);const{_lodMax:b}=this;d.dTheta.value=x,d.mipInt.value=b-i;const T=this._sizeLods[a],U=3*T*(a>b-On?a-b+On:0),P=4*(this._cubeSize-T);hi(t,U,P,3*T,2*T),m.setRenderTarget(t),m.render(E,Fi)}}function rp(e){const n=[],t=[],i=[];let a=e;const r=e-On+1+ko.length;for(let o=0;o<r;o++){const f=Math.pow(2,a);n.push(f);let m=1/f;o>e-On?m=ko[o-e+On-1]:o===0&&(m=0),t.push(m);const h=1/(f-2),S=-h,E=1+h,d=[S,S,E,S,E,E,S,S,E,E,S,E],g=6,x=6,y=3,c=2,l=1,M=new Float32Array(y*x*g),b=new Float32Array(c*x*g),T=new Float32Array(l*x*g);for(let P=0;P<g;P++){const D=P%3*2/3-1,p=P>2?0:-1,v=[D,p,0,D+2/3,p,0,D+2/3,p+1,0,D,p,0,D+2/3,p+1,0,D,p+1,0];M.set(v,y*x*P),b.set(d,c*x*P);const Y=[P,P,P,P,P,P];T.set(Y,l*x*P)}const U=new bn;U.setAttribute("position",new Si(M,y)),U.setAttribute("uv",new Si(b,c)),U.setAttribute("faceIndex",new Si(T,l)),i.push(new nn(U,null)),a>On&&a--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function qo(e,n,t){const i=new mn(e,n,t);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hi(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function op(e,n,t){return new Yt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ip,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function sp(e,n,t){const i=new Float32Array(Qn),a=new Ie(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:Qn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Yo(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Ko(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Ba(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class ks extends mn{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new Ds(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ea(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:En});r.uniforms.tEquirect.value=t;const o=new nn(a,r),f=t.minFilter;return t.minFilter===gi&&(t.minFilter=Xt),new zc(1,10,this).update(n,o),t.minFilter=f,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const r=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,a);n.setRenderTarget(r)}}function lp(e){let n=new WeakMap,t=new WeakMap,i=null;function a(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){const g=d.mapping;if(g===er||g===tr)if(n.has(d)){const x=n.get(d).texture;return f(x,d.mapping)}else{const x=d.image;if(x&&x.height>0){const y=new ks(x.height);return y.fromEquirectangularTexture(e,d),n.set(d,y),d.addEventListener("dispose",h),f(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){const g=d.mapping,x=g===er||g===tr,y=g===Ki||g===bi;if(x||y){let c=t.get(d);const l=c!==void 0?c.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==l)return i===null&&(i=new Xo(e)),c=x?i.fromEquirectangular(d,c):i.fromCubemap(d,c),c.texture.pmremVersion=d.pmremVersion,t.set(d,c),c.texture;if(c!==void 0)return c.texture;{const M=d.image;return x&&M&&M.height>0||y&&M&&m(M)?(i===null&&(i=new Xo(e)),c=x?i.fromEquirectangular(d):i.fromCubemap(d),c.texture.pmremVersion=d.pmremVersion,t.set(d,c),d.addEventListener("dispose",S),c.texture):null}}}return d}function f(d,g){return g===er?d.mapping=Ki:g===tr&&(d.mapping=bi),d}function m(d){let g=0;const x=6;for(let y=0;y<x;y++)d[y]!==void 0&&g++;return g===x}function h(d){const g=d.target;g.removeEventListener("dispose",h);const x=n.get(g);x!==void 0&&(n.delete(g),x.dispose())}function S(d){const g=d.target;g.removeEventListener("dispose",S);const x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function E(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:E}}function cp(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&Ss("WebGLRenderer: "+i+" extension not supported."),a}}}function fp(e,n,t,i){const a={},r=new WeakMap;function o(E){const d=E.target;d.index!==null&&n.remove(d.index);for(const x in d.attributes)n.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete a[d.id];const g=r.get(d);g&&(n.remove(g),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function f(E,d){return a[d.id]===!0||(d.addEventListener("dispose",o),a[d.id]=!0,t.memory.geometries++),d}function m(E){const d=E.attributes;for(const g in d)n.update(d[g],e.ARRAY_BUFFER)}function h(E){const d=[],g=E.index,x=E.attributes.position;let y=0;if(x===void 0)return;if(g!==null){const M=g.array;y=g.version;for(let b=0,T=M.length;b<T;b+=3){const U=M[b+0],P=M[b+1],D=M[b+2];d.push(U,P,P,D,D,U)}}else{const M=x.array;y=x.version;for(let b=0,T=M.length/3-1;b<T;b+=3){const U=b+0,P=b+1,D=b+2;d.push(U,P,P,D,D,U)}}const c=new(x.count>=65535?kc:Wc)(d,1);c.version=y;const l=r.get(E);l&&n.remove(l),r.set(E,c)}function S(E){const d=r.get(E);if(d){const g=E.index;g!==null&&d.version<g.version&&h(E)}else h(E);return r.get(E)}return{get:f,update:m,getWireframeAttribute:S}}function dp(e,n,t){let i;function a(d){i=d}let r,o;function f(d){r=d.type,o=d.bytesPerElement}function m(d,g){e.drawElements(i,g,r,d*o),t.update(g,i,1)}function h(d,g,x){x!==0&&(e.drawElementsInstanced(i,g,r,d*o,x),t.update(g,i,x))}function S(d,g,x){if(x===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,d,0,x);let c=0;for(let l=0;l<x;l++)c+=g[l];t.update(c,i,1)}function E(d,g,x,y){if(x===0)return;const c=n.get("WEBGL_multi_draw");if(c===null)for(let l=0;l<d.length;l++)h(d[l]/o,g[l],y[l]);else{c.multiDrawElementsInstancedWEBGL(i,g,0,r,d,0,y,0,x);let l=0;for(let M=0;M<x;M++)l+=g[M]*y[M];t.update(l,i,1)}}this.setMode=a,this.setIndex=f,this.render=m,this.renderInstances=h,this.renderMultiDraw=S,this.renderMultiDrawInstances=E}function up(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,f){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=f*(r/3);break;case e.LINES:t.lines+=f*(r/2);break;case e.LINE_STRIP:t.lines+=f*(r-1);break;case e.LINE_LOOP:t.lines+=f*r;break;case e.POINTS:t.points+=f*r;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function pp(e,n,t){const i=new WeakMap,a=new Ht;function r(o,f,m){const h=o.morphTargetInfluences,S=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,E=S!==void 0?S.length:0;let d=i.get(f);if(d===void 0||d.count!==E){let v=function(){D.dispose(),i.delete(f),f.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();const g=f.morphAttributes.position!==void 0,x=f.morphAttributes.normal!==void 0,y=f.morphAttributes.color!==void 0,c=f.morphAttributes.position||[],l=f.morphAttributes.normal||[],M=f.morphAttributes.color||[];let b=0;g===!0&&(b=1),x===!0&&(b=2),y===!0&&(b=3);let T=f.attributes.position.count*b,U=1;T>n.maxTextureSize&&(U=Math.ceil(T/n.maxTextureSize),T=n.maxTextureSize);const P=new Float32Array(T*U*4*E),D=new Ps(P,T,U,E);D.type=Fn,D.needsUpdate=!0;const p=b*4;for(let Y=0;Y<E;Y++){const C=c[Y],G=l[Y],H=M[Y],V=T*U*4*Y;for(let q=0;q<C.count;q++){const O=q*p;g===!0&&(a.fromBufferAttribute(C,q),P[V+O+0]=a.x,P[V+O+1]=a.y,P[V+O+2]=a.z,P[V+O+3]=0),x===!0&&(a.fromBufferAttribute(G,q),P[V+O+4]=a.x,P[V+O+5]=a.y,P[V+O+6]=a.z,P[V+O+7]=0),y===!0&&(a.fromBufferAttribute(H,q),P[V+O+8]=a.x,P[V+O+9]=a.y,P[V+O+10]=a.z,P[V+O+11]=H.itemSize===4?a.w:1)}}d={count:E,texture:D,size:new Nt(T,U)},i.set(f,d),f.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)m.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let g=0;for(let y=0;y<h.length;y++)g+=h[y];const x=f.morphTargetsRelative?1:1-g;m.getUniforms().setValue(e,"morphTargetBaseInfluence",x),m.getUniforms().setValue(e,"morphTargetInfluences",h)}m.getUniforms().setValue(e,"morphTargetsTexture",d.texture,t),m.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function hp(e,n,t,i,a){let r=new WeakMap;function o(h){const S=a.render.frame,E=h.geometry,d=n.get(h,E);if(r.get(d)!==S&&(n.update(d),r.set(d,S)),h.isInstancedMesh&&(h.hasEventListener("dispose",m)===!1&&h.addEventListener("dispose",m),r.get(h)!==S&&(t.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,e.ARRAY_BUFFER),r.set(h,S))),h.isSkinnedMesh){const g=h.skeleton;r.get(g)!==S&&(g.update(),r.set(g,S))}return d}function f(){r=new WeakMap}function m(h){const S=h.target;S.removeEventListener("dispose",m),i.releaseStatesOfObject(S),t.remove(S.instanceMatrix),S.instanceColor!==null&&t.remove(S.instanceColor)}return{update:o,dispose:f}}const mp={[Bs]:"LINEAR_TONE_MAPPING",[Os]:"REINHARD_TONE_MAPPING",[Fs]:"CINEON_TONE_MAPPING",[Pr]:"ACES_FILMIC_TONE_MAPPING",[Ns]:"AGX_TONE_MAPPING",[Is]:"NEUTRAL_TONE_MAPPING",[Us]:"CUSTOM_TONE_MAPPING"};function _p(e,n,t,i,a){const r=new mn(n,t,{type:e,depthBuffer:i,stencilBuffer:a}),o=new mn(n,t,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),f=new bn;f.setAttribute("position",new Ti([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ti([0,2,0,0,2,0],2));const m=new Hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new nn(f,m),S=new Ms(-1,1,1,-1,0,1);let E=null,d=null,g=!1,x,y=null,c=[],l=!1;this.setSize=function(M,b){r.setSize(M,b),o.setSize(M,b);for(let T=0;T<c.length;T++){const U=c[T];U.setSize&&U.setSize(M,b)}},this.setEffects=function(M){c=M,l=c.length>0&&c[0].isRenderPass===!0;const b=r.width,T=r.height;for(let U=0;U<c.length;U++){const P=c[U];P.setSize&&P.setSize(b,T)}},this.begin=function(M,b){if(g||M.toneMapping===hn&&c.length===0)return!1;if(y=b,b!==null){const T=b.width,U=b.height;(r.width!==T||r.height!==U)&&this.setSize(T,U)}return l===!1&&M.setRenderTarget(r),x=M.toneMapping,M.toneMapping=hn,!0},this.hasRenderPass=function(){return l},this.end=function(M,b){M.toneMapping=x,g=!0;let T=r,U=o;for(let P=0;P<c.length;P++){const D=c[P];if(D.enabled!==!1&&(D.render(M,U,T,b),D.needsSwap!==!1)){const p=T;T=U,U=p}}if(E!==M.outputColorSpace||d!==M.toneMapping){E=M.outputColorSpace,d=M.toneMapping,m.defines={},Mt.getTransfer(E)===ft&&(m.defines.SRGB_TRANSFER="");const P=mp[d];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=T.texture,M.setRenderTarget(y),M.render(h,S),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o.dispose(),f.dispose(),m.dispose()}}const Ws=new jc,xr=new wa(1,1),Xs=new Ps,qs=new qc,Ys=new Ds,$o=[],Zo=[],jo=new Float32Array(16),Qo=new Float32Array(9),Jo=new Float32Array(4);function Ii(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=$o[a];if(r===void 0&&(r=new Float32Array(a),$o[a]=r),n!==0){i.toArray(r,0);for(let o=1,f=0;o!==n;++o)f+=t,e[o].toArray(r,f)}return r}function Rt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function Ct(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Ga(e,n){let t=Zo[n];t===void 0&&(t=new Int32Array(n),Zo[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function gp(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function vp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Rt(t,n))return;e.uniform2fv(this.addr,n),Ct(t,n)}}function xp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Rt(t,n))return;e.uniform3fv(this.addr,n),Ct(t,n)}}function Sp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Rt(t,n))return;e.uniform4fv(this.addr,n),Ct(t,n)}}function Mp(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Rt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Ct(t,n)}else{if(Rt(t,i))return;Jo.set(i),e.uniformMatrix2fv(this.addr,!1,Jo),Ct(t,i)}}function Ep(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Rt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Ct(t,n)}else{if(Rt(t,i))return;Qo.set(i),e.uniformMatrix3fv(this.addr,!1,Qo),Ct(t,i)}}function Tp(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Rt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Ct(t,n)}else{if(Rt(t,i))return;jo.set(i),e.uniformMatrix4fv(this.addr,!1,jo),Ct(t,i)}}function Ap(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function bp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Rt(t,n))return;e.uniform2iv(this.addr,n),Ct(t,n)}}function Rp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Rt(t,n))return;e.uniform3iv(this.addr,n),Ct(t,n)}}function Cp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Rt(t,n))return;e.uniform4iv(this.addr,n),Ct(t,n)}}function wp(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Pp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Rt(t,n))return;e.uniform2uiv(this.addr,n),Ct(t,n)}}function yp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Rt(t,n))return;e.uniform3uiv(this.addr,n),Ct(t,n)}}function Lp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Rt(t,n))return;e.uniform4uiv(this.addr,n),Ct(t,n)}}function Dp(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(xr.compareFunction=t.isReversedDepthBuffer()?Cr:wr,r=xr):r=Ws,t.setTexture2D(n||r,a)}function Up(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||qs,a)}function Ip(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||Ys,a)}function Np(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||Xs,a)}function Fp(e){switch(e){case 5126:return gp;case 35664:return vp;case 35665:return xp;case 35666:return Sp;case 35674:return Mp;case 35675:return Ep;case 35676:return Tp;case 5124:case 35670:return Ap;case 35667:case 35671:return bp;case 35668:case 35672:return Rp;case 35669:case 35673:return Cp;case 5125:return wp;case 36294:return Pp;case 36295:return yp;case 36296:return Lp;case 35678:case 36198:case 36298:case 36306:case 35682:return Dp;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Ip;case 36289:case 36303:case 36311:case 36292:return Np}}function Op(e,n){e.uniform1fv(this.addr,n)}function Bp(e,n){const t=Ii(n,this.size,2);e.uniform2fv(this.addr,t)}function Gp(e,n){const t=Ii(n,this.size,3);e.uniform3fv(this.addr,t)}function Hp(e,n){const t=Ii(n,this.size,4);e.uniform4fv(this.addr,t)}function Vp(e,n){const t=Ii(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function zp(e,n){const t=Ii(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function kp(e,n){const t=Ii(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Wp(e,n){e.uniform1iv(this.addr,n)}function Xp(e,n){e.uniform2iv(this.addr,n)}function qp(e,n){e.uniform3iv(this.addr,n)}function Yp(e,n){e.uniform4iv(this.addr,n)}function Kp(e,n){e.uniform1uiv(this.addr,n)}function $p(e,n){e.uniform2uiv(this.addr,n)}function Zp(e,n){e.uniform3uiv(this.addr,n)}function jp(e,n){e.uniform4uiv(this.addr,n)}function Qp(e,n,t){const i=this.cache,a=n.length,r=Ga(t,a);Rt(i,r)||(e.uniform1iv(this.addr,r),Ct(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=xr:o=Ws;for(let f=0;f!==a;++f)t.setTexture2D(n[f]||o,r[f])}function Jp(e,n,t){const i=this.cache,a=n.length,r=Ga(t,a);Rt(i,r)||(e.uniform1iv(this.addr,r),Ct(i,r));for(let o=0;o!==a;++o)t.setTexture3D(n[o]||qs,r[o])}function eh(e,n,t){const i=this.cache,a=n.length,r=Ga(t,a);Rt(i,r)||(e.uniform1iv(this.addr,r),Ct(i,r));for(let o=0;o!==a;++o)t.setTextureCube(n[o]||Ys,r[o])}function th(e,n,t){const i=this.cache,a=n.length,r=Ga(t,a);Rt(i,r)||(e.uniform1iv(this.addr,r),Ct(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(n[o]||Xs,r[o])}function nh(e){switch(e){case 5126:return Op;case 35664:return Bp;case 35665:return Gp;case 35666:return Hp;case 35674:return Vp;case 35675:return zp;case 35676:return kp;case 5124:case 35670:return Wp;case 35667:case 35671:return Xp;case 35668:case 35672:return qp;case 35669:case 35673:return Yp;case 5125:return Kp;case 36294:return $p;case 36295:return Zp;case 36296:return jp;case 35678:case 36198:case 36298:case 36306:case 35682:return Qp;case 35679:case 36299:case 36307:return Jp;case 35680:case 36300:case 36308:case 36293:return eh;case 36289:case 36303:case 36311:case 36292:return th}}class ih{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Fp(t.type)}}class ah{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nh(t.type)}}class rh{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const f=a[r];f.setValue(n,t[f.id],i)}}}const or=/(\w+)(\])?(\[|\.)?/g;function es(e,n){e.seq.push(n),e.map[n.id]=n}function oh(e,n,t){const i=e.name,a=i.length;for(or.lastIndex=0;;){const r=or.exec(i),o=or.lastIndex;let f=r[1];const m=r[2]==="]",h=r[3];if(m&&(f=f|0),h===void 0||h==="["&&o+2===a){es(t,h===void 0?new ih(f,e,n):new ah(f,e,n));break}else{let E=t.map[f];E===void 0&&(E=new rh(f),es(t,E)),t=E}}}class va{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const f=n.getActiveUniform(t,o),m=n.getUniformLocation(t,f.name);oh(f,m,this)}const a=[],r=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(o):r.push(o);a.length>0&&(this.seq=a.concat(r))}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,o=t.length;r!==o;++r){const f=t[r],m=i[f.id];m.needsUpdate!==!1&&f.setValue(n,m.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.id in t&&i.push(o)}return i}}function ts(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const sh=37297;let lh=0;function ch(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=a;o<r;o++){const f=o+1;i.push(`${f===n?">":" "} ${f}: ${t[o]}`)}return i.join(`
`)}const ns=new Ke;function fh(e){Mt._getMatrix(ns,Mt.workingColorSpace,e);const n=`mat3( ${ns.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(e)){case Gs:return[n,"LinearTransferOETF"];case ft:return[n,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function is(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const f=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ch(e.getShaderSource(n),f)}else return r}function dh(e,n){const t=fh(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const uh={[Bs]:"Linear",[Os]:"Reinhard",[Fs]:"Cineon",[Pr]:"ACESFilmic",[Ns]:"AgX",[Is]:"Neutral",[Us]:"Custom"};function ph(e,n){const t=uh[n];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ha=new Ie;function hh(){Mt.getLuminanceCoefficients(ha);const e=ha.x.toFixed(4),n=ha.y.toFixed(4),t=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mh(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hi).join(`
`)}function _h(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function gh(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),o=r.name;let f=1;r.type===e.FLOAT_MAT2&&(f=2),r.type===e.FLOAT_MAT3&&(f=3),r.type===e.FLOAT_MAT4&&(f=4),t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:f}}return t}function Hi(e){return e!==""}function as(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function rs(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const vh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sr(e){return e.replace(vh,Sh)}const xh=new Map;function Sh(e,n){let t=Oe[n];if(t===void 0){const i=xh.get(n);if(i!==void 0)t=Oe[i],ot('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Sr(t)}const Mh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function os(e){return e.replace(Mh,Eh)}function Eh(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function ss(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const Th={[_a]:"SHADOWMAP_TYPE_PCF",[Gi]:"SHADOWMAP_TYPE_VSM"};function Ah(e){return Th[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const bh={[Ki]:"ENVMAP_TYPE_CUBE",[bi]:"ENVMAP_TYPE_CUBE",[Oa]:"ENVMAP_TYPE_CUBE_UV"};function Rh(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":bh[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const Ch={[bi]:"ENVMAP_MODE_REFRACTION"};function wh(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Ch[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ph={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[$c]:"ENVMAP_BLENDING_MIX",[Kc]:"ENVMAP_BLENDING_ADD"};function yh(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Ph[e.combine]||"ENVMAP_BLENDING_NONE"}function Lh(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Dh(e,n,t,i){const a=e.getContext(),r=t.defines;let o=t.vertexShader,f=t.fragmentShader;const m=Ah(t),h=Rh(t),S=wh(t),E=yh(t),d=Lh(t),g=mh(t),x=_h(r),y=a.createProgram();let c,l,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Hi).join(`
`),c.length>0&&(c+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Hi).join(`
`),l.length>0&&(l+=`
`)):(c=[ss(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+S:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hi).join(`
`),l=[ss(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+S:"",t.envMap?"#define "+E:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hn?"#define TONE_MAPPING":"",t.toneMapping!==hn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==hn?ph("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,dh("linearToOutputTexel",t.outputColorSpace),hh(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hi).join(`
`)),o=Sr(o),o=as(o,t),o=rs(o,t),f=Sr(f),f=as(f,t),f=rs(f,t),o=os(o),f=os(f),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,c=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+c,l=["#define varying in",t.glslVersion===Vo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const b=M+c+o,T=M+l+f,U=ts(a,a.VERTEX_SHADER,b),P=ts(a,a.FRAGMENT_SHADER,T);a.attachShader(y,U),a.attachShader(y,P),t.index0AttributeName!==void 0?a.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(y,0,"position"),a.linkProgram(y);function D(C){if(e.debug.checkShaderErrors){const G=a.getProgramInfoLog(y)||"",H=a.getShaderInfoLog(U)||"",V=a.getShaderInfoLog(P)||"",q=G.trim(),O=H.trim(),F=V.trim();let ie=!0,re=!0;if(a.getProgramParameter(y,a.LINK_STATUS)===!1)if(ie=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,y,U,P);else{const Ae=is(a,U,"vertex"),Re=is(a,P,"fragment");dt("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(y,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+q+`
`+Ae+`
`+Re)}else q!==""?ot("WebGLProgram: Program Info Log:",q):(O===""||F==="")&&(re=!1);re&&(C.diagnostics={runnable:ie,programLog:q,vertexShader:{log:O,prefix:c},fragmentShader:{log:F,prefix:l}})}a.deleteShader(U),a.deleteShader(P),p=new va(a,y),v=gh(a,y)}let p;this.getUniforms=function(){return p===void 0&&D(this),p};let v;this.getAttributes=function(){return v===void 0&&D(this),v};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=a.getProgramParameter(y,sh)),Y},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lh++,this.cacheKey=n,this.usedTimes=1,this.program=y,this.vertexShader=U,this.fragmentShader=P,this}let Uh=0;class Ih{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(n);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Nh(n),t.set(n,i)),i}}class Nh{constructor(n){this.id=Uh++,this.code=n,this.usedTimes=0}}function Fh(e,n,t,i,a,r){const o=new Xc,f=new Ih,m=new Set,h=[],S=new Map,E=i.logarithmicDepthBuffer;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(p){return m.add(p),p===0?"uv":`uv${p}`}function y(p,v,Y,C,G){const H=C.fog,V=G.geometry,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,O=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,F=n.get(p.envMap||q,O),ie=F&&F.mapping===Oa?F.image.height:null,re=g[p.type];p.precision!==null&&(d=i.getMaxPrecision(p.precision),d!==p.precision&&ot("WebGLProgram.getParameters:",p.precision,"not supported, using",d,"instead."));const Ae=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Re=Ae!==void 0?Ae.length:0;let _e=0;V.morphAttributes.position!==void 0&&(_e=1),V.morphAttributes.normal!==void 0&&(_e=2),V.morphAttributes.color!==void 0&&(_e=3);let We,mt,_t,X;if(re){const Je=un[re];We=Je.vertexShader,mt=Je.fragmentShader}else We=p.vertexShader,mt=p.fragmentShader,f.update(p),_t=f.getVertexShaderID(p),X=f.getFragmentShaderID(p);const ee=e.getRenderTarget(),ae=e.state.buffers.depth.getReversed(),Ne=G.isInstancedMesh===!0,Ce=G.isBatchedMesh===!0,ye=!!p.map,wt=!!p.matcap,Xe=!!F,Qe=!!p.aoMap,at=!!p.lightMap,Be=!!p.bumpMap,xt=!!p.normalMap,A=!!p.displacementMap,bt=!!p.emissiveMap,je=!!p.metalnessMap,lt=!!p.roughnessMap,Se=p.anisotropy>0,_=p.clearcoat>0,s=p.dispersion>0,w=p.iridescence>0,W=p.sheen>0,K=p.transmission>0,k=Se&&!!p.anisotropyMap,pe=_&&!!p.clearcoatMap,te=_&&!!p.clearcoatNormalMap,be=_&&!!p.clearcoatRoughnessMap,we=w&&!!p.iridescenceMap,Z=w&&!!p.iridescenceThicknessMap,Q=W&&!!p.sheenColorMap,he=W&&!!p.sheenRoughnessMap,ge=!!p.specularMap,ce=!!p.specularColorMap,Ge=!!p.specularIntensityMap,R=K&&!!p.transmissionMap,ne=K&&!!p.thicknessMap,J=!!p.gradientMap,ue=!!p.alphaMap,j=p.alphaTest>0,z=!!p.alphaHash,me=!!p.extensions;let Le=hn;p.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Le=e.toneMapping);const ct={shaderID:re,shaderType:p.type,shaderName:p.name,vertexShader:We,fragmentShader:mt,defines:p.defines,customVertexShaderID:_t,customFragmentShaderID:X,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&G._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&G.instanceColor!==null,instancingMorph:Ne&&G.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Fa,alphaToCoverage:!!p.alphaToCoverage,map:ye,matcap:wt,envMap:Xe,envMapMode:Xe&&F.mapping,envMapCubeUVHeight:ie,aoMap:Qe,lightMap:at,bumpMap:Be,normalMap:xt,displacementMap:A,emissiveMap:bt,normalMapObjectSpace:xt&&p.normalMapType===Vc,normalMapTangentSpace:xt&&p.normalMapType===Hc,metalnessMap:je,roughnessMap:lt,anisotropy:Se,anisotropyMap:k,clearcoat:_,clearcoatMap:pe,clearcoatNormalMap:te,clearcoatRoughnessMap:be,dispersion:s,iridescence:w,iridescenceMap:we,iridescenceThicknessMap:Z,sheen:W,sheenColorMap:Q,sheenRoughnessMap:he,specularMap:ge,specularColorMap:ce,specularIntensityMap:Ge,transmission:K,transmissionMap:R,thicknessMap:ne,gradientMap:J,opaque:p.transparent===!1&&p.blending===ga&&p.alphaToCoverage===!1,alphaMap:ue,alphaTest:j,alphaHash:z,combine:p.combine,mapUv:ye&&x(p.map.channel),aoMapUv:Qe&&x(p.aoMap.channel),lightMapUv:at&&x(p.lightMap.channel),bumpMapUv:Be&&x(p.bumpMap.channel),normalMapUv:xt&&x(p.normalMap.channel),displacementMapUv:A&&x(p.displacementMap.channel),emissiveMapUv:bt&&x(p.emissiveMap.channel),metalnessMapUv:je&&x(p.metalnessMap.channel),roughnessMapUv:lt&&x(p.roughnessMap.channel),anisotropyMapUv:k&&x(p.anisotropyMap.channel),clearcoatMapUv:pe&&x(p.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(p.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(p.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&x(p.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&x(p.sheenColorMap.channel),sheenRoughnessMapUv:he&&x(p.sheenRoughnessMap.channel),specularMapUv:ge&&x(p.specularMap.channel),specularColorMapUv:ce&&x(p.specularColorMap.channel),specularIntensityMapUv:Ge&&x(p.specularIntensityMap.channel),transmissionMapUv:R&&x(p.transmissionMap.channel),thicknessMapUv:ne&&x(p.thicknessMap.channel),alphaMapUv:ue&&x(p.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(xt||Se),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!V.attributes.uv&&(ye||ue),fog:!!H,useFog:p.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||V.attributes.normal===void 0&&xt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:ae,skinning:G.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:_e,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&Y.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:ye&&p.map.isVideoTexture===!0&&Mt.getTransfer(p.map.colorSpace)===ft,decodeVideoTextureEmissive:bt&&p.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(p.emissiveMap.colorSpace)===ft,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===st,flipSided:p.side===Vt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:me&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&p.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ct.vertexUv1s=m.has(1),ct.vertexUv2s=m.has(2),ct.vertexUv3s=m.has(3),m.clear(),ct}function c(p){const v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(const Y in p.defines)v.push(Y),v.push(p.defines[Y]);return p.isRawShaderMaterial===!1&&(l(v,p),M(v,p),v.push(e.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()}function l(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapCubeUVHeight),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.morphAttributeCount),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbes),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function M(p,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),p.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),p.push(o.mask)}function b(p){const v=g[p.type];let Y;if(v){const C=un[v];Y=Gc.clone(C.uniforms)}else Y=p.uniforms;return Y}function T(p,v){let Y=S.get(v);return Y!==void 0?++Y.usedTimes:(Y=new Dh(e,v,p,a),h.push(Y),S.set(v,Y)),Y}function U(p){if(--p.usedTimes===0){const v=h.indexOf(p);h[v]=h[h.length-1],h.pop(),S.delete(p.cacheKey),p.destroy()}}function P(p){f.remove(p)}function D(){f.dispose()}return{getParameters:y,getProgramCacheKey:c,getUniforms:b,acquireProgram:T,releaseProgram:U,releaseShaderCache:P,programs:h,dispose:D}}function Oh(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let f=e.get(o);return f===void 0&&(f={},e.set(o,f)),f}function i(o){e.delete(o)}function a(o,f,m){e.get(o)[f]=m}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function Bh(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function ls(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function cs(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function f(d,g,x,y,c,l){let M=e[n];return M===void 0?(M={id:d.id,object:d,geometry:g,material:x,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:c,group:l},e[n]=M):(M.id=d.id,M.object=d,M.geometry=g,M.material=x,M.materialVariant=o(d),M.groupOrder=y,M.renderOrder=d.renderOrder,M.z=c,M.group=l),n++,M}function m(d,g,x,y,c,l){const M=f(d,g,x,y,c,l);x.transmission>0?i.push(M):x.transparent===!0?a.push(M):t.push(M)}function h(d,g,x,y,c,l){const M=f(d,g,x,y,c,l);x.transmission>0?i.unshift(M):x.transparent===!0?a.unshift(M):t.unshift(M)}function S(d,g){t.length>1&&t.sort(d||Bh),i.length>1&&i.sort(g||ls),a.length>1&&a.sort(g||ls)}function E(){for(let d=n,g=e.length;d<g;d++){const x=e[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:m,unshift:h,finish:E,sort:S}}function Gh(){let e=new WeakMap;function n(i,a){const r=e.get(i);let o;return r===void 0?(o=new cs,e.set(i,[o])):a>=r.length?(o=new cs,r.push(o)):o=r[a],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function Hh(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Ie,color:new ze};break;case"SpotLight":t={position:new Ie,direction:new Ie,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ie,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ie,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new Ie,halfWidth:new Ie,halfHeight:new Ie};break}return e[n.id]=t,t}}}function Vh(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let zh=0;function kh(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Wh(e){const n=new Hh,t=Vh(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new Ie);const a=new Ie,r=new Hn,o=new Hn;function f(h){let S=0,E=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let g=0,x=0,y=0,c=0,l=0,M=0,b=0,T=0,U=0,P=0,D=0;h.sort(kh);for(let v=0,Y=h.length;v<Y;v++){const C=h[v],G=C.color,H=C.intensity,V=C.distance;let q=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Yi?q=C.shadow.map.texture:q=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)S+=G.r*H,E+=G.g*H,d+=G.b*H;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],H);D++}else if(C.isDirectionalLight){const O=n.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const F=C.shadow,ie=t.get(C);ie.shadowIntensity=F.intensity,ie.shadowBias=F.bias,ie.shadowNormalBias=F.normalBias,ie.shadowRadius=F.radius,ie.shadowMapSize=F.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=C.shadow.matrix,M++}i.directional[g]=O,g++}else if(C.isSpotLight){const O=n.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(G).multiplyScalar(H),O.distance=V,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[y]=O;const F=C.shadow;if(C.map&&(i.spotLightMap[U]=C.map,U++,F.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[y]=F.matrix,C.castShadow){const ie=t.get(C);ie.shadowIntensity=F.intensity,ie.shadowBias=F.bias,ie.shadowNormalBias=F.normalBias,ie.shadowRadius=F.radius,ie.shadowMapSize=F.mapSize,i.spotShadow[y]=ie,i.spotShadowMap[y]=q,T++}y++}else if(C.isRectAreaLight){const O=n.get(C);O.color.copy(G).multiplyScalar(H),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[c]=O,c++}else if(C.isPointLight){const O=n.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const F=C.shadow,ie=t.get(C);ie.shadowIntensity=F.intensity,ie.shadowBias=F.bias,ie.shadowNormalBias=F.normalBias,ie.shadowRadius=F.radius,ie.shadowMapSize=F.mapSize,ie.shadowCameraNear=F.camera.near,ie.shadowCameraFar=F.camera.far,i.pointShadow[x]=ie,i.pointShadowMap[x]=q,i.pointShadowMatrix[x]=C.shadow.matrix,b++}i.point[x]=O,x++}else if(C.isHemisphereLight){const O=n.get(C);O.skyColor.copy(C.color).multiplyScalar(H),O.groundColor.copy(C.groundColor).multiplyScalar(H),i.hemi[l]=O,l++}}c>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=S,i.ambient[1]=E,i.ambient[2]=d;const p=i.hash;(p.directionalLength!==g||p.pointLength!==x||p.spotLength!==y||p.rectAreaLength!==c||p.hemiLength!==l||p.numDirectionalShadows!==M||p.numPointShadows!==b||p.numSpotShadows!==T||p.numSpotMaps!==U||p.numLightProbes!==D)&&(i.directional.length=g,i.spot.length=y,i.rectArea.length=c,i.point.length=x,i.hemi.length=l,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=T+U-P,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=D,p.directionalLength=g,p.pointLength=x,p.spotLength=y,p.rectAreaLength=c,p.hemiLength=l,p.numDirectionalShadows=M,p.numPointShadows=b,p.numSpotShadows=T,p.numSpotMaps=U,p.numLightProbes=D,i.version=zh++)}function m(h,S){let E=0,d=0,g=0,x=0,y=0;const c=S.matrixWorldInverse;for(let l=0,M=h.length;l<M;l++){const b=h[l];if(b.isDirectionalLight){const T=i.directional[E];T.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(c),E++}else if(b.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(c),T.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(c),g++}else if(b.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(c),o.identity(),r.copy(b.matrixWorld),r.premultiply(c),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){const T=i.point[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(c),d++}else if(b.isHemisphereLight){const T=i.hemi[y];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(c),y++}}}return{setup:f,setupView:m,state:i}}function fs(e){const n=new Wh(e),t=[],i=[];function a(S){h.camera=S,t.length=0,i.length=0}function r(S){t.push(S)}function o(S){i.push(S)}function f(){n.setup(t)}function m(S){n.setupView(t,S)}const h={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:f,setupLightsView:m,pushLight:r,pushShadow:o}}function Xh(e){let n=new WeakMap;function t(a,r=0){const o=n.get(a);let f;return o===void 0?(f=new fs(e),n.set(a,[f])):r>=o.length?(f=new fs(e),o.push(f)):f=o[r],f}function i(){n=new WeakMap}return{get:t,dispose:i}}const qh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yh=`uniform sampler2D shadow_pass;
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
}`,Kh=[new Ie(1,0,0),new Ie(-1,0,0),new Ie(0,1,0),new Ie(0,-1,0),new Ie(0,0,1),new Ie(0,0,-1)],$h=[new Ie(0,-1,0),new Ie(0,-1,0),new Ie(0,0,1),new Ie(0,0,-1),new Ie(0,-1,0),new Ie(0,-1,0)],ds=new Hn,Oi=new Ie,sr=new Ie;function Zh(e,n,t){let i=new xs;const a=new Nt,r=new Nt,o=new Ht,f=new vc,m=new xc,h={},S=t.maxTextureSize,E={[Xi]:Vt,[Vt]:Xi,[st]:st},d=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:qh,fragmentShader:Yh}),g=d.clone();g.defines.HORIZONTAL_PASS=1;const x=new bn;x.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new nn(x,d),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let l=this.type;this.render=function(P,D,p){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||P.length===0)return;this.type===Sc&&(ot("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=_a);const v=e.getRenderTarget(),Y=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),G=e.state;G.setBlending(En),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const H=l!==this.type;H&&D.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(q=>q.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,q=P.length;V<q;V++){const O=P[V],F=O.shadow;if(F===void 0){ot("WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;a.copy(F.mapSize);const ie=F.getFrameExtents();a.multiply(ie),r.copy(F.mapSize),(a.x>S||a.y>S)&&(a.x>S&&(r.x=Math.floor(S/ie.x),a.x=r.x*ie.x,F.mapSize.x=r.x),a.y>S&&(r.y=Math.floor(S/ie.y),a.y=r.y*ie.y,F.mapSize.y=r.y));const re=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=re,F.map===null||H===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Gi){if(O.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new mn(a.x,a.y,{format:Yi,type:Vn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),F.map.texture.name=O.name+".shadowMap",F.map.depthTexture=new wa(a.x,a.y,Fn),F.map.depthTexture.name=O.name+".shadowMapDepth",F.map.depthTexture.format=Ai,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ni,F.map.depthTexture.magFilter=ni}else O.isPointLight?(F.map=new ks(a.x),F.map.depthTexture=new Mc(a.x,li)):(F.map=new mn(a.x,a.y),F.map.depthTexture=new wa(a.x,a.y,li)),F.map.depthTexture.name=O.name+".shadowMap",F.map.depthTexture.format=Ai,this.type===_a?(F.map.depthTexture.compareFunction=re?Cr:wr,F.map.depthTexture.minFilter=Xt,F.map.depthTexture.magFilter=Xt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ni,F.map.depthTexture.magFilter=ni);F.camera.updateProjectionMatrix()}const Ae=F.map.isWebGLCubeRenderTarget?6:1;for(let Re=0;Re<Ae;Re++){if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,Re),e.clear();else{Re===0&&(e.setRenderTarget(F.map),e.clear());const _e=F.getViewport(Re);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),G.viewport(o)}if(O.isPointLight){const _e=F.camera,We=F.matrix,mt=O.distance||_e.far;mt!==_e.far&&(_e.far=mt,_e.updateProjectionMatrix()),Oi.setFromMatrixPosition(O.matrixWorld),_e.position.copy(Oi),sr.copy(_e.position),sr.add(Kh[Re]),_e.up.copy($h[Re]),_e.lookAt(sr),_e.updateMatrixWorld(),We.makeTranslation(-Oi.x,-Oi.y,-Oi.z),ds.multiplyMatrices(_e.projectionMatrix,_e.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ds,_e.coordinateSystem,_e.reversedDepth)}else F.updateMatrices(O);i=F.getFrustum(),T(D,p,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===Gi&&M(F,p),F.needsUpdate=!1}l=this.type,c.needsUpdate=!1,e.setRenderTarget(v,Y,C)};function M(P,D){const p=n.update(y);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,g.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new mn(a.x,a.y,{format:Yi,type:Vn})),d.uniforms.shadow_pass.value=P.map.depthTexture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(D,null,p,d,y,null),g.uniforms.shadow_pass.value=P.mapPass.texture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(D,null,p,g,y,null)}function b(P,D,p,v){let Y=null;const C=p.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(C!==void 0)Y=C;else if(Y=p.isPointLight===!0?m:f,e.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const G=Y.uuid,H=D.uuid;let V=h[G];V===void 0&&(V={},h[G]=V);let q=V[H];q===void 0&&(q=Y.clone(),V[H]=q,D.addEventListener("dispose",U)),Y=q}if(Y.visible=D.visible,Y.wireframe=D.wireframe,v===Gi?Y.side=D.shadowSide!==null?D.shadowSide:D.side:Y.side=D.shadowSide!==null?D.shadowSide:E[D.side],Y.alphaMap=D.alphaMap,Y.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,Y.map=D.map,Y.clipShadows=D.clipShadows,Y.clippingPlanes=D.clippingPlanes,Y.clipIntersection=D.clipIntersection,Y.displacementMap=D.displacementMap,Y.displacementScale=D.displacementScale,Y.displacementBias=D.displacementBias,Y.wireframeLinewidth=D.wireframeLinewidth,Y.linewidth=D.linewidth,p.isPointLight===!0&&Y.isMeshDistanceMaterial===!0){const G=e.properties.get(Y);G.light=p}return Y}function T(P,D,p,v,Y){if(P.visible===!1)return;if(P.layers.test(D.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&Y===Gi)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,P.matrixWorld);const H=n.update(P),V=P.material;if(Array.isArray(V)){const q=H.groups;for(let O=0,F=q.length;O<F;O++){const ie=q[O],re=V[ie.materialIndex];if(re&&re.visible){const Ae=b(P,re,v,Y);P.onBeforeShadow(e,P,D,p,H,Ae,ie),e.renderBufferDirect(p,null,H,Ae,P,ie),P.onAfterShadow(e,P,D,p,H,Ae,ie)}}}else if(V.visible){const q=b(P,V,v,Y);P.onBeforeShadow(e,P,D,p,H,q,null),e.renderBufferDirect(p,null,H,q,P,null),P.onAfterShadow(e,P,D,p,H,q,null)}}const G=P.children;for(let H=0,V=G.length;H<V;H++)T(G[H],D,p,v,Y)}function U(P){P.target.removeEventListener("dispose",U);for(const p in h){const v=h[p],Y=P.target.uuid;Y in v&&(v[Y].dispose(),delete v[Y])}}}function jh(e,n){function t(){let R=!1;const ne=new Ht;let J=null;const ue=new Ht(0,0,0,0);return{setMask:function(j){J!==j&&!R&&(e.colorMask(j,j,j,j),J=j)},setLocked:function(j){R=j},setClear:function(j,z,me,Le,ct){ct===!0&&(j*=Le,z*=Le,me*=Le),ne.set(j,z,me,Le),ue.equals(ne)===!1&&(e.clearColor(j,z,me,Le),ue.copy(ne))},reset:function(){R=!1,J=null,ue.set(-1,0,0,0)}}}function i(){let R=!1,ne=!1,J=null,ue=null,j=null;return{setReversed:function(z){if(ne!==z){const me=n.get("EXT_clip_control");z?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),ne=z;const Le=j;j=null,this.setClear(Le)}},getReversed:function(){return ne},setTest:function(z){z?ee(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(z){J!==z&&!R&&(e.depthMask(z),J=z)},setFunc:function(z){if(ne&&(z=Qc[z]),ue!==z){switch(z){case Nc:e.depthFunc(e.NEVER);break;case Ic:e.depthFunc(e.ALWAYS);break;case Uc:e.depthFunc(e.LESS);break;case io:e.depthFunc(e.LEQUAL);break;case Dc:e.depthFunc(e.EQUAL);break;case Lc:e.depthFunc(e.GEQUAL);break;case yc:e.depthFunc(e.GREATER);break;case Pc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=z}},setLocked:function(z){R=z},setClear:function(z){j!==z&&(j=z,ne&&(z=1-z),e.clearDepth(z))},reset:function(){R=!1,J=null,ue=null,j=null,ne=!1}}}function a(){let R=!1,ne=null,J=null,ue=null,j=null,z=null,me=null,Le=null,ct=null;return{setTest:function(Je){R||(Je?ee(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(Je){ne!==Je&&!R&&(e.stencilMask(Je),ne=Je)},setFunc:function(Je,vn,xn){(J!==Je||ue!==vn||j!==xn)&&(e.stencilFunc(Je,vn,xn),J=Je,ue=vn,j=xn)},setOp:function(Je,vn,xn){(z!==Je||me!==vn||Le!==xn)&&(e.stencilOp(Je,vn,xn),z=Je,me=vn,Le=xn)},setLocked:function(Je){R=Je},setClear:function(Je){ct!==Je&&(e.clearStencil(Je),ct=Je)},reset:function(){R=!1,ne=null,J=null,ue=null,j=null,z=null,me=null,Le=null,ct=null}}}const r=new t,o=new i,f=new a,m=new WeakMap,h=new WeakMap;let S={},E={},d=new WeakMap,g=[],x=null,y=!1,c=null,l=null,M=null,b=null,T=null,U=null,P=null,D=new ze(0,0,0),p=0,v=!1,Y=null,C=null,G=null,H=null,V=null;const q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,F=0;const ie=e.getParameter(e.VERSION);ie.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(ie)[1]),O=F>=1):ie.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),O=F>=2);let re=null,Ae={};const Re=e.getParameter(e.SCISSOR_BOX),_e=e.getParameter(e.VIEWPORT),We=new Ht().fromArray(Re),mt=new Ht().fromArray(_e);function _t(R,ne,J,ue){const j=new Uint8Array(4),z=e.createTexture();e.bindTexture(R,z),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let me=0;me<J;me++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(ne,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,j):e.texImage2D(ne+me,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,j);return z}const X={};X[e.TEXTURE_2D]=_t(e.TEXTURE_2D,e.TEXTURE_2D,1),X[e.TEXTURE_CUBE_MAP]=_t(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[e.TEXTURE_2D_ARRAY]=_t(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),X[e.TEXTURE_3D]=_t(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),f.setClear(0),ee(e.DEPTH_TEST),o.setFunc(io),Be(!1),xt(Oo),ee(e.CULL_FACE),Qe(En);function ee(R){S[R]!==!0&&(e.enable(R),S[R]=!0)}function ae(R){S[R]!==!1&&(e.disable(R),S[R]=!1)}function Ne(R,ne){return E[R]!==ne?(e.bindFramebuffer(R,ne),E[R]=ne,R===e.DRAW_FRAMEBUFFER&&(E[e.FRAMEBUFFER]=ne),R===e.FRAMEBUFFER&&(E[e.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ce(R,ne){let J=g,ue=!1;if(R){J=d.get(ne),J===void 0&&(J=[],d.set(ne,J));const j=R.textures;if(J.length!==j.length||J[0]!==e.COLOR_ATTACHMENT0){for(let z=0,me=j.length;z<me;z++)J[z]=e.COLOR_ATTACHMENT0+z;J.length=j.length,ue=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,ue=!0);ue&&e.drawBuffers(J)}function ye(R){return x!==R?(e.useProgram(R),x=R,!0):!1}const wt={[Ni]:e.FUNC_ADD,[ql]:e.FUNC_SUBTRACT,[Xl]:e.FUNC_REVERSE_SUBTRACT};wt[Jc]=e.MIN,wt[ef]=e.MAX;const Xe={[sc]:e.ZERO,[oc]:e.ONE,[rc]:e.SRC_COLOR,[ac]:e.SRC_ALPHA,[ic]:e.SRC_ALPHA_SATURATE,[nc]:e.DST_COLOR,[tc]:e.DST_ALPHA,[ec]:e.ONE_MINUS_SRC_COLOR,[Jl]:e.ONE_MINUS_SRC_ALPHA,[Ql]:e.ONE_MINUS_DST_COLOR,[jl]:e.ONE_MINUS_DST_ALPHA,[Zl]:e.CONSTANT_COLOR,[$l]:e.ONE_MINUS_CONSTANT_COLOR,[Kl]:e.CONSTANT_ALPHA,[Yl]:e.ONE_MINUS_CONSTANT_ALPHA};function Qe(R,ne,J,ue,j,z,me,Le,ct,Je){if(R===En){y===!0&&(ae(e.BLEND),y=!1);return}if(y===!1&&(ee(e.BLEND),y=!0),R!==Bc){if(R!==c||Je!==v){if((l!==Ni||T!==Ni)&&(e.blendEquation(e.FUNC_ADD),l=Ni,T=Ni),Je)switch(R){case ga:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case gr:e.blendFunc(e.ONE,e.ONE);break;case Go:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Bo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:dt("WebGLState: Invalid blending: ",R);break}else switch(R){case ga:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case gr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Go:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bo:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",R);break}M=null,b=null,U=null,P=null,D.set(0,0,0),p=0,c=R,v=Je}return}j=j||ne,z=z||J,me=me||ue,(ne!==l||j!==T)&&(e.blendEquationSeparate(wt[ne],wt[j]),l=ne,T=j),(J!==M||ue!==b||z!==U||me!==P)&&(e.blendFuncSeparate(Xe[J],Xe[ue],Xe[z],Xe[me]),M=J,b=ue,U=z,P=me),(Le.equals(D)===!1||ct!==p)&&(e.blendColor(Le.r,Le.g,Le.b,ct),D.copy(Le),p=ct),c=R,v=!1}function at(R,ne){R.side===st?ae(e.CULL_FACE):ee(e.CULL_FACE);let J=R.side===Vt;ne&&(J=!J),Be(J),R.blending===ga&&R.transparent===!1?Qe(En):Qe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);const ue=R.stencilWrite;f.setTest(ue),ue&&(f.setMask(R.stencilWriteMask),f.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),f.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),bt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function Be(R){Y!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),Y=R)}function xt(R){R!==Fc?(ee(e.CULL_FACE),R!==C&&(R===Oo?e.cullFace(e.BACK):R===Oc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ae(e.CULL_FACE),C=R}function A(R){R!==G&&(O&&e.lineWidth(R),G=R)}function bt(R,ne,J){R?(ee(e.POLYGON_OFFSET_FILL),(H!==ne||V!==J)&&(H=ne,V=J,o.getReversed()&&(ne=-ne),e.polygonOffset(ne,J))):ae(e.POLYGON_OFFSET_FILL)}function je(R){R?ee(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)}function lt(R){R===void 0&&(R=e.TEXTURE0+q-1),re!==R&&(e.activeTexture(R),re=R)}function Se(R,ne,J){J===void 0&&(re===null?J=e.TEXTURE0+q-1:J=re);let ue=Ae[J];ue===void 0&&(ue={type:void 0,texture:void 0},Ae[J]=ue),(ue.type!==R||ue.texture!==ne)&&(re!==J&&(e.activeTexture(J),re=J),e.bindTexture(R,ne||X[R]),ue.type=R,ue.texture=ne)}function _(){const R=Ae[re];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function s(){try{e.compressedTexImage2D(...arguments)}catch(R){dt("WebGLState:",R)}}function w(){try{e.compressedTexImage3D(...arguments)}catch(R){dt("WebGLState:",R)}}function W(){try{e.texSubImage2D(...arguments)}catch(R){dt("WebGLState:",R)}}function K(){try{e.texSubImage3D(...arguments)}catch(R){dt("WebGLState:",R)}}function k(){try{e.compressedTexSubImage2D(...arguments)}catch(R){dt("WebGLState:",R)}}function pe(){try{e.compressedTexSubImage3D(...arguments)}catch(R){dt("WebGLState:",R)}}function te(){try{e.texStorage2D(...arguments)}catch(R){dt("WebGLState:",R)}}function be(){try{e.texStorage3D(...arguments)}catch(R){dt("WebGLState:",R)}}function we(){try{e.texImage2D(...arguments)}catch(R){dt("WebGLState:",R)}}function Z(){try{e.texImage3D(...arguments)}catch(R){dt("WebGLState:",R)}}function Q(R){We.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),We.copy(R))}function he(R){mt.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),mt.copy(R))}function ge(R,ne){let J=h.get(ne);J===void 0&&(J=new WeakMap,h.set(ne,J));let ue=J.get(R);ue===void 0&&(ue=e.getUniformBlockIndex(ne,R.name),J.set(R,ue))}function ce(R,ne){const ue=h.get(ne).get(R);m.get(ne)!==ue&&(e.uniformBlockBinding(ne,ue,R.__bindingPointIndex),m.set(ne,ue))}function Ge(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),S={},re=null,Ae={},E={},d=new WeakMap,g=[],x=null,y=!1,c=null,l=null,M=null,b=null,T=null,U=null,P=null,D=new ze(0,0,0),p=0,v=!1,Y=null,C=null,G=null,H=null,V=null,We.set(0,0,e.canvas.width,e.canvas.height),mt.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),f.reset()}return{buffers:{color:r,depth:o,stencil:f},enable:ee,disable:ae,bindFramebuffer:Ne,drawBuffers:Ce,useProgram:ye,setBlending:Qe,setMaterial:at,setFlipSided:Be,setCullFace:xt,setLineWidth:A,setPolygonOffset:bt,setScissorTest:je,activeTexture:lt,bindTexture:Se,unbindTexture:_,compressedTexImage2D:s,compressedTexImage3D:w,texImage2D:we,texImage3D:Z,updateUBOMapping:ge,uniformBlockBinding:ce,texStorage2D:te,texStorage3D:be,texSubImage2D:W,texSubImage3D:K,compressedTexSubImage2D:k,compressedTexSubImage3D:pe,scissor:Q,viewport:he,reset:Ge}}function Qh(e,n,t,i,a,r,o){const f=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Nt,S=new WeakMap;let E;const d=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(_,s){return g?new OffscreenCanvas(_,s):Yc("canvas")}function y(_,s,w){let W=1;const K=Se(_);if((K.width>w||K.height>w)&&(W=w/Math.max(K.width,K.height)),W<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){const k=Math.floor(W*K.width),pe=Math.floor(W*K.height);E===void 0&&(E=x(k,pe));const te=s?x(k,pe):E;return te.width=k,te.height=pe,te.getContext("2d").drawImage(_,0,0,k,pe),ot("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+k+"x"+pe+")."),te}else return"data"in _&&ot("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),_;return _}function c(_){return _.generateMipmaps}function l(_){e.generateMipmap(_)}function M(_){return _.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?e.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(_,s,w,W,K=!1){if(_!==null){if(e[_]!==void 0)return e[_];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let k=s;if(s===e.RED&&(w===e.FLOAT&&(k=e.R32F),w===e.HALF_FLOAT&&(k=e.R16F),w===e.UNSIGNED_BYTE&&(k=e.R8)),s===e.RED_INTEGER&&(w===e.UNSIGNED_BYTE&&(k=e.R8UI),w===e.UNSIGNED_SHORT&&(k=e.R16UI),w===e.UNSIGNED_INT&&(k=e.R32UI),w===e.BYTE&&(k=e.R8I),w===e.SHORT&&(k=e.R16I),w===e.INT&&(k=e.R32I)),s===e.RG&&(w===e.FLOAT&&(k=e.RG32F),w===e.HALF_FLOAT&&(k=e.RG16F),w===e.UNSIGNED_BYTE&&(k=e.RG8)),s===e.RG_INTEGER&&(w===e.UNSIGNED_BYTE&&(k=e.RG8UI),w===e.UNSIGNED_SHORT&&(k=e.RG16UI),w===e.UNSIGNED_INT&&(k=e.RG32UI),w===e.BYTE&&(k=e.RG8I),w===e.SHORT&&(k=e.RG16I),w===e.INT&&(k=e.RG32I)),s===e.RGB_INTEGER&&(w===e.UNSIGNED_BYTE&&(k=e.RGB8UI),w===e.UNSIGNED_SHORT&&(k=e.RGB16UI),w===e.UNSIGNED_INT&&(k=e.RGB32UI),w===e.BYTE&&(k=e.RGB8I),w===e.SHORT&&(k=e.RGB16I),w===e.INT&&(k=e.RGB32I)),s===e.RGBA_INTEGER&&(w===e.UNSIGNED_BYTE&&(k=e.RGBA8UI),w===e.UNSIGNED_SHORT&&(k=e.RGBA16UI),w===e.UNSIGNED_INT&&(k=e.RGBA32UI),w===e.BYTE&&(k=e.RGBA8I),w===e.SHORT&&(k=e.RGBA16I),w===e.INT&&(k=e.RGBA32I)),s===e.RGB&&(w===e.UNSIGNED_INT_5_9_9_9_REV&&(k=e.RGB9_E5),w===e.UNSIGNED_INT_10F_11F_11F_REV&&(k=e.R11F_G11F_B10F)),s===e.RGBA){const pe=K?Gs:Mt.getTransfer(W);w===e.FLOAT&&(k=e.RGBA32F),w===e.HALF_FLOAT&&(k=e.RGBA16F),w===e.UNSIGNED_BYTE&&(k=pe===ft?e.SRGB8_ALPHA8:e.RGBA8),w===e.UNSIGNED_SHORT_4_4_4_4&&(k=e.RGBA4),w===e.UNSIGNED_SHORT_5_5_5_1&&(k=e.RGB5_A1)}return(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)&&n.get("EXT_color_buffer_float"),k}function T(_,s){let w;return _?s===null||s===li||s===qi?w=e.DEPTH24_STENCIL8:s===Fn?w=e.DEPTH32F_STENCIL8:s===Pa&&(w=e.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===li||s===qi?w=e.DEPTH_COMPONENT24:s===Fn?w=e.DEPTH_COMPONENT32F:s===Pa&&(w=e.DEPTH_COMPONENT16),w}function U(_,s){return c(_)===!0||_.isFramebufferTexture&&_.minFilter!==ni&&_.minFilter!==Xt?Math.log2(Math.max(s.width,s.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?s.mipmaps.length:1}function P(_){const s=_.target;s.removeEventListener("dispose",P),p(s),s.isVideoTexture&&S.delete(s)}function D(_){const s=_.target;s.removeEventListener("dispose",D),Y(s)}function p(_){const s=i.get(_);if(s.__webglInit===void 0)return;const w=_.source,W=d.get(w);if(W){const K=W[s.__cacheKey];K.usedTimes--,K.usedTimes===0&&v(_),Object.keys(W).length===0&&d.delete(w)}i.remove(_)}function v(_){const s=i.get(_);e.deleteTexture(s.__webglTexture);const w=_.source,W=d.get(w);delete W[s.__cacheKey],o.memory.textures--}function Y(_){const s=i.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),i.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(s.__webglFramebuffer[W]))for(let K=0;K<s.__webglFramebuffer[W].length;K++)e.deleteFramebuffer(s.__webglFramebuffer[W][K]);else e.deleteFramebuffer(s.__webglFramebuffer[W]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[W])}else{if(Array.isArray(s.__webglFramebuffer))for(let W=0;W<s.__webglFramebuffer.length;W++)e.deleteFramebuffer(s.__webglFramebuffer[W]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let W=0;W<s.__webglColorRenderbuffer.length;W++)s.__webglColorRenderbuffer[W]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[W]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const w=_.textures;for(let W=0,K=w.length;W<K;W++){const k=i.get(w[W]);k.__webglTexture&&(e.deleteTexture(k.__webglTexture),o.memory.textures--),i.remove(w[W])}i.remove(_)}let C=0;function G(){C=0}function H(){const _=C;return _>=a.maxTextures&&ot("WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+a.maxTextures),C+=1,_}function V(_){const s=[];return s.push(_.wrapS),s.push(_.wrapT),s.push(_.wrapR||0),s.push(_.magFilter),s.push(_.minFilter),s.push(_.anisotropy),s.push(_.internalFormat),s.push(_.format),s.push(_.type),s.push(_.generateMipmaps),s.push(_.premultiplyAlpha),s.push(_.flipY),s.push(_.unpackAlignment),s.push(_.colorSpace),s.join()}function q(_,s){const w=i.get(_);if(_.isVideoTexture&&je(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&w.__version!==_.version){const W=_.image;if(W===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{X(w,_,s);return}}else _.isExternalTexture&&(w.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,w.__webglTexture,e.TEXTURE0+s)}function O(_,s){const w=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&w.__version!==_.version){X(w,_,s);return}else _.isExternalTexture&&(w.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,w.__webglTexture,e.TEXTURE0+s)}function F(_,s){const w=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&w.__version!==_.version){X(w,_,s);return}t.bindTexture(e.TEXTURE_3D,w.__webglTexture,e.TEXTURE0+s)}function ie(_,s){const w=i.get(_);if(_.isCubeDepthTexture!==!0&&_.version>0&&w.__version!==_.version){ee(w,_,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+s)}const re={[cc]:e.REPEAT,[_r]:e.CLAMP_TO_EDGE,[lc]:e.MIRRORED_REPEAT},Ae={[ni]:e.NEAREST,[fc]:e.NEAREST_MIPMAP_NEAREST,[ua]:e.NEAREST_MIPMAP_LINEAR,[Xt]:e.LINEAR,[$a]:e.LINEAR_MIPMAP_NEAREST,[gi]:e.LINEAR_MIPMAP_LINEAR},Re={[_c]:e.NEVER,[mc]:e.ALWAYS,[hc]:e.LESS,[wr]:e.LEQUAL,[pc]:e.EQUAL,[Cr]:e.GEQUAL,[uc]:e.GREATER,[dc]:e.NOTEQUAL};function _e(_,s){if(s.type===Fn&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===Xt||s.magFilter===$a||s.magFilter===ua||s.magFilter===gi||s.minFilter===Xt||s.minFilter===$a||s.minFilter===ua||s.minFilter===gi)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(_,e.TEXTURE_WRAP_S,re[s.wrapS]),e.texParameteri(_,e.TEXTURE_WRAP_T,re[s.wrapT]),(_===e.TEXTURE_3D||_===e.TEXTURE_2D_ARRAY)&&e.texParameteri(_,e.TEXTURE_WRAP_R,re[s.wrapR]),e.texParameteri(_,e.TEXTURE_MAG_FILTER,Ae[s.magFilter]),e.texParameteri(_,e.TEXTURE_MIN_FILTER,Ae[s.minFilter]),s.compareFunction&&(e.texParameteri(_,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(_,e.TEXTURE_COMPARE_FUNC,Re[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===ni||s.minFilter!==ua&&s.minFilter!==gi||s.type===Fn&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const w=n.get("EXT_texture_filter_anisotropic");e.texParameterf(_,w.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,a.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function We(_,s){let w=!1;_.__webglInit===void 0&&(_.__webglInit=!0,s.addEventListener("dispose",P));const W=s.source;let K=d.get(W);K===void 0&&(K={},d.set(W,K));const k=V(s);if(k!==_.__cacheKey){K[k]===void 0&&(K[k]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,w=!0),K[k].usedTimes++;const pe=K[_.__cacheKey];pe!==void 0&&(K[_.__cacheKey].usedTimes--,pe.usedTimes===0&&v(s)),_.__cacheKey=k,_.__webglTexture=K[k].texture}return w}function mt(_,s,w){return Math.floor(Math.floor(_/w)/s)}function _t(_,s,w,W){const k=_.updateRanges;if(k.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,w,W,s.data);else{k.sort((Z,Q)=>Z.start-Q.start);let pe=0;for(let Z=1;Z<k.length;Z++){const Q=k[pe],he=k[Z],ge=Q.start+Q.count,ce=mt(he.start,s.width,4),Ge=mt(Q.start,s.width,4);he.start<=ge+1&&ce===Ge&&mt(he.start+he.count-1,s.width,4)===ce?Q.count=Math.max(Q.count,he.start+he.count-Q.start):(++pe,k[pe]=he)}k.length=pe+1;const te=e.getParameter(e.UNPACK_ROW_LENGTH),be=e.getParameter(e.UNPACK_SKIP_PIXELS),we=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let Z=0,Q=k.length;Z<Q;Z++){const he=k[Z],ge=Math.floor(he.start/4),ce=Math.ceil(he.count/4),Ge=ge%s.width,R=Math.floor(ge/s.width),ne=ce,J=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ge),e.pixelStorei(e.UNPACK_SKIP_ROWS,R),t.texSubImage2D(e.TEXTURE_2D,0,Ge,R,ne,J,w,W,s.data)}_.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,te),e.pixelStorei(e.UNPACK_SKIP_PIXELS,be),e.pixelStorei(e.UNPACK_SKIP_ROWS,we)}}function X(_,s,w){let W=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(W=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(W=e.TEXTURE_3D);const K=We(_,s),k=s.source;t.bindTexture(W,_.__webglTexture,e.TEXTURE0+w);const pe=i.get(k);if(k.version!==pe.__version||K===!0){t.activeTexture(e.TEXTURE0+w);const te=Mt.getPrimaries(Mt.workingColorSpace),be=s.colorSpace===_i?null:Mt.getPrimaries(s.colorSpace),we=s.colorSpace===_i||te===be?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Z=y(s.image,!1,a.maxTextureSize);Z=lt(s,Z);const Q=r.convert(s.format,s.colorSpace),he=r.convert(s.type);let ge=b(s.internalFormat,Q,he,s.colorSpace,s.isVideoTexture);_e(W,s);let ce;const Ge=s.mipmaps,R=s.isVideoTexture!==!0,ne=pe.__version===void 0||K===!0,J=k.dataReady,ue=U(s,Z);if(s.isDepthTexture)ge=T(s.format===vi,s.type),ne&&(R?t.texStorage2D(e.TEXTURE_2D,1,ge,Z.width,Z.height):t.texImage2D(e.TEXTURE_2D,0,ge,Z.width,Z.height,0,Q,he,null));else if(s.isDataTexture)if(Ge.length>0){R&&ne&&t.texStorage2D(e.TEXTURE_2D,ue,ge,Ge[0].width,Ge[0].height);for(let j=0,z=Ge.length;j<z;j++)ce=Ge[j],R?J&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,ce.width,ce.height,Q,he,ce.data):t.texImage2D(e.TEXTURE_2D,j,ge,ce.width,ce.height,0,Q,he,ce.data);s.generateMipmaps=!1}else R?(ne&&t.texStorage2D(e.TEXTURE_2D,ue,ge,Z.width,Z.height),J&&_t(s,Z,Q,he)):t.texImage2D(e.TEXTURE_2D,0,ge,Z.width,Z.height,0,Q,he,Z.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){R&&ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ue,ge,Ge[0].width,Ge[0].height,Z.depth);for(let j=0,z=Ge.length;j<z;j++)if(ce=Ge[j],s.format!==Mn)if(Q!==null)if(R){if(J)if(s.layerUpdates.size>0){const me=Ho(ce.width,ce.height,s.format,s.type);for(const Le of s.layerUpdates){const ct=ce.data.subarray(Le*me/ce.data.BYTES_PER_ELEMENT,(Le+1)*me/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,Le,ce.width,ce.height,1,Q,ct)}s.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,ce.width,ce.height,Z.depth,Q,ce.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,j,ge,ce.width,ce.height,Z.depth,0,ce.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?J&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,ce.width,ce.height,Z.depth,Q,he,ce.data):t.texImage3D(e.TEXTURE_2D_ARRAY,j,ge,ce.width,ce.height,Z.depth,0,Q,he,ce.data)}else{R&&ne&&t.texStorage2D(e.TEXTURE_2D,ue,ge,Ge[0].width,Ge[0].height);for(let j=0,z=Ge.length;j<z;j++)ce=Ge[j],s.format!==Mn?Q!==null?R?J&&t.compressedTexSubImage2D(e.TEXTURE_2D,j,0,0,ce.width,ce.height,Q,ce.data):t.compressedTexImage2D(e.TEXTURE_2D,j,ge,ce.width,ce.height,0,ce.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?J&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,ce.width,ce.height,Q,he,ce.data):t.texImage2D(e.TEXTURE_2D,j,ge,ce.width,ce.height,0,Q,he,ce.data)}else if(s.isDataArrayTexture)if(R){if(ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ue,ge,Z.width,Z.height,Z.depth),J)if(s.layerUpdates.size>0){const j=Ho(Z.width,Z.height,s.format,s.type);for(const z of s.layerUpdates){const me=Z.data.subarray(z*j/Z.data.BYTES_PER_ELEMENT,(z+1)*j/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,z,Z.width,Z.height,1,Q,he,me)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,Q,he,Z.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,ge,Z.width,Z.height,Z.depth,0,Q,he,Z.data);else if(s.isData3DTexture)R?(ne&&t.texStorage3D(e.TEXTURE_3D,ue,ge,Z.width,Z.height,Z.depth),J&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,Q,he,Z.data)):t.texImage3D(e.TEXTURE_3D,0,ge,Z.width,Z.height,Z.depth,0,Q,he,Z.data);else if(s.isFramebufferTexture){if(ne)if(R)t.texStorage2D(e.TEXTURE_2D,ue,ge,Z.width,Z.height);else{let j=Z.width,z=Z.height;for(let me=0;me<ue;me++)t.texImage2D(e.TEXTURE_2D,me,ge,j,z,0,Q,he,null),j>>=1,z>>=1}}else if(Ge.length>0){if(R&&ne){const j=Se(Ge[0]);t.texStorage2D(e.TEXTURE_2D,ue,ge,j.width,j.height)}for(let j=0,z=Ge.length;j<z;j++)ce=Ge[j],R?J&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,Q,he,ce):t.texImage2D(e.TEXTURE_2D,j,ge,Q,he,ce);s.generateMipmaps=!1}else if(R){if(ne){const j=Se(Z);t.texStorage2D(e.TEXTURE_2D,ue,ge,j.width,j.height)}J&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,Q,he,Z)}else t.texImage2D(e.TEXTURE_2D,0,ge,Q,he,Z);c(s)&&l(W),pe.__version=k.version,s.onUpdate&&s.onUpdate(s)}_.__version=s.version}function ee(_,s,w){if(s.image.length!==6)return;const W=We(_,s),K=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,_.__webglTexture,e.TEXTURE0+w);const k=i.get(K);if(K.version!==k.__version||W===!0){t.activeTexture(e.TEXTURE0+w);const pe=Mt.getPrimaries(Mt.workingColorSpace),te=s.colorSpace===_i?null:Mt.getPrimaries(s.colorSpace),be=s.colorSpace===_i||pe===te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const we=s.isCompressedTexture||s.image[0].isCompressedTexture,Z=s.image[0]&&s.image[0].isDataTexture,Q=[];for(let z=0;z<6;z++)!we&&!Z?Q[z]=y(s.image[z],!0,a.maxCubemapSize):Q[z]=Z?s.image[z].image:s.image[z],Q[z]=lt(s,Q[z]);const he=Q[0],ge=r.convert(s.format,s.colorSpace),ce=r.convert(s.type),Ge=b(s.internalFormat,ge,ce,s.colorSpace),R=s.isVideoTexture!==!0,ne=k.__version===void 0||W===!0,J=K.dataReady;let ue=U(s,he);_e(e.TEXTURE_CUBE_MAP,s);let j;if(we){R&&ne&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ue,Ge,he.width,he.height);for(let z=0;z<6;z++){j=Q[z].mipmaps;for(let me=0;me<j.length;me++){const Le=j[me];s.format!==Mn?ge!==null?R?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,me,0,0,Le.width,Le.height,ge,Le.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,me,Ge,Le.width,Le.height,0,Le.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,me,0,0,Le.width,Le.height,ge,ce,Le.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,me,Ge,Le.width,Le.height,0,ge,ce,Le.data)}}}else{if(j=s.mipmaps,R&&ne){j.length>0&&ue++;const z=Se(Q[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ue,Ge,z.width,z.height)}for(let z=0;z<6;z++)if(Z){R?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,Q[z].width,Q[z].height,ge,ce,Q[z].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Ge,Q[z].width,Q[z].height,0,ge,ce,Q[z].data);for(let me=0;me<j.length;me++){const ct=j[me].image[z].image;R?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,me+1,0,0,ct.width,ct.height,ge,ce,ct.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,me+1,Ge,ct.width,ct.height,0,ge,ce,ct.data)}}else{R?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,ge,ce,Q[z]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Ge,ge,ce,Q[z]);for(let me=0;me<j.length;me++){const Le=j[me];R?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,me+1,0,0,ge,ce,Le.image[z]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,me+1,Ge,ge,ce,Le.image[z])}}}c(s)&&l(e.TEXTURE_CUBE_MAP),k.__version=K.version,s.onUpdate&&s.onUpdate(s)}_.__version=s.version}function ae(_,s,w,W,K,k){const pe=r.convert(w.format,w.colorSpace),te=r.convert(w.type),be=b(w.internalFormat,pe,te,w.colorSpace),we=i.get(s),Z=i.get(w);if(Z.__renderTarget=s,!we.__hasExternalTextures){const Q=Math.max(1,s.width>>k),he=Math.max(1,s.height>>k);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?t.texImage3D(K,k,be,Q,he,s.depth,0,pe,te,null):t.texImage2D(K,k,be,Q,he,0,pe,te,null)}t.bindFramebuffer(e.FRAMEBUFFER,_),bt(s)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,W,K,Z.__webglTexture,0,A(s)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,W,K,Z.__webglTexture,k),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ne(_,s,w){if(e.bindRenderbuffer(e.RENDERBUFFER,_),s.depthBuffer){const W=s.depthTexture,K=W&&W.isDepthTexture?W.type:null,k=T(s.stencilBuffer,K),pe=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;bt(s)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,A(s),k,s.width,s.height):w?e.renderbufferStorageMultisample(e.RENDERBUFFER,A(s),k,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,k,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,_)}else{const W=s.textures;for(let K=0;K<W.length;K++){const k=W[K],pe=r.convert(k.format,k.colorSpace),te=r.convert(k.type),be=b(k.internalFormat,pe,te,k.colorSpace);bt(s)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,A(s),be,s.width,s.height):w?e.renderbufferStorageMultisample(e.RENDERBUFFER,A(s),be,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,be,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(_,s,w){const W=s.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,_),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(s.depthTexture);if(K.__renderTarget=s,(!K.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),W){if(K.__webglInit===void 0&&(K.__webglInit=!0,s.depthTexture.addEventListener("dispose",P)),K.__webglTexture===void 0){K.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),_e(e.TEXTURE_CUBE_MAP,s.depthTexture);const we=r.convert(s.depthTexture.format),Z=r.convert(s.depthTexture.type);let Q;s.depthTexture.format===Ai?Q=e.DEPTH_COMPONENT24:s.depthTexture.format===vi&&(Q=e.DEPTH24_STENCIL8);for(let he=0;he<6;he++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Q,s.width,s.height,0,we,Z,null)}}else q(s.depthTexture,0);const k=K.__webglTexture,pe=A(s),te=W?e.TEXTURE_CUBE_MAP_POSITIVE_X+w:e.TEXTURE_2D,be=s.depthTexture.format===vi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(s.depthTexture.format===Ai)bt(s)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,be,te,k,0,pe):e.framebufferTexture2D(e.FRAMEBUFFER,be,te,k,0);else if(s.depthTexture.format===vi)bt(s)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,be,te,k,0,pe):e.framebufferTexture2D(e.FRAMEBUFFER,be,te,k,0);else throw new Error("Unknown depthTexture format")}function ye(_){const s=i.get(_),w=_.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==_.depthTexture){const W=_.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),W){const K=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,W.removeEventListener("dispose",K)};W.addEventListener("dispose",K),s.__depthDisposeCallback=K}s.__boundDepthTexture=W}if(_.depthTexture&&!s.__autoAllocateDepthBuffer)if(w)for(let W=0;W<6;W++)Ce(s.__webglFramebuffer[W],_,W);else{const W=_.texture.mipmaps;W&&W.length>0?Ce(s.__webglFramebuffer[0],_,0):Ce(s.__webglFramebuffer,_,0)}else if(w){s.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[W]),s.__webglDepthbuffer[W]===void 0)s.__webglDepthbuffer[W]=e.createRenderbuffer(),Ne(s.__webglDepthbuffer[W],_,!1);else{const K=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,k=s.__webglDepthbuffer[W];e.bindRenderbuffer(e.RENDERBUFFER,k),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,k)}}else{const W=_.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),Ne(s.__webglDepthbuffer,_,!1);else{const K=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,k=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,k),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,k)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function wt(_,s,w){const W=i.get(_);s!==void 0&&ae(W.__webglFramebuffer,_,_.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),w!==void 0&&ye(_)}function Xe(_){const s=_.texture,w=i.get(_),W=i.get(s);_.addEventListener("dispose",D);const K=_.textures,k=_.isWebGLCubeRenderTarget===!0,pe=K.length>1;if(pe||(W.__webglTexture===void 0&&(W.__webglTexture=e.createTexture()),W.__version=s.version,o.memory.textures++),k){w.__webglFramebuffer=[];for(let te=0;te<6;te++)if(s.mipmaps&&s.mipmaps.length>0){w.__webglFramebuffer[te]=[];for(let be=0;be<s.mipmaps.length;be++)w.__webglFramebuffer[te][be]=e.createFramebuffer()}else w.__webglFramebuffer[te]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){w.__webglFramebuffer=[];for(let te=0;te<s.mipmaps.length;te++)w.__webglFramebuffer[te]=e.createFramebuffer()}else w.__webglFramebuffer=e.createFramebuffer();if(pe)for(let te=0,be=K.length;te<be;te++){const we=i.get(K[te]);we.__webglTexture===void 0&&(we.__webglTexture=e.createTexture(),o.memory.textures++)}if(_.samples>0&&bt(_)===!1){w.__webglMultisampledFramebuffer=e.createFramebuffer(),w.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let te=0;te<K.length;te++){const be=K[te];w.__webglColorRenderbuffer[te]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,w.__webglColorRenderbuffer[te]);const we=r.convert(be.format,be.colorSpace),Z=r.convert(be.type),Q=b(be.internalFormat,we,Z,be.colorSpace,_.isXRRenderTarget===!0),he=A(_);e.renderbufferStorageMultisample(e.RENDERBUFFER,he,Q,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,w.__webglColorRenderbuffer[te])}e.bindRenderbuffer(e.RENDERBUFFER,null),_.depthBuffer&&(w.__webglDepthRenderbuffer=e.createRenderbuffer(),Ne(w.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(k){t.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture),_e(e.TEXTURE_CUBE_MAP,s);for(let te=0;te<6;te++)if(s.mipmaps&&s.mipmaps.length>0)for(let be=0;be<s.mipmaps.length;be++)ae(w.__webglFramebuffer[te][be],_,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,be);else ae(w.__webglFramebuffer[te],_,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);c(s)&&l(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let te=0,be=K.length;te<be;te++){const we=K[te],Z=i.get(we);let Q=e.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(Q=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Q,Z.__webglTexture),_e(Q,we),ae(w.__webglFramebuffer,_,we,e.COLOR_ATTACHMENT0+te,Q,0),c(we)&&l(Q)}t.unbindTexture()}else{let te=e.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(te=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(te,W.__webglTexture),_e(te,s),s.mipmaps&&s.mipmaps.length>0)for(let be=0;be<s.mipmaps.length;be++)ae(w.__webglFramebuffer[be],_,s,e.COLOR_ATTACHMENT0,te,be);else ae(w.__webglFramebuffer,_,s,e.COLOR_ATTACHMENT0,te,0);c(s)&&l(te),t.unbindTexture()}_.depthBuffer&&ye(_)}function Qe(_){const s=_.textures;for(let w=0,W=s.length;w<W;w++){const K=s[w];if(c(K)){const k=M(_),pe=i.get(K).__webglTexture;t.bindTexture(k,pe),l(k),t.unbindTexture()}}}const at=[],Be=[];function xt(_){if(_.samples>0){if(bt(_)===!1){const s=_.textures,w=_.width,W=_.height;let K=e.COLOR_BUFFER_BIT;const k=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=i.get(_),te=s.length>1;if(te)for(let we=0;we<s.length;we++)t.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+we,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+we,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);const be=_.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let we=0;we<s.length;we++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),te){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[we]);const Z=i.get(s[we]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Z,0)}e.blitFramebuffer(0,0,w,W,0,0,w,W,K,e.NEAREST),m===!0&&(at.length=0,Be.length=0,at.push(e.COLOR_ATTACHMENT0+we),_.depthBuffer&&_.resolveDepthBuffer===!1&&(at.push(k),Be.push(k),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Be)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),te)for(let we=0;we<s.length;we++){t.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+we,e.RENDERBUFFER,pe.__webglColorRenderbuffer[we]);const Z=i.get(s[we]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+we,e.TEXTURE_2D,Z,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&m){const s=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function A(_){return Math.min(a.maxSamples,_.samples)}function bt(_){const s=i.get(_);return _.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function je(_){const s=o.render.frame;S.get(_)!==s&&(S.set(_,s),_.update())}function lt(_,s){const w=_.colorSpace,W=_.format,K=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||w!==Fa&&w!==_i&&(Mt.getTransfer(w)===ft?(W!==Mn||K!==pn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",w)),s}function Se(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(h.width=_.naturalWidth||_.width,h.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(h.width=_.displayWidth,h.height=_.displayHeight):(h.width=_.width,h.height=_.height),h}this.allocateTextureUnit=H,this.resetTextureUnits=G,this.setTexture2D=q,this.setTexture2DArray=O,this.setTexture3D=F,this.setTextureCube=ie,this.rebindTextures=wt,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=bt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Jh(e,n){function t(i,a=_i){let r;const o=Mt.getTransfer(a);if(i===pn)return e.UNSIGNED_BYTE;if(i===bs)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Rs)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ec)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Tc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ac)return e.BYTE;if(i===bc)return e.SHORT;if(i===Pa)return e.UNSIGNED_SHORT;if(i===ws)return e.INT;if(i===li)return e.UNSIGNED_INT;if(i===Fn)return e.FLOAT;if(i===Vn)return e.HALF_FLOAT;if(i===Rc)return e.ALPHA;if(i===Cc)return e.RGB;if(i===Mn)return e.RGBA;if(i===Ai)return e.DEPTH_COMPONENT;if(i===vi)return e.DEPTH_STENCIL;if(i===wc)return e.RED;if(i===As)return e.RED_INTEGER;if(i===Yi)return e.RG;if(i===Ts)return e.RG_INTEGER;if(i===Es)return e.RGBA_INTEGER;if(i===Za||i===ja||i===Qa||i===Ja)if(o===ft)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ao||i===ro||i===oo||i===so)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lo||i===co||i===fo||i===uo||i===po||i===ho||i===mo)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lo||i===co)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fo)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uo)return r.COMPRESSED_R11_EAC;if(i===po)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ho)return r.COMPRESSED_RG11_EAC;if(i===mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_o||i===go||i===vo||i===xo||i===So||i===Mo||i===Eo||i===To||i===Ao||i===bo||i===Ro||i===Co||i===wo||i===Po)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_o)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===go)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vo)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xo)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===So)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mo)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Eo)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===To)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ao)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bo)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ro)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Co)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wo)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Po)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yo||i===Lo||i===Do)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===yo)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uo||i===Io||i===No||i===Fo)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qi?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const em=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tm=`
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

}`;class nm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Cs(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Yt({vertexShader:em,fragmentShader:tm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nn(new Rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class im extends Vl{constructor(n,t){super();const i=this;let a=null,r=1,o=null,f="local-floor",m=1,h=null,S=null,E=null,d=null,g=null,x=null;const y=typeof XRWebGLBinding<"u",c=new nm,l={},M=t.getContextAttributes();let b=null,T=null;const U=[],P=[],D=new Nt;let p=null;const v=new ki;v.viewport=new Ht;const Y=new ki;Y.viewport=new Ht;const C=[v,Y],G=new zl;let H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ee=U[X];return ee===void 0&&(ee=new Ka,U[X]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(X){let ee=U[X];return ee===void 0&&(ee=new Ka,U[X]=ee),ee.getGripSpace()},this.getHand=function(X){let ee=U[X];return ee===void 0&&(ee=new Ka,U[X]=ee),ee.getHandSpace()};function q(X){const ee=P.indexOf(X.inputSource);if(ee===-1)return;const ae=U[ee];ae!==void 0&&(ae.update(X.inputSource,X.frame,h||o),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){a.removeEventListener("select",q),a.removeEventListener("selectstart",q),a.removeEventListener("selectend",q),a.removeEventListener("squeeze",q),a.removeEventListener("squeezestart",q),a.removeEventListener("squeezeend",q),a.removeEventListener("end",O),a.removeEventListener("inputsourceschange",F);for(let X=0;X<U.length;X++){const ee=P[X];ee!==null&&(P[X]=null,U[X].disconnect(ee))}H=null,V=null,c.reset();for(const X in l)delete l[X];n.setRenderTarget(b),g=null,d=null,E=null,a=null,T=null,_t.stop(),i.isPresenting=!1,n.setPixelRatio(p),n.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){f=X,i.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return E===null&&y&&(E=new XRWebGLBinding(a,t)),E},this.getFrame=function(){return x},this.getSession=function(){return a},this.setSession=async function(X){if(a=X,a!==null){if(b=n.getRenderTarget(),a.addEventListener("select",q),a.addEventListener("selectstart",q),a.addEventListener("selectend",q),a.addEventListener("squeeze",q),a.addEventListener("squeezestart",q),a.addEventListener("squeezeend",q),a.addEventListener("end",O),a.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await t.makeXRCompatible(),p=n.getPixelRatio(),n.getSize(D),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Ne=null,Ce=null;M.depth&&(Ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=M.stencil?vi:Ai,Ne=M.stencil?qi:li);const ye={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};E=this.getBinding(),d=E.createProjectionLayer(ye),a.updateRenderState({layers:[d]}),n.setPixelRatio(1),n.setSize(d.textureWidth,d.textureHeight,!1),T=new mn(d.textureWidth,d.textureHeight,{format:Mn,type:pn,depthTexture:new wa(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:M.stencil,colorSpace:n.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(a,t,ae),a.updateRenderState({baseLayer:g}),n.setPixelRatio(1),n.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new mn(g.framebufferWidth,g.framebufferHeight,{format:Mn,type:pn,colorSpace:n.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(m),h=null,o=await a.requestReferenceSpace(f),_t.setContext(a),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function F(X){for(let ee=0;ee<X.removed.length;ee++){const ae=X.removed[ee],Ne=P.indexOf(ae);Ne>=0&&(P[Ne]=null,U[Ne].disconnect(ae))}for(let ee=0;ee<X.added.length;ee++){const ae=X.added[ee];let Ne=P.indexOf(ae);if(Ne===-1){for(let ye=0;ye<U.length;ye++)if(ye>=P.length){P.push(ae),Ne=ye;break}else if(P[ye]===null){P[ye]=ae,Ne=ye;break}if(Ne===-1)break}const Ce=U[Ne];Ce&&Ce.connect(ae)}}const ie=new Ie,re=new Ie;function Ae(X,ee,ae){ie.setFromMatrixPosition(ee.matrixWorld),re.setFromMatrixPosition(ae.matrixWorld);const Ne=ie.distanceTo(re),Ce=ee.projectionMatrix.elements,ye=ae.projectionMatrix.elements,wt=Ce[14]/(Ce[10]-1),Xe=Ce[14]/(Ce[10]+1),Qe=(Ce[9]+1)/Ce[5],at=(Ce[9]-1)/Ce[5],Be=(Ce[8]-1)/Ce[0],xt=(ye[8]+1)/ye[0],A=wt*Be,bt=wt*xt,je=Ne/(-Be+xt),lt=je*-Be;if(ee.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(lt),X.translateZ(je),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ce[10]===-1)X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Se=wt+je,_=Xe+je,s=A-lt,w=bt+(Ne-lt),W=Qe*Xe/_*Se,K=at*Xe/_*Se;X.projectionMatrix.makePerspective(s,w,W,K,Se,_),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Re(X,ee){ee===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ee.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(a===null)return;let ee=X.near,ae=X.far;c.texture!==null&&(c.depthNear>0&&(ee=c.depthNear),c.depthFar>0&&(ae=c.depthFar)),G.near=Y.near=v.near=ee,G.far=Y.far=v.far=ae,(H!==G.near||V!==G.far)&&(a.updateRenderState({depthNear:G.near,depthFar:G.far}),H=G.near,V=G.far),G.layers.mask=X.layers.mask|6,v.layers.mask=G.layers.mask&-5,Y.layers.mask=G.layers.mask&-3;const Ne=X.parent,Ce=G.cameras;Re(G,Ne);for(let ye=0;ye<Ce.length;ye++)Re(Ce[ye],Ne);Ce.length===2?Ae(G,v,Y):G.projectionMatrix.copy(v.projectionMatrix),_e(X,G,Ne)};function _e(X,ee,ae){ae===null?X.matrix.copy(ee.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(ee.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=kl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&g===null))return m},this.setFoveation=function(X){m=X,d!==null&&(d.fixedFoveation=X),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=X)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh(G)},this.getCameraTexture=function(X){return l[X]};let We=null;function mt(X,ee){if(S=ee.getViewerPose(h||o),x=ee,S!==null){const ae=S.views;g!==null&&(n.setRenderTargetFramebuffer(T,g.framebuffer),n.setRenderTarget(T));let Ne=!1;ae.length!==G.cameras.length&&(G.cameras.length=0,Ne=!0);for(let Xe=0;Xe<ae.length;Xe++){const Qe=ae[Xe];let at=null;if(g!==null)at=g.getViewport(Qe);else{const xt=E.getViewSubImage(d,Qe);at=xt.viewport,Xe===0&&(n.setRenderTargetTextures(T,xt.colorTexture,xt.depthStencilTexture),n.setRenderTarget(T))}let Be=C[Xe];Be===void 0&&(Be=new ki,Be.layers.enable(Xe),Be.viewport=new Ht,C[Xe]=Be),Be.matrix.fromArray(Qe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Qe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(at.x,at.y,at.width,at.height),Xe===0&&(G.matrix.copy(Be.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ne===!0&&G.cameras.push(Be)}const Ce=a.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&y){E=i.getBinding();const Xe=E.getDepthInformation(ae[0]);Xe&&Xe.isValid&&Xe.texture&&c.init(Xe,a.renderState)}if(Ce&&Ce.includes("camera-access")&&y){n.state.unbindTexture(),E=i.getBinding();for(let Xe=0;Xe<ae.length;Xe++){const Qe=ae[Xe].camera;if(Qe){let at=l[Qe];at||(at=new Cs,l[Qe]=at);const Be=E.getCameraImage(Qe);at.sourceTexture=Be}}}}for(let ae=0;ae<U.length;ae++){const Ne=P[ae],Ce=U[ae];Ne!==null&&Ce!==void 0&&Ce.update(Ne,ee,h||o)}We&&We(X,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),x=null}const _t=new zs;_t.setAnimationLoop(mt),this.setAnimationLoop=function(X){We=X},this.dispose=function(){}}}const $n=new Ls,am=new Hn;function rm(e,n){function t(c,l){c.matrixAutoUpdate===!0&&c.updateMatrix(),l.value.copy(c.matrix)}function i(c,l){l.color.getRGB(c.fogColor.value,ys(e)),l.isFog?(c.fogNear.value=l.near,c.fogFar.value=l.far):l.isFogExp2&&(c.fogDensity.value=l.density)}function a(c,l,M,b,T){l.isMeshBasicMaterial?r(c,l):l.isMeshLambertMaterial?(r(c,l),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(r(c,l),E(c,l)):l.isMeshPhongMaterial?(r(c,l),S(c,l),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(r(c,l),d(c,l),l.isMeshPhysicalMaterial&&g(c,l,T)):l.isMeshMatcapMaterial?(r(c,l),x(c,l)):l.isMeshDepthMaterial?r(c,l):l.isMeshDistanceMaterial?(r(c,l),y(c,l)):l.isMeshNormalMaterial?r(c,l):l.isLineBasicMaterial?(o(c,l),l.isLineDashedMaterial&&f(c,l)):l.isPointsMaterial?m(c,l,M,b):l.isSpriteMaterial?h(c,l):l.isShadowMaterial?(c.color.value.copy(l.color),c.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(c,l){c.opacity.value=l.opacity,l.color&&c.diffuse.value.copy(l.color),l.emissive&&c.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(c.map.value=l.map,t(l.map,c.mapTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.bumpMap&&(c.bumpMap.value=l.bumpMap,t(l.bumpMap,c.bumpMapTransform),c.bumpScale.value=l.bumpScale,l.side===Vt&&(c.bumpScale.value*=-1)),l.normalMap&&(c.normalMap.value=l.normalMap,t(l.normalMap,c.normalMapTransform),c.normalScale.value.copy(l.normalScale),l.side===Vt&&c.normalScale.value.negate()),l.displacementMap&&(c.displacementMap.value=l.displacementMap,t(l.displacementMap,c.displacementMapTransform),c.displacementScale.value=l.displacementScale,c.displacementBias.value=l.displacementBias),l.emissiveMap&&(c.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,c.emissiveMapTransform)),l.specularMap&&(c.specularMap.value=l.specularMap,t(l.specularMap,c.specularMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest);const M=n.get(l),b=M.envMap,T=M.envMapRotation;b&&(c.envMap.value=b,$n.copy(T),$n.x*=-1,$n.y*=-1,$n.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),c.envMapRotation.value.setFromMatrix4(am.makeRotationFromEuler($n)),c.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.reflectivity.value=l.reflectivity,c.ior.value=l.ior,c.refractionRatio.value=l.refractionRatio),l.lightMap&&(c.lightMap.value=l.lightMap,c.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,c.lightMapTransform)),l.aoMap&&(c.aoMap.value=l.aoMap,c.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,c.aoMapTransform))}function o(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,l.map&&(c.map.value=l.map,t(l.map,c.mapTransform))}function f(c,l){c.dashSize.value=l.dashSize,c.totalSize.value=l.dashSize+l.gapSize,c.scale.value=l.scale}function m(c,l,M,b){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.size.value=l.size*M,c.scale.value=b*.5,l.map&&(c.map.value=l.map,t(l.map,c.uvTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)}function h(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.rotation.value=l.rotation,l.map&&(c.map.value=l.map,t(l.map,c.mapTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)}function S(c,l){c.specular.value.copy(l.specular),c.shininess.value=Math.max(l.shininess,1e-4)}function E(c,l){l.gradientMap&&(c.gradientMap.value=l.gradientMap)}function d(c,l){c.metalness.value=l.metalness,l.metalnessMap&&(c.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,c.metalnessMapTransform)),c.roughness.value=l.roughness,l.roughnessMap&&(c.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,c.roughnessMapTransform)),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)}function g(c,l,M){c.ior.value=l.ior,l.sheen>0&&(c.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),c.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(c.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,c.sheenColorMapTransform)),l.sheenRoughnessMap&&(c.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,c.sheenRoughnessMapTransform))),l.clearcoat>0&&(c.clearcoat.value=l.clearcoat,c.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(c.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,c.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(c.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Vt&&c.clearcoatNormalScale.value.negate())),l.dispersion>0&&(c.dispersion.value=l.dispersion),l.iridescence>0&&(c.iridescence.value=l.iridescence,c.iridescenceIOR.value=l.iridescenceIOR,c.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(c.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,c.iridescenceMapTransform)),l.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),l.transmission>0&&(c.transmission.value=l.transmission,c.transmissionSamplerMap.value=M.texture,c.transmissionSamplerSize.value.set(M.width,M.height),l.transmissionMap&&(c.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,c.transmissionMapTransform)),c.thickness.value=l.thickness,l.thicknessMap&&(c.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=l.attenuationDistance,c.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(c.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(c.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=l.specularIntensity,c.specularColor.value.copy(l.specularColor),l.specularColorMap&&(c.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,c.specularColorMapTransform)),l.specularIntensityMap&&(c.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,c.specularIntensityMapTransform))}function x(c,l){l.matcap&&(c.matcap.value=l.matcap)}function y(c,l){const M=n.get(l).light;c.referencePosition.value.setFromMatrixPosition(M.matrixWorld),c.nearDistance.value=M.shadow.camera.near,c.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function om(e,n,t,i){let a={},r={},o=[];const f=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function m(M,b){const T=b.program;i.uniformBlockBinding(M,T)}function h(M,b){let T=a[M.id];T===void 0&&(x(M),T=S(M),a[M.id]=T,M.addEventListener("dispose",c));const U=b.program;i.updateUBOMapping(M,U);const P=n.render.frame;r[M.id]!==P&&(d(M),r[M.id]=P)}function S(M){const b=E();M.__bindingPointIndex=b;const T=e.createBuffer(),U=M.__size,P=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,U,P),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,T),T}function E(){for(let M=0;M<f;M++)if(o.indexOf(M)===-1)return o.push(M),M;return dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const b=a[M.id],T=M.uniforms,U=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let P=0,D=T.length;P<D;P++){const p=Array.isArray(T[P])?T[P]:[T[P]];for(let v=0,Y=p.length;v<Y;v++){const C=p[v];if(g(C,P,v,U)===!0){const G=C.__offset,H=Array.isArray(C.value)?C.value:[C.value];let V=0;for(let q=0;q<H.length;q++){const O=H[q],F=y(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,e.bufferSubData(e.UNIFORM_BUFFER,G+V,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,V),V+=F.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,G,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(M,b,T,U){const P=M.value,D=b+"_"+T;if(U[D]===void 0)return typeof P=="number"||typeof P=="boolean"?U[D]=P:U[D]=P.clone(),!0;{const p=U[D];if(typeof P=="number"||typeof P=="boolean"){if(p!==P)return U[D]=P,!0}else if(p.equals(P)===!1)return p.copy(P),!0}return!1}function x(M){const b=M.uniforms;let T=0;const U=16;for(let D=0,p=b.length;D<p;D++){const v=Array.isArray(b[D])?b[D]:[b[D]];for(let Y=0,C=v.length;Y<C;Y++){const G=v[Y],H=Array.isArray(G.value)?G.value:[G.value];for(let V=0,q=H.length;V<q;V++){const O=H[V],F=y(O),ie=T%U,re=ie%F.boundary,Ae=ie+re;T+=re,Ae!==0&&U-Ae<F.storage&&(T+=U-Ae),G.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=T,T+=F.storage}}}const P=T%U;return P>0&&(T+=U-P),M.__size=T,M.__cache={},this}function y(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ot("WebGLRenderer: Unsupported uniform value type.",M),b}function c(M){const b=M.target;b.removeEventListener("dispose",c);const T=o.indexOf(b.__bindingPointIndex);o.splice(T,1),e.deleteBuffer(a[b.id]),delete a[b.id],delete r[b.id]}function l(){for(const M in a)e.deleteBuffer(a[M]);o=[],a={},r={}}return{bind:m,update:h,dispose:l}}const sm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ln=null;function lm(){return ln===null&&(ln=new Wl(sm,16,16,Yi,Vn),ln.name="DFG_LUT",ln.minFilter=Xt,ln.magFilter=Xt,ln.wrapS=_r,ln.wrapT=_r,ln.generateMipmaps=!1,ln.needsUpdate=!0),ln}class cm{constructor(n={}){const{canvas:t=Ol(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:f=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:h=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:E=!1,reversedDepthBuffer:d=!1,outputBufferType:g=pn}=n;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;const y=g,c=new Set([Es,Ts,As]),l=new Set([pn,li,Pa,qi,bs,Rs]),M=new Uint32Array(4),b=new Int32Array(4);let T=null,U=null;const P=[],D=[];let p=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let Y=!1;this._outputColorSpace=fi;let C=0,G=0,H=null,V=-1,q=null;const O=new Ht,F=new Ht;let ie=null;const re=new ze(0);let Ae=0,Re=t.width,_e=t.height,We=1,mt=null,_t=null;const X=new Ht(0,0,Re,_e),ee=new Ht(0,0,Re,_e);let ae=!1;const Ne=new xs;let Ce=!1,ye=!1;const wt=new Hn,Xe=new Ie,Qe=new Ht,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function xt(){return H===null?We:1}let A=i;function bt(u,L){return t.getContext(u,L)}try{const u={alpha:!0,depth:a,stencil:r,antialias:f,premultipliedAlpha:m,preserveDrawingBuffer:h,powerPreference:S,failIfMajorPerformanceCaveat:E};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bl}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ct,!1),A===null){const L="webgl2";if(A=bt(L,u),A===null)throw bt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(u){throw dt("WebGLRenderer: "+u.message),u}let je,lt,Se,_,s,w,W,K,k,pe,te,be,we,Z,Q,he,ge,ce,Ge,R,ne,J,ue;function j(){je=new cp(A),je.init(),ne=new Jh(A,je),lt=new tp(A,je,n,ne),Se=new jh(A,je),lt.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),_=new up(A),s=new Oh,w=new Qh(A,je,Se,s,lt,ne,_),W=new lp(v),K=new gf(A),J=new Ju(A,K),k=new fp(A,K,_,J),pe=new hp(A,k,K,J,_),ce=new pp(A,lt,w),Q=new np(s),te=new Fh(v,W,je,lt,J,Q),be=new rm(v,s),we=new Gh,Z=new Xh(je),ge=new Qu(v,W,Se,pe,x,m),he=new Zh(v,pe,lt),ue=new om(A,_,lt,Se),Ge=new ep(A,je,_),R=new dp(A,je,_),_.programs=te.programs,v.capabilities=lt,v.extensions=je,v.properties=s,v.renderLists=we,v.shadowMap=he,v.state=Se,v.info=_}j(),y!==pn&&(p=new _p(y,t.width,t.height,a,r));const z=new im(v,A);this.xr=z,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const u=je.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){const u=je.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return We},this.setPixelRatio=function(u){u!==void 0&&(We=u,this.setSize(Re,_e,!1))},this.getSize=function(u){return u.set(Re,_e)},this.setSize=function(u,L,B=!0){if(z.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=u,_e=L,t.width=Math.floor(u*We),t.height=Math.floor(L*We),B===!0&&(t.style.width=u+"px",t.style.height=L+"px"),p!==null&&p.setSize(t.width,t.height),this.setViewport(0,0,u,L)},this.getDrawingBufferSize=function(u){return u.set(Re*We,_e*We).floor()},this.setDrawingBufferSize=function(u,L,B){Re=u,_e=L,We=B,t.width=Math.floor(u*B),t.height=Math.floor(L*B),this.setViewport(0,0,u,L)},this.setEffects=function(u){if(y===pn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(u){for(let L=0;L<u.length;L++)if(u[L].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}p.setEffects(u||[])},this.getCurrentViewport=function(u){return u.copy(O)},this.getViewport=function(u){return u.copy(X)},this.setViewport=function(u,L,B,N){u.isVector4?X.set(u.x,u.y,u.z,u.w):X.set(u,L,B,N),Se.viewport(O.copy(X).multiplyScalar(We).round())},this.getScissor=function(u){return u.copy(ee)},this.setScissor=function(u,L,B,N){u.isVector4?ee.set(u.x,u.y,u.z,u.w):ee.set(u,L,B,N),Se.scissor(F.copy(ee).multiplyScalar(We).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(u){Se.setScissorTest(ae=u)},this.setOpaqueSort=function(u){mt=u},this.setTransparentSort=function(u){_t=u},this.getClearColor=function(u){return u.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(u=!0,L=!0,B=!0){let N=0;if(u){let I=!1;if(H!==null){const se=H.texture.format;I=c.has(se)}if(I){const se=H.texture.type,de=l.has(se),le=ge.getClearColor(),ve=ge.getClearAlpha(),Ee=le.r,De=le.g,He=le.b;de?(M[0]=Ee,M[1]=De,M[2]=He,M[3]=ve,A.clearBufferuiv(A.COLOR,0,M)):(b[0]=Ee,b[1]=De,b[2]=He,b[3]=ve,A.clearBufferiv(A.COLOR,0,b))}else N|=A.COLOR_BUFFER_BIT}L&&(N|=A.DEPTH_BUFFER_BIT),B&&(N|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&A.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),ge.dispose(),we.dispose(),Z.dispose(),s.dispose(),W.dispose(),pe.dispose(),J.dispose(),ue.dispose(),te.dispose(),z.dispose(),z.removeEventListener("sessionstart",Yr),z.removeEventListener("sessionend",Kr),qn.stop()};function me(u){u.preventDefault(),to("WebGLRenderer: Context Lost."),Y=!0}function Le(){to("WebGLRenderer: Context Restored."),Y=!1;const u=_.autoReset,L=he.enabled,B=he.autoUpdate,N=he.needsUpdate,I=he.type;j(),_.autoReset=u,he.enabled=L,he.autoUpdate=B,he.needsUpdate=N,he.type=I}function ct(u){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function Je(u){const L=u.target;L.removeEventListener("dispose",Je),vn(L)}function vn(u){xn(u),s.remove(u)}function xn(u){const L=s.get(u).programs;L!==void 0&&(L.forEach(function(B){te.releaseProgram(B)}),u.isShaderMaterial&&te.releaseShaderCache(u))}this.renderBufferDirect=function(u,L,B,N,I,se){L===null&&(L=at);const de=I.isMesh&&I.matrixWorld.determinant()<0,le=Ll(u,L,B,N,I);Se.setMaterial(N,de);let ve=B.index,Ee=1;if(N.wireframe===!0){if(ve=k.getWireframeAttribute(B),ve===void 0)return;Ee=2}const De=B.drawRange,He=B.attributes.position;let Te=De.start*Ee,nt=(De.start+De.count)*Ee;se!==null&&(Te=Math.max(Te,se.start*Ee),nt=Math.min(nt,(se.start+se.count)*Ee)),ve!==null?(Te=Math.max(Te,0),nt=Math.min(nt,ve.count)):He!=null&&(Te=Math.max(Te,0),nt=Math.min(nt,He.count));const St=nt-Te;if(St<0||St===1/0)return;J.setup(I,N,le,B,ve);let gt,it=Ge;if(ve!==null&&(gt=K.get(ve),it=R,it.setIndex(gt)),I.isMesh)N.wireframe===!0?(Se.setLineWidth(N.wireframeLinewidth*xt()),it.setMode(A.LINES)):it.setMode(A.TRIANGLES);else if(I.isLine){let Ot=N.linewidth;Ot===void 0&&(Ot=1),Se.setLineWidth(Ot*xt()),I.isLineSegments?it.setMode(A.LINES):I.isLineLoop?it.setMode(A.LINE_LOOP):it.setMode(A.LINE_STRIP)}else I.isPoints?it.setMode(A.POINTS):I.isSprite&&it.setMode(A.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Ss("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))it.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const Ot=I._multiDrawStarts,Me=I._multiDrawCounts,kt=I._multiDrawCount,Ye=ve?K.get(ve).bytesPerElement:1,Jt=s.get(N).currentProgram.getUniforms();for(let sn=0;sn<kt;sn++)Jt.setValue(A,"_gl_DrawID",sn),it.render(Ot[sn]/Ye,Me[sn])}else if(I.isInstancedMesh)it.renderInstances(Te,St,I.count);else if(B.isInstancedBufferGeometry){const Ot=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Me=Math.min(B.instanceCount,Ot);it.renderInstances(Te,St,Me)}else it.render(Te,St)};function qr(u,L,B){u.transparent===!0&&u.side===st&&u.forceSinglePass===!1?(u.side=Vt,u.needsUpdate=!0,da(u,L,B),u.side=Xi,u.needsUpdate=!0,da(u,L,B),u.side=st):da(u,L,B)}this.compile=function(u,L,B=null){B===null&&(B=u),U=Z.get(B),U.init(L),D.push(U),B.traverseVisible(function(I){I.isLight&&I.layers.test(L.layers)&&(U.pushLight(I),I.castShadow&&U.pushShadow(I))}),u!==B&&u.traverseVisible(function(I){I.isLight&&I.layers.test(L.layers)&&(U.pushLight(I),I.castShadow&&U.pushShadow(I))}),U.setupLights();const N=new Set;return u.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const se=I.material;if(se)if(Array.isArray(se))for(let de=0;de<se.length;de++){const le=se[de];qr(le,B,I),N.add(le)}else qr(se,B,I),N.add(se)}),U=D.pop(),N},this.compileAsync=function(u,L,B=null){const N=this.compile(u,L,B);return new Promise(I=>{function se(){if(N.forEach(function(de){s.get(de).currentProgram.isReady()&&N.delete(de)}),N.size===0){I(u);return}setTimeout(se,10)}je.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let qa=null;function yl(u){qa&&qa(u)}function Yr(){qn.stop()}function Kr(){qn.start()}const qn=new zs;qn.setAnimationLoop(yl),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(u){qa=u,z.setAnimationLoop(u),u===null?qn.stop():qn.start()},z.addEventListener("sessionstart",Yr),z.addEventListener("sessionend",Kr),this.render=function(u,L){if(L!==void 0&&L.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;const B=z.enabled===!0&&z.isPresenting===!0,N=p!==null&&(H===null||B)&&p.begin(v,H);if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(p===null||p.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(L),L=z.getCamera()),u.isScene===!0&&u.onBeforeRender(v,u,L,H),U=Z.get(u,D.length),U.init(L),D.push(U),wt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Ne.setFromProjectionMatrix(wt,no,L.reversedDepth),ye=this.localClippingEnabled,Ce=Q.init(this.clippingPlanes,ye),T=we.get(u,P.length),T.init(),P.push(T),z.enabled===!0&&z.isPresenting===!0){const de=v.xr.getDepthSensingMesh();de!==null&&Ya(de,L,-1/0,v.sortObjects)}Ya(u,L,0,v.sortObjects),T.finish(),v.sortObjects===!0&&T.sort(mt,_t),Be=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,Be&&ge.addToRenderList(T,u),this.info.render.frame++,Ce===!0&&Q.beginShadows();const I=U.state.shadowsArray;if(he.render(I,u,L),Ce===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset(),(N&&p.hasRenderPass())===!1){const de=T.opaque,le=T.transmissive;if(U.setupLights(),L.isArrayCamera){const ve=L.cameras;if(le.length>0)for(let Ee=0,De=ve.length;Ee<De;Ee++){const He=ve[Ee];Zr(de,le,u,He)}Be&&ge.render(u);for(let Ee=0,De=ve.length;Ee<De;Ee++){const He=ve[Ee];$r(T,u,He,He.viewport)}}else le.length>0&&Zr(de,le,u,L),Be&&ge.render(u),$r(T,u,L)}H!==null&&G===0&&(w.updateMultisampleRenderTarget(H),w.updateRenderTargetMipmap(H)),N&&p.end(v),u.isScene===!0&&u.onAfterRender(v,u,L),J.resetDefaultState(),V=-1,q=null,D.pop(),D.length>0?(U=D[D.length-1],Ce===!0&&Q.setGlobalState(v.clippingPlanes,U.state.camera)):U=null,P.pop(),P.length>0?T=P[P.length-1]:T=null};function Ya(u,L,B,N){if(u.visible===!1)return;if(u.layers.test(L.layers)){if(u.isGroup)B=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(L);else if(u.isLight)U.pushLight(u),u.castShadow&&U.pushShadow(u);else if(u.isSprite){if(!u.frustumCulled||Ne.intersectsSprite(u)){N&&Qe.setFromMatrixPosition(u.matrixWorld).applyMatrix4(wt);const de=pe.update(u),le=u.material;le.visible&&T.push(u,de,le,B,Qe.z,null)}}else if((u.isMesh||u.isLine||u.isPoints)&&(!u.frustumCulled||Ne.intersectsObject(u))){const de=pe.update(u),le=u.material;if(N&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),Qe.copy(u.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Qe.copy(de.boundingSphere.center)),Qe.applyMatrix4(u.matrixWorld).applyMatrix4(wt)),Array.isArray(le)){const ve=de.groups;for(let Ee=0,De=ve.length;Ee<De;Ee++){const He=ve[Ee],Te=le[He.materialIndex];Te&&Te.visible&&T.push(u,de,Te,B,Qe.z,He)}}else le.visible&&T.push(u,de,le,B,Qe.z,null)}}const se=u.children;for(let de=0,le=se.length;de<le;de++)Ya(se[de],L,B,N)}function $r(u,L,B,N){const{opaque:I,transmissive:se,transparent:de}=u;U.setupLightsView(B),Ce===!0&&Q.setGlobalState(v.clippingPlanes,B),N&&Se.viewport(O.copy(N)),I.length>0&&fa(I,L,B),se.length>0&&fa(se,L,B),de.length>0&&fa(de,L,B),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Zr(u,L,B,N){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[N.id]===void 0){const Te=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[N.id]=new mn(1,1,{generateMipmaps:!0,type:Te?Vn:pn,minFilter:gi,samples:Math.max(4,lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}const se=U.state.transmissionRenderTarget[N.id],de=N.viewport||O;se.setSize(de.z*v.transmissionResolutionScale,de.w*v.transmissionResolutionScale);const le=v.getRenderTarget(),ve=v.getActiveCubeFace(),Ee=v.getActiveMipmapLevel();v.setRenderTarget(se),v.getClearColor(re),Ae=v.getClearAlpha(),Ae<1&&v.setClearColor(16777215,.5),v.clear(),Be&&ge.render(B);const De=v.toneMapping;v.toneMapping=hn;const He=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),U.setupLightsView(N),Ce===!0&&Q.setGlobalState(v.clippingPlanes,N),fa(u,B,N),w.updateMultisampleRenderTarget(se),w.updateRenderTargetMipmap(se),je.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let nt=0,St=L.length;nt<St;nt++){const gt=L[nt],{object:it,geometry:Ot,material:Me,group:kt}=gt;if(Me.side===st&&it.layers.test(N.layers)){const Ye=Me.side;Me.side=Vt,Me.needsUpdate=!0,jr(it,B,N,Ot,Me,kt),Me.side=Ye,Me.needsUpdate=!0,Te=!0}}Te===!0&&(w.updateMultisampleRenderTarget(se),w.updateRenderTargetMipmap(se))}v.setRenderTarget(le,ve,Ee),v.setClearColor(re,Ae),He!==void 0&&(N.viewport=He),v.toneMapping=De}function fa(u,L,B){const N=L.isScene===!0?L.overrideMaterial:null;for(let I=0,se=u.length;I<se;I++){const de=u[I],{object:le,geometry:ve,group:Ee}=de;let De=de.material;De.allowOverride===!0&&N!==null&&(De=N),le.layers.test(B.layers)&&jr(le,L,B,ve,De,Ee)}}function jr(u,L,B,N,I,se){u.onBeforeRender(v,L,B,N,I,se),u.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),I.onBeforeRender(v,L,B,N,u,se),I.transparent===!0&&I.side===st&&I.forceSinglePass===!1?(I.side=Vt,I.needsUpdate=!0,v.renderBufferDirect(B,L,N,I,u,se),I.side=Xi,I.needsUpdate=!0,v.renderBufferDirect(B,L,N,I,u,se),I.side=st):v.renderBufferDirect(B,L,N,I,u,se),u.onAfterRender(v,L,B,N,I,se)}function da(u,L,B){L.isScene!==!0&&(L=at);const N=s.get(u),I=U.state.lights,se=U.state.shadowsArray,de=I.state.version,le=te.getParameters(u,I.state,se,L,B),ve=te.getProgramCacheKey(le);let Ee=N.programs;N.environment=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?L.environment:null,N.fog=L.fog;const De=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap;N.envMap=W.get(u.envMap||N.environment,De),N.envMapRotation=N.environment!==null&&u.envMap===null?L.environmentRotation:u.envMapRotation,Ee===void 0&&(u.addEventListener("dispose",Je),Ee=new Map,N.programs=Ee);let He=Ee.get(ve);if(He!==void 0){if(N.currentProgram===He&&N.lightsStateVersion===de)return Jr(u,le),He}else le.uniforms=te.getUniforms(u),u.onBeforeCompile(le,v),He=te.acquireProgram(le,ve),Ee.set(ve,He),N.uniforms=le.uniforms;const Te=N.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(Te.clippingPlanes=Q.uniform),Jr(u,le),N.needsLights=Ul(u),N.lightsStateVersion=de,N.needsLights&&(Te.ambientLightColor.value=I.state.ambient,Te.lightProbe.value=I.state.probe,Te.directionalLights.value=I.state.directional,Te.directionalLightShadows.value=I.state.directionalShadow,Te.spotLights.value=I.state.spot,Te.spotLightShadows.value=I.state.spotShadow,Te.rectAreaLights.value=I.state.rectArea,Te.ltc_1.value=I.state.rectAreaLTC1,Te.ltc_2.value=I.state.rectAreaLTC2,Te.pointLights.value=I.state.point,Te.pointLightShadows.value=I.state.pointShadow,Te.hemisphereLights.value=I.state.hemi,Te.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Te.spotLightMatrix.value=I.state.spotLightMatrix,Te.spotLightMap.value=I.state.spotLightMap,Te.pointShadowMatrix.value=I.state.pointShadowMatrix),N.currentProgram=He,N.uniformsList=null,He}function Qr(u){if(u.uniformsList===null){const L=u.currentProgram.getUniforms();u.uniformsList=va.seqWithValue(L.seq,u.uniforms)}return u.uniformsList}function Jr(u,L){const B=s.get(u);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.batchingColor=L.batchingColor,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.instancingMorph=L.instancingMorph,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function Ll(u,L,B,N,I){L.isScene!==!0&&(L=at),w.resetTextureUnits();const se=L.fog,de=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?L.environment:null,le=H===null?v.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Fa,ve=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Ee=W.get(N.envMap||de,ve),De=N.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,He=!!B.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Te=!!B.morphAttributes.position,nt=!!B.morphAttributes.normal,St=!!B.morphAttributes.color;let gt=hn;N.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(gt=v.toneMapping);const it=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Ot=it!==void 0?it.length:0,Me=s.get(N),kt=U.state.lights;if(Ce===!0&&(ye===!0||u!==q)){const Pt=u===q&&N.id===V;Q.setState(N,u,Pt)}let Ye=!1;N.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==kt.state.version||Me.outputColorSpace!==le||I.isBatchedMesh&&Me.batching===!1||!I.isBatchedMesh&&Me.batching===!0||I.isBatchedMesh&&Me.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Me.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Me.instancing===!1||!I.isInstancedMesh&&Me.instancing===!0||I.isSkinnedMesh&&Me.skinning===!1||!I.isSkinnedMesh&&Me.skinning===!0||I.isInstancedMesh&&Me.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Me.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Me.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Me.instancingMorph===!1&&I.morphTexture!==null||Me.envMap!==Ee||N.fog===!0&&Me.fog!==se||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Q.numPlanes||Me.numIntersection!==Q.numIntersection)||Me.vertexAlphas!==De||Me.vertexTangents!==He||Me.morphTargets!==Te||Me.morphNormals!==nt||Me.morphColors!==St||Me.toneMapping!==gt||Me.morphTargetsCount!==Ot)&&(Ye=!0):(Ye=!0,Me.__version=N.version);let Jt=Me.currentProgram;Ye===!0&&(Jt=da(N,L,I));let sn=!1,Yn=!1,ui=!1;const rt=Jt.getUniforms(),Dt=Me.uniforms;if(Se.useProgram(Jt.program)&&(sn=!0,Yn=!0,ui=!0),N.id!==V&&(V=N.id,Yn=!0),sn||q!==u){Se.buffers.depth.getReversed()&&u.reversedDepth!==!0&&(u._reversedDepth=!0,u.updateProjectionMatrix()),rt.setValue(A,"projectionMatrix",u.projectionMatrix),rt.setValue(A,"viewMatrix",u.matrixWorldInverse);const yn=rt.map.cameraPosition;yn!==void 0&&yn.setValue(A,Xe.setFromMatrixPosition(u.matrixWorld)),lt.logarithmicDepthBuffer&&rt.setValue(A,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&rt.setValue(A,"isOrthographic",u.isOrthographicCamera===!0),q!==u&&(q=u,Yn=!0,ui=!0)}if(Me.needsLights&&(kt.state.directionalShadowMap.length>0&&rt.setValue(A,"directionalShadowMap",kt.state.directionalShadowMap,w),kt.state.spotShadowMap.length>0&&rt.setValue(A,"spotShadowMap",kt.state.spotShadowMap,w),kt.state.pointShadowMap.length>0&&rt.setValue(A,"pointShadowMap",kt.state.pointShadowMap,w)),I.isSkinnedMesh){rt.setOptional(A,I,"bindMatrix"),rt.setOptional(A,I,"bindMatrixInverse");const Pt=I.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),rt.setValue(A,"boneTexture",Pt.boneTexture,w))}I.isBatchedMesh&&(rt.setOptional(A,I,"batchingTexture"),rt.setValue(A,"batchingTexture",I._matricesTexture,w),rt.setOptional(A,I,"batchingIdTexture"),rt.setValue(A,"batchingIdTexture",I._indirectTexture,w),rt.setOptional(A,I,"batchingColorTexture"),I._colorsTexture!==null&&rt.setValue(A,"batchingColorTexture",I._colorsTexture,w));const Pn=B.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&ce.update(I,B,Jt),(Yn||Me.receiveShadow!==I.receiveShadow)&&(Me.receiveShadow=I.receiveShadow,rt.setValue(A,"receiveShadow",I.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&L.environment!==null&&(Dt.envMapIntensity.value=L.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=lm()),Yn&&(rt.setValue(A,"toneMappingExposure",v.toneMappingExposure),Me.needsLights&&Dl(Dt,ui),se&&N.fog===!0&&be.refreshFogUniforms(Dt,se),be.refreshMaterialUniforms(Dt,N,We,_e,U.state.transmissionRenderTarget[u.id]),va.upload(A,Qr(Me),Dt,w)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(va.upload(A,Qr(Me),Dt,w),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&rt.setValue(A,"center",I.center),rt.setValue(A,"modelViewMatrix",I.modelViewMatrix),rt.setValue(A,"normalMatrix",I.normalMatrix),rt.setValue(A,"modelMatrix",I.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){const Pt=N.uniformsGroups;for(let yn=0,pi=Pt.length;yn<pi;yn++){const eo=Pt[yn];ue.update(eo,Jt),ue.bind(eo,Jt)}}return Jt}function Dl(u,L){u.ambientLightColor.needsUpdate=L,u.lightProbe.needsUpdate=L,u.directionalLights.needsUpdate=L,u.directionalLightShadows.needsUpdate=L,u.pointLights.needsUpdate=L,u.pointLightShadows.needsUpdate=L,u.spotLights.needsUpdate=L,u.spotLightShadows.needsUpdate=L,u.rectAreaLights.needsUpdate=L,u.hemisphereLights.needsUpdate=L}function Ul(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(u,L,B){const N=s.get(u);N.__autoAllocateDepthBuffer=u.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),s.get(u.texture).__webglTexture=L,s.get(u.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:B,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(u,L){const B=s.get(u);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0};const Il=A.createFramebuffer();this.setRenderTarget=function(u,L=0,B=0){H=u,C=L,G=B;let N=null,I=!1,se=!1;if(u){const le=s.get(u);if(le.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(A.FRAMEBUFFER,le.__webglFramebuffer),O.copy(u.viewport),F.copy(u.scissor),ie=u.scissorTest,Se.viewport(O),Se.scissor(F),Se.setScissorTest(ie),V=-1;return}else if(le.__webglFramebuffer===void 0)w.setupRenderTarget(u);else if(le.__hasExternalTextures)w.rebindTextures(u,s.get(u.texture).__webglTexture,s.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){const De=u.depthTexture;if(le.__boundDepthTexture!==De){if(De!==null&&s.has(De)&&(u.width!==De.image.width||u.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(u)}}const ve=u.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(se=!0);const Ee=s.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(Ee[L])?N=Ee[L][B]:N=Ee[L],I=!0):u.samples>0&&w.useMultisampledRTT(u)===!1?N=s.get(u).__webglMultisampledFramebuffer:Array.isArray(Ee)?N=Ee[B]:N=Ee,O.copy(u.viewport),F.copy(u.scissor),ie=u.scissorTest}else O.copy(X).multiplyScalar(We).floor(),F.copy(ee).multiplyScalar(We).floor(),ie=ae;if(B!==0&&(N=Il),Se.bindFramebuffer(A.FRAMEBUFFER,N)&&Se.drawBuffers(u,N),Se.viewport(O),Se.scissor(F),Se.setScissorTest(ie),I){const le=s.get(u.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+L,le.__webglTexture,B)}else if(se){const le=L;for(let ve=0;ve<u.textures.length;ve++){const Ee=s.get(u.textures[ve]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+ve,Ee.__webglTexture,B,le)}}else if(u!==null&&B!==0){const le=s.get(u.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,le.__webglTexture,B)}V=-1},this.readRenderTargetPixels=function(u,L,B,N,I,se,de,le=0){if(!(u&&u.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=s.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){Se.bindFramebuffer(A.FRAMEBUFFER,ve);try{const Ee=u.textures[le],De=Ee.format,He=Ee.type;if(u.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+le),!lt.textureFormatReadable(De)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(He)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=u.width-N&&B>=0&&B<=u.height-I&&A.readPixels(L,B,N,I,ne.convert(De),ne.convert(He),se)}finally{const Ee=H!==null?s.get(H).__webglFramebuffer:null;Se.bindFramebuffer(A.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(u,L,B,N,I,se,de,le=0){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=s.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve)if(L>=0&&L<=u.width-N&&B>=0&&B<=u.height-I){Se.bindFramebuffer(A.FRAMEBUFFER,ve);const Ee=u.textures[le],De=Ee.format,He=Ee.type;if(u.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+le),!lt.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Te=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Te),A.bufferData(A.PIXEL_PACK_BUFFER,se.byteLength,A.STREAM_READ),A.readPixels(L,B,N,I,ne.convert(De),ne.convert(He),0);const nt=H!==null?s.get(H).__webglFramebuffer:null;Se.bindFramebuffer(A.FRAMEBUFFER,nt);const St=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Gl(A,St,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Te),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,se),A.deleteBuffer(Te),A.deleteSync(St),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(u,L=null,B=0){const N=Math.pow(2,-B),I=Math.floor(u.image.width*N),se=Math.floor(u.image.height*N),de=L!==null?L.x:0,le=L!==null?L.y:0;w.setTexture2D(u,0),A.copyTexSubImage2D(A.TEXTURE_2D,B,0,0,de,le,I,se),Se.unbindTexture()};const Nl=A.createFramebuffer(),Fl=A.createFramebuffer();this.copyTextureToTexture=function(u,L,B=null,N=null,I=0,se=0){let de,le,ve,Ee,De,He,Te,nt,St;const gt=u.isCompressedTexture?u.mipmaps[se]:u.image;if(B!==null)de=B.max.x-B.min.x,le=B.max.y-B.min.y,ve=B.isBox3?B.max.z-B.min.z:1,Ee=B.min.x,De=B.min.y,He=B.isBox3?B.min.z:0;else{const Dt=Math.pow(2,-I);de=Math.floor(gt.width*Dt),le=Math.floor(gt.height*Dt),u.isDataArrayTexture?ve=gt.depth:u.isData3DTexture?ve=Math.floor(gt.depth*Dt):ve=1,Ee=0,De=0,He=0}N!==null?(Te=N.x,nt=N.y,St=N.z):(Te=0,nt=0,St=0);const it=ne.convert(L.format),Ot=ne.convert(L.type);let Me;L.isData3DTexture?(w.setTexture3D(L,0),Me=A.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(w.setTexture2DArray(L,0),Me=A.TEXTURE_2D_ARRAY):(w.setTexture2D(L,0),Me=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,L.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,L.unpackAlignment);const kt=A.getParameter(A.UNPACK_ROW_LENGTH),Ye=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Jt=A.getParameter(A.UNPACK_SKIP_PIXELS),sn=A.getParameter(A.UNPACK_SKIP_ROWS),Yn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,gt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,gt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ee),A.pixelStorei(A.UNPACK_SKIP_ROWS,De),A.pixelStorei(A.UNPACK_SKIP_IMAGES,He);const ui=u.isDataArrayTexture||u.isData3DTexture,rt=L.isDataArrayTexture||L.isData3DTexture;if(u.isDepthTexture){const Dt=s.get(u),Pn=s.get(L),Pt=s.get(Dt.__renderTarget),yn=s.get(Pn.__renderTarget);Se.bindFramebuffer(A.READ_FRAMEBUFFER,Pt.__webglFramebuffer),Se.bindFramebuffer(A.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let pi=0;pi<ve;pi++)ui&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,s.get(u).__webglTexture,I,He+pi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,s.get(L).__webglTexture,se,St+pi)),A.blitFramebuffer(Ee,De,de,le,Te,nt,de,le,A.DEPTH_BUFFER_BIT,A.NEAREST);Se.bindFramebuffer(A.READ_FRAMEBUFFER,null),Se.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(I!==0||u.isRenderTargetTexture||s.has(u)){const Dt=s.get(u),Pn=s.get(L);Se.bindFramebuffer(A.READ_FRAMEBUFFER,Nl),Se.bindFramebuffer(A.DRAW_FRAMEBUFFER,Fl);for(let Pt=0;Pt<ve;Pt++)ui?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Dt.__webglTexture,I,He+Pt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Dt.__webglTexture,I),rt?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Pn.__webglTexture,se,St+Pt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Pn.__webglTexture,se),I!==0?A.blitFramebuffer(Ee,De,de,le,Te,nt,de,le,A.COLOR_BUFFER_BIT,A.NEAREST):rt?A.copyTexSubImage3D(Me,se,Te,nt,St+Pt,Ee,De,de,le):A.copyTexSubImage2D(Me,se,Te,nt,Ee,De,de,le);Se.bindFramebuffer(A.READ_FRAMEBUFFER,null),Se.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else rt?u.isDataTexture||u.isData3DTexture?A.texSubImage3D(Me,se,Te,nt,St,de,le,ve,it,Ot,gt.data):L.isCompressedArrayTexture?A.compressedTexSubImage3D(Me,se,Te,nt,St,de,le,ve,it,gt.data):A.texSubImage3D(Me,se,Te,nt,St,de,le,ve,it,Ot,gt):u.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,se,Te,nt,de,le,it,Ot,gt.data):u.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,se,Te,nt,gt.width,gt.height,it,gt.data):A.texSubImage2D(A.TEXTURE_2D,se,Te,nt,de,le,it,Ot,gt);A.pixelStorei(A.UNPACK_ROW_LENGTH,kt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ye),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Jt),A.pixelStorei(A.UNPACK_SKIP_ROWS,sn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Yn),se===0&&L.generateMipmaps&&A.generateMipmap(Me),Se.unbindTexture()},this.initRenderTarget=function(u){s.get(u).__webglFramebuffer===void 0&&w.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?w.setTextureCube(u,0):u.isData3DTexture?w.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?w.setTexture2DArray(u,0):w.setTexture2D(u,0),Se.unbindTexture()},this.resetState=function(){C=0,G=0,H=null,Se.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return no}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(n),t.unpackColorSpace=Mt._getUnpackColorSpace()}}const ut=2.2,Pe=[{name:"Arrival Island",x:0,y:0,z:0,rx:12,rz:12,green:6657626,rock:5269369},{name:"Meadow of Art",x:-13,y:3,z:-29,rx:14,rz:12,green:8889179,rock:6583685},{name:"Grand Sanctuary",x:0,y:7,z:-59,rx:20,rz:16,green:5801322,rock:6322562},{name:"Forgotten Forest",x:-25,y:11,z:-86,rx:15,rz:13,green:4353362,rock:4611688},{name:"Sea of Clouds",x:25,y:12,z:-87,rx:15,rz:13,green:7510416,rock:6914707},{name:"Lost Archives",x:24,y:4,z:-36,rx:12,rz:10,green:6782322,rock:5922941},{name:"Celestial Temple",x:0,y:17,z:-116,rx:18,rz:14,green:7899504,rock:7172490}],ia=[{title:"Threshold of Winds",text:"The earliest curators built this arch facing into the prevailing wind. Its bronze ribs turn the breeze into a note you can hear from the next island.",island:0,x:0,z:1,color:16763514},{title:"A Line in Spring",text:"A single stroke can describe a path. This one remembers the walk its painter took through the first wildflowers of the year.",island:1,x:-13,z:-28,color:16759150},{title:"The Basin of Hours",text:"Artists brought work here to study what changed when the sky moved over it. The pool holds a different exhibition every hour.",island:2,x:0,z:-57,color:10418667},{title:"The Listening Stag",text:"The sculptor left each piece on a separate root. Walk around the clearing to the marked stone until the fragments read as one figure.",island:3,x:-25,z:-87,color:13631403},{title:"Shore in Ultramarine",text:"A study in seven moving strokes. Step into the frame and follow the silver sound to the edge of the tide.",island:4,x:25,z:-89,color:11193343},{title:"Studies for an Unbuilt Room",text:"Under the unfinished plans, someone drew an open door. Restoring it reveals a shortcut to the Sanctuary.",island:5,x:24,z:-39,color:16762247},{title:"Where the Worlds Meet",text:"The stag lends its branching lines, the shore lends its tide, and the meadow lends its color. From the southern balcony you can see where every piece began.",island:6,x:0,z:-117,color:16765608}],fm=[[0,1,"jump"],[1,2,"bridge"],[2,3,"bridge"],[2,4,"bridge"],[1,5,"secret"],[5,2,"shortcut"],[3,6,"temple"],[4,6,"temple"]],Ks=[{island:0,x:3.9,z:5.5,title:"Surveyor’s Compass",gallery:"Arrival collection",kind:"compass",text:"This brass compass pointed uphill instead of north. Early surveyors used it to sketch the island chain on days when cloud covered the crossings."},{island:1,x:-17,z:-31.8,title:"Seed Vessel",gallery:"Meadow sculpture garden",kind:"ceramic",text:"The potter pressed seed husks into wet clay and burned them away in the kiln. Rain still settles in the small impressions around the rim."},{island:2,x:-7,z:-62,title:"Study in Limestone",gallery:"Sculpture gallery",kind:"existing",text:"A continuous fold cut from one block. Its openings frame the outer gardens."},{island:2,x:7,z:-62,title:"A Knot for the Wind",gallery:"Metalwork gallery",kind:"existing",text:"Bronze cast around coils of wax, then suspended so the center can turn freely."},{island:2,x:-6.75,z:-54.9,title:"Blue Kiln Bowl",gallery:"Ceramics gallery",kind:"ceramic",text:"Smoke entered through a gap in the kiln and darkened one side. The bowl was displayed with the flaw facing forward."},{island:2,x:6.8,z:-54.9,title:"Rain on the Eastern Steps",gallery:"Painting gallery",kind:"painting",text:"Thin coats of blue and copper pigment catch different light as you walk past. The bright marks are reflections of steps hidden below the water."},{island:3,x:-19.3,z:-83.2,title:"Fern Impressions",gallery:"Forest study collection",kind:"fossil",text:"These impressions come from the first planting around the timber hall. The gardener catalogued the ferns by tracing each frond onto clay."},{island:4,x:30.6,z:-84.8,title:"Cloud Atlas",gallery:"Cloud gallery",kind:"atlas",text:"Three cross-sections map a single cloud bank at different hours. The painter left the lower edges unfinished because the cloud never kept the same shape."},{island:5,x:27,z:-37.7,title:"Rejected Elevation",gallery:"Lost Archives",kind:"folio",text:"An early drawing shows a staircase that climbs to a window. The curator kept it after the builders removed the staircase from the plans."},{island:6,x:-4.55,z:-120.6,title:"Trial rings",gallery:"Celestial studies",kind:"rings",text:"These small rings were used to test the spacing of the Temple installation. The marks inside each ring record a different speed of rotation."},{island:2,x:6.55,z:-51,title:"The Ridge at First Light",gallery:"Painting gallery",kind:"ridge",text:"Thin amber strokes follow the morning sun across distant ridges. The foreground was scraped back to the canvas before the painter added the last marks."},{island:2,x:6.8,z:-58.15,title:"Herbarium in Umber",gallery:"Painting gallery",kind:"botanical",text:"Five garden specimens were painted as they looked at the end of summer, when the leaves began to fold inward and the flowers lost their color."},{island:2,x:6.85,z:-65.7,title:"Measure of a Bell",gallery:"Painting gallery",kind:"abstract",text:"Each loop tracks the way a bell sound swells and fades. The gold marks count the pauses between notes."},{island:2,x:6.7,z:-68.5,title:"Night Crossing",gallery:"Painting gallery",kind:"nocturne",text:"The artist mixed warm gray into the moonlight so it would look pale against the blue water. A few small strokes are enough to carry the reflection across the shore."},{island:4,x:30,z:-91.35,title:"Low Water at the Breakwater",gallery:"Cloud gallery",kind:"tide",text:"Bands of dry paint interrupt the wave crests. Stand back and the broken marks connect into a tide sweeping across the whole canvas."},{island:1,x:-17.4,z:-25.25,title:"Open Seed",gallery:"Meadow sculpture garden",kind:"seed",text:"Two fired clay shells face away from each other. The space between them is shaped like a seed before it splits."},{island:3,x:-29.45,z:-82.45,title:"Keeper of the Hollow",gallery:"Forest study collection",kind:"hollow",text:"The sculptor left the center empty. At midday, a band of sunlight briefly finishes the curve."},{island:6,x:4.65,z:-121.05,title:"Chorus in Balance",gallery:"Celestial studies",kind:"chorus",text:"Three bronze arms balance around a single ceramic weight. The sculpture repeats the rhythm of the overhead installation at a much smaller scale."}],cn={sun:16772297,sky:16773594,ground:8104632,fog:11786719,direct:2.65,ambient:1.95,haze:.0058,warmth:.06},us={sun:16759936,sky:16769234,ground:9610177,fog:15384746,direct:1.95,ambient:1.78,haze:.0064,warmth:.67},dm={sun:14806459,sky:12639935,ground:6000005,fog:8959141,direct:1.2,ambient:1.57,haze:.0082,warmth:.1},um={sun:16754283,sky:16766406,ground:10129845,fog:15316131,direct:2.3,ambient:1.83,haze:.0062,warmth:.94},pm={sun:10796543,sky:10993391,ground:5793428,fog:4610424,direct:1.35,ambient:1.27,haze:.0066,warmth:0},Zn=tn.lerp,ps=tn.smoothstep,lr=new Ie,hm=new ze,mm=new ze,_m=new ze,gm=new ze,cr=new ze,vm=new ze(14741750),xm=new ze(16768452),hs=new Ie(-.59,.39,-.75),Sm=new Ie(.6,.14,.77),Mm=new Ie(.37,.35,-.85);function fr(e){function n(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}const t=document.createElement("canvas");t.width=512,t.height=256;const i=t.getContext("2d");for(let r=0;r<7;r++){const o=97+r*52+n()*18,f=143+n()*18,m=43+n()*21,h=i.createRadialGradient(o,f,0,o,f,m);h.addColorStop(0,"rgba(176,199,224,.58)"),h.addColorStop(1,"rgba(176,199,224,0)"),i.fillStyle=h,i.fillRect(o-m,f-m,m*2,m*2)}for(let r=0;r<38;r++){const o=52+n()*408,f=1-Math.abs(o-256)/256,m=137+(n()-.62)*150*f,h=22+n()*60*f,S=i.createRadialGradient(o,m,0,o,m,h);S.addColorStop(0,"rgba(255,253,245,.78)"),S.addColorStop(.45,"rgba(244,248,247,.45)"),S.addColorStop(1,"rgba(221,235,243,0)"),i.fillStyle=S,i.fillRect(o-h,m-h,h*2,h*2)}const a=new ta(t);return a.colorSpace=fi,a}function Em(e){const n=new tf(cn.fog,cn.haze/ut);e.fog=n;const t=new nf(cn.sky,cn.ground,cn.ambient),i=new af(cn.sun,cn.direct);e.add(t,i);const a={value:cn.warmth},r={value:0},o={value:hs.clone().normalize()},f={value:new Nt},m={value:.22},h=new nn(new Ri(350*ut,32,24),new Yt({side:Vt,depthWrite:!1,uniforms:{warmth:a,night:r,sunDirection:o,windOffset:f},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec3 v;
      uniform float warmth;
      uniform float night;
      uniform vec3 sunDirection;
      uniform vec2 windOffset;
      void main(){
        vec3 d=normalize(v);
        float h=d.y;
        vec3 horizon=mix(vec3(.74,.88,.89),vec3(.98,.64,.50),warmth);
        vec3 zenith=mix(vec3(.22,.55,.72),vec3(.37,.30,.55),warmth);
        vec3 c=mix(horizon,zenith,smoothstep(-.07,.62,h));
        c=mix(c,mix(vec3(.57,.75,.84),vec3(.61,.47,.65),warmth),smoothstep(.01,.63,-h));
        float sun=max(dot(d,sunDirection),0.);
        c+=vec3(1.,.76,.49)*(.30*pow(sun,30.)+.29*pow(sun,160.)+.70*smoothstep(.99915,.99967,sun));
        vec2 uv=d.xz/(max(.0,h)+.28)*3.-windOffset*.021;
        float bands=.48*sin(uv.y*3.4+sin(uv.x*1.1)*.7)+.32*sin(uv.y*6.7-uv.x*.62)+.20*sin(uv.y*11.2+uv.x*.45);
        float cirrus=smoothstep(.36,.82,bands)*smoothstep(.06,.22,h)*(1.-smoothstep(.50,.86,h));
        c=mix(c,mix(vec3(.87,.95,1.),vec3(1.,.76,.60),warmth),cirrus*.29);
        vec3 indigo=mix(vec3(.30,.43,.59),vec3(.063,.114,.269),smoothstep(-.13,.52,h));
        float stars=step(.9987,fract(sin(dot(floor(d.xz*643.),vec2(12.9898,78.233)))*43758.5453))*smoothstep(.11,.42,h);
        gl_FragColor=vec4(mix(c,indigo+stars*.48,night),1.);
      }`}));h.frustumCulled=!1,h.renderOrder=-10,e.add(h);const S=[fr(371),fr(4637),fr(881)],E=[];function d(c,l,M,b,T,U,P,D,p,v=!1){const Y=new rf(new of({map:S[E.length%S.length],transparent:!0,depthWrite:!1,opacity:D})),C=new Ie(c,l,M);Y.position.copy(C),Y.scale.set(b*ut,T*ut,1),E.push({sprite:Y,origin:C,speed:U,phase:P,opacity:D,span:p,essential:v}),e.add(Y)}const g=[{amount:37,x:222,z:195,y:-24,depth:6,width:75,height:.47,speed:.42,opacity:.71,span:526},{amount:43,x:151,z:138,y:-13,depth:5,width:51,height:.39,speed:1.03,opacity:.65,span:408},{amount:29,x:81,z:99,y:-5,depth:3,width:26,height:.27,speed:1.9,opacity:.54,span:247}];for(const c of g)for(let l=0;l<c.amount;l++){const M=l*2.39996,b=Math.sqrt((l+.37)/c.amount),T=l*1.672,U=c.width*(.65+.65*(.5+.5*Math.sin(T)));d(Math.cos(M)*c.x*b,c.y+Math.cos(T)*c.depth,-65+Math.sin(M)*c.z*b,U,U*c.height,c.speed*(.87+.22*Math.sin(l*3.8)),T,c.opacity,c.span,l%3===0)}for(const[c,l,M,b]of[[-66,-2,-70,71],[74,2,-99,76],[-113,5,-141,105],[112,8,-181,102],[-68,16,-187,88],[59,15,-211,94],[-34,12,-225,58],[68,-1,5,73],[-65,1,11,81]])d(c,l,M,b,b*.4,.45,c*.93,.78,470,!0);d(-39,12,-65,43,15,.75,1.2,.83,420,!0),d(42,10,-67,38,12,.74,4.1,.77,420,!0),d(-16,19,-97,39,13,.52,2.3,.65,450,!0),d(24,18,-107,43,14,.53,5.2,.74,450,!0),d(-9,-3,-20,34,7,1.63,1.8,.66,158,!0),d(15,1,-46,31,7,1.72,3.2,.69,176,!0),d(-23,4,-68,32,7,1.85,5.4,.65,190,!0);function x(c){return c.onBeforeCompile=l=>{l.uniforms.museumWind=f,l.uniforms.museumShade=m,l.vertexShader=`varying vec3 museumPosition;
`+l.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vec4 museumVertex=vec4(transformed,1.0);
        #ifdef USE_INSTANCING
          museumVertex=instanceMatrix*museumVertex;
        #endif
        museumPosition=(modelMatrix*museumVertex).xyz;
      `),l.fragmentShader=`
        varying vec3 museumPosition;
        uniform vec2 museumWind;
        uniform float museumShade;
      `+l.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        vec2 shadeUV=(museumPosition.xz/${ut.toFixed(2)}-museumWind)*.099;
        float shadeShape=sin(shadeUV.x+.53*sin(shadeUV.y*.70))
          +.67*sin(shadeUV.x*.59-shadeUV.y*.83)+.34*cos(shadeUV.y*1.43+shadeUV.x*.46);
        float passingCloud=smoothstep(.06,.96,shadeShape);
        float sunlightMask=1.-museumShade*passingCloud;
        reflectedLight.directDiffuse*=sunlightMask;
        reflectedLight.directSpecular*=sunlightMask;
      `)},c}function y(c,l,M,b,T,U){const P=(1-Math.cos(c*2*Math.PI/150))*.5,D=1-Math.exp(-l*1.35),v=T?pm:b===6?um:b===3?dm:void 0,Y=G=>v?.[G]??Zn(cn[G],us[G],P),C=(G,H)=>(H.setHex(v?.[G]??cn[G]),v?H:H.lerp(cr.setHex(us[G]),P));a.value=Zn(a.value,Y("warmth"),D),r.value=Zn(r.value,Number(T),1-Math.exp(-l*3)),f.value.set(c*1.03+Math.sin(c*.19)*2.3,c*.22),m.value=Zn(m.value,T?0:b===3?.31:.26,D),lr.copy(hs).lerp(Sm,b===6?.92:P*.5),T&&lr.copy(Mm),o.value.lerp(lr.normalize(),D).normalize(),i.position.copy(o.value).multiplyScalar(80),i.color.lerp(C("sun",hm),D),i.intensity=Zn(i.intensity,Y("direct"),D),t.color.lerp(C("sky",mm),D),t.groundColor.lerp(C("ground",_m),D),t.intensity=Zn(t.intensity,Y("ambient"),D),n.color.lerp(C("fog",gm),D),n.density=Zn(n.density,Y("haze")/ut,D),h.position.copy(U.position),cr.copy(vm).lerp(xm,a.value);for(const G of E){const{sprite:H,origin:V,speed:q,phase:O,span:F,opacity:ie,essential:re}=G;if(H.visible=!T&&(!M||re),!H.visible)continue;const Ae=tn.euclideanModulo(V.x+c*q+F*.5,F),Re=ps(Ae,0,38)*(1-ps(Ae,F-38,F));H.position.set(Ae-F*.5,V.y+.72*Math.sin(c*.23+O),V.z+Math.sin(c*.16+O)*2.2).multiplyScalar(ut),H.material.opacity=ie*Re*(.92+.08*Math.sin(c*.28+O)),H.material.color.copy(cr)}}return{decorate:x,update:y}}function Tm(e){return e==="ridge"||e==="botanical"||e==="abstract"||e==="nocturne"||e==="tide"}function Am(e){const n=document.createElement("canvas"),t=640,i=480;n.width=t,n.height=i;const a=n.getContext("2d");let r=719;function o(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function f(d,g){const x=a.createLinearGradient(0,0,0,i);x.addColorStop(0,d),x.addColorStop(1,g),a.fillStyle=x,a.fillRect(0,0,t,i)}function m(d,g,x,y,c,l=0){a.beginPath(),a.ellipse(d,g,x,y,l,0,Math.PI*2),a.fillStyle=c,a.fill()}function h(d,g,x,y,c,l){a.beginPath(),a.moveTo(d,g),a.quadraticCurveTo(d+x*.55,g+y*.2,d+x,g+y),a.lineWidth=c,a.strokeStyle=l,a.stroke()}function S(d,g,x,y){a.fillStyle=y,a.beginPath(),a.moveTo(0,i);for(let c=0;c<=t;c+=8){const l=.56*Math.sin(c*.009+x)+.27*Math.sin(c*.021-x)+.17*Math.sin(c*.044+x);a.lineTo(c,d+l*g)}a.lineTo(t,i),a.closePath(),a.fill()}if(e==="ridge"){f("#4a749c","#f7ce98"),m(454,142,58,58,"#ffe4ae");for(let d=0;d<52;d++){const g=o()*t,x=58+o()*166;h(g,x,32+o()*124,-2+o()*5,1+o()*8,"rgba(255,238,197,.22)")}S(246,133,1,"#72769a"),S(304,117,-.4,"#416b83"),S(346,116,2.1,"#315d63"),S(407,106,3.7,"#263f49");for(let d=0;d<220;d++){const g=o()*t,x=372+o()*108;h(g,x,1+o()*21,-2,1+o()*3,"rgba(240,174,118,.29)")}}else if(e==="botanical"){f("#e9d4ac","#ab8263");for(let d=0;d<5;d++){const g=135+d*97,x=-(141+o()*174),y=(d-2)*32;h(g,440,y,x,4,"#475d45");for(let c=1;c<9;c++){const l=c/10,M=440+x*(.3*l+.7*l*l),b=g+y*l,T=(.35+Math.sin(l*Math.PI)*.65)*35;m(b-T*.61,M-4,T,7,["#496555","#77916b","#5c7651"][c%3],.57),m(b+T*.61,M-9,T*.93,6,["#728055","#495d4b","#a19b65"][c%3],-.69)}for(let c=0;c<7;c++){const l=c*.9;m(g+y+Math.cos(l)*12,440+x+Math.sin(l)*10,10,3,"#ac5e46",l)}}}else if(e==="abstract"){f("#273f49","#162228"),a.globalCompositeOperation="screen";for(let d=0;d<15;d++){const g=72+d*34,x=230+Math.sin(d*.55)*88;a.strokeStyle=["#b35a46","#d1875d","#587f91","#8c9680"][d%4],a.lineWidth=4+d%3*5,a.beginPath(),a.ellipse(g,x,41+d*2.7,101-d*3,d*.27,Math.PI*.12,Math.PI*1.88),a.stroke()}a.globalCompositeOperation="source-over";for(let d=0;d<13;d++)m(65+d*42,234+Math.cos(d*.42)*88,3+d%3,3+d%3,"#efce9d")}else if(e==="nocturne"){f("#152544","#697c99"),m(428,123,46,46,"#eee2b5");for(let d=0;d<115;d++){const g=o()*t,x=o()*263,y=.4+o()*1.35;m(g,x,y,y,"rgba(236,230,191,.60)")}S(255,61,2,"#394969"),S(310,108,4.9,"#243b55");for(let d=0;d<210;d++){const g=331+o()*149,x=o()*t,y=Math.max(0,1-Math.abs(x-430)/128);h(x,g,3+o()*27,0,1+o()*2.5,y>o()?"rgba(231,218,171,.61)":"rgba(110,169,191,.27)")}}else{f("#9fbfbc","#e5c2a0"),S(215,65,4,"#9daaaa"),S(278,63,.4,"#72989e");for(let d=0;d<210;d++){const g=270+o()*215,x=o()*t,y=["rgba(33,91,104,.56)","rgba(45,123,131,.44)","rgba(233,242,220,.55)","rgba(177,202,178,.53)"];h(x,g,7+o()*82,-3+o()*6,1+o()*8,y[d%4])}}for(let d=0;d<21e3;d++){const g=o()>.46?255:0;a.fillStyle="rgba("+g+","+g+","+g+","+o()*.095+")",a.fillRect(o()*t,o()*i,.6+o()*1.3,.6+o()*1.3)}const E=new ta(n);return E.colorSpace=fi,E}const Ur=new sf,Wt=new ki(54,1,.2,460*ut),aa={value:0},$s=Em(Ur),Ze=new Ve;Ze.scale.setScalar(ut);Ur.add(Ze);const Fe=(e,n={})=>$s.decorate(new uf({color:e,roughness:.86,...n})),et=Fe(14602669),ht=Fe(10260846),tt=Fe(11107910,{metalness:.3}),bm=Fe(3690062),zt=Fe(4619096),Rm=Fe(6536634,{metalness:.4,roughness:.19}),$i=Fe(7491905),Cm=new ea(1,1,1),wm=new yr(1,2);new Ft(1,1,1,10);function xe(e,n,t=0,i=0,a=0,r=Ze){const o=new nn(e,n);return o.position.set(t,i,a),r.add(o),o}function fe(e,n,t,i,a,r,o,f=Ze){const m=xe(Cm,e,n,t,i,f);return m.scale.set(a,r,o),m}function $e(e,n,t,i,a,r,o,f=Ze){const m=xe(wm,e,n,t,i,f);return m.scale.set(a,r,o),m}function Tt(e,n,t,i=Ze){return xe(new mf(new Vs(e),Math.max(12,e.length*3),n,6,!1),t,0,0,0,i)}const $=(e,n,t)=>new Ie(e,n,t);let dr=1662;function Ue(){return dr=Math.imul(dr,1664525)+1013904223>>>0,dr/4294967296}function Kt(e){return Fe(e,{emissive:e,emissiveIntensity:.75})}const _n=Kt(16766091);function xa(e,n){return 1+.073*Math.sin(3*e+n.x)+.048*Math.cos(5*e+n.z)+.027*Math.cos(8*e)}function jt(e,n,t){const i=(n-e.x)/e.rx,a=(t-e.z)/e.rz,r=e.y+.22*Math.sin(i*4.4+a*3)+.17*Math.cos(a*5)-.46*Math.max(0,Math.hypot(i,a)-.74)*4,o=e===Pe[2]&&Math.abs(n)<11.1&&t<-48.9&&t>-69.1,f=e===Pe[6]&&Math.abs(n)<8.1&&t<-109.9&&t>-126.1;return o||f?Math.min(r,e.y-.13):r}function ra(e,n){return Pe.find(t=>{const i=(e-t.x)/t.rx,a=(n-t.z)/t.rz;return Math.hypot(i,a)<=xa(Math.atan2(a,i),t)})}function Pm(e){const t=[],i=[],a=[],r=[],o=[],f=new ze(e.green),m=new ze(e.rock);for(let S=0;S<=12;S++)for(let E=0;E<80;E++){const d=E*2*Math.PI/80,g=S/12*xa(d,e),x=e.x+e.rx*g*Math.cos(d),y=e.z+e.rz*g*Math.sin(d);t.push(x,jt(e,x,y),y);const c=f.clone().multiplyScalar(.88+.13*Math.sin(x*.39+y*.27)+Ue()*.13);if(o.push(c.r,c.g,c.b),S){const l=(E+1)%80;i.push((S-1)*80+E,S*80+l,S*80+E,(S-1)*80+E,(S-1)*80+l,S*80+l)}}const h=[];for(let S=0;S<5;S++)for(let E=0;E<80;E++){const d=E*2*Math.PI/80,g=xa(d,e)*[1,1.025,.86,.52,.065][S]*(S?1+.11*Math.sin(E*1.9+S):1),x=e.x+e.rx*g*Math.cos(d),y=e.z+e.rz*g*Math.sin(d),c=[0,1.85,5.65,9.15,14+e.rx*.31][S];a.push(x+S*S*.11,jt(e,x,y)-c*(.82+.28*Math.sin(d*4+e.x)**2),y);const l=(S===0?f:m).clone().multiplyScalar(.8+Ue()*.3-S*.036);if(h.push(l.r,l.g,l.b),S){const M=(E+1)%80;r.push((S-1)*80+E,S*80+E,S*80+M,(S-1)*80+E,S*80+M,(S-1)*80+M)}}for(const[S,E,d]of[[t,i,o],[a,r,h]]){const g=new bn;g.setAttribute("position",new Ti(S,3)),g.setAttribute("color",new Ti(d,3)),g.setIndex(E),g.computeVertexNormals(),xe(g,Fe(16777215,{vertexColors:!0,side:st,flatShading:S===a}))}for(let S=0;S<13;S++){const E=Ue()*6.28,d=xa(E,e)*.98,g=e.x+Math.cos(E)*e.rx*d,x=e.z+Math.sin(E)*e.rz*d,y=jt(e,g,x);Tt([$(g,y,x),$(g+Math.cos(E)*.55,y-1.1,x+Math.sin(E)*.55),$(g+.3,y-3-Ue()*4,x+.25)],.035+Ue()*.1,S%2?zt:$i)}}Pe.forEach(Pm);const Zs=fm.map(([e,n,t])=>{const i=Pe[e],a=Pe[n],r=a.x-i.x,o=a.z-i.z,f=Math.hypot(r,o),m=r/f,h=o/f,S=M=>1/Math.hypot(m/M.rx,h/M.rz),E=S(i)-2.5,d=f-S(a)+2.5,g=d-E,x=new Ve;Ze.add(x);const y=t==="bridge"||t==="temple"||t==="shortcut",c=Math.ceil(y?Math.max(g/.72,(Math.abs(a.y-i.y)+1.65)/.32):g/(t==="jump"?2.28:2.49)),l=Array.from({length:c+1},(M,b)=>{const T=b/c,U=E+T*g,P=i.x+m*U,D=i.z+h*U,p=jt(i,i.x+m*E,i.z+h*E),v=jt(a,i.x+m*d,i.z+h*d),Y=tn.lerp(p,v,T)+.13+Math.sin(Math.PI*T)*.23,C=y?1.87:t==="jump"?1.55:1.05,G=y?g/c*.502+.015:t==="jump"?1.04:.83,H=fe(t==="secret"?ht:et,P,Y-.24,D,C*2,.48,G*2,x);if(H.rotation.y=Math.atan2(m,h),y&&b%4===0)for(const V of[-1,1])fe(ht,P+h*1.66*V,Y+.31,D-m*1.66*V,.17,.62,.17,x),$e(_n,P+h*1.66*V,Y+.67,D-m*1.66*V,.13,.13,.13,x);return y||($e(ht,P,Y-.45,D,C*.88,.83,G*.84,x),$e(_n,P,Y+.055,D,.12,.065,.12,x)),{x:P,y:Y,z:D,w:C,length:G}});return{kind:t,ux:m,uz:h,tiles:l,group:x}});function $t(e,n,t,i,a,r,o){const f=Fe(e.rock),m=Fe(e.green),h=jt(e,n,t),S=new Ve;S.rotation.y=o,S.position.set(n,h-a*.38,t),Ze.add(S);const E=$e(f,0,a*.26,0,i,a,r,S);E.rotation.z=.17;const d=$e(m,-i*.07,a*.9,0,i*.75,a*.31,r*.79,S);d.rotation.z=.12}$t(Pe[0],7,-4,2.55,3.6,2.93,.28);$t(Pe[0],8.2,-2.3,1.48,2.25,1.46,.42);$t(Pe[1],-19.4,-29,2.3,2.4,1.67,.57);$t(Pe[1],-22,-27.2,1.71,1.64,2.2,.88);$t(Pe[2],-16.6,-63.2,1.6,3.4,2.65,.38);$t(Pe[2],16.5,-62.8,1.9,2.4,2.8,.64);$t(Pe[3],-32,-94.4,2.9,4.05,2.25,.85);$t(Pe[3],-34,-91.8,2.25,2.86,1.74,.47);$t(Pe[4],34,-91,2.39,3.25,2.2,-.36);$t(Pe[4],35.7,-88.6,1.78,2.24,2.6,.88);$t(Pe[5],30.95,-39.65,2.08,2.88,2.11,.62);$t(Pe[6],-12.2,-121,2.58,4.06,2.4,.16);$t(Pe[6],12.95,-120.1,2.65,3.7,2.8,-.32);function Ha(e,n,t){const i=new Vs(n.map(([f,m])=>$(f,0,m))),a=[],r=[];for(let f=0;f<=64;f++){const m=i.getPoint(f/64),h=i.getTangent(f/64);for(const S of[-1,1]){const E=m.x+h.z*t*S,d=m.z-h.x*t*S;a.push(E,jt(e,E,d)+.035,d)}f&&r.push(f*2-2,f*2-1,f*2,f*2-1,f*2+1,f*2)}const o=new bn;o.setAttribute("position",new Ti(a,3)),o.setIndex(r),o.computeVertexNormals(),xe(o,Fe(11974027,{side:st}))}Ha(Pe[0],[[0,10],[0,2],[-1,-3],[-4.6,-9.5]],1.08);Ha(Pe[1],[[-8,-18.5],[-11,-23],[-15,-28],[-13,-32],[-9,-34],[-9,-39]],1.15);Ha(Pe[1],[[-14,-30],[-8,-26],[-3,-29],[0,-31.5]],.56);Ha(Pe[2],[[-6,-46],[-4,-47.5],[0,-48.6]],1.4);function Cn(e,n,t,i,a,r=Ze){const o=new Ve;o.position.set(e,n,t),r.add(o);for(const h of[-1,1])fe(ht,h*i,.2,0,.98,.4,1.03,o),fe(et,h*i,a/2,0,.67,a,.8,o),fe(ht,h*i,a-.04,0,.84,.22,.94,o);const f=new pf;f.absarc(0,a,i+.34,0,Math.PI,!1),f.lineTo(-i+.32,a),f.absarc(0,a,i-.32,Math.PI,0,!0),f.closePath();const m=xe(new hf(f,{depth:.67,bevelThickness:.07,bevelSize:.065,bevelSegments:2,curveSegments:30}),et,0,0,-.335,o);return m.castShadow=!0,$e(_n,0,a+i,.43,.19,.28,.11,o),o}function di(e,n,t,i=1){xe(new Ft(i*.85,i,.25,12),ht,e,n+.125,t),xe(new Ft(i*.69,i*.78,.55,12),et,e,n+.45,t),xe(new Ft(i,i*.82,.18,12),et,e,n+.79,t)}const vt=(e,n,t)=>jt(Pe[e],n,t),Zi=Cn(0,vt(0,0,1),1,2.32,3.04);Zi.rotation.y=.08;for(const e of[-1,1]){const n=e*2.34;Tt(Array.from({length:22},(t,i)=>$(n+.36*Math.sin(i*.82),i*.17,.42+.15*Math.cos(i*.82))),.075,zt,Zi);for(let t=0;t<6;t++)$e(zt,n+.36*Math.sin(t*2.1),.55+t*.52,.49,.25,.13,.12,Zi)}const Ir=new Ve;Zi.add(Ir);for(let e=0;e<5;e++)xe(new Ft(.07,.13,.55+Math.sin(e)*.2,9),tt,(e-2)*.37,4.08,0,Ir);for(let e=0;e<6;e++){const n=e%2?6+Ue()*3:-8+Ue()*2,t=3-Ue()*9;$e(Fe(7701373),n,vt(0,n,t)+.35,t,.7+Ue(),.7+Ue()*1.5,.8+Ue())}const js=new on({color:16759658,transparent:!0,opacity:.8}),Va=new Ve;Ze.add(Va);Tt(Array.from({length:28},(e,n)=>{const t=n/27;return $(-13+4*t+Math.sin(t*8)*1.2,3.95+Math.sin(t*9)*.52,-28-11*t)}),.085,js,Va);for(let e=0;e<21;e++){const n=e/21;$e(_n,-13+4*n+Math.sin(n*8)*1.2,4.18+Math.sin(n*9)*.52,-28-11*n,.07,.09,.07,Va)}di(-13,vt(1,-13,-28),-28,1.37);const ms=xe(new Lr(.65,.12,130,10,2,3),tt,-13,4.84,-28);for(let e=0;e<7;e++){const n=e*6.28/7,t=-13+6*Math.cos(n),i=-29+5.8*Math.sin(n);if(e!==1&&e!==5){const a=$e(et,t,vt(1,t,i)+.6,i,.48,1.15,.4);a.rotation.z=.24*Math.sin(e*3)}}for(let e=0;e<10;e++){const n=-11+e*1.18,t=-26-.57*e;$e(_n,n,vt(1,n,t)+.07,t,.115,.057,.115)}const pt=new Ve;Ze.add(pt);const Qs=Fe(13157541);fe(Qs,0,6.87,-59,22,.34,20,pt);for(let e=-5;e<=5;e++)for(let n=-4;n<=4;n++)(Math.abs(e)>1||Math.abs(n)>2)&&fe((e+n)%4===0?et:Qs,e*1.94,7.051,-59+n*2.07,1.9,.05,2.025,pt);fe(ht,0,7.09,-57,5,.19,8,pt);fe(Rm,0,7.2,-57,4.72,.05,7.72,pt);const Js=new Yt({uniforms:{time:aa,awake:{value:0}},side:st,transparent:!0,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float time;uniform float awake;void main(){
    vec2 q=p-.5;float band=sin(p.y*55.+sin(15.*p.x+time)*1.2-time*1.7);
    float crest=smoothstep(.44,.96,band);
    float reflected=exp(-20.*abs(q.x+.14*sin(p.y*5.)))*smoothstep(.0,.6,p.y);
    vec3 c=mix(vec3(.16,.42,.43),vec3(.78,.91,.75),crest*(.22+reflected*.64));
    gl_FragColor=vec4(c,.57+awake*.29);
  }`});xe(new Rn(4.65,7.62),Js,0,7.23,-57,pt).rotation.x=-Math.PI/2;const Mr=[];for(let e=0;e<5;e++){const n=xe(new Wn(.46+e*.24,.015,5,32),Kt(10739671),0,7.24,-57,pt);n.rotation.x=-Math.PI/2,Mr.push(n)}for(const e of[-9,9]){for(const n of[-51,-56,-61,-66]){const t=Cn(e,7,n,2.45,4.45,pt);t.rotation.y=Math.PI/2,Tt(Array.from({length:23},(i,a)=>$(.5*Math.sin(a*.8)+2.45,a*.21,.55+.16*Math.cos(a*.8))),.076,zt,t)}fe(ht,e,7.28,-58,2.65,.55,18,pt),fe(zt,e,7.58,-58,2.37,.12,17.7,pt);for(let n=0;n<8;n++)$e(zt,e+.5*Math.sin(n*5),7.84,-66+n*2.2,.75,.45+Ue()*.4,.62,pt)}for(const e of[-6,0,6])Cn(e,7,-49.7,2.7,5.05,pt);for(const e of[-7,7]){di(e,7.06,-62);const t=xe(new Lr(.63,.12,90,8,e<0?2:3,5),e<0?et:tt,e,8.55,-62);t.rotation.z=.52}const oa=[];for(let e=0;e<12;e++){const n=-60-e*.54,t=7.15+e*.25;fe(et,0,(7+t)/2,n,4,t-7,.57,pt),oa.push({x:0,z:n,w:2,l:.29,y:t})}fe(et,0,9.7,-68,10,.4,5,pt);oa.push({x:0,z:-68,w:5,l:2.5,y:9.9});for(const e of[-4.9,4.9])fe(ht,e,10.24,-68,.17,.73,5,pt);Cn(0,9.9,-69.9,3.2,2.25,pt);for(const e of[-1,1])for(let n=0;n<3;n++){const t=e*(11.1+n*1.22),i=-58-n*.84,a=6.85-n*.29,r=fe(ht,t,a,i,1.72,.53,11-n*1.8,pt);r.rotation.y=e*.08,fe(zt,t,a+.3,i,1.58,.14,10.85-n*1.8,pt);for(let o=0;o<5;o++){const f=i-3+o*1.4;$e(zt,t+.19*Math.sin(o*2),a+.55,f,.66,.35+Ue()*.29,.57,pt),n===2&&Tt([$(t,a+.39,f),$(t+e*.95,a+.21,f),$(t+e*.99,a-1.2-Ue()*1.9,f+.28)],.058,zt,pt)}}const el=new on({color:10807519,transparent:!0,opacity:.49,depthWrite:!1});for(let e=0;e<7;e++){const n=-60+e*.105;Tt([$(-17,6.36,n),$(-17.7,5.8,n+.08),$(-18.3,3.65,n+.15),$(-18.44,-3.9,n+.26)],.045+e*.008,el,pt)}const Mi=new Ve;Ze.add(Mi);for(let e=0;e<20;e++){const n=e*2.399,t=.58+Ue()*.29,i=-25+Math.cos(n)*14*t,a=-86+Math.sin(n)*12*t,r=vt(3,i,a),o=3.8+Ue()*6,f=xe(new Ft(.2,.61,o,8),$i,i,r+o/2,a,Mi);f.rotation.z=.14*Math.sin(n);for(let m=0;m<3;m++){const h=n+m*2.1;Tt([$(i,r+1.5,a),$(i+Math.cos(h),r+.55,a+Math.sin(h)),$(i+2.5*Math.cos(h),r+.08,a+2.5*Math.sin(h))],.19,$i,Mi),$e(zt,i+Math.cos(h)*1.6,r+o-.7+m*.64,a+Math.sin(h)*1.5,2.15,1.2,2,Mi)}}const Nr=new Ve;Nr.position.set(-25,11.12,-87);Ze.add(Nr);const Sa=[];for(let e=0;e<5;e++){const n=new Ve;if(Nr.add(n),Sa.push(n),e===0&&$e(et,0,1.29,0,.49,.58,1.05,n),e===1&&($e(et,0,1.94,-.67,.26,.65,.3,n),$e(et,0,2.48,-.95,.3,.3,.47,n)),e===2||e===3)for(const t of[-1,1]){const i=e===2?-.53:.64;Tt([$(.26*t,1.3,i),$(.29*t,.66,i+.12),$(.31*t,.06,i)],.1,et,n)}if(e===4)for(const t of[-1,1])Tt([$(.18*t,2.59,-.96),$(.48*t,2.92,-.73),$(.69*t,3.29,-.67)],.06,tt,n),Tt([$(.44*t,2.89,-.74),$(.62*t,3.05,-.39),$(.61*t,3.25,-.37)],.048,tt,n)}const ii=$(-25,vt(3,-25,-82.4),-82.4),tl=xe(new Wn(.57,.045,6,22),_n,ii.x,ii.y+.12,ii.z);tl.rotation.x=-Math.PI/2;const nl=[];for(let e=0;e<37;e++)nl.push($e(_n,-32+Ue()*14,11.3+Ue()*3,-92+Ue()*12,.035,.035,.035));const ym=Cn(25,vt(4,25,-89),-89,2.55,3.45),Lm={time:aa},Dm=new Yt({uniforms:Lm,side:st,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float time;void main(){
    vec3 c=mix(vec3(.057,.14,.28),vec3(.31,.45,.62),p.y);
    float moon=1.-smoothstep(.107,.121,distance(p,vec2(.68,.72)));c=mix(c,vec3(.97,.91,.71),moon);
    if(p.y<.53){float s=sin(96.*p.y+sin(p.x*20.+time*1.4)*1.2-time*2.);float f=smoothstep(.25,.95,s);c=mix(c,vec3(.52,.79,.83),f*(.29+.62*exp(-12.*abs(p.x-.67))));}
    float edge=smoothstep(0.,.11,p.x)*smoothstep(0.,.11,1.-p.x);gl_FragColor=vec4(c*edge+.09,1.);
  }`});xe(new Rn(5.02,3.74),Dm,0,1.87,.09,ym);for(const e of[20,30])di(e,vt(4,e,-88),-88,.72),xe(new na(.52),Kt(10209516),e,13.37,-88);const Fr=new Ve;Ze.add(Fr);for(let e=0;e<6;e++)Tt(Array.from({length:15},(n,t)=>{const i=t/14;return $(21-i*18+Math.sin(i*5+e*.23)*.6,12+2.4*Math.sin(i*3.14)+e*.17,-83+i*18)}),.025,new on({color:13301503,transparent:!0,opacity:.47}),Fr);const Qt=new Ve;Qt.position.set(142,-1,4);Ze.add(Qt);const il=Fe(7172230),Um=Fe(2444408,{metalness:.2,roughness:.32}),Im=new Yt({uniforms:{time:aa},side:st,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float time;void main(){
    float depth=smoothstep(0.,.94,p.y);
    float wobble=sin(p.x*61.+time*.85)+sin(p.x*111.-p.y*6.-time)*.43;
    float marks=sin(p.y*176.+wobble*1.62-time*1.7);
    float mirror=exp(-55.*pow((p.x-.56)+.009*wobble,2.))*(.28+.3*depth);
    vec3 blue=mix(vec3(.14,.32,.49),vec3(.065,.13,.28),depth);
    gl_FragColor=vec4(blue+smoothstep(.78,1.,marks)*(vec3(.09,.19,.24)+mirror),1.);
  }`});fe(il,0,-.18,0,26,.36,25,Qt);fe(Um,0,-.16,-14,26,.17,18,Qt);xe(new Rn(115,64),Im,0,.023,-38.3,Qt).rotation.x=-Math.PI/2;const al=[];for(let e=0;e<19;e++){const n=-7.2-e*.28,t=Tt(Array.from({length:19},(i,a)=>$(-12+a*1.33,.07,n+Math.sin(a*.65+e)*.23)),.026+e%3*.013,Kt(e%3?8564169:13232102),Qt);al.push(t)}$e(Kt(16773075),5,12,-32,3.6,3.6,3.6,Qt);Cn(0,0,8,1.65,2.2,Qt);di(0,0,-5.6,.8);const Nm=xe(new na(.48),Kt(12379135),0,1.42,-5.6,Qt),ya=new Ve;Qt.add(ya);for(let e=0;e<5;e++)Tt(Array.from({length:24},(n,t)=>{const i=t/23,a=i*3.7+e*.54;return $(8+Math.cos(a)*(1.5-i*.85),.15+i*2.1,-2+Math.sin(a)*(1.65-i*.85))}),.019,Kt(10934766),ya);for(let e=0;e<19;e++){const n=(e%2?1:-1)*(9.6+Ue()*2.9),t=-5.3+Ue()*13.8;$e(il,n,-.13,t,.55+Ue()*1.8,.34+Ue()*.79,.55+Ue()*1.53,Qt)}const zn=new Ve;Ze.add(zn);for(const e of[19,29])fe(ht,e,5.72,-39,.5,3.8,8,zn);fe(ht,24,5.75,-43.05,10.5,3.95,.55,zn);const sa=Kt(16759401);for(const e of[20.7,24,27.3])fe(sa,e,6.22,-42.73,1.55,2.08,.1,zn);Cn(24,4,-35,2.1,2.65,zn);const za=document.createElement("canvas");za.width=256;za.height=256;const Ei=za.getContext("2d");Ei.fillStyle="#e5cfab";Ei.fillRect(0,0,256,256);Ei.strokeStyle="#7e6460";for(let e=0;e<19;e++){Ei.beginPath();for(let n=0;n<=60;n++){const t=n/60*6.28;Ei.lineTo(128+Math.cos(t)*(.8*e+44)*Math.sin(t*2+e*.025),128+Math.sin(t)*(e*3+24))}Ei.stroke()}const rl=new ta(za);rl.colorSpace=fi;for(const e of[20.8,24,27.2])fe(tt,e,5.7,-40.85,2.03,1.74,.14,zn),xe(new Rn(1.82,1.53),new on({map:rl}),e,5.7,-40.76,zn);di(24,vt(5,24,-39),-39,.85);const qt=new Ve;Ze.add(qt);for(const e of[-8,8])for(const n of[-111,-117,-122]){const t=Cn(e,17,n,2.4,4.25,qt);t.rotation.y=Math.PI/2}for(const e of[-5.2,0,5.2])Cn(e,17,-123.5,2.42,5,qt);fe(et,0,16.87,-119,16,.36,14,qt);for(let e=0;e<12;e++){const n=-113+e*.53,t=17.11+e*.21;fe(et,0,(16.8+t)/2,n,5.6,t-16.8,.56,qt),oa.push({x:0,z:n,w:2.8,l:.29,y:t})}fe(et,0,19.1,-105.2,13,.54,3.85,qt);oa.push({x:0,z:-105.2,w:6.5,l:1.925,y:19.37});for(let e=-5;e<=5;e++)fe(ht,e*1.08,19.72,-103.3,.14,.72,.16,qt);fe(et,0,20.09,-103.3,12.1,.14,.17,qt);di(0,17,-117,1.58);for(const e of[-1,1]){const n=e*8.2,t=-123.4;xe(new Ft(.72,1.1,8.6,8),et,n,21.3,t,qt),xe(new Ft(.99,1,.36,8),tt,n,25.63,t,qt),xe(new Dr(.95,3.25,8),Fe(7572360),n,27.27,t,qt),$e(_n,n,29,t,.13,.23,.13,qt)}const Bn=new Ve;Bn.position.set(0,20.45,-117);Ze.add(Bn);for(let e=0;e<6;e++)xe(new Wn(.72+e*.37,.035+e*.006,8,64),Kt([16760186,11791011,10275071][e%3]),0,0,0,Bn).rotation.set(e*.55,e*.7,e*.75);const Fm=xe(new yr(.62,1),Kt(16768938),0,0,0,Bn);function Bt(e,n,t,i,a){const r=n.clone().sub(e),o=e.clone().addScaledVector(r,.5),f=fe(i,o.x,o.y,o.z,t,r.length(),t,a);return f.quaternion.setFromUnitVectors($(0,1,0),r.normalize()),f}function ka(e,n,t){const i=[];for(let r=1;r<e.length;r++)for(let o=1;o<e[r].length;o++){const f=e[r-1][o-1],m=e[r][o-1],h=e[r][o],S=e[r-1][o];for(const E of[f,m,h,f,h,S])i.push(E.x,E.y,E.z)}const a=new bn;return a.setAttribute("position",new Ti(i,3)),a.computeVertexNormals(),xe(a,n,0,0,0,t)}const ol=Fe(4945778,{metalness:.28,side:st}),Om=Fe(16767136,{side:st}),Or=Fe(4674929,{side:st}),Xn=Kt(16768160),Tn=new Ve;Zi.add(Tn);for(const e of[-1,1])fe(ht,e*2.33,3.22,0,.94,.2,1.15,Tn),fe(et,e*1.32,5.37,0,.31,1.12,1.4,Tn),fe(ol,e*1.23,5.93,0,.32,.12,1.55,Tn);fe(ht,0,5.08,0,2.9,.33,1.45,Tn);for(const e of[-.83,.83])Bt($(-1.68,5.87,e),$(0,6.99,e),.11,tt,Tn),Bt($(0,6.99,e),$(1.68,5.87,e),.11,tt,Tn);const Bm=[[-1.68,5.87],[0,6.99],[1.68,5.87]].map(([e,n])=>[$(e,n,-.83),$(e,n,.83)]);ka(Bm,ol,Tn);const la=new Ve;la.position.set(0,5.62,.81);Tn.add(la);xe(new Wn(.39,.039,8,32),tt,0,0,0,la);for(let e=0;e<6;e++){const n=e*Math.PI/3;Bt($(0,0,0),$(.35*Math.sin(n),.35*Math.cos(n),0),.032,Xn,la)}const ci=new Ve;ci.position.set(-13,vt(1,-13,-28),-28);Ze.add(ci);const Gm=[Om,Fe(15311483,{side:st}),Fe(16106117,{side:st})],ma=Array.from({length:6},(e,n)=>{const t=(n+.5)*Math.PI/3,i=$(Math.cos(t)*3.85,0,Math.sin(t)*3.85),a=$(i.x,2.85+n%2*.67,i.z);return Bt(i,a,.15,et,ci),xe(new Ft(.23,.3,.19,8),ht,i.x,.07,i.z,ci),a});for(let e=0;e<ma.length;e++){const n=ma[e],t=ma[(e+1)%ma.length],i=Array.from({length:10},(a,r)=>Array.from({length:8},(o,f)=>{const m=r/9,h=f/7,S=n.clone().lerp(t,h).multiplyScalar(m);return S.y+=4.52*(1-m)-.49*Math.sin(m*Math.PI)*Math.sin(h*Math.PI)+Math.sin(h*Math.PI)*m*.16,S}));ka(i,Gm[e%3],ci),Tt(i.map(a=>a[0]),.029,tt,ci)}$e(Xn,0,4.58,0,.12,.18,.12,ci);const Br=new Ve;Br.position.set(0,16.03,-69.9);pt.add(Br);const Wa=new Ve;Br.add(Wa);for(let e=0;e<3;e++)xe(new Wn(1.12+e*.43,.036,7,52),tt,0,0,0,Wa).rotation.set(.55+e*.51,e*.63,e*.58);$e(Xn,0,0,0,.32,.32,.32,Wa);for(const e of[-1,1]){const n=e*4.25;fe(et,n,11.52,-68.9,.52,3.25,.52,pt),Bt($(n,13,-68.9),$(e*1.9,16,-69.9),.11,tt,pt),Bt($(e*1.9,16,-69.9),$(0,17.25,-69.9),.08,tt,pt)}const Jn=new Ve;Jn.position.set(-25,11.04,-87);Mi.add(Jn);for(let e=0;e<7;e++){const n=e*2*Math.PI/7+.11,t=4.28,i=$(Math.cos(n)*t,0,Math.sin(n)*t),a=$(Math.cos(n)*1.6,5.3+e%3*.38,Math.sin(n)*1.6);if(xe(new Ft(.34,.43,.28,7),ht,i.x,.07,i.z,Jn),Tt([i,$(i.x*.93,1.91,i.z*.93),$(i.x*.72,3.96,i.z*.72),a],.22,$i,Jn),Tt([$(i.x*.94,.3,i.z*.94),$(i.x*.89,2,i.z*.89),$(i.x*.69,4,i.z*.69),a],.073,zt,Jn),e%3!==1){const r=n+2*Math.PI/7,o=$(Math.cos(r)*2.18,5.12,Math.sin(r)*2.18);Tt([a,$(Math.cos((n+r)/2)*2.47,5,Math.sin((n+r)/2)*2.47),o],.13,$i,Jn)}e%2===0&&$e(Xn,i.x*.76,3.42,i.z*.76,.1,.19,.1,Jn)}const ei=new Ve;ei.position.set(25,vt(4,25,-89),-89);Ze.add(ei);const Hm=[Fe(12904425,{side:st,metalness:.13}),Fe(9354195,{side:st,metalness:.18})];for(const e of[-1,1]){const n=$(e*3.56,e<0?8.26:6.64,-.72),t=$(e*3.56,0,-.72);Bt(t,n,.19,et,ei),$e(Xn,n.x,n.y,n.z,.12,.19,.12,ei);const i=$(e*.55,4.84,3.25),a=$(e*4.76,2.28,-4.9),r=Array.from({length:12},(o,f)=>Array.from({length:12},(m,h)=>{const S=f/11,E=h/11,d=i.clone().lerp(a,E).lerp(n,S);return d.y+=.98*Math.sin(E*Math.PI)*Math.sin(S*Math.PI),d.x+=e*.74*Math.sin(E*Math.PI)*Math.sin(S*Math.PI),d}));ka(r,Hm[e<0?0:1],ei),Tt(r.map(o=>o[0]),.038,tt,ei),Tt(r.map(o=>o[11]),.038,tt,ei)}const an=new Ve;an.position.set(24,4,-39);zn.add(an);const Ma=[[-5.45,3.61],[-3.05,5],[0,5.55],[3.05,5],[5.45,3.61]];ka(Ma.map(([e,n])=>[$(e,n,-4.43),$(e,n,3.34)]),Or,an);for(const e of[-4.49,3.4])for(let n=1;n<Ma.length;n++){const[t,i]=Ma[n-1],[a,r]=Ma[n];Bt($(t,i,e),$(a,r,e),.15,ht,an)}for(const e of[-3.3,0,3.3])fe(Or,e,4.13,2.95,1.56,.82,.9,an),fe(sa,e,4.15,3.41,.89,.48,.035,an);fe(bm,3.52,4.9,-2.66,2,3.8,2.02,an);fe(sa,3.52,5.84,-1.63,1.01,1.06,.048,an);fe(sa,2.5,5.84,-2.66,.048,1.06,.91,an);xe(new Dr(1.48,2.06,4),Or,3.52,7.82,-2.66,an).rotation.y=Math.PI/4;$e(Xn,3.52,8.9,-2.66,.1,.15,.1,an);const ai=new Ve;ai.position.set(0,17,-118);qt.add(ai);for(let e=0;e<8;e++){const n=e*Math.PI/4+.17,t=Math.cos(n),i=Math.sin(n),a=$(t*5.55,.05,i*5.55),r=$(t*5.55,5.2,i*5.55);Bt(a,r,.3,et,ai),Tt([r,$(t*4.85,7.1,i*4.85),$(t*2.7,8.68,i*2.7),$(0,9.33,0)],.1,tt,ai),$e(Xn,r.x,r.y,r.z,.19,.22,.19,ai)}for(const[e,n]of[[5.55,5.18],[4.72,7.2],[2.66,8.71]])xe(new Wn(e,.064,7,64),tt,0,n,0,ai).rotation.x=Math.PI/2;xe(new na(.37),Xn,0,9.38,0,ai);const La=Fe(3755593,{metalness:.24}),Gn=Fe(7425597),ur=new on({color:13035234,transparent:!0,opacity:.13,depthWrite:!1,side:st}),Er=Fe(2381954,{roughness:.36,metalness:.09}),Da=Fe(14001764,{roughness:.41}),sl=Fe(5142398);function ll(e,n,t,i,a){const r=document.createElement("canvas");r.width=512,r.height=224;const o=r.getContext("2d");o.fillStyle="#203b3c",o.fillRect(0,0,512,224),o.strokeStyle="#bfa576",o.lineWidth=4,o.strokeRect(12,12,488,200),o.textAlign="center",o.fillStyle="#fff0d0",o.font="33px Georgia",o.fillText(e,256,102,455),o.fillStyle="#d3c3a3",o.font="21px system-ui",o.fillText(n,256,155,454);const f=new ta(r);return f.colorSpace=fi,xe(new Rn(t,i),new on({map:f,side:st}),0,0,0,a)}function cl(e,n,t,i,a,r=0){const o=new Ve;o.position.set(e,n,t),o.rotation.y=r,Ze.add(o),fe(La,0,.05,0,.51,.1,.39,o),fe(La,0,.29,0,.09,.49,.09,o);const f=new Ve;f.position.set(0,.54,.035),f.rotation.x=-.62,o.add(f),fe(tt,0,0,0,.88,.39,.05,f),ll(i,a,.83,.35,f).position.z=.026}function gn(e,n,t,i,a,r=0){const o=new Ve;o.position.set(e,n,t),o.rotation.y=r,Ze.add(o);for(const f of[-1,1])fe(ht,f*.8,.07,0,.33,.14,.32,o),fe(Gn,f*.8,.83,0,.11,1.57,.13,o);fe(Gn,0,1.3,.03,1.79,.74,.13,o),ll(i,a,1.72,.68,o).position.z=.099}function Ci(e,n,t,i=0){const a=new Ve;a.position.set(e,n,t),a.rotation.y=i,Ze.add(a);for(const r of[-1,1])fe(ht,r*.62,.17,0,.14,.32,.38,a),fe(ht,r*.63,.48,-.19,.09,.52,.09,a);for(const r of[-.15,0,.15])fe(Gn,0,.35,r,1.62,.065,.13,a);fe(Gn,0,.62,-.22,1.62,.18,.065,a)}function Vm(e,n,t){const i=new Ve;i.position.set(e,n,t),Ze.add(i),fe(La,0,.07,0,1.22,.14,.99,i),fe(Gn,0,.31,0,1.13,.36,.86,i),fe(et,0,.53,0,1.2,.11,.94,i);const a=1.23,r=.58,o=.46;for(const f of[-1,1])for(const m of[-1,1])fe(tt,f*r,.9,m*o,.036,.68,.036,i),fe(tt,0,a,m*o,r*2,.035,.034,i),fe(tt,f*r,a,0,.034,.035,o*2,i);for(const f of[-1,1])fe(ur,f*r,.9,0,.008,.6,o*2,i),fe(ur,0,.9,f*o,r*2,.6,.008,i);return fe(ur,0,a,0,r*2,.013,o*2,i),i}function zm(e,n){const t=document.createElement("canvas");t.width=384,t.height=320;const i=t.getContext("2d");if(e==="painting"){const r=i.createLinearGradient(0,0,0,320);r.addColorStop(0,"#152f49"),r.addColorStop(.54,"#466d80"),r.addColorStop(1,"#232c4d"),i.fillStyle=r,i.fillRect(0,0,384,320);for(let o=0;o<80;o++){const f=72+o*2.8,m=o*83%371;i.strokeStyle=["#e9bc8c","#5e98b1","#a9c3ba","#765978"][o%4],i.globalAlpha=.31+o%6*.085,i.lineWidth=1+o%4*.7,i.beginPath(),i.moveTo(m,f),i.quadraticCurveTo(m+17,f-5,m+34+o%7*8,f+o%5),i.stroke()}}else{i.fillStyle=e==="atlas"?"#d9e5dd":"#dac099",i.fillRect(0,0,384,320),i.strokeStyle=e==="atlas"?"#577b8c":"#755b4a",i.lineWidth=2;for(let r=0;r<15;r++){i.beginPath();for(let o=0;o<44;o++){const f=35+o*7.2,m=o/43,h=42+r*16+(e==="atlas"?Math.sin(m*9+r*.37)*20+Math.cos(m*17-r*.1)*8:Math.floor(m*7)*-9+Math.cos(m*7)*3);o===0?i.moveTo(f,h):i.lineTo(f,h)}i.stroke()}}const a=new ta(t);a.colorSpace=fi,fe(tt,0,.99,0,1.11,.94,.085,n),xe(new Rn(1,.83),new on({map:a}),0,.99,.045,n),Bt($(-.4,.05,-.11),$(-.4,1.3,-.07),.067,Gn,n),Bt($(.4,.05,-.11),$(.4,1.3,-.07),.067,Gn,n),Bt($(0,.04,-.53),$(0,1.12,-.07),.063,Gn,n)}const km=Fe(7686960,{metalness:.12}),Wm=Fe(2505788);function Xm(e,n){const t=e==="botanical"?1.35:1.75,i=e==="botanical"?.03:0;fe(Wm,0,.97,-.27,t+.5,1.89,.18,n);const a=new Ve;a.position.set(0,1.04,-.15),a.rotation.z=i,n.add(a),fe(km,0,0,0,t+.16,1.31,.11,a),fe(tt,0,0,.054,t+.07,1.22,.036,a),xe(new Rn(t,1.14),new on({map:Am(e)}),0,0,.076,a),fe(La,0,.04,-.28,t+.62,.12,.7,n),fe(ht,-.56,.085,.11,.28,.12,.29,n),fe(ht,.56,.085,.11,.28,.12,.29,n)}function qm(e,n,t,i){if(di(n,t,i,.69),e==="seed")for(const a of[-1,1]){const r=(a<0?Da:et).clone();r.side=st;const o=xe(new Ri(.73,26,16,0,Math.PI*.81,.12,2.83),r,n+a*.26,t+1.24,i);o.rotation.set(.22,a*Math.PI*.48,a*.35),o.scale.set(.74,1.16,.68)}else if(e==="hollow"){const a=xe(new Lr(.47,.115,108,11,2,3),sl,n,t+1.35,i);a.rotation.set(.35,.34,.71),a.scale.set(.89,1.24,.74)}else{const a=new Ve;a.position.set(n,t+.91,i),Ze.add(a),Bt($(0,0,0),$(0,1.07,0),.071,tt,a);for(let r=0;r<3;r++){const o=r*Math.PI*2/3,f=$(Math.cos(o)*.64,1+r*.1,Math.sin(o)*.64);Tt([$(0,.68,0),$(f.x*.52,1.2,f.z*.52),f],.046,tt,a);const m=$e(r===0?Er:Da,f.x,f.y-.09,f.z,.16,.18,.16,a);m.rotation.z=.24+r}}}for(const e of Ks){const{island:n,x:t,z:i,title:a,gallery:r,kind:o}=e,f=n===2?7.08:n===6?17.04:vt(n,t,i);if(Tm(o)){const m=new Ve;m.position.set(t,f,i),Ze.add(m),Xm(o,m)}else if(o==="seed"||o==="hollow"||o==="chorus")qm(o,t,f,i);else if(o==="painting"||o==="atlas"||o==="folio"){const m=new Ve;m.position.set(t,f,i),Ze.add(m),zm(o,m)}else if(o!=="existing"){const m=Vm(t,f,i);if(o==="ceramic"){const S=[$(0,0,0),$(.22,0,0),$(.28,.05,0),$(.37,.18,0),$(.38,.33,0),$(.34,.35,0),$(.32,.25,0),$(.24,.11,0),$(0,.08,0)].map(E=>new Nt(E.x,E.y));xe(new lf(S,30),n===2?Er:Da,0,.59,0,m)}else if(o==="compass"){xe(new Ft(.32,.34,.09,28),tt,0,.68,0,m),xe(new Ft(.27,.27,.018,28),et,0,.734,0,m);const h=fe(Er,0,.758,0,.32,.04,.043,m);h.rotation.y=.68,$e(_n,.13,.763,-.105,.043,.025,.039,m)}else if(o==="fossil"){fe(Da,0,.69,0,.77,.09,.55,m).rotation.y=.14,Bt($(-.32,.75,.17),$(.3,.75,-.19),.02,zt,m);for(let h=0;h<7;h++){const S=h/7,E=-.27+.55*S,d=.15-.33*S;Bt($(E,.75,d),$(E-.01,.75,d-.15*(1-S*.67)),.016,zt,m),Bt($(E,.75,d),$(E+.09,.75,d+.11*(1-S*.63)),.016,zt,m)}}else if(o==="rings")for(let h=0;h<3;h++)xe(new Wn(.18+h*.047,.015,7,27),tt,0,.87,0,m).rotation.set(h*.5,h*.65,h*.83)}cl(t+.65,f,i+.61,a,r)}for(const e of ia){const n=e.x+(e.island===3?1.91:1.63),t=e.z+1.14,i=e.island===2?7.08:e.island===6?17.04:vt(e.island,n,t);cl(n,i,t,e.title,Pe[e.island].name,-.15)}gn(-2.65,vt(0,-2.65,4.2),4.2,"Visitor Entrance","Meadow of Art");gn(-16.25,vt(1,-16.25,-24),-24,"Sculpture Garden","Open-air exhibits");gn(-3.15,7.08,-51.7,"West Gallery","Sculpture and ceramics");gn(3.15,7.08,-51.7,"East Gallery","Metalwork and paintings");gn(-4.18,7.08,-64.2,"Forgotten Forest","Expedition crossing",-.28);gn(4.18,7.08,-64.2,"Sea of Clouds","Expedition crossing",.28);gn(-21.2,vt(3,-21.2,-81.7),-81.7,"Forest Studies","Viewing clearing");gn(28.15,vt(4,28.15,-82.6),-82.6,"Cloud Gallery","Living painting and studies");gn(20.75,vt(5,20.75,-36.8),-36.8,"Reading Room","Plans and sketches");gn(4.6,17.04,-116.7,"Final Exhibition","Southern balcony behind you");for(const e of[-1,1])Ci(e*4.65,7.08,-57,e*Math.PI/2),Ci(e*6.2,7.08,-64.3,Math.PI),fe(sl,e*7.32,7.09,-55.4,2.65,.034,2.26);Ci(-8.7,vt(1,-8.7,-30.7),-30.7,Math.PI/2);Ci(29,vt(4,29,-91.9),-91.9,Math.PI);Ci(-4.45,19.37,-104.77,-Math.PI/2);Ci(4.45,19.37,-104.77,Math.PI/2);const Ym=ia.map(e=>{const n=new Ve;return n.position.set(e.x,vt(e.island,e.x,e.z)+1.95,e.z),Ze.add(n),{node:n,gem:xe(new na(.19),Kt(e.color),0,0,0,n)}}),Ua=Fe(16777215,{side:st}),Km=Ua.onBeforeCompile;Ua.onBeforeCompile=(e,n)=>{Km.call(Ua,e,n),e.uniforms.t=aa,e.vertexShader=`uniform float t;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x += position.y * sin(t*1.7 + instanceMatrix[3].x*.65 + instanceMatrix[3].z*.24)*.19;`)};const fl=new Dr(.057,.41,3);fl.translate(0,.2,0);const wi=new Hs(fl,Ua,6600),Pi=new Hs(new yr(.068,0),Fe(16777215),1100),Sn=new cf;let yi=0,ri=0;for(const e of Pe)for(let n=0;n<990;n++){const t=Ue()*6.28,i=Math.sqrt(Ue())*.94,a=e.x+Math.cos(t)*i*e.rx,r=e.z+Math.sin(t)*i*e.rz;if(!ra(a,r)||e===Pe[2]&&Math.abs(a)<11&&r<-49&&r>-69||e===Pe[6]&&Math.abs(a)<9&&r<-104||e===Pe[0]&&Math.abs(a+.23*(6-r))<1.35||e===Pe[1]&&Math.abs(a+13)<1.7)continue;const o=jt(e,a,r);Sn.position.set(a,o,r),Sn.rotation.set(.2*(Ue()-.5),Ue()*6.28,.4*(Ue()-.5)),Sn.scale.setScalar(.4+Ue()*.85),Sn.updateMatrix(),wi.setMatrixAt(yi,Sn.matrix),wi.setColorAt(yi++,new ze(e.green).lerp(new ze(14732157),Ue()*.48)),ri<1100&&Ue()<(e===Pe[1]?.49:.105)&&(Sn.position.y+=.13+Ue()*.13,Sn.scale.set(1.15,.66,1.15),Sn.updateMatrix(),Pi.setMatrixAt(ri,Sn.matrix),Pi.setColorAt(ri++,new ze([16768673,16757155,16773075,12036077][Math.floor(Ue()*4)])))}function dl(e,n){const t=new Hn,i=new Hn,a=new ze,r=new ze;for(let o=n-1;o>0;o--){const f=Math.floor(Ue()*(o+1));e.getMatrixAt(o,t),e.getMatrixAt(f,i),e.getColorAt(o,a),e.getColorAt(f,r),e.setMatrixAt(o,i),e.setMatrixAt(f,t),e.setColorAt(o,r),e.setColorAt(f,a)}}dl(wi,yi);dl(Pi,ri);wi.count=yi;Pi.count=ri;Ze.add(wi,Pi);const Gr=320,Wi=new Float32Array(Gr*3),Ea=new Float32Array(Wi.length);for(let e=0;e<Gr;e++){const n=Pe[e%7],t=n.x+(Ue()-.5)*n.rx*1.8,i=n.z+(Ue()-.5)*n.rz*1.8;Ea.set([t,n.y+.3+Ue()*5,i],e*3)}const Hr=new bn;Hr.setAttribute("position",new Si(Wi,3));const Vr=new ff(Hr,new df({color:16769205,size:.11,transparent:!0,opacity:.78,depthWrite:!1}));Vr.frustumCulled=!1;Ze.add(Vr);for(let e=0;e<23;e++){const n=e*2.399,t=87+Ue()*130,i=Math.cos(n)*t,a=-63+Math.sin(n)*t,r=-22+Ue()*20,o=1.5+Ue()*5,f=4+Ue()*12;$e(Fe(7640734),i,r-f*.27,a,o,f,o*.74),$e(Fe(9809557),i,r+f*.32,a,o*.91,f*.26,o*.71)}const ul=new on({color:16770483,transparent:!0,opacity:.072,depthWrite:!1,blending:gr,side:st});for(let e=0;e<4;e++){const n=xe(new Ft(.14,.86,8,12,1,!0),ul,-31+e*3.6,15.9,-87-e*.67,Mi);n.rotation.z=-.31}function $m(e,n,t,i,a,r,o){if(aa.value=e,el.opacity=.42+Math.sin(e*1.25)*.12,$s.update(e,n,t,i,r,Wt),ul.opacity=t?.039:.06+.032*Math.sin(e*.56),Vr.visible=!t&&!r,wi.count=t?Math.floor(yi*.46):yi,Pi.count=t?Math.floor(ri*.57):ri,!t&&!r){for(let f=0;f<Gr;f++){const m=f*3;Wi[m]=Ea[m]+Math.sin(e*.58+f)*.61,Wi[m+1]=Ea[m+1]+Math.sin(e*.7+f*2)*.33,Wi[m+2]=Ea[m+2]+Math.cos(e*.42+f)*.5}Hr.attributes.position.needsUpdate=!0}la.rotation.z=e*.32,Wa.rotation.y=e*.22,Ir.rotation.z=Math.sin(e*(a.includes(0)?2.4:1.75))*(a.includes(0)?.13:.068),Js.uniforms.awake.value=Number(a.includes(2)),sa.emissiveIntensity=a.includes(5)?1.16+.22*Math.sin(e*1.6):.75,ms.rotation.y=e*.68,ms.material=a.includes(1)?_n:tt,Va.visible=a.includes(1),js.opacity=.68+.21*Math.sin(e*2.4);for(let f=0;f<Mr.length;f++)Mr[f].scale.setScalar(1+.18*Math.sin(e*1.8+f*.72));for(let f=0;f<Sa.length;f++){const m=f*2.39,h=a.includes(3)?0:1-o;Sa[f].position.set(Math.cos(m)*(1.6+f*.13)*h,Math.sin(f+e)*h*.13,Math.sin(m)*2.1*h),Sa[f].rotation.y=m*.6*h}tl.visible=!a.includes(3),nl.forEach((f,m)=>{f.visible=!t||m%3===0,f.scale.setScalar(.026+.028*(.5+.5*Math.sin(e*2+m)))}),Fr.visible=!r,al.forEach((f,m)=>{f.position.z=Math.sin(e*.68+m*.29)*.16}),Qt.visible=r,Nm.rotation.y=e,ya.visible=a.includes(4),ya.rotation.y=Math.sin(e*.72)*.024,Bn.visible=a.includes(3)&&a.includes(4),Bn.rotateY(.006),Bn.rotateZ(.002),Fm.rotation.x=e*.42,Ym.forEach(({node:f,gem:m},h)=>{f.visible=!(h===5&&i!==5&&!a.includes(5))&&!(h===6&&!Bn.visible),m.rotation.y=e*1.6,m.position.y=.25*Math.sin(e*2+h),m.scale.setScalar(a.includes(h)?.62:1)})}const At=e=>document.getElementById(e),ji=At("game"),Zm=At("objective"),pl=At("notice"),jm=At("prompt"),Ia=At("place"),An=At("dialog"),Qm=At("panel"),hl="museum-of-worlds-v1",Na=matchMedia("(pointer: coarse)").matches;function Jm(){try{const e=JSON.parse(localStorage.getItem(hl)||"{}");return{restored:Array.isArray(e.restored)?[...new Set(e.restored.filter(n=>typeof n=="number"&&Number.isInteger(n)&&n>=0&&n<7))]:[],archives:e.archives===!0,quality:typeof e.quality=="boolean"?e.quality:Na}}catch{return{restored:[],archives:!1,quality:Na}}}const ke=Jm();function zr(){try{localStorage.setItem(hl,JSON.stringify(ke))}catch{}}const kn=()=>ke.restored.includes(3)&&ke.restored.includes(4);function ml(e){return e==="temple"?kn():e==="shortcut"?ke.archives:!0}const _l=At("graphics-message");function gl(e){At("graphics-detail").textContent=e,_l.hidden=!1,ji.classList.add("graphics-lost")}function e0(){try{return new cm({antialias:!Na,powerPreference:Na?"default":"high-performance"})}catch(e){throw gl("This game needs WebGL 2. Open the Pages link in a browser with graphics acceleration enabled."),e}}const rn=e0();rn.domElement.addEventListener("webglcontextlost",e=>{e.preventDefault(),gl("The browser paused the 3D renderer. It may recover on its own, or you can reload the game.")});rn.domElement.addEventListener("webglcontextrestored",()=>{_l.hidden=!0,ji.classList.remove("graphics-lost")});rn.outputColorSpace=fi;rn.toneMapping=Pr;rn.toneMappingExposure=1.16;ji.prepend(rn.domElement);function kr(){const e=ji.clientWidth,n=ji.clientHeight;Wt.aspect=e/n,Wt.updateProjectionMatrix(),rn.setPixelRatio(Math.min(devicePixelRatio,ke.quality?.72:1.65)),rn.setSize(e,n,!1),At("quality").innerText=ke.quality?"Quality low":"Quality high",At("quality").setAttribute("aria-pressed",String(ke.quality))}addEventListener("resize",kr);kr();At("quality").onclick=()=>{ke.quality=!ke.quality,zr(),kr()};const wn=new Ve,Et=new Ve;wn.add(Et);Ze.add(wn);Et.scale.setScalar(1/ut);const vl=Fe(2446188),xl=Fe(2436674),Xa=Fe(14258528),Sl=Fe(13193542,{side:st});xe(new Ft(.28,.48,.66,12),vl,0,.95,0,Et);xe(new Ft(.315,.339,.105,12),Xa,0,1.19,0,Et);const t0=xe(new Ri(.269,20,12),Fe(11167565),0,1.535,-.015,Et);t0.scale.set(.91,1,.92);const n0=xe(new Ri(.33,20,10,0,Math.PI*2,0,Math.PI*.59),et,0,1.59,0,Et);n0.scale.set(1,.74,1.04);const Ml=xe(new Ft(.4,.38,.058,20),et,0,1.62,-.05,Et);Ml.scale.z=1.1;Ml.rotation.z=.08;xe(new Ft(.285,.265,.07,16),Xa,0,1.69,0,Et);const i0=xe(new ea(.43,.46,.19,2,2,2),xl,0,1.01,.28,Et);i0.rotation.z=.13;const a0=fe(Xa,.03,1.02,.392,.16,.12,.036,Et);a0.rotation.z=.13;xe(new na(.1),Kt(16766870),.29,.77,.18,Et);xe(new Wn(.244,.068,8,24),Sl,0,1.305,0,Et).rotation.x=Math.PI/2;const In=[];for(const e of[-1,1]){const n=new Ve;n.position.set(e*.16,.69,0),Et.add(n),In.push(n),xe(new zo(.092,.4,4,10),xl,0,-.24,0,n),xe(new Ri(.115,10,9),Xa,0,-.55,-.063,n).scale.set(.91,.78,1.36);const i=new Ve;i.position.set(e*.28,1.14,0),Et.add(i),In.push(i),xe(new zo(.075,.23,4,10),vl,0,-.14,0,i),xe(new Ri(.073,10,8),Fe(11167565),0,-.31,0,i)}const Qi=new bn,Ta=new Float32Array(66),El=[];for(let e=0;e<10;e++)El.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);Qi.setIndex(El);Qi.setAttribute("position",new Si(Ta,3));const r0=xe(Qi,Sl,0,1.31,.18,Et);r0.frustumCulled=!1;const Vi=xe(new _f(.54,24),new on({color:3165254,transparent:!0,opacity:.24,depthWrite:!1}));Vi.rotation.x=-Math.PI/2;const It=new Set;let Zt=0,oi=.19,Li=null,Tr=0,Ar=0,yt=!1,Di=!1,en=!1,Lt=!1,qe=0,Nn=new Ie(0,0,8.3),dn=0,Ln=0,Aa=0,zi=0,br=0,Rr=0,Dn=0,_s=0,ba;const fn=new Nt,mi=new Ie,gs=new Ie,jn=new Ie;Wt.position.set(0,8,8.3*ut+10);wn.position.copy(Nn);wn.position.y=jt(Pe[0],0,8.3);Nn.copy(wn.position);function Ji(e,n=3.1){pl.innerText=e,br=n}function si(e){Ia.innerText=e,Ia.style.opacity="1",Rr=2.3}si(Pe[0].name);function ca(){Zm.innerText=Lt?"Follow the shore to the silver tide.":ke.restored.includes(6)?"Visit the southern balcony, or return to find any works you missed.":kn()?"Both works are restored. Take either upper bridge to the Celestial Temple.":qe===3&&!ke.restored.includes(3)?"Circle the sculpture and stand on the gold viewing stone.":qe===4&&!ke.restored.includes(4)?"Enter the framed painting and restore the work from within.":qe===5?"Find the unfinished sketches. The shortcut leads uphill to the Sanctuary.":qe===0?"Walk through the arch. Jump the first stones and hold Space to glide.":qe===1&&!ke.restored.includes(1)?"Inspect the bronze sculpture in the meadow.":"Restore the works in Forgotten Forest and Sea of Clouds.",At("progress").innerText="TEMPLE KEY  "+(Number(ke.restored.includes(3))+Number(ke.restored.includes(4)))+" / 2"}ca();function Wr(e){Qm.innerHTML=e,It.clear(),Di=!1,An.open||An.showModal()}function Tl(e){const n=ia[e];Wr('<div class="label">'+Pe[n.island].name.toUpperCase()+"</div><h2>"+n.title+"</h2><p>"+n.text+'</p><div class="label">'+(ke.restored.includes(e)?"RECORDED IN JOURNAL":"EXHIBIT STUDY")+"</div>")}function Al(){if(An.open){An.close();return}const e=ia.map((n,t)=>t===5&&!ke.archives?"":ke.restored.includes(t)?'<div class="entry"><strong>'+n.title+"</strong><small>"+Pe[n.island].name+" · "+n.text+"</small></div>":'<div class="entry">'+Pe[n.island].name+"<small>Awaiting discovery</small></div>").join("");Wr('<div class="label">MUSEUM OF WORLDS</div><h2>Field Journal</h2><p>'+ke.restored.length+" of 7 artworks recorded. "+(kn()?"The Temple is open.":"The Temple requires both expedition artworks.")+"</p>"+e)}At("journal").onclick=Al;At("close").onclick=()=>An.close();let Ut,Bi,Un=!1;function Ra(e,n=.22,t=.055,i="sine",a=0){if(!Un||!Ut)return;const r=Ut.currentTime+a,o=Ut.createOscillator(),f=Ut.createGain();o.type=i,o.frequency.value=e,f.gain.setValueAtTime(1e-4,r),f.gain.exponentialRampToValueAtTime(t,r+.029),f.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(f).connect(Ut.destination),o.start(r),o.stop(r+n+.03)}At("sound").onclick=()=>{if(Un=!Un,Un&&!Ut){Ut=new AudioContext;const e=Ut.createBuffer(1,Ut.sampleRate*3,Ut.sampleRate),n=e.getChannelData(0);let t=0;for(let r=0;r<n.length;r++)t=.982*t+.018*(Math.random()*2-1),n[r]=t;const i=Ut.createBufferSource();i.buffer=e,i.loop=!0;const a=Ut.createBiquadFilter();a.type="lowpass",a.frequency.value=380,Bi=Ut.createGain(),Bi.gain.value=0,i.connect(a).connect(Bi).connect(Ut.destination),i.start()}Un&&Ut?.resume(),Ut&&Bi&&Bi.gain.setTargetAtTime(Un?.2:0,Ut.currentTime,.08),At("sound").innerText=Un?"Sound on":"Sound off",At("sound").setAttribute("aria-pressed",String(Un))};function pr(e){if(!ke.restored.includes(e)){const n=kn();ke.restored.push(e),zr();const t=[220,293.66,261.63,196,329.63,246.94,349.23],i=t[e];for(const[a,r]of(e===6?[1,1.5,1.25,2,1.875,1.5,2.5,2]:[1,1.25,1.5,2]).entries())Ra(i*r,e===6?1.26:.66,.043,"sine",a*(e===6?.37:.12));!n&&kn()?Ji("The Temple bridges have awakened.",5):Ji(e===6?"The final installation is awake.":"Recorded in your journal.")}ca(),Tl(e)}function Ca(e,n,t){wn.position.set(e,n,t),fn.set(0,0),dn=0,yt=!1,Di=!1}function xi(e,n=!1){Lt=e,e?(Ca(142,-1,9),Zt=0,oi=.17,si("Shore in Ultramarine")):n?(Ca(20,13.4,-80),Zt=-.91,oi=.19,yt=!0,dn=1.8,zi=4.8,si("The Silver Current"),Ji("Hold Space to ride the current toward the Sanctuary.",4)):(Ca(22.2,jt(Pe[4],22.2,-86.6),-86.6),Zt=0,si("Sea of Clouds")),Wt.position.copy(wn.position).multiplyScalar(ut).add(new Ie(Math.sin(Zt)*8,3,Math.cos(Zt)*8)),ba=void 0,ca()}function bl(){const e=wn.position;if(Lt)return Math.hypot(e.x-142,e.z-12)<2.2?{label:"Leave the painting",act:()=>xi(!1)}:Math.hypot(e.x-142,e.z+1.6)<2.2?{label:ke.restored.includes(4)?"Read the tidal study":"Restore the silver tide",act:()=>pr(4)}:ke.restored.includes(4)&&Math.hypot(e.x-150,e.z-2)<3?{label:"Ride the wind current",act:()=>xi(!1,!0)}:void 0;if(qe===4&&ke.restored.includes(4)&&Math.hypot(e.x-20,e.z+83)<2.9)return{label:"Ride the wind current",act:()=>xi(!1,!0)};const n=Ks.find(i=>i.island===qe&&Math.hypot(e.x-i.x-.26,e.z-i.z-.24)<1.37);if(n&&Math.abs(e.y-Pe[qe].y)<1.8)return{label:"Read plaque for "+n.title,act:()=>Wr('<div class="label">'+n.gallery.toUpperCase()+"</div><h2>"+n.title+"</h2><p>"+n.text+"</p>")};const t=ia[qe];if(qe===3&&!ke.restored.includes(3)){if(Aa>.86&&Math.hypot(e.x-ii.x,e.z-ii.z)<1.35)return{label:"Restore "+t.title,act:()=>pr(3)};if(Math.hypot(e.x-t.x,e.z-t.z)<5.3)return{label:"Inspect "+t.title,act:()=>Tl(3)}}if(!(Math.hypot(e.x-t.x,e.z-t.z)>(qe===2?4.3:2.76)||Math.abs(e.y-Pe[qe].y)>3.8)){if(qe===4)return{label:"Step into the painting",act:()=>xi(!0)};if(!(qe===6&&!kn())&&!(qe===3&&!ke.restored.includes(3)))return{label:(ke.restored.includes(qe)?"Inspect ":qe===0||qe===2?"Study ":"Restore ")+t.title,act:()=>pr(qe)}}}function Rl(){An.open||bl()?.act()}function Cl(){Lt&&xi(!1),Ca(Nn.x,Nn.y,Nn.z),qe=Pe.findIndex(e=>e===ra(Nn.x,Nn.z)),qe<0&&(qe=0),ca(),si(Pe[qe].name),Ji("Returned to your last safe platform.")}At("home").onclick=Cl;At("touch-e").onclick=Rl;const wl=e=>{if(e==="KeyJ"){Al();return}if(!An.open){if(e==="KeyE"){Rl();return}e==="Space"&&!It.has(e)&&(Di=!0),It.add(e)}};addEventListener("keydown",e=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&!An.open&&!(e.target instanceof HTMLButtonElement)&&e.preventDefault(),!e.repeat&&!(e.code==="Space"&&e.target instanceof HTMLButtonElement)&&wl(e.code)});addEventListener("keyup",e=>It.delete(e.code));addEventListener("blur",()=>{It.clear(),Li=null,Di=!1});for(const e of document.querySelectorAll("button[data-key]")){const n=e.dataset.key;e.onpointerdown=t=>{t.preventDefault(),e.setPointerCapture(t.pointerId),wl(n)},e.onlostpointercapture=()=>It.delete(n),e.onpointerup=()=>It.delete(n),e.onpointercancel=()=>It.delete(n)}const Ui=rn.domElement;Ui.onpointerdown=e=>{Li===null&&(Li=e.pointerId,Tr=e.clientX,Ar=e.clientY,Ui.setPointerCapture(e.pointerId))};function Xr(e){e.pointerId===Li&&(Li=null)}Ui.onlostpointercapture=Xr;Ui.onpointerup=Xr;Ui.onpointercancel=Xr;Ui.onpointermove=e=>{e.pointerId===Li&&(Zt-=(e.clientX-Tr)*.006,oi=tn.clamp(oi+(e.clientY-Ar)*.005,-.16,1.12),Tr=e.clientX,Ar=e.clientY)};const Pl=At("markers"),o0=Pe.map(e=>{const n=document.createElement("span");return n.className="marker",n.textContent=e.name,Pl.append(n),n}),ti=document.createElement("span");ti.className="marker";Pl.append(ti);function hr(e,n,t,i){jn.set(n,t,i).multiplyScalar(ut).project(Wt),e.hidden=jn.z>1||jn.z<0||Math.abs(jn.x)>.91||Math.abs(jn.y)>.84,e.hidden||(e.style.left=(jn.x*.5+.5)*100+"%",e.style.top=(.5-jn.y*.5)*100+"%")}function mr(e,n,t){if(Lt)return Math.abs(e-142)<13&&Math.abs(n-4)<12.5?-1:-1/0;const i=ra(e,n);let a=i?jt(i,e,n):-1/0;a>t&&(a=-1/0);for(const{kind:r,ux:o,uz:f,tiles:m}of Zs)if(ml(r))for(const h of m){const S=e-h.x,E=n-h.z;h.y<=t&&Math.abs(S*f-E*o)<=h.w&&Math.abs(S*o+E*f)<=h.length&&(a=Math.max(a,h.y))}Math.abs(e)<11&&n<-49&&n>-69&&t>=7.08&&(a=Math.max(a,7.08));for(const r of oa)r.y<=t&&Math.abs(e-r.x)<=r.w&&Math.abs(n-r.z)<=r.l&&(a=Math.max(a,r.y));return(Math.abs(e)<8&&n<-112&&n>-126||Math.abs(e)<6.5&&n<-103.5&&n>-110.5)&&t>=17.04&&(a=Math.max(a,17.04)),a}function s0(e,n){return Lt||kn()||ra(e,n)!==Pe[6]}function l0(e){Dn+=e,br>0&&(br-=e)<=0&&(pl.innerText=""),Rr>0&&(Rr-=e)<=0&&(Ia.style.opacity="0");const n=wn.position;if(!An.open){const m=n.z,h=Number(It.has("KeyW")||It.has("ArrowUp"))-Number(It.has("KeyS")||It.has("ArrowDown")),S=Number(It.has("KeyD")||It.has("ArrowRight"))-Number(It.has("KeyA")||It.has("ArrowLeft")),E=Math.hypot(h,S)||1,d=(Math.cos(Zt)*S-Math.sin(Zt)*h)/E,g=(-Math.sin(Zt)*S-Math.cos(Zt)*h)/E;en=yt&&It.has("Space")&&dn<.8,Di&&!yt&&(dn=8.15,yt=!0,Ra(160,.12,.018)),Di=!1;const x=en?8.1:4.45,y=1-Math.exp(-e*(yt?6:13));fn.x=tn.lerp(fn.x,d*x,y),fn.y=tn.lerp(fn.y,g*x,y);let c=n.x+fn.x*e,l=n.z+fn.y*e;zi>0&&(zi=Math.max(0,zi-e),en&&(c-=e*2.25,l+=e*1.7)),s0(c,l)&&(n.x=c,n.z=l);const M=mr(n.x,n.z,n.y+(yt?.13:.57));if(!yt&&M>=n.y-.43)n.y=M,dn=0;else{yt=!0;const T=en&&!Lt&&qe===0&&n.z<-8&&n.z>-23&&Math.abs(n.x-n.z*13/29)<2.7;dn=Math.max(en?zi>0?-.64:T?.27:-1.05:-19,dn-e*(en?4.3:17.2));const U=n.y+dn*e;dn<=0&&U<=M&&M>=n.y-.55?(n.y=M,dn=0,yt=!1,en=!1,Ra(112,.15,.026,"triangle")):n.y=U}if((Lt&&n.y<-6||!Lt&&n.y<-11)&&Cl(),!Lt&&!yt){const T=ra(n.x,n.z);if(T){const U=Pe.indexOf(T);U!==qe&&(qe=U,si(T.name),U===5&&!ke.archives&&(ke.archives=!0,zr(),Ji("Lost Archives discovered. The Sanctuary shortcut is open.",4)),ca()),Math.hypot((n.x-T.x)/T.rx,(n.z-T.z)/T.rz)<.79&&Nn.copy(n)}}!Lt&&qe===4&&m>-88.92&&n.z<=-88.92&&Math.abs(n.x-25)<2.23&&n.y<14&&xi(!0);const b=qe===3&&!Lt&&Math.hypot(n.x-ii.x,n.z-ii.z)<1.28&&!yt;if(Aa=tn.lerp(Aa,b?1:0,1-Math.exp(-e*5)),ba=bl(),jm.innerHTML=ba?'<kbd class="keyboard-hint">E</kbd> '+ba.label:"",!Lt&&qe===6&&n.z>-107.5&&ke.restored.includes(6)&&Ia.innerText!=="The Southern Balcony"&&si("The Southern Balcony"),Ln=fn.length(),Ln>.4){const T=Math.atan2(-fn.x,-fn.y);Et.rotation.y+=Math.atan2(Math.sin(T-Et.rotation.y),Math.cos(T-Et.rotation.y))*(1-Math.exp(-e*13))}!yt&&Ln>1&&Dn-_s>.31&&(_s=Dn,Ra(81+Math.random()*32,.12,.028,"triangle"))}Et.position.y=yt?0:Math.abs(Math.sin(Dn*10))*Math.min(Ln/40,.11),Et.rotation.x=tn.lerp(Et.rotation.x,en?-.52:yt?-.12:0,e*8);const t=yt?0:Math.sin(Dn*11)*Math.min(.66,Ln*.12);In[0].rotation.x=yt?.25:t,In[2].rotation.x=yt?-.34:-t,In[1].rotation.x=-t,In[3].rotation.x=t,In[1].rotation.z=en?-1.17:-.13,In[3].rotation.z=en?1.17:.13;for(let m=0;m<=10;m++){const h=m/10,S=.105-.053*h;for(let E=0;E<2;E++){const d=(m*2+E)*3;Ta[d]=.15+h*.33+Math.sin(Dn*5-h*7)*h*.15+(E-.5)*S*2,Ta[d+1]=Math.sin(Dn*6-h*8)*h*(.075+Ln*.008)-h*(.54-Math.min(.48,Ln*.074)),Ta[d+2]=h*(.25+Math.min(1.05,Ln*.1)+(en?.46:0))}}Qi.attributes.position.needsUpdate=!0,Qi.computeVertexNormals();const i=mr(n.x,n.z,n.y+.19);Vi.visible=Number.isFinite(i)&&n.y-i<4,Vi.visible&&(Vi.position.set(n.x,i+.046,n.z),Vi.scale.setScalar((1+(n.y-i)*ut*.23)/ut));const a=!Lt&&qe===6&&n.y>19&&n.z>-107.6,r=tn.lerp(Wt.fov,a?66:54,e*4);Math.abs(Wt.fov-r)>.004&&(Wt.fov=r,Wt.updateProjectionMatrix());const o=Lt?9.4:a?16.5:11.2;gs.set(n.x*ut,n.y*ut+1.74,n.z*ut),mi.set(n.x*ut+Math.sin(Zt)*Math.cos(oi)*o,n.y*ut+1.68+Math.sin(oi+(a?.14:0))*o,n.z*ut+Math.cos(Zt)*Math.cos(oi)*o);const f=mr(mi.x/ut,mi.z/ut,1/0)*ut;f>mi.y-.52&&f<n.y*ut+4&&(mi.y=f+.52),Wt.position.lerp(mi,1-Math.exp(-e*8)),Wt.lookAt(gs),Zs.forEach(m=>{m.group.visible=ml(m.kind)}),$m(Dn,e,ke.quality,qe,ke.restored,Lt,Aa),o0.forEach((m,h)=>{const S=Pe[h],E=Math.hypot(S.x-n.x,S.z-n.z);if(Lt||h===qe||h===5&&!ke.archives||E<15||E>122){m.hidden=!0;return}m.textContent=S.name+(h===6&&!kn()?" · Sealed":""),hr(m,S.x,S.y+(h===6?10:h===2?9:h===3?10:6),S.z)}),Lt?(ti.textContent=ke.restored.includes(4)?"Wind current":"Silver tide",hr(ti,ke.restored.includes(4)?150:142,.6,ke.restored.includes(4)?2:-1.6)):qe===4&&ke.restored.includes(4)?(ti.textContent="Wind current",hr(ti,20,13.5,-83)):ti.hidden=!0,rn.render(Ur,Wt)}let vs=performance.now();rn.setAnimationLoop(e=>{const n=tn.clamp((e-vs)/1e3,.001,.041);vs=e,l0(n)});
