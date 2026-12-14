import{bt as e,gt as t}from"./index-CxsWJM-c.js";import{t as n}from"./planar-DQj9FMut.js";var r=`
float wgHash( vec2 p ) { p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
float wgNoise( vec2 p ) {
	vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
	return mix( mix( wgHash( i ), wgHash( i + vec2( 1.0, 0.0 ) ), f.x ), mix( wgHash( i + vec2( 0.0, 1.0 ) ), wgHash( i + vec2( 1.0, 1.0 ) ), f.x ), f.y );
}
float wgFbm( vec2 p ) { float a = 0.5, s = 0.0; for ( int i = 0; i < 4; i ++ ) { s += a * wgNoise( p ); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
float wgPud; float wgFade; vec3 wgWN;
`;function i(i,{color:a=1842464,sidewalk:o=!1}={}){let s=new e({color:a,roughness:.5,metalness:0}),c=i.render&&i.render.planar?i.render.planar.uniforms:{tPlanar:{value:null},uPlanarMatrix:{value:new t},uPlanarOn:{value:0}};return s.defines={WG_SIDEWALK:+!!o},s.onBeforeCompile=e=>{e.uniforms.tPlanar=c.tPlanar,e.uniforms.uPlanarMatrix=c.uPlanarMatrix,e.uniforms.uPlanarOn=c.uPlanarOn,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWPos;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWPos;
`+n+r).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        {
          vec2 wp = vWPos.xz;
          wgFade = 1.0 / ( 1.0 + dot( vViewPosition, vViewPosition ) * 0.0025 );
          float low = wgFbm( wp * 0.19 + 4.0 ) + 0.22 * wgFbm( wp * 0.83 + 3.7 );
          float grain = wgNoise( wp * 55.0 ) * 0.6 + wgNoise( wp * 17.0 ) * 0.4;
          float damp = wgFbm( wp * 0.6 + 9.0 );
          #if WG_SIDEWALK == 1
            wgPud = smoothstep( 0.66, 0.74, low ) * 0.8;
            float joint = 1.0 - smoothstep( 0.0, 0.035, min( abs( fract( wp.x / 1.5 ) - 0.5 ), abs( fract( wp.y / 1.5 ) - 0.5 ) ) * 1.5 );
            roughnessFactor = mix( mix( 0.34, 0.62, damp ) + ( grain - 0.5 ) * 0.2 * wgFade, 0.04, wgPud );
            diffuseColor.rgb *= mix( 0.62 + 0.5 * damp + ( grain - 0.5 ) * 0.25 * wgFade, 0.5, wgPud ) * ( 1.0 - 0.45 * joint );
          #else
            wgPud = smoothstep( 0.615, 0.70, low );
            roughnessFactor = mix( mix( 0.16, 0.42, damp ) + ( grain - 0.5 ) * 0.22 * wgFade, 0.025, wgPud );
            diffuseColor.rgb *= mix( 0.7 + 0.5 * damp + ( grain - 0.5 ) * 0.5 * wgFade, 0.45, wgPud );
          #endif
          roughnessFactor = clamp( roughnessFactor, 0.02, 1.0 );
        }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec2 wp = vWPos.xz; const float e = 0.004;
          float h0 = wgNoise( wp * 110.0 ) + 0.5 * wgNoise( wp * 31.0 );
          float hx = wgNoise( ( wp + vec2( e, 0.0 ) ) * 110.0 ) + 0.5 * wgNoise( ( wp + vec2( e, 0.0 ) ) * 31.0 );
          float hz = wgNoise( ( wp + vec2( 0.0, e ) ) * 110.0 ) + 0.5 * wgNoise( ( wp + vec2( 0.0, e ) ) * 31.0 );
          vec2 g = vec2( hx - h0, hz - h0 ) / e * 0.0016 * ( 1.0 - wgPud ) * wgFade;
          wgWN = normalize( vec3( - g.x, 1.0, - g.y ) );
          vec3 up = inverseTransformDirection( normal, viewMatrix );
          if ( up.y > 0.5 ) normal = normalize( ( viewMatrix * vec4( wgWN, 0.0 ) ).xyz );
        }`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
        #if defined( RE_IndirectSpecular )
        {
          vec3 upN = inverseTransformDirection( geometryNormal, viewMatrix );
          float upF = smoothstep( 0.6, 0.95, upN.y );
          if ( uPlanarOn > 0.5 && upF > 0.0 ) {
            float j = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
            vec3 pr = samplePlanar( vWPos, vec3( wgWN.x, 0.0, wgWN.z ) * 0.12, material.roughness, j );
            radiance = mix( radiance, pr, upF );
          }
        }
        #endif`)},s.customProgramCacheKey=()=>`wetground`+ +!!o,s}var a=`
uniform float uRainRip;
vec2 wgRipple(vec2 p, float t) {
  vec2 n = vec2(0.0); const float CELL = 2.4;
  vec2 cell = floor(p * CELL);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 c = cell + vec2(float(i), float(j));
    float h = fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453), h2 = fract(h * 17.13 + 0.31);
    vec2 d = p - (c + vec2(h, h2)) / CELL;
    float ph = fract(t * (0.8 + 0.7 * h2) + h), r = length(d), R = ph * 0.36;
    float f = clamp((r - R) * 70.0, -3.14159, 3.14159);
    n += d / max(r, 1e-3) * sin(f) * (1.0 - ph) * (1.0 - ph);
  }
  return n;
}
`,o=`nt.xy += rip * 0.006 * water;`,s=`float pm = max(prA.r, max(prA.g, prA.b)), pmC = uRfCeil;`,c=`rfRoughM = mix(mix(rough, min(rough, uRfP2.y * 1.6), damp * 0.6), 0.022, water);`;function l(e){if(!e.mats||e.mats.isStub||!e.mats.get)return null;let t={value:0},n=!0;for(let r of[`asphalt_wet`,`sidewalk_concrete`,`curb`,`alley_concrete`,`road_paint_white`,`road_paint_yellow`]){if(!e.mats.names?.includes(r))continue;let i=e.mats.get(r),l=i.onBeforeCompile,u=i.customProgramCacheKey;i.userData.wgRipple||(i.userData.wgRipple=!0,i.onBeforeCompile=(e,r)=>{l.call(i,e,r),!e.fragmentShader.includes(o)||!e.fragmentShader.includes(c)||!e.fragmentShader.includes(s)?(n&&console.warn(`[wetground] road shader changed: no rain rings in puddles`),n=!1):(e.uniforms.uRainRip=t,e.fragmentShader=(a+e.fragmentShader).replace(o,o+`
    nt.xy += wgRipple(xz, uTime) * 0.22 * water * uRainRip;`).replace(c,c+`
  rfRoughM = mix(rfRoughM, max(rfRoughM, 0.19), uRainRip * (1.0 - water));`).replace(s,`pr *= 1.0 - 0.35 * uRainRip * (1.0 - rfWater);
  `+s))},i.customProgramCacheKey=()=>(u?u.call(i):``)+`|wgrip`,i.needsUpdate=!0)}return t}export{i as n,l as t};