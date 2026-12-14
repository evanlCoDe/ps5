import{C as e,S as t,w as n}from"./index-CxsWJM-c.js";var r=new Float32Array(3),i=e=>`vec3( ${e[0].toFixed(5)}, ${e[1].toFixed(5)}, ${e[2].toFixed(5)} )`;function a({sunDir:e,warm:t,falloff:n=.03,base:r=.3,near:a=70},o=!1){let s=o?`fogSun`:i(e),c=o?`fogWarm`:i(t),l=o?`	col += fogGlow;
`:``;return`
vec4 runoffFog( vec3 ray, float camY, vec3 baseCol, float dens ) {
	float d = length( ray );
	vec3 dir = ray / max( d, 1e-4 );
	float y0 = abs( camY );
	float t = ${n.toFixed(5)} * ( ( camY + ray.y ) - y0 );
	float hInt = abs( t ) > 1e-3 ? ( 1.0 - exp( - t ) ) / t : 1.0 - 0.5 * t;
	// the air right in front of the lens is clear: haze builds with distance (little over the first
	// 60 m, full strength down the street canyon), so it gives depth without veiling the foreground
	float dEff = d * d / ( d + ${a.toFixed(1)} );
	float tau = dens * dEff * ( ${r.toFixed(4)} + ${(1-r).toFixed(4)} * exp( - ${n.toFixed(5)} * y0 ) * hInt );
	float f = 1.0 - exp( - tau );
	float mu = dot( dir, ${s} );
	float w = pow( clamp( mu * 0.5 + 0.5, 0.0, 1.0 ), 3.0 );
	vec3 col = mix( baseCol, ${c}, w * 0.9 );
	col += ${c} * pow( clamp( mu, 0.0, 1.0 ), 12.0 ) * 0.9;
	// haze low over the street is denser and catches more of the ground lights than haze up high
	col *= 1.0 - 0.25 * clamp( ( camY + ray.y ) / 120.0, 0.0, 1.0 );
${l}	return vec4( col, f );
}
`}function o(i){let o=t,s=new Float32Array(i.sunDir),c=new Float32Array(i.warm),l=()=>({fogSun:{value:s},fogWarm:{value:c},fogGlow:{value:r}});Object.assign(n.fog,l());for(let t in e){let n=e[t].uniforms;n&&n.fogColor&&Object.assign(n,l())}return o.fog_pars_vertex=`
#ifdef USE_FOG
	varying float vFogDepth;
	varying vec3 vFogRay;
#endif
`,o.fog_vertex=`
#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
	vFogRay = mvPosition.xyz * mat3( viewMatrix );
#endif
`,o.fog_pars_fragment=`
#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	varying vec3 vFogRay;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
	uniform vec3 fogSun;
	uniform vec3 fogWarm;
	uniform vec3 fogGlow;
	${a(i,!0)}
#endif
`,o.fog_fragment=`
#ifdef USE_FOG
	#ifdef FOG_EXP2
		vec4 runoffFogV = runoffFog( vFogRay, cameraPosition.y, fogColor, fogDensity );
	#else
		vec4 runoffFogV = runoffFog( vFogRay, cameraPosition.y, fogColor, 3.0 / max( fogFar, 1.0 ) );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, runoffFogV.rgb, runoffFogV.a );
#endif
`,{fogSun:s,fogWarm:c,uniforms:l()}}export{a as n,o as r,r as t};