import{Ft as e,L as t,R as n,Rt as r,Wt as i,_t as a,f as o,ut as s,x as c,zt as l}from"./index-CxsWJM-c.js";var u=`./assets/core/belfast_sunset_puresky/belfast_sunset_puresky_2k.hdr`;async function d(d,f=u){let p=new Map;async function m(n){if(p.has(n))return p.get(n);let r=await d.assets.hdr(n);r.mapping=300,r.wrapS=e,r.wrapT=t,r.minFilter=s,r.magFilter=s,r.generateMipmaps=!1,r.needsUpdate=!0;let i=o(r,n!==u),a={url:n,tex:r,sunUV:i,elevation:(r.flipY?i.v-.5:.5-i.v)*Math.PI};return p.set(n,a),a}let h=await m(f),g=h.tex,_=h.sunUV,[v,,y]=d.level.sun.dir,b=Math.atan2(y,v),x=(_.u-.5)*Math.PI*2,S={uMap:{value:g},uRot:{value:b-x},uFlipV:{value:+!g.flipY},uIntensity:{value:.5},uHorizon:{value:new n(6969966)},uMap2:{value:g},uRot2:{value:0},uFlipV2:{value:0},uMix:{value:0},uK2:{value:1},uSat:{value:1},uCon:{value:1}},C=new l({uniforms:S,side:1,depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!0,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
        gl_Position = vec4(p.xy, p.w, p.w);
      }`,fragmentShader:`
      uniform sampler2D uMap; uniform float uRot; uniform float uFlipV; uniform float uIntensity; uniform vec3 uHorizon;
      uniform sampler2D uMap2; uniform float uRot2; uniform float uFlipV2; uniform float uMix; uniform float uK2; uniform float uSat; uniform float uCon;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float u = (atan(d.z, d.x) - uRot) / 6.28318530718 + 0.5;
        float v = asin(clamp(d.y, -1.0, 1.0)) / 3.14159265359 + 0.5;
        v = mix(v, 1.0 - v, uFlipV);
        // Below the horizon the pure-sky HDRI is a mirrored smear; fade it to haze instead.
        vec3 c = texture2D(uMap, vec2(u, clamp(v, 0.0, 1.0))).rgb;
        if (uMix > 0.001) {
          float u2 = (atan(d.z, d.x) - uRot2) / 6.28318530718 + 0.5, v2 = asin(clamp(d.y, -1.0, 1.0)) / 3.14159265359 + 0.5;
          v2 = mix(v2, 1.0 - v2, uFlipV2);
          c = mix(c, texture2D(uMap2, vec2(u2, clamp(v2, 0.0, 1.0))).rgb * uK2, uMix);
        }
        if (uSat != 1.0 || uCon != 1.0) {
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          c = max(mix(vec3(l), c, uSat), 0.0);
          float lc = pow(max(l, 1e-4), uCon) * pow(0.25, 1.0 - uCon);      // contrast about a quarter of the sky's white
          c *= lc / max(l, 1e-4);
        }
        float below = 1.0 - smoothstep(-0.12, 0.0, d.y);
        c = mix(c, uHorizon * 0.35, below);
        gl_FragColor = vec4(c * uIntensity, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),w=new a(new i(1,96,64),C);w.name=`sky_dome`,w.frustumCulled=!1,w.renderOrder=1e3;function T(e){let t=new c(e),n=new r,i=C.clone();i.uniforms={...S,uIntensity:{value:1}},i.toneMapped=!1;let o=new a(w.geometry,i);o.scale.setScalar(50),n.add(o);let s=e.toneMapping;e.toneMapping=0;let l=t.fromScene(n,0,.1,200);return e.toneMapping=s,t.dispose(),i.dispose(),l.texture}let E={dome:w,uniforms:S,buildEnv:T,sunUV:_,hdr:g,elevation:h.elevation,load:m,use(e,t){S.uMap.value=e.tex,S.uFlipV.value=+!e.tex.flipY,S.uRot.value=t-(e.sunUV.u-.5)*Math.PI*2,E.hdr=e.tex,E.sunUV=e.sunUV,E.elevation=e.elevation},overlay(e,t,n,r=1){e&&(S.uMap2.value=e.tex,S.uFlipV2.value=+!e.tex.flipY,S.uRot2.value=t-(e.sunUV.u-.5)*Math.PI*2),S.uMix.value=e?n:0,S.uK2.value=r}};return E}export{d as t};