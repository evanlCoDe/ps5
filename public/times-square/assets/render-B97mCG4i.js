import{$ as e,At as t,C as n,Dt as r,E as i,Et as a,G as o,K as s,Kt as c,Lt as l,M as u,Pt as d,R as f,Rt as p,S as m,St as h,W as g,X as _,Xt as v,Z as ee,_t as te,an as y,bt as b,cn as x,et as S,gt as C,in as w,it as T,j as E,jt as D,mt as ne,nn as O,on as k,q as A,rn as re,rt as ie,sn as ae,ut as j,vt as oe,wt as M,x as N,xt as se,zt as P}from"./index-CxsWJM-c.js";import{t as ce}from"./sky-BvQxk99t.js";import{n as le,r as ue}from"./atmosphere-Byj1DcDz.js";import{n as F}from"./planar-DQj9FMut.js";var I=(e,t)=>`
			{
				vec3 csmP = vDirectionalShadowCoord[ ${e} ].xyz / vDirectionalShadowCoord[ ${e} ].w;
				vec2 csmE = abs( csmP.xy * 2.0 - 1.0 );
				float csmW = ( 1.0 - smoothstep( 0.84, 0.97, max( csmE.x, csmE.y ) ) ) * step( csmP.z, 1.0 ) * step( 0.0, csmP.z );
				if ( csmW > 0.0 ) {
					directionalLightShadow = directionalLightShadows[ ${e} ];
					float csmS = getShadow( directionalShadowMap[ ${e} ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ ${e} ] );
					${t}
				}
			}`,L=`
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	// RUNOFF cascades: every directional light is one cascade of the single sun.
	DirectionalLight directionalLight;
	directionalLight = directionalLights[ 0 ];
	getDirectionalLightInfo( directionalLight, directLight );

	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0

	#ifdef USE_CLEARCOAT
	if ( receiveShadow ) {
	#else
	if ( receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0 ) {
	#endif

		DirectionalLightShadow directionalLightShadow;
		float csmLit = 1.0;

		// far cascade: every caster
		${I(`NUM_DIR_LIGHT_SHADOWS - 1`,`csmLit = mix( 1.0, csmS, csmW );`)}

		#if NUM_DIR_LIGHT_SHADOWS > 1
		// mid cascade: every caster, finer
		if ( csmLit > 0.01 ) {
			${I(`NUM_DIR_LIGHT_SHADOWS - 2`,`csmLit = min( csmLit, mix( 1.0, csmS, csmW ) );`)}
		}
		#endif

		#if NUM_DIR_LIGHT_SHADOWS > 2
		// tight cascades: small casters only, crisp, cross-faded from the tightest outward
		if ( csmLit > 0.01 ) {

			float csmDark = 0.0;
			float csmRemain = 1.0;

			#pragma unroll_loop_start
			for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

				#if UNROLLED_LOOP_INDEX < ( NUM_DIR_LIGHT_SHADOWS - 2 )
				if ( csmRemain > 0.002 ) {
					${I(`i`,`csmDark += csmRemain * csmW * ( 1.0 - csmS ); csmRemain *= 1.0 - csmW;`)}
				}
				#endif

			}
			#pragma unroll_loop_end

			csmLit = min( csmLit, 1.0 - csmDark );

		}
		#endif

		directLight.color *= csmLit;

	}

	#endif

	RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

`;function R(){let e=m.lights_fragment_begin;if(e.includes(`RUNOFF cascades`))return!0;let t=e.indexOf(`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`),n=e.indexOf(`#if ( NUM_RECT_AREA_LIGHTS > 0 )`);return t<0||n<0||n<t?!1:(m.lights_fragment_begin=e.slice(0,t)+L+e.slice(n),!0)}function z(e,t=25){e.traverse(e=>{if(!e.isMesh||!e.castShadow||e.userData.runoffCaster)return;let n=1/0;e.isInstancedMesh?(e.boundingSphere||e.computeBoundingSphere(),e.boundingSphere&&(n=e.boundingSphere.radius)):e.geometry&&(e.geometry.boundingSphere||e.geometry.computeBoundingSphere(),e.geometry.boundingSphere&&(n=e.geometry.boundingSphere.radius)),n*=e.matrixWorld.getMaxScaleOnAxis(),n<t?(e.layers.enable(30),e.userData.runoffCaster=1):e.userData.runoffCaster=2})}var de={1:[70],2:[30,190],3:[11,60,230],4:[9,27,80,250]},B=[1,2,4,8],V=[0,1,2,4],H=620,U=1400;function W(e,t){let n=Math.min(t.shadow.mapSize.x,e.capabilities.maxTextureSize),r=new o(n,n,w);r.name=t.name+`.shadowMap`,r.compareFunction=e.capabilities.reversedDepthBuffer?518:515,r.minFilter=r.magFilter=j,t.shadow.map=new x(n,n,{format:d,depthTexture:r})}function fe(t,n,r,{count:i,mapSize:a,color:o,intensity:c}){let l=de[i]||de[3],u=l.length,d=new e;d.name=`sun_cascades`;let f=[],p=new k().crossVectors(new k(0,1,0),r).normalize(),m=new k().crossVectors(r,p).normalize();for(let e=0;e<u;e++){let n=l[e],r=new s(o,c);r.name=`sun_cascade_`+e,r.castShadow=!0;let i=a;r.shadow.mapSize.set(i,i),W(t.renderer,r);let p=e===u-1,m=e<u-2,h=p?H:Math.min(H,45+n*3),g=p?U:h+40+n*3,_=r.shadow.camera;_.left=-n,_.right=n,_.top=n,_.bottom=-n,_.near=1,_.far=g,_.updateProjectionMatrix(),m&&_.layers.set(30);let v=2*n/i;r.shadow.normalBias=Math.max(.012,v*2.2),r.shadow.bias=-Math.max(.03,v*2.5)/g,r.shadow.radius=Math.min(3.2,Math.max(1.1,.02/v)),r.shadow.autoUpdate=!1,r.shadow.needsUpdate=!0,r.userData.r=n,r.userData.texel=v,r.userData.done=0,r.userData.dist=h,r.userData.slot=u===1?0:p?3:e===u-2?u===2?0:2:Math.min(e,1),d.add(r,r.target),f.push(r)}n.add(d);let h=new k,g=new k,_=t.params.shadowevery===`1`;function v(e,t){(t<4||t%30==0)&&z(n),e.getWorldDirection(h),h.y=0,h.lengthSq()>1e-6?h.normalize():h.set(0,0,-1);for(let n=0;n<f.length;n++){let i=f[n],a=i.userData.slot;if(i.userData.done>=2&&!_&&t%B[a]!==V[a])continue;i.userData.done++;let o=i.userData.r,s=i.userData.texel;g.copy(e.position).addScaledVector(h,o*.62),g.y=Math.min(g.y,30)*.5;let c=g.dot(p),l=g.dot(m);g.addScaledVector(p,Math.round(c/s)*s-c).addScaledVector(m,Math.round(l/s)*s-l),i.target.position.copy(g),i.position.copy(g).addScaledVector(r,i.userData.dist),i.target.updateMatrixWorld(),i.updateMatrixWorld(),i.shadow.needsUpdate=!0}}function ee(e,t){for(let n of f)n.color.set(e),n.intensity=t}function te(){p.crossVectors(new k(0,1,0),r).normalize(),m.crossVectors(r,p).normalize();for(let e of f)e.userData.done=0}let y=Math.max(0,u-2),b=new k;function x(e,t){if(!y)return!1;let n=f[y-1],r=n.userData.r-t;return r<=0?!1:(b.subVectors(e,n.target.position),Math.abs(b.dot(p))<r&&Math.abs(b.dot(m))<r)}return{group:d,lights:f,sun:f[0],update:v,setLight:ee,setDir:te,radii:l,tightN:y,inTight:x}}var G=768,pe={x:0,y:0};function me(e=!1,t=!0,r=.045,i=!1){let a=m,o=`float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );`;if(a.lights_pars_begin.includes(o)&&(a.lights_pars_begin=a.lights_pars_begin.replace(o,`float distanceFalloff = 1.0 / ( pow( lightDistance, decayExponent ) + 0.42 );`)),t){a.lights_pars_begin=a.lights_pars_begin.replace(`1.0 / ( pow( lightDistance, decayExponent ) + 0.42 )`,`1.0 / ( lightDistance * lightDistance + 0.42 )`);for(let e of[`pointLight`,`spotLight`]){let t=`vec3 lVector = ${e}.position - geometryPosition;`;a.lights_pars_begin.includes(`RUNOFF reach `+e)||(a.lights_pars_begin=a.lights_pars_begin.replace(t,t+`
		// RUNOFF reach ${e}
		if ( ${e}.distance > 0.0 && dot( lVector, lVector ) >= ${e}.distance * ${e}.distance ) { light.color = vec3( 0.0 ); light.direction = vec3( 0.0, 0.0, 1.0 ); light.visible = false; return; }`))}r>0&&!a.lights_pars_begin.includes(`rfM`)&&(a.lights_pars_begin=a.lights_pars_begin.split(`light.visible = ( light.color != vec3( 0.0 ) );`).join(`float rfM = max( light.color.r, max( light.color.g, light.color.b ) ); light.color *= smoothstep( ${r.toFixed(4)}, ${(2*r).toFixed(4)}, rfM ); light.visible = rfM > ${r.toFixed(4)};`));let e=a.shadowmap_pars_fragment,t=e.indexOf(`float getShadow( sampler2DShadow shadowMap`),n=e.indexOf(`return mix( 1.0, shadow, shadowIntensity );`,t);if(t>=0&&n>t&&!e.includes(`rfDiskReady`)){let r=e.slice(t,n);for(let e=0;e<5;e++)r=r.replace(`vogelDiskSample( ${e}, 5, phi )`,`rfDisk[ ${e} ]`);r=r.replace(`float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;`,`if ( ! rfDiskReady ) {
					float phi = ${i?`interleavedGradientNoise( gl_FragCoord.xy ) * PI2`:`0.7`};
					rfDisk[ 0 ] = vogelDiskSample( 0, 5, phi ); rfDisk[ 1 ] = vogelDiskSample( 1, 5, phi ); rfDisk[ 2 ] = vogelDiskSample( 2, 5, phi ); rfDisk[ 3 ] = vogelDiskSample( 3, 5, phi ); rfDisk[ 4 ] = vogelDiskSample( 4, 5, phi );
					rfDiskReady = true;
				}`),r.includes(`rfDisk[ 4 ]`)&&(a.shadowmap_pars_fragment=e.slice(0,t)+`vec2 rfDisk[ 5 ]; bool rfDiskReady = false;
		`+r+e.slice(n))}}let s=a.lights_fragment_begin,c=s.indexOf(`#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )`),l=s.indexOf(`#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )`),u=`RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );`;if(c>=0&&l>c&&!s.includes(`RUNOFF light cull`)){let r=`// RUNOFF light cull
		#ifndef USE_CLEARCOAT
		if ( directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0 ) {
		#else
		if ( directLight.visible ) {
		#endif
			${u}
		}`;if(!e){a.lights_pars_begin=`uniform vec2 runoffMirrorLimits;
`+a.lights_pars_begin;for(let e of Object.values(n))e.uniforms?.pointLights&&(e.uniforms.runoffMirrorLimits={value:pe})}let i=`
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	for ( int rfL = 0; rfL < NUM_POINT_LIGHTS; rfL ++ ) {

		if ( runoffMirrorLimits.x > 0.0 && float(rfL + 1) >= runoffMirrorLimits.x ) break;
		pointLight = pointLights[ rfL ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		${r}

	}

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0

	// the spots that carry a shadow map come first in the array
	SpotLightShadow spotLightShadow;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {

		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		spotLightShadow = spotLightShadows[ i ];
		${t?`// (only where this spot reaches the pixel and faces it: stock code read the shadow map everywhere)
		#ifndef USE_CLEARCOAT
		if ( directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0 )
		#else
		if ( directLight.visible && receiveShadow )
		#endif
			directLight.color *= getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] );`:`directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;`}
		${r}

	}
	#pragma unroll_loop_end
	#define RF_SPOT_FIRST NUM_SPOT_LIGHT_SHADOWS

	#else

	#define RF_SPOT_FIRST 0

	#endif

	for ( int rfL = RF_SPOT_FIRST; rfL < NUM_SPOT_LIGHTS; rfL ++ ) {

		if ( runoffMirrorLimits.y > 0.0 && float(rfL + 1) >= runoffMirrorLimits.y ) break;
		spotLight = spotLights[ rfL ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		${r}

	}
	#undef RF_SPOT_FIRST

#endif

`;a.lights_fragment_begin=s.slice(0,c)+(e?s.slice(c,l).split(u).join(r):i)+s.slice(l)}}function he(t,n,{points:i=24,spots:a=8,fog:o,shadowSpots:s=0,shadowSize:l=1024,casterLayer:u=30}){let d=[],m=[],h=[],g=new e;g.name=`light_pool`;for(let e=0;e<i;e++){let e=new r(0xffffff,0,30,2);e.position.set(0,-500,0),g.add(e),m.push(e)}for(let e=0;e<a;e++){let n=new c(0xffffff,0,60,.5,.5,2);n.position.set(0,-500,0),n.target.position.set(0,-501,0),e<s&&(n.castShadow=!0,n.shadow.mapSize.set(l,l),W(t.renderer,n),n.shadow.camera.near=.8,n.shadow.camera.layers.set(u),n.shadow.bias=-4e-4,n.shadow.normalBias=.04,n.shadow.radius=2.2,n.shadow.autoUpdate=!1,n.shadow.needsUpdate=!0),g.add(n,n.target),h.push(n)}n.add(g);let _={},v={cat:`boot`},ee=t.params.headtrim!==`0`,b=t.params.poolfwd===`1`,x=e=>_[e.cat]??1;function S(e={}){let t={cat:e.cat||v.cat,_i:0,type:e.type===`spot`?`spot`:`point`,pos:new k(...e.pos||[0,3,0]),dir:new k(...e.dir||[0,-1,0]).normalize(),color:new f(e.color??0xffd2a0),intensity:e.intensity??40,distance:e.distance??30,angle:e.angle??.6,penumbra:e.penumbra??.6,on:e.on??!0,halo:!!e.halo||!!e.haloOnly,haloSize:e.haloSize??1.2,haloOnly:!!e.haloOnly,haloCore:e.haloCore??1,weight:0,_s:0,set(e){for(let n in e)n===`pos`?t.pos.set(e.pos[0],e.pos[1],e.pos[2]):n===`dir`?t.dir.set(e.dir[0],e.dir[1],e.dir[2]).normalize():n===`color`?t.color.set(e.color):t[n]=e[n];return t},remove(){let e=d.indexOf(t);e>=0&&d.splice(e,1)}};return d.push(t),t}let C=[],w=[],D=[],ne=new k,O=new k,re=(e,t)=>e._s-t._s;function ae(e,t){O.subVectors(e.pos,t);let n=O.length(),r=O.dot(ne),i=Math.max(0,n-e.distance)+n*.3;return b&&r<-e.distance&&(i+=200+(-r-e.distance)*4),i-=Math.min(6,Math.sqrt(e.intensity)*.12)}function j(e,t){if(e.sort(re),e.length<=t){for(let t=0;t<e.length;t++)e[t].weight=1;return}let n=e[t]._s,r=Math.max(5,Math.abs(n)*.18);for(let i=0;i<e.length;i++)e[i].weight=i<t?Math.min(1,Math.max(0,(n-e[i]._s)/r)):0}function oe(e){let n=e.position;e.getWorldDirection(ne),C.length=0,w.length=0;let r=0;for(let e=0;e<d.length;e++){let t=d[e];t._i=t.intensity*x(t),!t.on||!(t._i>0)||t.haloOnly?t.weight=0:(t._s=ae(t,n),t._s>260?(t.weight=0,r++,D.push(t)):(t.type===`spot`?w:C).push(t))}let i=C.length<=m.length,a=w.length<=h.length;if(r&&(i||a))for(let e of D)e.type===`spot`?a&&w.push(e):i&&C.push(e);D.length=0,j(C,m.length),j(w,h.length);for(let e=0;e<m.length;e++){let t=m[e],n=C[e];!n||n.weight<=0?t.intensity=0:(t.position.copy(n.pos),t.color.copy(n.color),t.intensity=n._i*n.weight,t.distance=n.distance)}for(let e=0;e<h.length;e++){let n=h[e],r=w[e];if(!r||r.weight<=0)n.intensity=0;else if(n.position.copy(r.pos),n.target.position.copy(r.pos).add(r.dir),n.color.copy(r.color),n.intensity=r._i*r.weight,n.distance=r.distance,n.angle=r.angle,n.penumbra=r.penumbra,ee&&r.intensity>=1e3&&r.cat===`vehicle`&&(n.angle=r.angle*.82,n.distance=r.distance*.85),e<s){let i=1;if(w.length>s){let e=w[s]._s;i=Math.min(1,Math.max(0,(e-r._s)/Math.max(3,Math.abs(e)*.2)))}n.shadow.intensity=i;let a=t.time?t.time.frame|0:0,o=n.userData.h!==r;n.userData.h=r,n.shadow.needsUpdate=i>0&&(o||a<8||!(a+e&1))}}me(n),M.copy(n)}let M=new k,N=(t.params.mirrorlights||`6,4`).split(`,`).map(Number),se=t.params.mirrorlights===`all`;function ce(e){if(!se){pe.x=e?Math.max(0,(N[1]??4)|0)+1:0,pe.y=e?Math.max(0,N[0]|0)+1:0;for(let t=N[0]|0;t<h.length;t++){let n=h[t];e?(n.userData.keep=n.intensity,n.intensity=0):n.intensity=n.userData.keep}for(let t=(N[1]??4)|0;t<m.length;t++){let n=m[t];e?(n.userData.keep=n.intensity,n.intensity=0):n.intensity=n.userData.keep}}}function ue(){let e=e=>[Math.round(e.intensity),e.distance,+e.weight.toFixed(2),+e.pos.distanceTo(M).toFixed(1),+e.pos.y.toFixed(1),e.color.getHexString()];return{points:C.length,spots:w.length,nearPoints:C.slice(0,10).map(e),nearSpots:w.slice(0,6).map(e)}}let F=new T;F.setAttribute(`position`,new E(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),F.setIndex([0,1,2,0,2,3]);let I=new ie(new Float32Array(G*3),3);I.setUsage(A);let L=new ie(new Float32Array(G*3),3);L.setUsage(A);let R=new ie(new Float32Array(G*4),4);R.setUsage(A);let z=new ie(new Float32Array(G),1);z.setUsage(A),F.setAttribute(`iPos`,I),F.setAttribute(`iCol`,L),F.setAttribute(`iDir`,R),F.setAttribute(`iSize`,z),F.instanceCount=0;let de={tDepth:{value:null},uNearFar:{value:new y(.1,2500)},uFogColor:{value:new f(7234680)},uFogDensity:{value:.004},uGain:{value:1}},B=new P({uniforms:de,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,fog:!1,toneMapped:!1,vertexShader:`
      uniform sampler2D tDepth; uniform vec2 uNearFar; uniform vec3 uFogColor; uniform float uFogDensity; uniform float uGain;
      attribute vec3 iPos; attribute vec3 iCol; attribute vec4 iDir; attribute float iSize;
      varying vec2 vUv; varying vec3 vCol; varying float vFog; varying float vCore;
      ${le(o)}
      float linZ( float d ) { float z = d * 2.0 - 1.0; return 2.0 * uNearFar.x * uNearFar.y / ( uNearFar.y + uNearFar.x - z * ( uNearFar.y - uNearFar.x ) ); }
      float visAt( vec2 uv, float z ) {
        // a lamp just outside the frame is tested at the nearest pixel inside it, so a lamp hidden
        // behind a building does not glow in from the edge of the screen
        return step( z, linZ( texture2D( tDepth, clamp( uv, 0.002, 0.998 ) ).x ) );
      }
      void main() {
        vec4 mv = viewMatrix * vec4( iPos, 1.0 );
        float dist = length( mv.xyz );
        float aSz = abs( iSize ); vCore = iSize < 0.0 ? 0.0 : 1.0;
        // (grows only slowly with distance: two headlights 1.4 m apart must still read as two at 60 m)
        float size = aSz * ( 1.0 + dist * 0.012 );
        vUv = position.xy;
        vec4 c = projectionMatrix * mv;
        float vis = 0.0;
        if ( c.w > 0.05 ) {
          vec2 uv = c.xy / c.w * 0.5 + 0.5;
          // the lamp's own lens sits around this point, so test a little nearer the camera
          float z = - mv.z - ( 0.3 + 0.012 * dist + aSz * 0.12 );
          vec2 px = 2.5 / vec2( textureSize( tDepth, 0 ) );
          vis = ( visAt( uv, z ) * 2.0 + visAt( uv + vec2( px.x, 0.0 ), z ) + visAt( uv - vec2( px.x, 0.0 ), z ) + visAt( uv + vec2( 0.0, px.y ), z ) + visAt( uv - vec2( 0.0, px.y ), z ) ) / 6.0;
        }
        vec3 toCam = normalize( cameraPosition - iPos );
        // a spot glares at you when you stand in (or near) its beam; iDir.w is the cone half-angle, 0 for a point
        float facing = 1.0;
        if ( iDir.w > 0.0 ) {
          float dc = dot( iDir.xyz, toCam );
          facing = 0.04 + 0.96 * smoothstep( cos( min( iDir.w * 1.25 + 0.25, 3.1 ) ), cos( iDir.w * 0.6 ), dc );
        }
        vec4 fg = runoffFog( iPos - cameraPosition, cameraPosition.y, uFogColor, uFogDensity );
        vFog = fg.a;
        vCol = iCol * vis * facing * uGain * ( 1.0 - 0.75 * fg.a );
        mv.xy += position.xy * size;
        gl_Position = projectionMatrix * mv;
        if ( vis <= 0.0 || c.w <= 0.05 ) gl_Position = vec4( 2.0, 2.0, 2.0, 1.0 );
      }`,fragmentShader:`
      varying vec2 vUv; varying vec3 vCol; varying float vFog; varying float vCore;
      void main() {
        float r2 = dot( vUv, vUv );
        float r = sqrt( r2 );
        // a small hot core, a tight halo, and only a faint veil beyond it
        float core = exp( - r2 * 420.0 ) * 1.5 * vCore;
        float mid = exp( - r2 * 60.0 ) * 0.16;
        float wide = pow( max( 1.0 - r, 0.0 ), 4.0 ) * ( 0.012 + 0.05 * vFog );
        // the very brightest sources (headlights, light bars, a lamp glaring straight at the lens) throw a
        // six-point star, as a stopped-down lens does; dim sources get none
        float star = 0.0;
        float sk = vCore * smoothstep( 3.5, 14.0, max( vCol.r, max( vCol.g, vCol.b ) ) );
        if ( sk > 0.0 ) {
          vec2 p0 = vec2( 0.9659 * vUv.x - 0.2588 * vUv.y, 0.2588 * vUv.x + 0.9659 * vUv.y );
          vec2 p1 = vec2( 0.5 * p0.x - 0.866 * p0.y, 0.866 * p0.x + 0.5 * p0.y );
          vec2 p2 = vec2( 0.5 * p0.x + 0.866 * p0.y, - 0.866 * p0.x + 0.5 * p0.y );
          float fall = exp( - r * 4.5 ) * ( 1.0 - smoothstep( 0.7, 1.0, r ) );
          star = ( exp( - abs( p0.y ) * 220.0 ) + exp( - abs( p1.y ) * 220.0 ) + exp( - abs( p2.y ) * 220.0 ) ) * fall * 0.22 * sk;
        }
        gl_FragColor = vec4( vCol * ( core + mid + wide + star ), 1.0 );
      }`}),V=new te(F,B);V.frustumCulled=!1,V.name=`light_halos`;let H=new p;H.add(V),H.matrixWorldAutoUpdate=!1;let U=[],fe=(e,t)=>e._hd-t._hd;function me(e){let t=0,n=I.array,r=L.array,i=R.array,a=z.array;U.length=0;for(let e=0;e<d.length;e++){let t=d[e];t.halo&&t.on&&t.intensity*x(t)>0&&U.push(t)}if(U.length>G){for(let t of U)t._hd=((t.pos.x-e.x)**2+(t.pos.y-e.y)**2+(t.pos.z-e.z)**2)*(t._hs?.64:1);U.sort(fe);for(let e=0;e<U.length;e++)U[e]._hs=e<G}for(let e=0;e<U.length&&t<G;e++){let o=U[e],s=.13*(o.intensity*x(o))**.62;n[t*3]=o.pos.x,n[t*3+1]=o.pos.y,n[t*3+2]=o.pos.z,r[t*3]=o.color.r*s,r[t*3+1]=o.color.g*s,r[t*3+2]=o.color.b*s,i[t*4]=o.dir.x,i[t*4+1]=o.dir.y,i[t*4+2]=o.dir.z,i[t*4+3]=o.type===`spot`?o.angle:0,a[t]=o.haloCore>.5?o.haloSize:-o.haloSize,t++}F.instanceCount=t,t&&(I.needsUpdate=!0,L.needsUpdate=!0,R.needsUpdate=!0,z.needsUpdate=!0)}return{addLight:S,lights:d,update:oe,pointPool:m,spotPool:h,debug:ue,gains:_,state:v,mirrorMode:ce,halo:{scene:H,mesh:V,uniforms:de,count:()=>F.instanceCount}}}var ge=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},K=new h(-1,1,1,-1,0,1),_e=new class extends u{constructor(){super(),this.setAttribute(`position`,new _([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new _([0,2,0,0,2,0],2))}},ve=class{constructor(e){this._mesh=new te(_e,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,K)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},q={name:`SMAAEdgesShader`,defines:{SMAA_THRESHOLD:`0.1`},uniforms:{tDiffuse:{value:null},resolution:{value:new y(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},J={name:`SMAAWeightsShader`,defines:{SMAA_MAX_SEARCH_STEPS:`8`,SMAA_AREATEX_MAX_DISTANCE:`16`,SMAA_AREATEX_PIXEL_SIZE:`( 1.0 / vec2( 160.0, 560.0 ) )`,SMAA_AREATEX_SUBTEX_SIZE:`( 1.0 / 7.0 )`},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new y(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},ye={name:`SMAABlendShader`,uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new y(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`},be=class extends ge{constructor(){super(),this._edgesRT=new x(1,1,{depthBuffer:!1,type:S}),this._edgesRT.texture.name=`SMAAPass.edges`,this._weightsRT=new x(1,1,{depthBuffer:!1,type:S}),this._weightsRT.texture.name=`SMAAPass.weights`;let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new v,this._areaTexture.name=`SMAAPass.area`,this._areaTexture.image=t,this._areaTexture.minFilter=j,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new v,this._searchTexture.name=`SMAAPass.search`,this._searchTexture.image=n,this._searchTexture.magFilter=se,this._searchTexture.minFilter=se,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=O.clone(q.uniforms),this._materialEdges=new P({defines:Object.assign({},q.defines),uniforms:this._uniformsEdges,vertexShader:q.vertexShader,fragmentShader:q.fragmentShader}),this._uniformsWeights=O.clone(J.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new P({defines:Object.assign({},J.defines),uniforms:this._uniformsWeights,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader}),this._uniformsBlend=O.clone(ye.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new P({uniforms:this._uniformsBlend,vertexShader:ye.vertexShader,fragmentShader:ye.fragmentShader}),this._fsQuad=new ve(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return`data:image/png;base64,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`}_getSearchTexture(){return`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII=`}},xe=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,Y=`
precision highp float;
varying vec2 vUv;
float ign( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
float luma( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
`,Se=`
uniform sampler2D tDepth; uniform vec2 uNearFar; uniform vec2 uInvProj; uniform vec2 uProjOff;
float linZ( float d ) { float z = d * 2.0 - 1.0; return 2.0 * uNearFar.x * uNearFar.y / ( uNearFar.y + uNearFar.x - z * ( uNearFar.y - uNearFar.x ) ); }
vec3 viewPos( vec2 uv ) { float L = linZ( texture2D( tDepth, uv ).x ); return vec3( ( uv * 2.0 - 1.0 + uProjOff ) * uInvProj * L, - L ); }
`;function X(e,t,n={}){return new P({vertexShader:xe,fragmentShader:Y+e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,...n})}function Z(e=S,n=j,r=t){let i=new x(4,4,{type:e,format:r,minFilter:n,magFilter:n,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});return i.texture.colorSpace=``,i}function Ce(e,t,{fog:n,sunDir:r,halo:i}){let a=e.quality,o=e.params,s=new u;s.setAttribute(`position`,new E(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),s.setAttribute(`uv`,new E(new Float32Array([0,0,2,0,0,2]),2));let c=new te(s,null);c.frustumCulled=!1;let l=new h(-1,1,1,-1,0,1);function d(e,n){c.material=e,t.setRenderTarget(n),t.render(c,l)}let p={tDepth:{value:null},uNearFar:{value:new y(.1,2500)},uInvProj:{value:new y(1,1)},uProjOff:{value:new y(0,0)}},m=Z(S,j,D),g=Z(S,j,D),_=X(Se+`
    uniform vec2 uTexel; uniform float uRadius; uniform float uStrength; uniform float uProjScale;
    void main() {
      float d = texture2D( tDepth, vUv ).x;
      if ( d >= 0.99999 ) { gl_FragColor = vec4( 1.0, 2500.0, 0.0, 1.0 ); return; }
      vec3 p = viewPos( vUv );
      vec3 pr = viewPos( vUv + vec2( uTexel.x, 0.0 ) ), pl = viewPos( vUv - vec2( uTexel.x, 0.0 ) );
      vec3 pu = viewPos( vUv + vec2( 0.0, uTexel.y ) ), pd = viewPos( vUv - vec2( 0.0, uTexel.y ) );
      vec3 dx = abs( pr.z - p.z ) < abs( p.z - pl.z ) ? pr - p : p - pl;
      vec3 dy = abs( pu.z - p.z ) < abs( p.z - pd.z ) ? pu - p : p - pd;
      vec3 n = normalize( cross( dx, dy ) );
      float L = - p.z;
      float rPix = min( uRadius * uProjScale / L, 56.0 );
      float R = rPix * L / uProjScale;
      float R2 = R * R;
      // The sample ring is turned by an angle that repeats every 4x4 pixels (an ordered pattern), not by
      // per-pixel noise: the 9-tap blur that follows averages a 4-pixel period away almost completely
      // (0.4% left), where noise left a grain that stayed fixed to the screen while the picture moved under
      // it, so every wall crawled as the camera turned (tools/flicker.mjs pan case: 28% of the measure).
      #ifdef AO_ORDERED
      ivec2 ap = ivec2( gl_FragCoord.xy ) & 3;
      float phi = float( ( ( ap.x ^ ap.y ) & 1 ) * 8 + ( ap.y & 1 ) * 4 + ( ( ( ap.x ^ ap.y ) >> 1 ) & 1 ) * 2 + ( ( ap.y >> 1 ) & 1 ) ) * ( 6.2831853 / 16.0 );
      #else
      float phi = ign( gl_FragCoord.xy ) * 6.2831853;
      #endif
      float bias = 0.015 + 0.004 * L;
      float r0 = 0.03 + 0.007 * L;
      float sum = 0.0;
      const int N = 14;
      const vec2 ring[N] = vec2[N]( ${Array.from({length:14},(e,t)=>{let n=(t+.5)/14,r=n*6.2831853*3;return`vec2(${(Math.cos(r)*n).toFixed(9)}, ${(Math.sin(r)*n).toFixed(9)})`}).join(`, `)} );
      vec2 rotation = vec2( cos( phi ), sin( phi ) );
      for ( int i = 0; i < N; i ++ ) {
        vec2 offset = ring[i].x * rotation + ring[i].y * vec2( -rotation.y, rotation.x );
        vec2 o = offset * rPix * uTexel;
        vec3 v = viewPos( vUv + o ) - p;
        float vv = dot( v, v ), vn = dot( v, n ) - bias - 0.1 * sqrt( vv );
        float f = max( R2 - vv, 0.0 );
        // ignore occluders closer than a few centimetres (more with distance): depth-offset decals
        // such as road paint look like tiny steps in the depth buffer and would get dark outlines
        float nearCut = smoothstep( r0 * r0, 4.0 * r0 * r0, vv );
        sum += f * f * f * max( vn / ( vv + 0.004 ), 0.0 ) * nearCut;
      }
      float ao = max( 0.0, 1.0 - sum * 5.0 * uStrength * R / ( R2 * R2 * R2 * float( N ) + 1e-9 ) );
      ao = mix( 1.0, ao, smoothstep( 0.8, 2.5, rPix ) );
      gl_FragColor = vec4( ao, L, 0.0, 1.0 );
    }`,{...p,uTexel:{value:new y},uRadius:{value:Number(o.aorad||1.8)},uStrength:{value:Number(o.aostr||2.6)},uProjScale:{value:500}},o.aonoise===`1`?{}:{defines:{AO_ORDERED:``}}),v=X(`
    uniform sampler2D tAO; uniform vec2 uDir;
    void main() {
      vec2 c = texture2D( tAO, vUv ).xy;
      float sum = c.x * 0.2, w = 0.2;
      for ( int i = 1; i <= 4; i ++ ) {
        float g = exp( - float( i * i ) / 9.0 ) * 0.2;
        for ( int s = -1; s <= 1; s += 2 ) {
          vec2 t = texture2D( tAO, vUv + uDir * float( i * s ) ).xy;
          float k = g * exp( - abs( t.y - c.y ) / ( 0.04 * c.y + 0.03 ) );
          sum += t.x * k; w += k;
        }
      }
      gl_FragColor = vec4( sum / w, c.y, 0.0, 1.0 );
    }`,{tAO:{value:null},uDir:{value:new y}}),ee=Z(),b=X(`
    uniform sampler2D tScene; uniform sampler2D tDepth; uniform vec2 uSunUV; uniform float uAspect; uniform float uStrength; uniform float uRayScale;
    void main() {
      if ( uStrength <= 0.0 ) { gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 ); return; }
      const int N = 30;
      vec2 stepv = ( uSunUV - vUv ) * ( 0.9 / float( N ) );
      float j = ign( gl_FragCoord.xy );
      vec3 acc = vec3( 0.0 ); float decay = 1.0;
      for ( int i = 0; i < N; i ++ ) {
        vec2 u = vUv + stepv * ( float( i ) + j );
        if ( u.x > 0.0 && u.x < 1.0 && u.y > 0.0 && u.y < 1.0 ) {
          float sky = step( 0.99999, texture2D( tDepth, u ).x );
          vec2 ds = ( u - uSunUV ) * vec2( uAspect, 1.0 ) * uRayScale;
          float m = exp( - dot( ds, ds ) * 5.0 );
          acc += min( texture2D( tScene, u ).rgb, vec3( 12.0 ) ) * sky * m * decay;
        }
        decay *= 0.965;
      }
      gl_FragColor = vec4( acc / float( N ) * uStrength, 1.0 );
    }`,{tScene:{value:null},tDepth:p.tDepth,uSunUV:{value:new y(.5,.5)},uAspect:{value:16/9},uStrength:{value:0},uRayScale:{value:1}}),w=Z(),T=o.horizon!==`0`,O=X((T?`#define FAR_A 120.0
#define FAR_B 420.0
#define FAR_TAPS 8
#define FAR_LUM 0.9
`:`#define FAR_A 150.0
#define FAR_B 500.0
#define FAR_TAPS 4
#define FAR_LUM 0.0
`)+Se+le(n)+`
    uniform sampler2D tScene; uniform sampler2D tAO; uniform sampler2D tRays; uniform vec2 uAOTexel; uniform vec2 uRaysTexel;
    uniform bool uHasRays; uniform float uAOOn; uniform float uAOPower; uniform vec3 uCamR; uniform vec3 uCamU; uniform vec3 uCamF; uniform float uCamY;
    uniform vec3 uFogColor; uniform float uFogDensity; uniform vec4 uFar; uniform vec3 uHaze; uniform vec3 uHazeGlow;
    void main() {
      vec3 c = texture2D( tScene, vUv ).rgb;
      float d = texture2D( tDepth, vUv ).x;
      if ( uAOOn > 0.5 && d < 0.99999 ) {
        float L = linZ( d );
        // depth-aware upsample of the half-res AO
        vec2 base = vUv - 0.5 * uAOTexel;
        float sum = 0.0, w = 0.0;
        for ( int i = 0; i < 4; i ++ ) {
          vec2 u = base + vec2( float( i & 1 ), float( i >> 1 ) ) * uAOTexel;
          vec2 t = texture2D( tAO, u ).xy;
          float k = 0.02 + exp( - abs( t.y - L ) / ( 0.03 * L + 0.02 ) );
          sum += t.x * k; w += k;
        }
        float ao = pow( sum / w, uAOPower );
        vec2 ndc = vUv * 2.0 - 1.0 + uProjOff;
        vec3 ray = ( uCamF + uCamR * ndc.x * uInvProj.x + uCamU * ndc.y * uInvProj.y ) * L;
        float fogA = runoffFog( ray, uCamY, uFogColor, uFogDensity ).a;
        ao = mix( ao, 1.0, fogA );
        // occlusion belongs to ambient light: let strongly lit and emissive pixels keep more of their light
        ao = mix( ao, 1.0, clamp( luma( c ) * 0.6 - 0.15, 0.0, 0.7 ) );
        c *= ao;
      }
      if ( d < 0.99999 ) {
        float L = linZ( d );
        // Far field (distance looked too crisp; a long lens through city air is not): from 150 m
        // the picture is softened by a small disc, at most uFar.x pixels by 500 m, built only from taps that
        // are themselves far, so nothing near bleeds into the distance. Near and mid field are untouched.
        float fb = smoothstep( FAR_A, FAR_B, L ) * uFar.x;
        if ( fb > 0.05 ) {
          float w = 2.0 * ( 1.0 + FAR_LUM * min( luma( c ), 8.0 ) ); vec3 acc = c * w;
          for ( int i = 0; i < FAR_TAPS; i ++ ) {
            vec2 o = i < 4 ? vec2( ( i & 1 ) == 0 ? 1.0 : -1.0, i < 2 ? 1.0 : -1.0 ) : vec2( i == 4 ? 0.77 : i == 5 ? -0.77 : 0.0, i == 6 ? 0.77 : i == 7 ? -0.77 : 0.0 );
            o *= fb * uFar.zw;
            vec3 s = texture2D( tScene, vUv + o ).rgb;
            float k = step( FAR_A - 30.0, linZ( texture2D( tDepth, vUv + o ).x ) ) * ( 1.0 + FAR_LUM * min( luma( s ), 8.0 ) );
            acc += s * k; w += k;
          }
          c = acc / w;
        }
        // Aerial perspective: beyond 80 m the air itself shows, thickest near the ground and thinning with
        // height, in the colour of the sky's haze for the hour (the fog colour) plus, after dark, the glow
        // of the lit screens and signs (uHazeGlow, from the lights registered around the camera).
        vec2 ndcH = vUv * 2.0 - 1.0 + uProjOff;
        float wy = uCamY + ( uCamF.y + uCamR.y * ndcH.x * uInvProj.x + uCamU.y * ndcH.y * uInvProj.y ) * L;
        float hz = ( 1.0 - exp( - max( L - 80.0, 0.0 ) * uHaze.x ) ) * exp( - max( wy, 0.0 ) * uHaze.y ) * uHaze.z;
        c = mix( c, uFogColor + uHazeGlow, hz );
      }
      vec3 r = vec3( 0.0 );
      if ( uHasRays ) r = ( texture2D( tRays, vUv + uRaysTexel * vec2( 0.5, 0.5 ) ).rgb + texture2D( tRays, vUv + uRaysTexel * vec2( -0.5, 0.5 ) ).rgb
               + texture2D( tRays, vUv + uRaysTexel * vec2( 0.5, -0.5 ) ).rgb + texture2D( tRays, vUv + uRaysTexel * vec2( -0.5, -0.5 ) ).rgb ) * 0.25;
      gl_FragColor = vec4( c + r, 1.0 );
    }`,{...p,tScene:{value:null},tAO:{value:m.texture},tRays:{value:ee.texture},uAOTexel:{value:new y},uRaysTexel:{value:new y},uHasRays:{value:!1},uAOOn:{value:+!!a.ao},uAOPower:{value:Number(o.aopow||1.35)},uCamR:{value:new k},uCamU:{value:new k},uCamF:{value:new k},uCamY:{value:1.7},uFogColor:{value:new f},uFogDensity:{value:.004},uFar:{value:new ae(o.farblur===void 0?T?2.4:1.4:Number(o.farblur),0,0,0)},uHaze:{value:(()=>{let e=o.haze===`0`?[0,0,0]:(o.haze||``).split(`,`).map(Number);return new k(e[0]>=0&&o.haze?e[0]:T?.0058:.005,e[1]>0?e[1]:T?.011:.012,e[2]>0?e[2]:o.haze===`0`?0:T?.76:.7)})()},uHazeGlow:{value:new f(0,0,0)}}),A=O.uniforms.uFar.value.x,ie=o.taa!==`0`,oe=Number(o.taa>0?o.taa:.04),M=Z(),N=Z(),se=!1,P=new C,ce=new k,ue=X(`#define TAA_BOX ${(o.taabox===void 0?1:Number(o.taabox)).toFixed(2)}\n`+Se+`
    uniform sampler2D tCur; uniform sampler2D tHist; uniform mat4 uPrevVP; uniform vec3 uCamR; uniform vec3 uCamU; uniform vec3 uCamF; uniform vec3 uCamPos; uniform vec2 uTexel; uniform float uAlpha;
    // The history is read with a Catmull-Rom filter (five bilinear taps): a plain bilinear read softens
    // the picture a little more every frame it is carried, and lettering went soft in a slow pan.
    vec3 histSharp( vec2 uv ) {
      vec2 p = uv / uTexel, tc = floor( p - 0.5 ) + 0.5, f = p - tc;
      vec2 w0 = f * ( -0.5 + f * ( 1.0 - 0.5 * f ) ), w1 = 1.0 + f * f * ( -2.5 + 1.5 * f ), w2 = f * ( 0.5 + f * ( 2.0 - 1.5 * f ) ), w3 = f * f * ( -0.5 + 0.5 * f );
      vec2 w12 = w1 + w2, t0 = ( tc - 1.0 ) * uTexel, t3 = ( tc + 2.0 ) * uTexel, t12 = ( tc + w2 / w12 ) * uTexel;
      float a = w12.x * w0.y, b = w0.x * w12.y, m = w12.x * w12.y, e = w3.x * w12.y, g = w12.x * w3.y;
      vec3 r = texture2D( tHist, vec2( t12.x, t0.y ) ).rgb * a + texture2D( tHist, vec2( t0.x, t12.y ) ).rgb * b + texture2D( tHist, t12 ).rgb * m + texture2D( tHist, vec2( t3.x, t12.y ) ).rgb * e + texture2D( tHist, vec2( t12.x, t3.y ) ).rgb * g;
      return max( r / ( a + b + m + e + g ), 0.0 );
    }
    void main() {
      vec3 c = texture2D( tCur, vUv ).rgb;
      gl_FragColor = vec4( c, 1.0 );
      if ( uAlpha >= 1.0 ) return;
      float d = texture2D( tDepth, vUv ).x;
      float L = d >= 0.99999 ? 2400.0 : linZ( d );
      vec2 ndc = vUv * 2.0 - 1.0 + uProjOff;
      vec3 wp = uCamPos + ( uCamF + uCamR * ndc.x * uInvProj.x + uCamU * ndc.y * uInvProj.y ) * L;
      vec4 pc = uPrevVP * vec4( wp, 1.0 );
      if ( pc.w <= 0.0 ) return;
      vec2 uv = pc.xy / pc.w * 0.5 + 0.5;
      if ( uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 ) return;
      vec3 n1 = texture2D( tCur, vUv + vec2( uTexel.x, 0.0 ) ).rgb, n2 = texture2D( tCur, vUv - vec2( uTexel.x, 0.0 ) ).rgb;
      vec3 n3 = texture2D( tCur, vUv + vec2( 0.0, uTexel.y ) ).rgb, n4 = texture2D( tCur, vUv - vec2( 0.0, uTexel.y ) ).rgb;
      vec3 mn = min( c, min( min( n1, n2 ), min( n3, n4 ) ) ), mx = max( c, max( max( n1, n2 ), max( n3, n4 ) ) );
      // The corners too: the full 3x3 by default (?taabox=0 the cross alone, 0..1 between): a range from the cross alone is
      // too tight for detail finer than a pixel (a brick joint or a glint is often in one corner only), so the
      // history was clamped away on those pixels and they still sparkled in a slow pan (tools/flicker.mjs).
      vec3 n5 = texture2D( tCur, vUv + uTexel ).rgb, n6 = texture2D( tCur, vUv - uTexel ).rgb, n7 = texture2D( tCur, vUv + vec2( uTexel.x, - uTexel.y ) ).rgb, n8 = texture2D( tCur, vUv + vec2( - uTexel.x, uTexel.y ) ).rgb;
      vec3 mn9 = min( mn, min( min( n5, n6 ), min( n7, n8 ) ) ), mx9 = max( mx, max( max( n5, n6 ), max( n7, n8 ) ) );
      mn = mix( mn, mn9, TAA_BOX ); mx = mix( mx, mx9, TAA_BOX );
      vec3 h = clamp( histSharp( uv ), mn, mx );
      // the further the picture moved this frame, the less of the old one is kept (fast motion must not smear)
      float a = mix( uAlpha, 0.5, clamp( length( ( uv - vUv ) / uTexel ) / 40.0, 0.0, 1.0 ) );
      gl_FragColor = vec4( max( mix( h, c, a ), 0.0 ), 1.0 );
    }`,{...p,tCur:{value:null},tHist:{value:null},uPrevVP:{value:new C},uCamR:{value:new k},uCamU:{value:new k},uCamF:{value:new k},uCamPos:{value:new k},uTexel:{value:new y},uAlpha:{value:1}}),F=X(Se+`
    uniform sampler2D tCur; uniform sampler2D tHist; uniform mat4 uPrevVP; uniform vec3 uCamR; uniform vec3 uCamU; uniform vec3 uCamF; uniform vec3 uCamPos;
    uniform vec2 uTexel; uniform vec2 uInSize; uniform vec2 uJit; uniform float uReset; uniform float uStill; uniform float uSmax; uniform float uSmove; uniform float uSharpK; uniform float uTol;
    vec3 histSharp( vec2 uv ) {
      vec2 p = uv / uTexel, tc = floor( p - 0.5 ) + 0.5, f = p - tc;
      vec2 w0 = f * ( -0.5 + f * ( 1.0 - 0.5 * f ) ), w1 = 1.0 + f * f * ( -2.5 + 1.5 * f ), w2 = f * ( 0.5 + f * ( 2.0 - 1.5 * f ) ), w3 = f * f * ( -0.5 + 0.5 * f );
      vec2 w12 = w1 + w2, t0 = ( tc - 1.0 ) * uTexel, t3 = ( tc + 2.0 ) * uTexel, t12 = ( tc + w2 / w12 ) * uTexel;
      float a = w12.x * w0.y, b = w0.x * w12.y, m = w12.x * w12.y, e = w3.x * w12.y, g = w12.x * w3.y;
      vec3 r = texture2D( tHist, vec2( t12.x, t0.y ) ).rgb * a + texture2D( tHist, vec2( t0.x, t12.y ) ).rgb * b + texture2D( tHist, t12 ).rgb * m + texture2D( tHist, vec2( t3.x, t12.y ) ).rgb * e + texture2D( tHist, vec2( t12.x, t3.y ) ).rgb * g;
      return max( r / ( a + b + m + e + g ), 0.0 );
    }
    void main() {
      vec2 x = vUv * uInSize;                                    // this output pixel's centre, in input pixels
      vec2 cj = floor( x + uJit ) + 0.5;                         // the input sample nearest to it in this frame's shifted picture
      vec2 dd = cj - uJit - x;                                   // how far that sample lies from the pixel centre
      float w = exp( - dot( dd, dd ) * uSharpK );
      vec2 it = 1.0 / uInSize, cuv = cj * it;
      vec3 cN = texture2D( tCur, cuv ).rgb, cB = texture2D( tCur, ( x + uJit ) * it ).rgb;
      float d = texture2D( tDepth, cuv ).x;
      float L = d >= 0.99999 ? 2400.0 : linZ( d );
      // where the surface under that sample was last frame; the output pixel sits beside the sample by a known
      // step and is taken to have moved with it (using the sample's depth along the pixel's own ray instead put
      // the point at the wrong place on ground seen at a low angle, and the road smeared at walking pace)
      vec2 suv = ( cj - uJit ) * it, ndc = suv * 2.0 - 1.0 + uProjOff;
      vec3 wp = uCamPos + ( uCamF + uCamR * ndc.x * uInvProj.x + uCamU * ndc.y * uInvProj.y ) * L;
      vec4 pc = uPrevVP * vec4( wp, 1.0 );
      vec2 uv = pc.xy / max( pc.w, 1e-4 ) * 0.5 + 0.5 + ( vUv - suv );
      if ( uReset > 0.5 || pc.w <= 0.0 || uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 ) { gl_FragColor = vec4( cB, 0.0 ); return; }
      vec3 n1 = texture2D( tCur, cuv + vec2( it.x, 0.0 ) ).rgb, n2 = texture2D( tCur, cuv - vec2( it.x, 0.0 ) ).rgb;
      vec3 n3 = texture2D( tCur, cuv + vec2( 0.0, it.y ) ).rgb, n4 = texture2D( tCur, cuv - vec2( 0.0, it.y ) ).rgb;
      vec3 mn = min( cN, min( min( n1, n2 ), min( n3, n4 ) ) ), mx = max( cN, max( max( n1, n2 ), max( n3, n4 ) ) );
      // (the full 3x3: the history holds detail finer than one input pixel, and a tighter range clamps it away)
      vec3 n5 = texture2D( tCur, cuv + it ).rgb, n6 = texture2D( tCur, cuv - it ).rgb, n7 = texture2D( tCur, cuv + vec2( it.x, - it.y ) ).rgb, n8 = texture2D( tCur, cuv + vec2( - it.x, it.y ) ).rgb;
      mn = min( mn, min( min( n5, n6 ), min( n7, n8 ) ) ); mx = max( mx, max( max( n5, n6 ), max( n7, n8 ) ) );
      float S = texture2D( tHist, uv ).a;
      float vel = length( ( uv - vUv ) / uTexel );
      vec3 h0 = histSharp( uv ), hc = clamp( h0, mn, mx );
      float off = length( h0 - hc ) / ( length( mx - mn ) + 0.02 );   // how far outside its neighbours' range the history was
      // (far screens flickering at a high pixel ratio: detail finer than an input pixel, far lettering
      // and window grids, is in the history but missed by this frame's nine samples, so it fell a little outside their
      // range every frame, was clamped away and gathered again: a shimmer. Where the point has hardly moved on screen, a
      // small excursion (up to uTol of the range, fading out by three times that) is taken for such detail and kept;
      // a large one, or any on a point in motion, is still a changed surface and starts over.)
      float tol = uTol * ( 1.0 - clamp( vel, 0.0, 1.0 ) ), keep = 1.0 - smoothstep( tol, tol * 3.0 + 1e-4, off );
      vec3 h = mix( hc, h0, keep ); off *= 1.0 - keep;
      S *= 1.0 - clamp( off * 2.0, 0.0, 0.9 );
      // a picture in motion is rebuilt from fewer frames: every frame the history is carried it is resampled, and
      // a long memory of resampled frames is a soft one
      S = min( S, mix( uSmax, uSmove, clamp( vel / 2.0, 0.0, 1.0 ) ) );
      float a = max( w / ( S + w ), mix( 0.05, 0.3, clamp( vel / 40.0, 0.0, 1.0 ) ) * w );
      if ( uStill > 0.5 && S >= uSmax - 0.5 && off <= 0.0 ) a = 0.0;
      vec3 cur = mix( cB, cN, clamp( S, 0.0, 1.0 ) );              // with nothing gathered yet: the smooth picture, not one hard sample
      // Moving fast (a quick turn, the road at driving speed) there is no time to gather: each pixel takes the
      // smooth picture at an even weight. Weighting single samples by their distance at that speed left a
      // screen-door pattern, the pitch of the input pixels showing through.
      float fast = clamp( ( vel - 6.0 ) / 14.0, 0.0, 1.0 );
      cur = mix( cur, cB, fast ); a = mix( a, 0.6, fast );
      gl_FragColor = vec4( max( mix( h, cur, a ), 0.0 ), min( S + w, uSmax ) );
    }`,{...p,tCur:{value:null},tHist:{value:null},uPrevVP:{value:new C},uCamR:{value:new k},uCamU:{value:new k},uCamF:{value:new k},uCamPos:{value:new k},uTexel:{value:new y},uInSize:{value:new y(4,4)},uJit:{value:new y},uReset:{value:1},uStill:{value:0},uSmax:{value:Number(o.tsrmax||24)},uSmove:{value:Number(o.tsrmove||5)},uSharpK:{value:Number(o.tsrk||12)},uTol:{value:o.tsrtol===void 0?.35:Number(o.tsrtol)}}),I=Z(),L=X(`
    uniform sampler2D tBase; uniform sampler2D tFx; uniform vec2 uInSize;
    void main() {
      vec2 p = vUv * uInSize - 0.5, f = fract( p ), b = ( floor( p ) + 0.5 ) / uInSize, it = 1.0 / uInSize;
      vec4 s00 = texture2D( tFx, b ), s10 = texture2D( tFx, b + vec2( it.x, 0.0 ) ), s01 = texture2D( tFx, b + vec2( 0.0, it.y ) ), s11 = texture2D( tFx, b + it );
      // a smoothstep weight instead of the linear one: the same four texels, steeper between them
      vec2 g = f * f * ( 3.0 - 2.0 * f );
      vec4 fx = max( mix( mix( s00, s10, g.x ), mix( s01, s11, g.x ), g.y ), 0.0 );
      vec3 c = texture2D( tBase, vUv ).rgb;
      gl_FragColor = vec4( fx.rgb + c * ( 1.0 - clamp( fx.a, 0.0, 1.0 ) ), 1.0 );
    }`,{tBase:{value:null},tFx:{value:null},uInSize:{value:new y(4,4)}}),R=[],z=[];for(let e=0;e<4;e++)R.push(Z()),z.push(Z());let de=X(`
    uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uFirst; uniform float uThresh; uniform float uKnee;
    vec3 pre( vec3 c ) {
      c = min( c, vec3( 28.0 ) );
      float br = max( c.r, max( c.g, c.b ) );
      float soft = clamp( br - uThresh + uKnee, 0.0, 2.0 * uKnee );
      soft = soft * soft / ( 4.0 * uKnee + 1e-4 );
      return c * max( soft, br - uThresh ) / max( br, 1e-4 );
    }
    vec3 tap( vec2 o ) { vec3 c = texture2D( tSrc, vUv + o * uTexel ).rgb; return uFirst > 0.5 ? pre( c ) : c; }
    float kw( vec3 c ) { return uFirst > 0.5 ? 1.0 / ( 1.0 + luma( c ) * 0.5 ) : 1.0; }
    void main() {
      vec3 a = tap( vec2( -2.0, 2.0 ) ), b = tap( vec2( 0.0, 2.0 ) ), c = tap( vec2( 2.0, 2.0 ) );
      vec3 d = tap( vec2( -2.0, 0.0 ) ), e = tap( vec2( 0.0, 0.0 ) ), f = tap( vec2( 2.0, 0.0 ) );
      vec3 g = tap( vec2( -2.0, -2.0 ) ), h = tap( vec2( 0.0, -2.0 ) ), i = tap( vec2( 2.0, -2.0 ) );
      vec3 j = tap( vec2( -1.0, 1.0 ) ), k = tap( vec2( 1.0, 1.0 ) ), l = tap( vec2( -1.0, -1.0 ) ), m = tap( vec2( 1.0, -1.0 ) );
      vec3 g0 = ( j + k + l + m ) * 0.25, g1 = ( a + b + d + e ) * 0.25, g2 = ( b + c + e + f ) * 0.25, g3 = ( d + e + g + h ) * 0.25, g4 = ( e + f + h + i ) * 0.25;
      float w0 = 0.5 * kw( g0 ), w1 = 0.125 * kw( g1 ), w2 = 0.125 * kw( g2 ), w3 = 0.125 * kw( g3 ), w4 = 0.125 * kw( g4 );
      gl_FragColor = vec4( ( g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4 ) / ( w0 + w1 + w2 + w3 + w4 ), 1.0 );
    }`,{tSrc:{value:null},uTexel:{value:new y},uFirst:{value:0},uThresh:{value:Number(o.bthresh||1.1)},uKnee:{value:.6}}),B=X(`
    uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uWLow; uniform float uWHigh;
    void main() {
      vec2 t = uTexel;
      vec3 s = texture2D( tLow, vUv ).rgb * 4.0;
      s += ( texture2D( tLow, vUv + vec2( t.x, 0.0 ) ).rgb + texture2D( tLow, vUv - vec2( t.x, 0.0 ) ).rgb + texture2D( tLow, vUv + vec2( 0.0, t.y ) ).rgb + texture2D( tLow, vUv - vec2( 0.0, t.y ) ).rgb ) * 2.0;
      s += texture2D( tLow, vUv + t ).rgb + texture2D( tLow, vUv - t ).rgb + texture2D( tLow, vUv + vec2( t.x, - t.y ) ).rgb + texture2D( tLow, vUv + vec2( - t.x, t.y ) ).rgb;
      gl_FragColor = vec4( texture2D( tHigh, vUv ).rgb * uWHigh + s * ( uWLow / 16.0 ), 1.0 );
    }`,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new y},uWLow:{value:1},uWHigh:{value:1}}),V=[.46,.3,.16,.08],H=Z(re),U=X(`
    uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uExposure; uniform float uBloom; uniform float uCA; uniform int uTM;
    uniform float uVignette; uniform float uGrade; uniform float uAspect; uniform float uDrain; uniform vec3 uDrainTint; uniform vec3 uWasted;
    uniform float uShoulder; uniform float uBlack; uniform float uPivot; uniform float uContrast; uniform float uSat; uniform float uWhite; uniform vec3 uToneLo; uniform vec3 uToneHi;
    vec3 RRTAndODTFit( vec3 v ) { vec3 a = v * ( v + 0.0245786 ) - 0.000090537; vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081; return a / b; }
    vec3 aces( vec3 color ) {
      const mat3 inM = mat3( vec3( 0.59719, 0.07600, 0.02840 ), vec3( 0.35458, 0.90834, 0.13383 ), vec3( 0.04823, 0.01566, 0.83777 ) );
      const mat3 outM = mat3( vec3( 1.60475, -0.10208, -0.00327 ), vec3( -0.53108, 1.10813, -0.07276 ), vec3( -0.07367, -0.00605, 1.07602 ) );
      color = inM * ( color / 0.6 ); color = RRTAndODTFit( color ); return clamp( outM * color, 0.0, 1.0 );
    }
    vec3 agxContrast( vec3 x ) {
      vec3 x2 = x * x, x4 = x2 * x2;
      return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
    }
    vec3 agx( vec3 color ) {
      const mat3 inset = mat3( vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ), vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ), vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 ) );
      const mat3 outset = mat3( vec3( 1.1271005818144368, -0.1413297634984383, -0.14132976349843826 ), vec3( -0.11060664309660323, 1.157823702216272, -0.11060664309660294 ), vec3( -0.016493938717834573, -0.016493938717834257, 1.2519364065950405 ) );
      const mat3 toRec2020 = mat3( vec3( 0.6274, 0.0691, 0.0164 ), vec3( 0.3293, 0.9195, 0.0880 ), vec3( 0.0433, 0.0113, 0.8956 ) );
      const mat3 fromRec2020 = mat3( vec3( 1.6605, -0.1246, -0.0182 ), vec3( -0.5876, 1.1329, -0.1006 ), vec3( -0.0728, -0.0083, 1.1187 ) );
      color = inset * ( toRec2020 * color );
      color = max( color, 1e-10 );
      color = clamp( ( log2( color ) + 12.47393 ) / ( 4.026069 + 12.47393 ), 0.0, 1.0 );
      color = agxContrast( color );
      // a slightly punchier look than base AgX: more contrast and saturation, as a print would have
      float l = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
      color = pow( max( color, 0.0 ), vec3( 1.12 ) );
      color = mix( vec3( dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ) ), color, 1.22 );
      color = outset * color;
      color = pow( max( color, 0.0 ), vec3( 2.2 ) );
      return clamp( fromRec2020 * color, 0.0, 1.0 );
    }
    vec3 neutral( vec3 color ) {
      const float startCompression = 0.8 - 0.04, desaturation = 0.15;
      float x = min( color.r, min( color.g, color.b ) );
      float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
      color -= offset;
      float peak = max( color.r, max( color.g, color.b ) );
      if ( peak < startCompression ) return color;
      float d = 1.0 - startCompression;
      float newPeak = 1.0 - d * d / ( peak + d - startCompression );
      color *= newPeak / peak;
      float g = 1.0 - 1.0 / ( desaturation * ( peak - newPeak ) + 1.0 );
      return mix( color, vec3( newPeak ), g );
    }
    vec3 filmic( vec3 x ) {
      // Hable-style curve with a long shoulder, applied on luminance-preserving max-channel mix
      const float A = 0.22, B = 0.30, C = 0.10, D = 0.20, E = 0.01, F = 0.30, W = 11.2;
      vec3 c = ( ( x * ( A * x + C * B ) + D * E ) / ( x * ( A * x + B ) + D * F ) ) - E / F;
      float w = ( ( W * ( A * W + C * B ) + D * E ) / ( W * ( A * W + B ) + D * F ) ) - E / F;
      return clamp( c / w, 0.0, 1.0 );
    }
    void main() {
      vec2 cc = vUv - 0.5;
      float r2 = dot( cc * vec2( uAspect, 1.0 ), cc * vec2( uAspect, 1.0 ) );
      // (chromatic aberration is off by default: it smears every edge away from the centre. ?ca=0.0007 brings it back)
      vec3 c = texture2D( tScene, vUv ).rgb;
      vec3 bl = texture2D( tBloom, vUv ).rgb;
      if ( uCA > 0.0 ) {
        vec2 off = cc * r2 * uCA;
        c.r = texture2D( tScene, vUv + off ).r; c.b = texture2D( tScene, vUv - off ).b;
        bl.r = texture2D( tBloom, vUv + off ).r; bl.b = texture2D( tBloom, vUv - off ).b;
      }
      if ( uWasted.x > 0.0 ) {
        vec2 stepUV = cc * (0.009 + 0.009 * r2);
        c = c * 0.42 + texture2D(tScene, vUv - stepUV).rgb * 0.34
                     + texture2D(tScene, vUv - 2.0 * stepUV).rgb * 0.24;
      }
      c += bl * uBloom;
      c *= uExposure * 0.32; // 0.32: scene-referred units (candela, nits-ish emissive) to the tone curve at exposure 1
      // vignette in scene light, before the curve, the way a lens does it
      c *= 1.0 - uVignette * smoothstep( 0.18, 1.25, r2 );
      if ( uTM == 0 ) c = agx( c ); else if ( uTM == 1 ) c = aces( c ); else if ( uTM == 2 ) c = clamp( neutral( c ), 0.0, 1.0 ); else c = filmic( c * 2.0 );
      // grade, in display-linear. A photograph of a wet street at dusk has true blacks, clipped lamps and
      // saturated colour (measured on the reference photos: 1st percentile luma 3..13 of 255, 99th
      // 220..254, mean saturation 0.4..0.6), so: no shadow lift, a set black point, a contrast curve
      // about a low pivot, a white point that lets bright sources clip, and more chroma.
      float l = luma( c );
      vec3 graded = c;
      graded *= mix( uToneLo, uToneHi, smoothstep( 0.02, 0.6, l ) );
      graded = max( graded - uBlack, 0.0 ) / ( 1.0 - uBlack );
      // contrast on luminance in a gamma-like space, hue kept: below the pivot goes down, above goes up
      float gl = sqrt( clamp( luma( graded ), 0.0, 1.0 ) );
      float gp = uPivot;
      // (the upper half is pushed less than the lower: glow around a headlight should stay a glow, not turn into a white sheet)
      float gc = gl < gp ? gp * pow( gl / gp, uContrast ) : 1.0 - ( 1.0 - gp ) * pow( ( 1.0 - gl ) / ( 1.0 - gp ), 1.0 + ( uContrast - 1.0 ) * 0.35 );
      graded *= ( gc * gc ) / max( gl * gl, 1e-5 );
      // chroma: more of it, most in the mid-tones where signs, tail lights and their reflections sit
      float gs = luma( graded );
      graded = max( mix( vec3( gs ), graded, uSat ), 0.0 );
      graded *= uWhite;
      // Roll bright paint, lettering and wet highlights into display white together.
      // Scaling all channels by the peak retains the hue of a red lamp or a blue sign.
      float peak = max(graded.r,max(graded.g,graded.b));
      float excess = max(peak-.68,0.0);
      graded *= 1.0 - uShoulder * excess*excess / max(.01,peak*(.40+excess));
      c = mix( c, graded, uGrade );
      c = clamp( c, 0.0, 1.0 );
      // the picture drained (the DOWN and BOOKED screens): colour goes toward a tinted monochrome, the edges close in
      if ( uDrain > 0.0 ) {
        float dl = luma( c );
        c = mix( c, uDrainTint * dl * ( 0.82 + 0.18 * dl ), uDrain * 0.93 );
        c *= 1.0 - uDrain * 0.78 * smoothstep( 0.12, 1.05, r2 );
      }
      if ( uWasted.x > 0.0 ) {
        float grey = luma(c);
        float contrast = pow(max(grey, 0.0), 1.16) * (1.22 + 0.95 * uWasted.z);
        vec3 amber = vec3(1.65, 0.89, 0.42) * grey + c * 0.30;
        c = mix(vec3(contrast), amber, uWasted.y);
        c *= 1.0 - 0.68 * smoothstep(0.08, 0.88, r2);
      }
      // linear -> sRGB
      c = mix( c * 12.92, 1.055 * pow( c, vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) );
      gl_FragColor = vec4( c, luma( c ) );
    }`,{tScene:{value:w.texture},tBloom:{value:null},uExposure:{value:1},uBloom:{value:Number(o.bloom??.34)},uCA:{value:Number(o.ca??0)},uTM:{value:{agx:0,aces:1,neutral:2,filmic:3}[o.tm]??0},uVignette:{value:Number(o.vig??.42)},uGrade:{value:Number(o.grade??1)},uAspect:{value:16/9},uDrain:{value:0},uWasted:{value:new k},uDrainTint:{value:new k(1,1,1)},uShoulder:{value:0},uBlack:{value:Number(o.black??.002)},uPivot:{value:Number(o.pivot??.42)},uContrast:{value:Number(o.con??1.2)},uSat:{value:Number(o.sat??1.3)},uWhite:{value:Number(o.white??1.1)},uToneLo:{value:new k(.95,1,1.07)},uToneHi:{value:new k(1.04,1,.95)}}),W=o.smaa===`0`?null:new be,fe=Z(re),G=null,pe=null;if(W){let e={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:j,magFilter:j};G=new x(4,4,{...e,format:D}),pe=new x(4,4,e),W._materialEdges.uniforms.tDiffuse.value=H.texture,W._materialWeights.uniforms.tDiffuse.value=G.texture,W._materialBlend.uniforms.tDiffuse.value=pe.texture,W._materialBlend.uniforms.tColor.value=H.texture;for(let e of[W._materialEdges,W._materialWeights,W._materialBlend])e.depthTest=!1,e.depthWrite=!1,e.toneMapped=!1,e.fog=!1}let me=X(`
    uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uGrain; uniform float uSeed; uniform float uSharp;
    void main() {
      vec3 rgbM = texture2D( tSrc, vUv ).rgb;
      vec3 c = rgbM;
      // contrast-adaptive sharpen (cross neighbours): lifts fine detail (brick courses, twigs, lettering,
      // road aggregate) where local contrast is low and backs off where it is already high, and the
      // result is clamped to the neighbourhood's own range, so hard edges cannot ring
      if ( uSharp > 0.0 ) {
        vec3 sN = texture2D( tSrc, vUv + vec2( 0.0, uTexel.y ) ).rgb, sS = texture2D( tSrc, vUv - vec2( 0.0, uTexel.y ) ).rgb;
        vec3 sE = texture2D( tSrc, vUv + vec2( uTexel.x, 0.0 ) ).rgb, sW = texture2D( tSrc, vUv - vec2( uTexel.x, 0.0 ) ).rgb;
        vec3 mn = min( rgbM, min( min( sN, sS ), min( sE, sW ) ) ), mx = max( rgbM, max( max( sN, sS ), max( sE, sW ) ) );
        vec3 amp = sqrt( clamp( min( mn, 1.0 - mx ) / max( mx, vec3( 1e-3 ) ), 0.0, 1.0 ) );
        vec3 wgt = - amp * ( uSharp * 0.2 );
        c = clamp( ( rgbM + ( sN + sS + sE + sW ) * wgt ) / ( 1.0 + 4.0 * wgt ), mn, mx );
      }
      // fine film grain, strongest in the mid-shadows, plus sub-LSB dither against banding
      vec2 gp = gl_FragCoord.xy + uSeed * vec2( 37.0, 17.0 );
      float n = fract( sin( dot( gp, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) + fract( sin( dot( gp, vec2( 39.346, 11.135 ) ) ) * 24634.6345 ) - 1.0;
      // a second, two-pixel grain: sensor noise has some size, and the single-pixel layer alone averages away when the frame is scaled down
      vec2 gq = floor( gl_FragCoord.xy * 0.5 ) + uSeed * vec2( 13.0, 53.0 );
      n = n * 0.7 + ( fract( sin( dot( gq, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) + fract( sin( dot( gq, vec2( 39.346, 11.135 ) ) ) * 24634.6345 ) - 1.0 ) * 0.7;
      float l = luma( c );
      c += n * uGrain * ( 0.35 + 0.65 * ( 1.0 - l ) ) * smoothstep( 0.0, 0.06, l + 0.02 );
      gl_FragColor = vec4( c, 1.0 );
    }`,{tSrc:{value:H.texture},uTexel:{value:new y},uGrain:{value:Number(o.grain??.03)},uSeed:{value:0},uSharp:{value:Number(o.sharp??.8)}}),he=X(Se+`
    uniform sampler2D tSrc; uniform int uMode; uniform float uGain;
    void main() {
      vec3 c = texture2D( tSrc, vUv ).rgb;
      if ( uMode == 1 ) c = vec3( c.r );
      else if ( uMode == 2 ) c = vec3( 1.0 - exp( - linZ( texture2D( tDepth, vUv ).x ) * 0.02 ) );
      else { c *= uGain; c = c / ( 1.0 + c ); }
      c = pow( clamp( c, 0.0, 1.0 ), vec3( 1.0 / 2.2 ) );
      gl_FragColor = vec4( c, 1.0 );
    }`,{...p,tSrc:{value:null},uMode:{value:0},uGain:{value:1}}),ge=4,K=4,_e=!1,ve=0,q=new Float32Array(16),J=Number(o.bthresh||1.35),ye=Number(o.raygain??.55),xe=new k,Y=new ae,Ce=new k,we={exposure:1,jitter:new y,bloomTexture:z[0].texture,aoTexture:m.texture,hdr:w,setLook(e){let t=U.uniforms,n=(e,t)=>o[e]!==void 0&&o[e]!==``?Number(o[e]):t;we.exposure=n(`exposure`,e.exposure),t.uShoulder.value=e.shoulder??0,t.uBloom.value=n(`bloom`,e.bloom),t.uVignette.value=n(`vig`,e.vignette),t.uBlack.value=n(`black`,e.black),t.uPivot.value=n(`pivot`,e.pivot),t.uContrast.value=n(`con`,e.contrast),t.uSat.value=n(`sat`,e.sat),t.uWhite.value=n(`white`,e.white),t.uToneLo.value.set(e.tone[0],e.tone[1],e.tone[2]),t.uToneHi.value.set(e.tone[3],e.tone[4],e.tone[5]),J=n(`bthresh`,e.bloomThresh),ye=n(`raygain`,e.rays)},uniforms:{comp:U.uniforms,combine:O.uniforms,ao:_.uniforms,rays:b.uniforms,final:me.uniforms,down:de.uniforms},setSize(t,n,r=1,i=t,a=n){ge=i,K=a,_e=i<t;let s=Math.min(1,Math.max(0,r-1));o.sharp===void 0&&(me.uniforms.uSharp.value=_e?Number(o.upsharp||1):.8-.4*s),o.grain===void 0&&(me.uniforms.uGrain.value=(e.level.todLevel||e.level.id)===`times_square`?.014-.003*s:.03-.006*s);let c=Math.max(2,i>>1),l=Math.max(2,a>>1),u=Math.max(2,t>>1),d=Math.max(2,n>>1);if(m.setSize(c,l),g.setSize(c,l),ee.setSize(Math.max(2,i>>2),Math.max(2,a>>2)),w.setSize(i,a),H.setSize(t,n),I.setSize(t,n),L.uniforms.uInSize.value.set(i,a),(ie||_e)&&(M.setSize(t,n),N.setSize(t,n),se=!1,ue.uniforms.uTexel.value.set(1/t,1/n)),W){fe.setSize(t,n),G.setSize(t,n),pe.setSize(t,n);for(let e of[W._materialEdges,W._materialWeights,W._materialBlend])e.uniforms.resolution.value.set(1/t,1/n)}let f=u,p=d;for(let e=0;e<4;e++)R[e].setSize(f,p),z[e].setSize(f,p),f=Math.max(2,f>>1),p=Math.max(2,p>>1);_.uniforms.uTexel.value.set(1/c,1/l),O.uniforms.uAOTexel.value.set(1/c,1/l),O.uniforms.uRaysTexel.value.set(1/(i>>2),1/(a>>2)),O.uniforms.uFar.value.set(A*r*i/t,0,1/i,1/a),F.uniforms.uTexel.value.set(1/t,1/n),F.uniforms.uInSize.value.set(i,a),me.uniforms.uTexel.value.set(1/t,1/n),U.uniforms.uAspect.value=t/n,b.uniforms.uAspect.value=t/n},render(n,o,s,c,l,u){let f=o.projectionMatrix.elements;p.tDepth.value=n.depthTexture,p.uNearFar.value.set(o.near,o.far),p.uInvProj.value.set(1/f[0],1/f[5]),p.uProjOff.value.set(f[8],f[9]);let h=s.fog?s.fog.color:null,te=s.fog?s.fog.density??.003:0,y=a.ao&&e.params.ao!==`0`;O.uniforms.uAOOn.value=+!!y,y&&(_.uniforms.uProjScale.value=f[5]*.5*(K>>1),d(_,m),v.uniforms.tAO.value=m.texture,v.uniforms.uDir.value.set(1/(ge>>1),0),d(v,g),v.uniforms.tAO.value=g.texture,v.uniforms.uDir.value.set(0,1/(K>>1)),d(v,m)),o.getWorldDirection(Ce);let x=Ce.dot(r),S=0;a.volumetric&&e.params.rays!==`0`&&x>.05&&(xe.copy(o.position).addScaledVector(r,1e3),Y.set(xe.x,xe.y,xe.z,1).applyMatrix4(o.matrixWorldInverse).applyMatrix4(o.projectionMatrix),Y.w>0&&(b.uniforms.uSunUV.value.set(Y.x/Y.w*.5+.5,Y.y/Y.w*.5+.5),S=ne.smoothstep(x,.1,.6)*ye)),b.uniforms.uStrength.value=S,b.uniforms.uRayScale.value=o.userData.vfov?Math.tan(o.userData.vfov*Math.PI/360)/Math.tan(o.fov*Math.PI/360):1,b.uniforms.tScene.value=n.texture,O.uniforms.uHasRays.value=S>0,(S>0||c===`rays`)&&d(b,ee);let C=O.uniforms,T=o.matrixWorld.elements;if(C.tScene.value=n.texture,C.uCamR.value.set(T[0],T[1],T[2]),C.uCamU.value.set(T[4],T[5],T[6]),C.uCamF.value.set(-T[8],-T[9],-T[10]),C.uCamY.value=o.position.y,h&&C.uFogColor.value.copy(h),C.uFogDensity.value=te,d(O,w),i&&i.count()>0&&e.params.halo!==`0`){let e=i.uniforms;e.tDepth.value=n.depthTexture,e.uNearFar.value.set(o.near,o.far),h&&e.uFogColor.value.copy(h),e.uFogDensity.value=te;let r=t.autoClear;t.autoClear=!1,t.setRenderTarget(w),t.render(i.scene,o),t.autoClear=r}let E=w;if(_e&&!c){let e=F.uniforms,t=o.matrixWorld.elements,n=!0;for(let e=0;e<16;e++)t[e]!==q[e]&&(n=!1),q[e]=t[e];ve=n?ve+1:0,e.tCur.value=w.texture,e.tHist.value=M.texture,e.uJit.value.copy(we.jitter),e.uStill.value=+(ve>=2),e.uReset.value=+(!se||o.position.distanceToSquared(ce)>9),e.uPrevVP.value.copy(P),e.uCamR.value.copy(C.uCamR.value),e.uCamU.value.copy(C.uCamU.value),e.uCamF.value.copy(C.uCamF.value),e.uCamPos.value.copy(o.position),d(F,N);let r=M;M=N,N=r,se=!0,E=M,P.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),ce.copy(o.position)}else if(ie&&!c){let e=ue.uniforms;e.tCur.value=w.texture,e.tHist.value=M.texture,e.uAlpha.value=!se||o.position.distanceToSquared(ce)>9?1:oe,e.uPrevVP.value.copy(P),e.uCamR.value.copy(C.uCamR.value),e.uCamU.value.copy(C.uCamU.value),e.uCamF.value.copy(C.uCamF.value),e.uCamPos.value.copy(o.position),d(ue,N);let t=M;M=N,N=t,se=!0,E=M,P.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),ce.copy(o.position)}u&&!c&&(L.uniforms.tBase.value=E.texture,L.uniforms.tFx.value=u,d(L,I),E=I),U.uniforms.tScene.value=E.texture;let D=a.bloom&&e.params.bloom!==`0`;if(D){let e=de.uniforms;e.uThresh.value=J/(we.exposure*.32),e.uKnee.value=e.uThresh.value*.5;for(let t=0;t<4;t++){let n=t===0?E:R[t-1];e.tSrc.value=n.texture,e.uTexel.value.set(1/n.width,1/n.height),e.uFirst.value=+(t===0),d(de,R[t])}let t=B.uniforms;for(let e=2;e>=0;e--){let n=e===2?R[3]:z[e+1];t.tLow.value=n.texture,t.tHigh.value=R[e].texture,t.uTexel.value.set(1/n.width,1/n.height),t.uWLow.value=e===2?V[3]:1,t.uWHigh.value=V[e],d(B,z[e])}}U.uniforms.tBloom.value=z[0].texture,U.uniforms.uExposure.value=we.exposure;let k=U.uniforms.uBloom.value;if(D||(U.uniforms.uBloom.value=0),d(U,H),U.uniforms.uBloom.value=k,c){let e=he.uniforms;e.uMode.value=0,e.uGain.value=we.exposure*.5,c===`ao`?(e.tSrc.value=m.texture,e.uMode.value=1):c===`depth`?(e.tSrc.value=n.texture,e.uMode.value=2):c===`bloom`?(e.tSrc.value=z[0].texture,e.uGain.value=we.exposure*2):c===`rays`?(e.tSrc.value=ee.texture,e.uGain.value=we.exposure*2):c===`planar`&&l?e.tSrc.value=l.texture:c===`hdr`||c===`shadow`?e.tSrc.value=n.texture:e.tSrc.value=w.texture,d(he,null);return}let A=H;W&&(d(W._materialEdges,G),d(W._materialWeights,pe),d(W._materialBlend,fe),A=fe),me.uniforms.tSrc.value=A.texture,me.uniforms.uSeed.value=e.time.frame%64,d(me,null)}};return we}function we(e,t,n){let r=e.hdr.image,i=r.data,a=r.width,o=r.height,s=i.length/(a*o),c=i instanceof Uint16Array,l=e.uniforms.uRot.value,u=e.uniforms.uFlipV.value>.5,d=0,f=0,p=0,m=0;for(let e=1.5;e<=9;e+=1.5)for(let n=-28;n<=28;n+=4){let r=((t+n*Math.PI/180-l)/(Math.PI*2)+.5)%1;r<0&&(r+=1);let h=e*Math.PI/180/Math.PI+.5;u&&(h=1-h);let _=(Math.min(o-1,Math.floor(h*o))*a+Math.min(a-1,Math.floor(r*a)))*s,v=e=>{let t=c?g.fromHalfFloat(i[_+e]):i[_+e];return Math.min(t,6)};d+=v(0),f+=v(1),p+=v(2),m++}return n.setRGB(d/m,f/m,p/m)}function Te(e,t,n,r,i){let a=r.clone().multiplyScalar(i.envCity).add(n.clone().multiplyScalar(i.envCityWarm)),o=r.clone().multiplyScalar(i.envGround).add(n.clone().multiplyScalar(i.envGroundWarm||0)),s=new P({side:1,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,uniforms:{uMap:t.uniforms.uMap,uRot:t.uniforms.uRot,uFlipV:t.uniforms.uFlipV,uCity:{value:a},uGround:{value:o},uFloor:{value:i.envFloor},uClamp:{value:i.sunClamp}},vertexShader:`varying vec3 vDir; void main() { vDir = normalize( position ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`
      uniform sampler2D uMap; uniform float uRot; uniform float uFlipV; uniform vec3 uCity; uniform vec3 uGround; uniform float uFloor; uniform float uClamp;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize( vDir );
        float u = ( atan( d.z, d.x ) - uRot ) / 6.28318530718 + 0.5;
        float v = asin( clamp( max( d.y, 0.0 ), -1.0, 1.0 ) ) / 3.14159265359 + 0.5;
        v = mix( v, 1.0 - v, uFlipV );
        vec3 c = min( texture2D( uMap, vec2( u, clamp( v, 0.0, 1.0 ) ) ).rgb, vec3( uClamp ) );
        float open = smoothstep( 0.03, 0.45, d.y );
        c = mix( uCity, c, mix( uFloor, 1.0, open ) );
        c = mix( c, uGround, 1.0 - smoothstep( -0.08, 0.0, d.y ) );
        gl_FragColor = vec4( c, 1.0 );
      }`}),c=new p,l=new te(t.dome.geometry,s);l.scale.setScalar(50),l.frustumCulled=!1,c.add(l);let u=new N(e),d=u.fromScene(c,0,.1,200);return u.dispose(),s.dispose(),d.texture}var Ee=!0,De=6,Oe=new Set([`fx_rain`,`fx_particles`,`fx_ambient`,`fx_stacks`]);async function ke(e,r){let s=e.params,c=e.quality,u=e.scene,d=e.camera,g=(e,t)=>s[e]!==void 0&&s[e]!==``&&!Number.isNaN(Number(s[e]))?Number(s[e]):t,_=new i({canvas:r,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:`high-performance`});_.outputColorSpace=l,_.toneMapping=0,_.shadowMap.enabled=!0,_.shadowMap.type=1,_.shadowMap.autoUpdate=!1,_.info.autoReset=!1,_.debug.onShaderError=(e,t,n,r)=>{console.error(`[shader] `+(e.getProgramInfoLog(t)||``)+` `+(e.getShaderInfoLog(n)||``)+` `+(e.getShaderInfoLog(r)||``))},e.renderer=_;let v=e.tod,y=v.cur,C=new k(...e.level.sun.dir).normalize(),w=await ce(e,y.sky.hdr);u.add(w.dome);let T=new f,E=new f,D=new f,ne=new f,O=new Map,A=.32;function re(e,t){if(e.sun.dir)return C.set(...e.sun.dir).normalize();let n=Math.min(e.sun.maxElevation??1.5,Math.max(e.sun.minElevation??.05,t.elevation)),r=e.sun.azimuth;return C.set(Math.cos(r)*Math.cos(n),Math.sin(n),Math.sin(r)*Math.cos(n))}async function ie(e,t){let n=await w.load(e.sky.hdr);re(e,n);let r=Math.atan2(C.z,C.x);w.use(n,r),A=g(`sky`,e.sky.gain),w.uniforms.uIntensity.value=A,we(w,r,T),we(w,r+Math.PI,E);let i=O.get(t);i||(i=Te(_,w,T,E,e.sky),O.set(t,i)),u.environment=i,u.environmentIntensity=g(`env`,e.sky.env),D.copy(T).multiplyScalar(A*e.fog.warm),ne.copy(E).multiplyScalar(A*e.fog.cool),w.uniforms.uHorizon.value.copy(E).multiplyScalar(e.sky.horizon)}await ie(y,v.name);let ae={sunDir:[C.x,C.y,C.z],warm:[D.r,D.g,D.b],falloff:.028,base:.32},N=ue(ae);u.fog=new ee(ne.clone(),g(`fog`,y.fog.density));let se=R();se||console.warn(`[render] could not patch the light chunk; falling back to one shadow cascade`);let le=fe(e,u,C,{count:se?Math.max(1,Math.min(4,g(`cascades`,c.cascades||3))):1,mapSize:c.shadow||2048,color:y.sun.color,intensity:g(`sun`,y.sun.intensity)}),I=c.name===`low`?12:c.name===`medium`?16:24,L=c.name===`low`?10:c.name===`medium`?20:32;if(me(s.unroll===`1`,s.lightfast!==`0`,g(`lightmin`,.045),s.shadownoise===`1`),s.lights){let e=s.lights.split(`,`).map(Number);e[0]>=0&&(I=e[0]),e[1]>=0&&(L=e[1])}let z=(window.devicePixelRatio||1)>=1.5,de=Math.min(L,Math.max(0,g(`spotshadows`,c.name===`low`?0:c.name===`medium`||z?2:4))),B=he(e,u,{points:I,spots:L,fog:ae,shadowSpots:de,shadowSize:c.name===`medium`?512:1024,casterLayer:30}),V=Math.max(0,g(`msaa`,c.msaa||0)),H=new o(4,4),U=new x(4,4,{type:S,format:t,minFilter:j,magFilter:j,depthBuffer:!0,stencilBuffer:!1,samples:V,depthTexture:H,generateMipmaps:!1});U.texture.name=`scene_hdr`;let W=new x(4,4,{type:S,format:t,minFilter:j,magFilter:j,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),G=new te(new a(2,2),new P({uniforms:{tDepth:{value:H}},depthTest:!0,depthWrite:!0,depthFunc:1,colorWrite:!1,toneMapped:!1,fog:!1,vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,fragmentShader:`uniform sampler2D tDepth; varying vec2 vUv; void main() { gl_FragDepthEXT = texture2D( tDepth, vUv ).x; gl_FragColor = vec4( 0.0 ); }`}));G.frustumCulled=!1;let pe=new h(-1,1,1,-1,0,1);W.texture.name=`fx_transient`,d.layers.enable(6);let ge=new p;ge.matrixWorldAutoUpdate=!1;let K={roots:[],drawn:!1,pixel:null};function _e(){K.roots.length=0,u.traverse(e=>{if(Oe.has(e.name)||e.userData.transient){for(let t=e.parent;t;t=t.parent)if(K.roots.includes(t))return;K.roots.push(e),e.traverse(e=>{e.layers.set(6);let t=e.material&&e.material.uniforms;t&&t.uPixel&&(K.pixel=t.uPixel)})}})}let ve=(c.planar||0)>0&&s.planar!==`0`,q=F(e,_);q.enabled=ve,ve||(q.uniforms.uPlanarOn.value=0),q.lightMode=B.mirrorMode;let J=Ce(e,_,{fog:ae,sunDir:C,halo:B.halo});function ye(e){N.fogSun.set([C.x,C.y,C.z]),N.fogWarm.set([D.r,D.g,D.b]),u.fog.color.copy(ne),u.fog.density=g(`fog`,e.fog.density),le.setDir(),le.setLight(e.sun.color,g(`sun`,e.sun.intensity));for(let e in B.gains)delete B.gains[e];Object.assign(B.gains,e.lights),J.setLook(e.post);{let e=Math.max(0,1-(ne.r+ne.g+ne.b)/.06),t=J.uniforms.combine.uHazeGlow.value.setRGB(0,0,0),n=0;for(let e of B.lights){if(e.cat===`vehicle`||!e.on)continue;let r=e.intensity*(B.gains[e.cat]??1);t.r+=e.color.r*r,t.g+=e.color.g*r,t.b+=e.color.b*r,n+=r}n>0&&e>0?t.multiplyScalar(.06*e/n):t.setRGB(0,0,0)}_.toneMappingExposure=J.exposure}ye(y);let be=s.view||null,xe=new b({color:0xffffff,roughness:1,metalness:0}),Y=_.getContext(),Se=Y.getExtension(`EXT_disjoint_timer_query_webgl2`),X=null,Z=null,De=0,ke=0;function Ae(){if(Z&&Y.getQueryParameter(Z,Y.QUERY_RESULT_AVAILABLE)){if(!Y.getParameter(Se.GPU_DISJOINT_EXT)){let e=Y.getQueryParameter(Z,Y.QUERY_RESULT)/1e6;De=De?De*.9+e*.1:e}Y.deleteQuery(Z),Z=null}}let Q={on:!e.testMode&&s.warm!==`0`,registered:[],extras:null,watched:new WeakSet,seen:new WeakSet,fresh:[],waiting:[],hidden:[],built:0,held:0,primed:!1,compileMs:0,uploaded:0,gscene:new p,blank:new oe({colorWrite:!1,depthWrite:!1,depthTest:!1})},je={traverse(e){for(let t=0;t<Q.fresh.length;t++)e(Q.fresh[t])},traverseVisible(){}},Me=e=>(e.isMesh||e.isPoints||e.isLine||e.isSprite)&&e.material,Ne=e=>{let t=_.properties.get(e).currentProgram;return!t||t.isReady()},Pe=e=>Array.isArray(e.material)?e.material.every(Ne):Ne(e.material);function Fe(e){if(!Q.watched.has(e)){Q.watched.add(e),e.addEventListener(`childadded`,Ie),Me(e)&&Q.registered.push(e);for(let t of e.children)Fe(t)}}function Ie(e){Fe(e.child)}function Le(){let t=_.info.programs?_.info.programs.length:0;if(!(!Q.primed&&(window.__frames<3||e.assets?.pending>0))){if(Q.extras){for(let t of Q.extras)e.vehicles.remove(t);Q.extras=null}Q.primed||=(Re(),Fe(u),!0),Q.fresh.length=0;for(let e of Q.registered)Q.seen.has(e)||(Q.seen.add(e),Q.fresh.push(e));if(Q.registered.length=0,Q.fresh.length){let e=_.getRenderTarget();_.setRenderTarget(U);let n=performance.now();try{let e=_.compile(je,d,u);for(let t of e)if(t){for(let e in t){let n=t[e];n&&n.isTexture&&!n.isRenderTargetTexture&&n.image&&_.initTexture(n)}if(t.uniforms)for(let e in t.uniforms){let n=t.uniforms[e]&&t.uniforms[e].value;n&&n.isTexture&&!n.isRenderTargetTexture&&n.image&&!n.isDepthTexture&&_.initTexture(n)}}Q.gscene.clear();let t=new Set;for(let e of Q.fresh){if(!e.isMesh||!e.geometry||!e.geometry.attributes||!e.geometry.attributes.position)continue;let n=!0;for(let t=e;t;t=t.parent)if(!t.visible){n=!1;break}if(n&&e.parent||t.has(e.geometry))continue;t.add(e.geometry);let r=new te(e.geometry,Q.blank);r.frustumCulled=!1,Q.gscene.add(r)}Q.gscene.children.length&&(Q.uploaded+=Q.gscene.children.length,_.setRenderTarget(Ge),_.render(Q.gscene,We),Q.gscene.clear())}catch{}if(Q.compileMs=Math.max(Q.compileMs,performance.now()-n),_.setRenderTarget(e),(_.info.programs?_.info.programs.length:0)>t){Q.built+=_.info.programs.length-t;for(let e of Q.fresh)Pe(e)||Q.waiting.push({o:e,until:window.__frames+90})}}$.warmed=!Q.extras;for(let e=Q.waiting.length-1;e>=0;e--){let t=Q.waiting[e];window.__frames>t.until||Pe(t.o)?Q.waiting.splice(e,1):t.o.visible&&(t.o.visible=!1,Q.hidden.push(t.o),Q.held++)}}}function Re(){let t=e.vehicles;if(!t||!t.spawn)return;Q.extras=[];let n=new Set(t.list.map(e=>e.type));for(let e of t.types||[])if(!n.has(e))try{let n=t.spawn(e,{x:4e3+Q.extras.length*12,z:4e3,heading:0,parked:!0});n&&Q.extras.push(n)}catch{}let r=e.level.anchors?.player_car;if(r){let e=null,n=1e9;for(let i of t.list){if(!i.parked||i.isPolice)continue;let t=Math.hypot(i.pos.x-r.x,i.pos.z-r.z);t<n&&(n=t,e=i)}if(e&&n<6&&e.setDoor)try{e.setDoor(`L`,1e-4),e.setDoor(`L`,0)}catch{}}}function ze(){for(let e=0;e<Q.hidden.length;e++)Q.hidden[e].visible=!0;Q.hidden.length=0}let Be=!!s.prof,Ve={shadows:0,mirror:0,scene:0,post:0,tris:null,casc:``,spots:0,newPrograms:null},He=new Uint8Array(4),Ue=new Uint16Array(4),We=new M(5,1,.1,1);We.position.set(0,-9e3,0),We.lookAt(0,-9500,0),We.updateMatrixWorld();let Ge=new x(4,4,{type:S,depthBuffer:!0}),Ke=0;function qe(){let e=_.info.programs;if(!e||e.length===Ke)return;let t=e.slice(Ke).map(e=>({id:e.id,type:e.name,users:[]}));Ke=e.length,u.traverse(e=>{let n=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(let r of n){let n=_.properties.get(r).currentProgram,i=n&&t.find(e=>e.id===n.id);i&&i.users.length<3&&i.users.push((e.name||e.parent?.name||e.type)+`:`+(r.name||r.type)+(e.isSkinnedMesh?`:skinned`:``)+(e.isInstancedMesh?`:instanced`:``))}}),Ve.newPrograms=(Ve.newPrograms||[]).concat(t)}let Je=e=>{e?_.readRenderTargetPixels(e,0,0,1,1,Ue):(_.setRenderTarget(null),Y.readPixels(0,0,1,1,Y.RGBA,Y.UNSIGNED_BYTE,He))},Ye=(e,t,n)=>{Je(n);let r=performance.now();return Ve[e]=+(r-t).toFixed(2),Ve.tris[e]=_.info.render.triangles,Ve.tris[e+`Calls`]=_.info.render.calls,r},Xe=[],Ze=[],Qe=new k;function $e(){let t=le,n=t.lights;if(!t.tightN||!t.inTight)return;let r=!1;for(let e=t.tightN;e<n.length;e++)n[e].shadow.needsUpdate&&(r=!0);if(!r)return;Xe.length=0;let i=e.vehicles?.list,a=e.characters?.list;if(i)for(let e of i)!e.parked&&e.group&&e.group.visible&&Xe.push(e.group);if(a)for(let e of a)e.group&&e.group.visible&&Xe.push(e.group);Ze.length=0;for(let e of Xe)e.userData.runoffPass&&e.userData.runoffPass.shadow===!1||t.inTight(e.getWorldPosition(Qe),3.5)&&e.traverse(e=>{e.isMesh&&e.castShadow&&(e.castShadow=!1,Ze.push(e))});if(!Ze.length)return;let o=[];for(let e=0;e<t.tightN;e++)n[e].shadow.needsUpdate&&(n[e].shadow.needsUpdate=!1,o.push(n[e]));let s=B.spotPool.filter(e=>e.castShadow&&e.shadow.needsUpdate);for(let e of s)e.shadow.needsUpdate=!1;let c=_.getRenderTarget();We.layers.mask=d.layers.mask,_.setRenderTarget(Ge),_.render(u,We),_.setRenderTarget(c);for(let e of Ze)e.castShadow=!0;for(let e of o)e.shadow.needsUpdate=!0;for(let e of s)e.shadow.needsUpdate=!0;_.shadowMap.needsUpdate=!0}let et=4,tt=4,nt=4,rt=4,it=0,at=Number(s.upratio)>=.5&&Number(s.upratio)<=.95?Number(s.upratio):.7,ot=s.upscale===void 0?Ee:s.upscale!==`0`,st=[4,4,1],ct={value:1},lt={x:0,y:0};if((window.devicePixelRatio||1)>=1.5){let e=m,t=`
#ifndef RUNOFF_MIPB
#define RUNOFF_MIPB
uniform vec2 runoffMipBias;
#endif
`;e.map_fragment=e.map_fragment.replace(`texture2D( map, vMapUv )`,`texture2D( map, vMapUv, runoffMipBias.x )`),e.emissivemap_fragment=e.emissivemap_fragment.replace(`texture2D( emissiveMap, vEmissiveMapUv )`,`texture2D( emissiveMap, vEmissiveMapUv, runoffMipBias.x )`),e.map_pars_fragment=t+e.map_pars_fragment,e.emissivemap_pars_fragment=t+e.emissivemap_pars_fragment;for(let e in n){let t=n[e];t.uniforms&&/map_fragment|emissivemap_fragment/.test(t.fragmentShader)&&(t.uniforms.runoffMipBias={value:lt})}}let ut=!1,dt=[8,8],ft=()=>{let e=$.upscaling&&ut?Math.min(1,g(`mirrordrive`,.7)):1;q.setSize(dt[0]*e,dt[1]*e)};e.events?.on?.(`enter_vehicle`,()=>{ut=!0,ft()}),e.events?.on?.(`exit_vehicle`,()=>{ut=!1,ft()});let pt=s.jsign===`-1`?-1:1,mt=new f,ht=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r},$={kind:`full`,renderer:_,casterLayer:30,sun:le.sun,sunDir:C,sky:w,cascades:le,post:J,planar:ve?q:null,addLight:B.addLight,lights:B.lights,lightState:B.state,fogUniforms:N.uniforms,async setTod(e,t){await ie(e,t),ye(e)},preloadSkies(){for(let e of v.order)w.load(v.presets[e].sky.hdr).catch(()=>{})},resize(e,t,n=1){_.setPixelRatio(n),_.setSize(e,t,!1),et=Math.max(4,Math.floor(e*n)),tt=Math.max(4,Math.floor(t*n));let r=ot&&n>=1.5,i=r?n*at:n;$.upscaling=r,$.upscale=ot,ct.value=r?at:1,lt.x=r?Math.log2(at):0,st=[e,t,n],nt=r?Math.max(4,Math.floor(e*i)):et,rt=r?Math.max(4,Math.floor(t*i)):tt;let a=r?Math.min(V,g(`msaaup`,0)):n>=1.7?Math.min(V,g(`msaahi`,2)):V;U.samples!==a&&(U.samples=a,U.dispose()),U.setSize(nt,rt),W.setSize(nt,rt);let o=Math.min(i,g(`mirrorres`,1))*(c.planar||.5);dt=[e*o,t*o],ft(),J.setSize(et,tt,n,nt,rt),d.aspect=e/t,d.updateProjectionMatrix()},setPassMask(e,{mirror:t,shadow:n}={}){if(!e)return;let r=e.userData.runoffPass||(e.userData.runoffPass={mirror:!0,shadow:!0});t!==void 0&&!!t!==r.mirror&&(r.mirror=!!t,r.mirror?q.masked.delete(e):q.masked.add(e)),n!==void 0&&!!n!==r.shadow&&(r.shadow=!!n,e.traverse(e=>{e.isMesh&&(r.shadow?e.userData.runoffCast&&(e.castShadow=!0,e.userData.runoffCast=!1):e.castShadow&&=(e.userData.runoffCast=!0,!1))}))},upscale:ot,upscaling:!1,mipScale:ct,warmed:!(!e.testMode&&s.warm!==`0`),prewarm(e){e&&Q.on&&(e.frustumCulled=!1,Q.registered.push(e))},async finishWarmup(){let e=[..._.info.programs];for(;!Y.isContextLost()&&e.some(e=>!e.isReady());)await new Promise(requestAnimationFrame);if(Y.isContextLost())return;for(let t of e)t.getUniforms();let t=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);if(t){Y.flush();try{for(;Y.clientWaitSync(t,0,0)===Y.TIMEOUT_EXPIRED;)await new Promise(requestAnimationFrame)}finally{Y.deleteSync(t)}}},setUpscale(e){return ot=!!e,$.resize(st[0],st[1],st[2]),ot},setExposure(e){J.exposure=e,_.toneMappingExposure=e},setWasted(e,t,n){J.uniforms.comp.uWasted.value.set(e,t,n)},setDrain(e,t){let n=J.uniforms.comp;n.uDrain.value=Math.max(0,Math.min(1,e)),t&&n.uDrainTint.value.set(t[0],t[1],t[2])},setFog(e,t){u.fog.density=e,t!==void 0&&u.fog.color.set(t)},frame(){let t=performance.now();_.info.reset(),Se&&(Ae(),!Z&&(Be||s.bench||e.time.frame%60==0)&&(X=Y.createQuery(),Y.beginQuery(Se.TIME_ELAPSED_EXT,X))),d.updateMatrixWorld(),Q.on&&Le(),w.dome.position.copy(d.position),le.update(d,e.time.frame),B.update(d);let n=u.matrixWorldAutoUpdate;n&&(u.updateMatrixWorld(),u.matrixWorldAutoUpdate=!1),_.shadowMap.needsUpdate=!$.noShadowRedraw,e.time.frame>1&&!$.noShadowRedraw&&s.movershadow!==`0`&&$e();let r=0;Be&&(Ve.casc=le.lights.map(e=>+!!e.shadow.needsUpdate).join(``),Ve.spots=B.spotPool.filter(e=>e.castShadow&&e.shadow.needsUpdate).length,Ve.newPrograms=null,Ve.tris={},Je(U),r=performance.now(),We.layers.mask=(q.enabled?q.camera:d).layers.mask,_.setRenderTarget(Ge),_.render(u,We),r=Ye(`shadows`,r,Ge));let i,a;if(be===`shadow`){i=u.environmentIntensity,a=u.overrideMaterial,u.environmentIntensity=.12,u.overrideMaterial=xe,w.dome.visible=!1;for(let e of B.pointPool)e.intensity=0;for(let e of B.spotPool)e.intensity=0}let o=d.projectionMatrix.elements,c=o[8],l=o[9];if($.upscaling&&be!==`shadow`){let t=e.time.frame%16+1,n=ht(t,2)-.5,r=ht(t,3)-.5;o[8]-=pt*2*n/nt,o[9]-=pt*2*r/rt,J.jitter.set(n,r)}else J.jitter.set(0,0);be!==`shadow`&&q.enabled&&q.render(u,d),Be&&(r=Ye(`mirror`,r,q.target)),(e.time.frame%30==12||!K.roots.length&&e.time.frame%5==0)&&_e();let f=($.upscaling||s.taa!==`0`)&&!be&&K.roots.length>0&&s.fxsplit!==`0`;if(f&&d.layers.disable(6),_.setRenderTarget(U),_.clear(),_.render(u,d),be===`shadow`&&(u.environmentIntensity=i,u.overrideMaterial=a,w.dome.visible=!0),o[8]=c,o[9]=l,K.drawn=!1,ge.children.length=0,f)for(let e of K.roots){let t=e;for(;t&&t!==u&&t.visible;)t=t.parent;t===u&&ge.children.push(e)}if(ge.children.length){let e=d.layers.mask,t=_.autoClear,n=_.getClearAlpha();_.getClearColor(mt),d.layers.mask=64,_.autoClear=!1,_.setRenderTarget(W),_.setClearColor(0,0),_.clear(!0,!0,!1),G.material.uniforms.tDepth.value=U.depthTexture,_.render(G,pe);let r=K.pixel,i=r?r.value:0;r&&(r.value=i*Math.max(tt/rt,1/.7));let a=_.info.render.calls;_.render(ge,d),r&&(r.value=i),K.drawn=_.info.render.calls>a,d.layers.mask=e,_.autoClear=t,_.setClearColor(mt,n)}f&&d.layers.enable(6),Be&&(r=Ye(`scene`,r,U)),Q.on&&ze(),u.matrixWorldAutoUpdate=n,J.render(U,d,u,be,q,K.drawn?W.texture:null),_.setRenderTarget(null),Be&&(Ye(`post`,r,null),qe()),X&&=(Y.endQuery(Se.TIME_ELAPSED_EXT),Z=X,null);let p=performance.now()-t;ke=ke?ke*.9+p*.1:p},bench(t=40){let n=new Uint8Array(4);$.frame(0),Y.readPixels(0,0,1,1,Y.RGBA,Y.UNSIGNED_BYTE,n);let r=performance.now();for(let n=0;n<t;n++)e.time.frame++,$.frame(1/60);return Y.readPixels(0,0,1,1,Y.RGBA,Y.UNSIGNED_BYTE,n),it=+((performance.now()-r)/t).toFixed(2)},lastStages(){return Be?{...Ve}:null},stats(){let e=_.info;return{...it?{benchMs:it}:{},calls:e.render.calls,tris:e.render.triangles,geometries:e.memory.geometries,textures:e.memory.textures,programs:e.programs?.length||0,gpuMs:+De.toFixed(2),cpuMs:+ke.toFixed(2),lights:B.lights.length,halos:B.halo.count(),warmup:[Q.built,Q.held,+Q.compileMs.toFixed(1),Q.uploaded],pool:[B.pointPool.length,B.spotPool.length],cascades:le.lights.length,size:[et,tt],internal:[nt,rt],...s.lightdebug?{lightDebug:B.debug()}:{},fogWarm:D.toArray().map(e=>+e.toFixed(3)),fogCool:ne.toArray().map(e=>+e.toFixed(3))}}};return $}export{De as TRANSIENT_LAYER,ke as create};