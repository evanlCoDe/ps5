import{$ as e,At as t,Et as n,Ft as r,Lt as i,N as a,R as o,U as s,Ut as c,_t as l,at as u,dt as d,it as f,j as p,on as m,q as h,rt as g,sn as _,st as v,ut as y,vt as b,zt as x}from"./index-CxsWJM-c.js";import{t as S}from"./wetground-DNgPXTg3.js";function C(e){let t={uLPos:{value:[]},uLCol:{value:[]},uLDir:{value:[]},uAmbient:{value:new o(.17,.15,.2)},uSunDir:{value:new m(...e.level.sun.dir).normalize()},uSunCol:{value:new o(e.level.sun.color).multiplyScalar(e.level.sun.intensity)},uFogCol:{value:new o(7234680)},uFogParams:{value:new _(0,0,0,0)},uTime:{value:0},uPixel:{value:.001},uWind:{value:new m(.32,0,.14)},uNoise:{value:w(e)}};for(let e=0;e<12;e++)t.uLPos.value.push(new _(0,-999,0,1)),t.uLCol.value.push(new _(0,0,0,-2)),t.uLDir.value.push(new _(0,-1,0,1));let n=Array(12).fill(null),r=new Float32Array(12),i=new m,a=new m,s=new o(7234680),c=new o;function l(){let o=e.camera;o.getWorldDirection(a),i.copy(o.position).addScaledVector(a,7);let l=e.render&&e.render.lights,u=0;if(l&&l.length){for(let e=0;e<12;e++)n[e]=null,r[e]=0;for(let e=0;e<l.length;e++){let t=l[e];if(!t||!t.on||!((t._i??t.intensity)>0)||!t.pos)continue;let a=t.pos.x-i.x,o=t.pos.y-i.y,s=t.pos.z-i.z,c=a*a+o*o+s*s,d=t.distance>0?t.distance:40;if(c>(d+30)*(d+30))continue;let f=Math.sqrt(t._i??t.intensity)/(c+40),p=u<12?u:11;if(!(u>=12&&f<=r[p])){for(;p>0&&r[p-1]<f;)n[p]=n[p-1],r[p]=r[p-1],p--;n[p]=t,r[p]=f,u<12&&u++}}}for(let e=0;e<12;e++){let r=e<u?n[e]:null,i=t.uLPos.value[e],a=t.uLCol.value[e],o=t.uLDir.value[e];if(!r){a.set(0,0,0,-2),i.set(0,-999,0,1);continue}i.set(r.pos.x,r.pos.y,r.pos.z,r.distance>0?r.distance:40);let s=r.color,c=r._i??r.intensity,l=r.type===`spot`&&r.dir,d=r.angle??.6,f=r.penumbra??.5;a.set(s.r*c,s.g*c,s.b*c,l?Math.cos(d):-2),l&&o.set(r.dir.x,r.dir.y,r.dir.z,Math.cos(d*(1-f)))}e.render?.sunDir&&t.uSunDir.value.copy(e.render.sunDir),e.render?.sun?.isLight&&t.uSunCol.value.copy(e.render.sun.color).multiplyScalar(e.render.sun.intensity);let d=e.scene.fog;d&&d.isFogExp2?(t.uFogCol.value.copy(d.color),t.uFogParams.value.set(d.density,0,0,1)):d&&d.isFog?(t.uFogCol.value.copy(d.color),t.uFogParams.value.set(0,d.near,d.far,2)):(t.uFogCol.value.copy(s),t.uFogParams.value.set(0,0,0,0)),c.copy(t.uFogCol.value).multiplyScalar(1.25),t.uAmbient.value.copy(c),t.uTime.value=e.time.t;let f=e.renderer&&e.renderer.domElement&&e.renderer.domElement.height||1080;t.uPixel.value=2*Math.tan((o.userData.vfov??o.fov)*Math.PI/180/2)/f}return{uniforms:t,update:l}}function w(e){let n=e.rng.fork(`fx-noise`),i=new Uint8Array(65536);for(let e=0;e<3;e++){let t=e===2?[[16,.6],[32,.4]]:[[4,.5],[8,.27],[16,.15],[32,.08]],r=new Float32Array(16384);for(let[e,i]of t){let t=new Float32Array(e*e);for(let e=0;e<t.length;e++)t[e]=n();for(let n=0;n<128;n++)for(let a=0;a<128;a++){let o=a/128*e,s=n/128*e,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=(c+1)%e,p=(l+1)%e,m=t[l*e+c],h=t[l*e+f],g=t[p*e+c],_=t[p*e+f];r[n*128+a]+=i*(m+(h-m)*u+(g-m)*d+(m-h-g+_)*u*d)}}let a=1e9,o=-1e9;for(let e=0;e<r.length;e++)a=Math.min(a,r[e]),o=Math.max(o,r[e]);for(let t=0;t<r.length;t++)i[t*4+e]=Math.round(255*(r[t]-a)/(o-a))}for(let e=0;e<16384;e++)i[e*4+3]=255;let a=new s(i,128,128,t);return a.wrapS=a.wrapT=r,a.magFilter=y,a.minFilter=d,a.generateMipmaps=!0,a.colorSpace=``,a.needsUpdate=!0,a}var T=`
  #define FX_MAXL 12
  uniform vec4 uLPos[FX_MAXL]; uniform vec4 uLCol[FX_MAXL]; uniform vec4 uLDir[FX_MAXL];
  uniform vec3 uAmbient; uniform vec3 uSunDir; uniform vec3 uSunCol;
  // Candela arriving at wp from the nearby lamps (inverse square, windowed to the cut-off).
  vec3 fxLight(vec3 wp) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < FX_MAXL; i++) {
      vec3 d = uLPos[i].xyz - wp; float d2 = dot(d, d);
      float cut = uLPos[i].w; float q = d2 / (cut * cut);
      float att = clamp(1.0 - q * q, 0.0, 1.0); att = att * att / (d2 + 2.0);
      float sc = uLCol[i].w;
      if (sc > -1.5) att *= smoothstep(sc, uLDir[i].w, dot(normalize(-d), uLDir[i].xyz));
      sum += uLCol[i].rgb * att;
    }
    return sum;
  }
  // Same, for fine water droplets, which throw most of the light onward: a lamp behind the
  // mist (seen from v, the direction to the eye) lights it several times more than one beside the eye.
  vec3 fxLightMist(vec3 wp, vec3 v) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < FX_MAXL; i++) {
      vec3 d = uLPos[i].xyz - wp; float d2 = dot(d, d);
      float cut = uLPos[i].w; float q = d2 / (cut * cut);
      float att = clamp(1.0 - q * q, 0.0, 1.0); att = att * att / (d2 + 1.0);
      float sc = uLCol[i].w; vec3 l = d * inversesqrt(d2 + 1e-6);
      if (sc > -1.5) att *= smoothstep(sc, uLDir[i].w, dot(-l, uLDir[i].xyz));
      float f = max(dot(-l, v), 0.0); f *= f;
      sum += uLCol[i].rgb * att * (0.35 + 2.4 * f * f);
    }
    return sum;
  }
  // Same, for a surface with a normal.
  vec3 fxLightN(vec3 wp, vec3 n) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < FX_MAXL; i++) {
      vec3 d = uLPos[i].xyz - wp; float d2 = dot(d, d);
      float cut = uLPos[i].w; float q = d2 / (cut * cut);
      float att = clamp(1.0 - q * q, 0.0, 1.0); att = att * att / (d2 + 0.05);
      float sc = uLCol[i].w; vec3 l = d * inversesqrt(d2 + 1e-6);
      if (sc > -1.5) att *= smoothstep(sc, uLDir[i].w, dot(-l, uLDir[i].xyz));
      sum += uLCol[i].rgb * att * max(dot(n, l), 0.0);
    }
    return sum;
  }
`,E=`
  uniform vec4 uFogParams;
  float fxFog(float dist) {
    if (uFogParams.w < 0.5) return 0.0;
    if (uFogParams.w < 1.5) return 1.0 - exp(-uFogParams.x * uFogParams.x * dist * dist);
    return smoothstep(uFogParams.y, uFogParams.z, dist);
  }
`,D=`
  uniform float uPixel;
  // returns world position; q is the corner in -1..1; thin streaks never get narrower than a pixel
  vec3 fxQuad(vec3 c, float size, vec3 axis, float rot, float orient, vec2 q, out float thinFade) {
    thinFade = 1.0;
    vec3 toCam = cameraPosition - c; float dist = length(toCam);
    if (orient < 0.5) {
      vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
      vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
      float cs = cos(rot), sn = sin(rot);
      vec2 p = vec2(q.x * axis.x, q.y * axis.y);
      p = vec2(p.x * cs - p.y * sn, p.x * sn + p.y * cs);
      return c + (right * p.x + up * p.y) * size;
    } else if (orient < 1.5) {
      float len = length(axis);
      vec3 a = len > 1e-5 ? axis / len : vec3(0.0, 1.0, 0.0);
      vec3 side = cross(a, toCam); float sl = length(side);
      side = sl > 1e-5 ? side / sl : vec3(1.0, 0.0, 0.0);
      float minW = dist * uPixel * 0.7; float w = size;
      if (w < minW) { thinFade = w / minW; w = minW; }
      return c + a * (max(len, w) * q.y) + side * (w * q.x);
    } else {
      vec3 n = normalize(axis);
      vec3 t = normalize(abs(n.y) > 0.99 ? cross(n, vec3(1.0, 0.0, 0.0)) : cross(vec3(0.0, 1.0, 0.0), n));
      vec3 b = cross(n, t);
      float cs = cos(rot), sn = sin(rot);
      vec2 p = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs);
      return c + (t * p.x + b * p.y) * size;
    }
  }
`,O=`
  precision highp float;
  uniform sampler2D uNoise; uniform vec3 uFogCol; uniform float uTime;
  varying vec2 vUv; varying vec4 vColor; varying vec4 vMisc; varying vec4 vExtra; varying vec4 vPlane; varying vec3 vWorld; varying vec3 vLit; varying float vFog;
  void main() {
    vec2 q = vUv * 2.0 - 1.0; float r = length(q);
    float shape = vMisc.x, age = vMisc.y, seed = vMisc.z, addMix = vMisc.w;
    float a = 0.0; vec3 c = vColor.rgb * vLit;
    if (shape < 0.5) {
      vec2 nu = q * 0.21 + vec2(seed * 13.7, seed * 7.3);
      float n1 = texture2D(uNoise, nu + vec2(0.0, -age * 0.10)).r;
      float n2 = texture2D(uNoise, nu * 2.7 + vec2(age * 0.13, 0.0)).g;
      float n = smoothstep(0.22, 0.78, n1 * 0.62 + n2 * 0.38);
      float body = (1.0 - smoothstep(0.15, 1.0, r + (0.5 - n) * 0.75)) * (1.0 - smoothstep(0.72, 0.98, r));
      float er = vExtra.z;
      a = er >= 0.0 ? smoothstep(0.02, 0.5, body * (0.5 + 1.0 * n) - er * 0.5)        // billows with a defined edge that erode into wisps
                    : body * smoothstep(-er - 0.2, -er + 0.3, n + body * 0.25);         // negative erosion: soft mist with no edge
      c *= 0.7 + 0.6 * n;
    } else if (shape < 1.5) {
      float gx = exp(-q.x * q.x * 5.0), gy = 1.0 - q.y * q.y;
      a = gx * gy * gy * (1.0 - smoothstep(0.7, 1.0, abs(q.x)));
      c *= 0.55 + 1.5 * gx * gx;                       // hot core
    } else if (shape < 2.5) {
      float th = atan(q.y, q.x);
      float n = texture2D(uNoise, vec2(th * 0.159 + seed * 3.0, seed * 5.1)).r;
      float n2 = texture2D(uNoise, vec2(th * 0.477 + seed, 0.3 + seed * 2.0)).g;
      float reach = 0.25 + 0.75 * pow(n, 1.6) * (0.6 + 0.4 * n2);     // irregular petals
      float core = exp(-r * r * 22.0);
      float petals = (1.0 - smoothstep(reach * 0.25, reach, r)) * (0.35 + 0.65 * n2);
      a = clamp(core * 1.4 + petals, 0.0, 1.6) * (1.0 - smoothstep(0.85, 1.0, r));
      c *= vec3(1.0, mix(1.0, 0.5, smoothstep(0.08, 0.7, r)), mix(1.0, 0.22, smoothstep(0.05, 0.6, r)));
      c = mix(c, c * vec3(1.6, 1.5, 1.3) + vec3(1.0), core);            // white-hot centre, orange ragged edge
    } else if (shape < 3.5) {
      float w = mix(0.4, 0.14, age);
      float ring = 1.0 - smoothstep(0.0, w, abs(r - (1.0 - w))); ring *= ring;
      float n = texture2D(uNoise, q * 0.3 + seed).r;
      a = ring * (0.25 + 0.75 * smoothstep(0.25, 0.7, n));
    } else if (shape < 4.5) {
      float tw = 0.5 + 0.5 * sin(age * 60.0 + seed * 40.0);              // tumbling: catches light and loses it
      vec2 p = abs(q); float d = max(p.x * 1.0 + p.y * 0.55, p.y);
      a = 1.0 - smoothstep(0.7, 0.95, d);
      c *= mix(1.0, 0.25 + 2.2 * tw * tw, vExtra.z);
    } else {
      // A shaft of light in damp air, seen from the side: the lamp is at the q.y = -1 end, the
      // shaft widens and thins toward the other, and the mist drifting through it is uneven.
      float s = clamp(vUv.y, 0.0, 1.0), w0 = max(vExtra.z, 0.01);
      float w = mix(w0, 1.0, s), x = q.x / w;
      float prof = exp(-x * x * 2.8) * (1.0 - smoothstep(0.7, 1.0, abs(x)));
      float along = smoothstep(0.0, 0.035, s) * pow(1.0 - s, 1.2) * (0.36 + 0.64 * pow(w0 / w, 0.8));
      vec2 nu = vWorld.xz * 0.045 + vec2(vWorld.y * 0.06, seed * 3.0);
      float n = texture2D(uNoise, nu + vec2(uTime * 0.011, uTime * 0.004)).r * 0.6 + texture2D(uNoise, nu * 2.9 - vec2(uTime * 0.017, 0.0)).g * 0.4;
      a = prof * along * (0.62 + 0.76 * smoothstep(0.15, 0.85, n));
    }
    a *= vColor.a;
    // soft meeting with the ground and with one wall plane
    float soft = vExtra.y;
    if (soft > 0.0) {
      a *= smoothstep(0.0, soft, vWorld.y - vExtra.w);
      a *= clamp((dot(vWorld, vPlane.xyz) + vPlane.w) / soft, 0.0, 1.0);
    }
    if (a < 0.003) discard;
    c = mix(c, uFogCol * (1.0 - addMix), vFog);
    a *= 1.0 - vFog * addMix;
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1.0 - addMix));
  }
`,k=`
  vec3 fxParticleLit(vec3 wp, float emis) {
    if (emis > 0.999) return vec3(1.0);
    vec3 v = normalize(cameraPosition - wp);
    float fwdScatter = pow(max(dot(-v, uSunDir), 0.0), 6.0);      // looking toward the afterglow
    if (emis < 0.0) {
      // Fine water mist (emis = -gain): close to invisible in flat light, it glows in the colour
      // of whatever lamp is behind it, and never burns out to a white card.
      // emis <= -1.5 is steam: denser than spray, so it carries more of the lamp's colour. Spray
      // takes only a trace of it: most of what reaches the eye off fine droplets is the grey air.
      float steam = step(emis, -1.5);
      vec3 lamps = fxLightMist(wp, v) * mix(0.045, 0.13, steam);
      float lum = dot(lamps, vec3(0.3, 0.55, 0.15));
      lamps = mix(vec3(lum), lamps, mix(0.4, 0.8, steam));
      // water in the air is lit by the whole dusk sky, which the fog colour alone undersells
      if (steam > 0.5) {
        // steam is a dense white cloud: lit by the sky and the haze, by the sun (strongly forward, so a plume
        // between the eye and a low sun glows gold) and by every lamp and screen near it, in their colours
        vec3 ms = uAmbient * 1.5 + vec3(0.15, 0.155, 0.17) + lamps * 0.75 + uSunCol * (0.022 + 0.11 * fwdScatter);
        return ms / (1.0 + 0.6 * max(ms.r, max(ms.g, ms.b)));
      }
      vec3 m = uAmbient * 0.9 + vec3(0.2, 0.21, 0.25) + lamps + uSunCol * (0.008 + 0.05 * fwdScatter);
      // spray is held to a narrow band of brightness: it never burns out under a headlamp, and
      // never drops to nothing between the lamps
      return m / (0.4 + 2.0 * max(m.r, max(m.g, m.b))) * -emis;
    }
    vec3 lit = uAmbient + fxLight(wp) * 0.085 + uSunCol * (0.012 + 0.05 * fwdScatter);
    return mix(lit, vec3(1.0), emis);
  }
`;function A(){let e=new f;return e.setAttribute(`position`,new p(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e.boundingSphere=new c(new m,1e6),e}function j(e,t,n=O){return new x({uniforms:e,vertexShader:t,fragmentShader:n,transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,toneMapped:!0,fog:!1})}var M={PX:0,PY:1,PZ:2,VX:3,VY:4,VZ:5,AGE:6,LIFE:7,S0:8,S1:9,DRAG:10,GRAV:11,ROT:12,ROTV:13,R:14,G:15,B:16,A:17,CODE:18,ADD:19,EMIS:20,SOFT:21,ER0:22,ER1:23,FLOOR:24,BOUNCE:25,FADEIN:26,STRETCH:27,SEED:28,PNX:29,PNY:30,PNZ:31,PND:32,WINDK:33,COOL:34,AX:35,AY:36,AZ:37,SPOW:38,AOUT:39,GLINT:40,WOB:41},N=42,P=24,F={PUFF:0,DOT:1,STAR:2,RING:3,CHIP:4,BEAM:5},I={FACE:0,STRETCH:1,PLANE:2},L=`
  attribute vec4 iPosSize; attribute vec4 iAxis; attribute vec4 iColor; attribute vec4 iMisc; attribute vec4 iPlane; attribute vec4 iExtra;
  varying vec2 vUv; varying vec4 vColor; varying vec4 vMisc; varying vec4 vExtra; varying vec4 vPlane; varying vec3 vWorld; varying vec3 vLit; varying float vFog;
  ${T} ${E} ${D} ${k}
  void main() {
    float orient = floor(iMisc.x / 8.0 + 0.01); float shape = iMisc.x - orient * 8.0;
    vec2 q = position.xy; float thin;
    vec3 wp = fxQuad(iPosSize.xyz, iPosSize.w, iAxis.xyz, iAxis.w, orient, q, thin);
    if (shape > 4.5) {                                    // a shaft of light: gone when looked at end-on, and at a distance
      vec3 tc = cameraPosition - iPosSize.xyz; float dc = length(tc);
      thin = (1.0 - smoothstep(0.78, 0.97, abs(dot(normalize(iAxis.xyz), tc / dc)))) * (1.0 - smoothstep(45.0, 70.0, dc));
    }
    vUv = q * 0.5 + 0.5;
    vMisc = vec4(shape, iMisc.y, iMisc.z, iMisc.w); vExtra = iExtra; vPlane = iPlane; vWorld = wp;
    vLit = fxParticleLit(mix(iPosSize.xyz, wp, 0.5), iExtra.x);
    vec4 mv = viewMatrix * vec4(wp, 1.0);
    float dist = length(mv.xyz);
    vFog = fxFog(dist);
    float nearFade = shape < 0.5 ? smoothstep(0.15, 0.3 + iPosSize.w * 1.2, length(cameraPosition - iPosSize.xyz)) : 1.0;
    vColor = vec4(iColor.rgb, iColor.a * thin * nearFade);
    gl_Position = projectionMatrix * mv;
  }
`;function ee(e,t,n=3072){let r=new Float32Array(n*N),i=new Float32Array(n*P),a=0,o=A(),s=new u(i,P,1);s.setUsage(h),[`iPosSize`,`iAxis`,`iColor`,`iMisc`,`iPlane`,`iExtra`].forEach((e,t)=>o.setAttribute(e,new v(s,4,t*4))),o.instanceCount=0;let c=j(t.uniforms,L),d=new l(o,c);d.name=`fx_particles`,d.frustumCulled=!1,d.renderOrder=20,d.visible=!1,d.castShadow=!1,d.receiveShadow=!1;function f(e,t,i,o,s,c,l,u,d,f,p,m,h,g,_){if(a>=n||!(l>0)||!Number.isFinite(e+t+i+o+s+c+u+d))return-1;let v=a*N;return a++,r[v]=e,r[v+1]=t,r[v+2]=i,r[v+3]=o,r[v+4]=s,r[v+5]=c,r[v+M.AGE]=0,r[v+M.LIFE]=l,r[v+M.S0]=u,r[v+M.S1]=d,r[v+M.DRAG]=0,r[v+M.GRAV]=0,r[v+M.ROT]=0,r[v+M.ROTV]=0,r[v+M.R]=f,r[v+M.G]=p,r[v+M.B]=m,r[v+M.A]=h,r[v+M.CODE]=g+8*(_||0),r[v+M.ADD]=0,r[v+M.EMIS]=0,r[v+M.SOFT]=0,r[v+M.ER0]=.1,r[v+M.ER1]=.75,r[v+M.FLOOR]=-1e4,r[v+M.BOUNCE]=-1,r[v+M.FADEIN]=.001,r[v+M.STRETCH]=.02,r[v+M.SEED]=0,r[v+M.PNX]=0,r[v+M.PNY]=0,r[v+M.PNZ]=0,r[v+M.PND]=1e4,r[v+M.WINDK]=0,r[v+M.COOL]=0,r[v+M.AX]=1,r[v+M.AY]=1,r[v+M.AZ]=0,r[v+M.SPOW]=.5,r[v+M.AOUT]=1,r[v+M.GLINT]=0,r[v+M.WOB]=0,v}function p(e){let n=t.uniforms.uWind.value,c=n.x,l=n.z,u=0;for(;u<a;){let t=u*N,n=r[t+M.AGE]+e,o=r[t+M.LIFE];if(n>=o){a--,u!==a&&r.copyWithin(t,a*N,a*N+N);continue}r[t+M.AGE]=n;let s=u*P;if(n<0){i[s+11]=0,i[s+3]=0,i[s+12]=0,u++;continue}let d=n/o,f=r[t+3],p=r[t+4],m=r[t+5],h=r[t+M.DRAG];if(h>0){let t=Math.exp(-h*e);f*=t,p*=t,m*=t}p-=r[t+M.GRAV]*e;let g=r[t+M.WINDK];if(g>0){let t=Math.min(1,g*e);f+=(c-f)*t,m+=(l-m)*t}let _=r[t+M.WOB];if(_>0){let i=n*1.9+r[t+M.SEED]*40;f+=Math.sin(i)*_*e,m+=Math.cos(i*1.3)*_*e}let v=r[t]+f*e,y=r[t+1]+p*e,b=r[t+2]+m*e,x=r[t+M.BOUNCE],S=r[t+M.FLOOR];x>=0&&y<S+.006&&p<0&&(y=S+.006,x===0?r[t+M.AGE]=o:p<-.5?(p=-p*x,f*=.62,m*=.62):(p=0,f*=.8,m*=.8)),r[t]=v,r[t+1]=y,r[t+2]=b,r[t+3]=f,r[t+4]=p,r[t+5]=m;let C=r[t+M.SPOW],w=C===.5?Math.sqrt(d):C===1?d:d**+C,T=r[t+M.S0]+(r[t+M.S1]-r[t+M.S0])*w,E=r[t+M.AOUT],D=1-d,O=r[t+M.A]*Math.min(1,d/r[t+M.FADEIN])*(E===1?D:E===2?D*D:D**+E),k=r[t+M.ROT]+r[t+M.ROTV]*e;r[t+M.ROT]=k;let A=r[t+M.CODE],j=A/8|0;if(i[s]=v,i[s+1]=y,i[s+2]=b,i[s+3]=T,j===1){let e=r[t+M.STRETCH];e<0?(i[s+4]=r[t+M.AX],i[s+5]=r[t+M.AY],i[s+6]=r[t+M.AZ]):(i[s+4]=f*e,i[s+5]=p*e,i[s+6]=m*e)}else i[s+4]=r[t+M.AX],i[s+5]=r[t+M.AY],i[s+6]=r[t+M.AZ];i[s+7]=k;let F=r[t+M.COOL];if(F>0){let e=1-d*F,n=e>0?e:0;i[s+8]=r[t+M.R]*(.55+.45*n),i[s+9]=r[t+M.G]*n*(.5+.5*n),i[s+10]=r[t+M.B]*n*n*n}else i[s+8]=r[t+M.R],i[s+9]=r[t+M.G],i[s+10]=r[t+M.B];i[s+11]=O,i[s+12]=A,i[s+13]=d,i[s+14]=r[t+M.SEED],i[s+15]=r[t+M.ADD],i[s+16]=r[t+M.PNX],i[s+17]=r[t+M.PNY],i[s+18]=r[t+M.PNZ],i[s+19]=r[t+M.PND];let I=A-j*8;i[s+20]=r[t+M.EMIS],i[s+21]=r[t+M.SOFT]*T,i[s+22]=I===4?r[t+M.GLINT]:r[t+M.ER0]+(r[t+M.ER1]-r[t+M.ER0])*d,i[s+23]=S,u++}o.instanceCount=a,d.visible=a>0,a>0&&(s.clearUpdateRanges(),s.addUpdateRange(0,a*P),s.needsUpdate=!0)}return{mesh:d,S:r,add:f,update:p,get count(){return a},capacity:n,clear(){a=0}}}var R={STEAM:0,MIST:1,DROP:2,RING:3,CROWN:4,DRIZZLE:5,CONE:6,GUTTER:7},z=24,B=`
  attribute vec4 aOrigin; attribute vec4 aMotion; attribute vec4 aTime; attribute vec4 aColor; attribute vec4 aParam; attribute vec4 aPlane;
  uniform float uTime; uniform vec3 uWind;
  varying vec2 vUv; varying vec4 vColor; varying vec4 vMisc; varying vec4 vExtra; varying vec4 vPlane; varying vec3 vWorld; varying vec3 vLit; varying float vFog;
  ${T} ${E} ${D} ${k}
  float hash1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
  void main() {
    float type = aTime.z, seed = aTime.w, period = aTime.y;
    float TT = uTime + aTime.x;
    float cyc = floor(TT / period);
    float t = TT - cyc * period;
    float k = t / period;
    float h1 = hash1(seed * 91.7 + cyc * 1.37), h2 = hash1(seed * 53.3 + cyc * 2.11);
    vec3 c = aOrigin.xyz; float size = aOrigin.w; vec3 axis = vec3(1.0, 1.0, 0.0); float rot = 0.0;
    float shape = 0.0, orient = 0.0, alpha = aColor.a, addMix = 0.0, erode = 0.3, soft = 0.0, maxDist = 140.0, nearK = 1.2, emis = 0.0;
    float floorY = aParam.w;
    if (type < 0.5) {                                   // steam puff
      float tau = 0.8;
      float te = uTime - t;                                             // when this parcel left the vent
      float ph = floor(aOrigin.x * 0.5) * 1.7 + floor(aOrigin.z * 0.5) * 2.3;   // one phase per vent
      float ang = h1 * 6.2832; vec3 lat = vec3(cos(ang), 0.0, sin(ang)) * aParam.x * (0.3 + 0.7 * h2);
      vec3 jet = (aMotion.xyz + lat * 0.45) * tau * (1.0 - exp(-t / tau));
      float gust = 0.75 + 0.5 * sin(te * 0.37 + ph);
      vec3 drift = uWind * (t * (0.25 + 0.75 * k)) * gust;
      // The eddy field. Every parcel keeps the eddy it left the vent in, and parcels that left
      // together share it, so the column snakes and breaks into separate small billows instead
      // of filling a cone.
      float a1 = 2.2 * sin(te * 0.83 + ph) + 1.4 * sin(te * 2.1 + ph * 2.7);
      float reach = aParam.y * (0.5 + 1.7 * k) * k;
      vec3 eddy = vec3(cos(a1), 0.0, sin(a1)) * reach + vec3(sin(te * 3.2 + ph + t * 1.3), 0.0, cos(te * 2.3 + ph + t * 1.1)) * (0.35 * reach);
      vec3 wob = vec3(sin(t * 1.3 + seed * 20.0), 0.25 * sin(t * 0.9 + seed * 7.0), cos(t * 1.1 + seed * 31.0)) * (aParam.y * 0.3 * k);
      c += jet + vec3(0.0, aParam.z * t, 0.0) + drift + eddy + wob;
      size = mix(aOrigin.w, aMotion.w, pow(k, 0.7)) * (0.75 + 0.5 * h2);
      axis = vec3(1.0 - 0.15 * k, 1.0 + 0.9 * k, 0.0);                  // stretches as it rises
      float bb = sin(te * 1.3 + ph) * sin(te * 0.37 + ph * 0.6) + 0.4 * sin(te * 3.1 + ph * 1.9);
      float breath = 0.4 + 0.6 * smoothstep(-0.45, 0.4, bb);            // the vent puffs: gaps between billows
      alpha *= smoothstep(0.0, 0.03, k) * pow(1.0 - k, 1.3) * breath;
      rot = (h1 - 0.5) * 0.9 + t * 0.1 * (h2 - 0.5);
      erode = mix(0.3, 1.05, pow(k, 0.8)); soft = 0.3; emis = -2.0;    // thins to wisps; lit as vapour, in the colour of the lamps near it
      nearK = 3.2;                                                     // a plume thins out as the camera drives into it, never a wall of fog
    } else if (type < 1.5) {                            // ground mist
      c += aMotion.xyz * (t - period * 0.5);
      c.y += sin(TT * 0.21 + seed * 9.0) * aParam.y;
      axis = vec3(aParam.x, 1.0, 0.0);
      alpha *= sin(k * 3.14159); erode = -aParam.z; soft = 1.0; nearK = 2.5; maxDist = 110.0;
    } else if (type < 2.5) {                            // falling drop
      float g = aParam.x; float tf = sqrt(2.0 * (aOrigin.y - floorY) / g);
      c.y -= 0.5 * g * t * t;
      float v = g * t;
      orient = 1.0; axis = vec3(0.0, -1.0, 0.0) * max(v * 0.007, 0.01);
      shape = 1.0; addMix = 1.0; alpha *= step(t, tf) * step(aParam.y, h1); maxDist = 40.0;
    } else if (type < 3.5) {                            // splash ring where the drop lands
      float g = aParam.x; float tf = sqrt(2.0 * (aOrigin.y - floorY) / g);
      float tt = (t - tf) / 0.5;
      c.y = floorY + 0.008; size = mix(0.012, aMotion.w, sqrt(clamp(tt, 0.0, 1.0)));
      orient = 2.0; axis = vec3(0.0, 1.0, 0.0); shape = 3.0; addMix = 0.75;
      alpha *= step(0.0, tt) * step(tt, 1.0) * (1.0 - tt) * step(aParam.y, h1); k = clamp(tt, 0.0, 1.0); maxDist = 30.0;
    } else if (type < 4.5) {                            // crown droplets thrown up by the drop
      float g = aParam.x; float tf = sqrt(2.0 * (aOrigin.y - floorY) / g);
      float tt = t - tf; float dur = 2.0 * aMotion.y / 9.8;
      vec3 vel = aMotion.xyz + vec3(0.0, -9.8 * tt, 0.0);
      c = vec3(aOrigin.x, floorY + 0.01, aOrigin.z) + aMotion.xyz * tt + vec3(0.0, -4.9 * tt * tt, 0.0);
      orient = 1.0; axis = vel * 0.014; shape = 1.0; addMix = 1.0;
      alpha *= step(0.0, tt) * step(tt, dur) * step(aParam.y, h1); maxDist = 25.0;
    } else if (type < 5.5) {                            // drizzle streak under a lamp
      c += aMotion.xyz * t;
      orient = 1.0; axis = normalize(aMotion.xyz) * aParam.x; shape = 1.0; addMix = 1.0;
      float gust = smoothstep(0.35, 0.8, 0.5 + 0.5 * sin(uTime * 0.13 + aParam.y * 6.2832));
      alpha *= gust * smoothstep(0.0, 0.08, k) * (1.0 - smoothstep(0.9, 1.0, k)) * step(0.3, h1); maxDist = 70.0;
    } else if (type < 6.5) {                            // the shaft of lit air under a lamp (aOrigin = the lamp, aMotion = its reach)
      c = aOrigin.xyz + aMotion.xyz * 0.5;
      orient = 1.0; axis = aMotion.xyz * 0.5; shape = 5.0; addMix = 1.0; erode = aParam.x; emis = 1.0; maxDist = aParam.y;
      alpha *= 1.0 - smoothstep(0.8, 0.975, abs(dot(normalize(aMotion.xyz), normalize(cameraPosition - c))));
    } else {                                            // water creeping along the gutter: a glint that slides toward the drain
      c += aMotion.xyz * (t - period * 0.5);
      c.y = floorY + 0.012;
      orient = 1.0; axis = normalize(aMotion.xyz) * aParam.x; shape = 1.0; addMix = 1.0;
      alpha *= sin(k * 3.14159) * (0.55 + 0.45 * sin(TT * 2.3 + seed * 50.0)); maxDist = 26.0;
    }
    float camDist = length(cameraPosition - c);
    if (alpha <= 0.0005 || camDist > maxDist) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vColor = vec4(0.0); vFog = 0.0; vLit = vec3(0.0); vUv = vec2(0.0); vMisc = vec4(0.0); vExtra = vec4(0.0); vPlane = vec4(0.0); vWorld = vec3(0.0); return; }
    alpha *= 1.0 - smoothstep(maxDist * 0.75, maxDist, camDist);
    vec2 q = position.xy; float thin;
    vec3 wp = fxQuad(c, size, axis, rot, orient, q, thin);
    vUv = q * 0.5 + 0.5;
    vMisc = vec4(shape, k, seed, addMix); vExtra = vec4(0.0, soft * size, erode, floorY); vPlane = aPlane; vWorld = wp;
    vLit = fxParticleLit(mix(c, wp, 0.5), emis);
    vec4 mv = viewMatrix * vec4(wp, 1.0);
    vFog = fxFog(length(mv.xyz));
    float nearFade = shape < 0.5 ? smoothstep(0.2, 0.4 + size * nearK, camDist) : 1.0;
    vColor = vec4(aColor.rgb, alpha * thin * nearFade);
    gl_Position = projectionMatrix * mv;
  }
`;function te(e,t,n=8192,r={}){let i=new Float32Array(n*z),a=new Float32Array(n),o=0,s=!1,c=A(),d=new u(i,z,1);[`aOrigin`,`aMotion`,`aTime`,`aColor`,`aParam`,`aPlane`].forEach((e,t)=>c.setAttribute(e,new v(d,4,t*4))),c.instanceCount=0;let f=new l(c,j(t.uniforms,B));f.name=`fx_ambient`,f.frustumCulled=!1,f.renderOrder=19,f.visible=!1;let p=e.rng.fork(`fx-ambient`);function m(e,t,r,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T){if(o>=n||!Number.isFinite(t+r+c))return-1;let E=o*z;return o++,i[E]=t,i[E+1]=r,i[E+2]=c,i[E+3]=l,i[E+4]=u,i[E+5]=d,i[E+6]=f,i[E+7]=p,i[E+8]=m,i[E+9]=h,i[E+10]=e,i[E+11]=g,i[E+12]=_,i[E+13]=v,i[E+14]=y,i[E+15]=b,a[o-1]=b,i[E+16]=x,i[E+17]=S,i[E+18]=C,i[E+19]=w,T?(i[E+20]=T[0],i[E+21]=T[1],i[E+22]=T[2],i[E+23]=T[3]):(i[E+20]=0,i[E+21]=0,i[E+22]=0,i[E+23]=1e4),s=!0,E}function h(t,n,r,i={}){let a=i.strength??1,s=Math.max(4,Math.round((i.puffs??34)*Math.min(1.4,.6+.4*a))),c=(i.life??5.2)*(.9+.2*p()),l=i.up??1.1*Math.sqrt(a),u=i.dir||[0,1,0],d=i.floorY??(e.groundY?e.groundY(t,r):0),f=i.radius??.22,h=o;for(let e=0;e<s;e++){let o=p()*Math.PI*2,h=Math.sqrt(p())*f;m(R.STEAM,t+Math.cos(o)*h,n+.02,r+Math.sin(o)*h,(i.size0??.2)*.7*(.8+.5*p()),u[0]*l,u[1]*l*(.8+.4*p()),u[2]*l,(i.size1??1.3)*.56*Math.sqrt(a)*(.8+.5*p()),(e+p()*.8)/s*c,c,p(),.92,.94,.97,(i.alpha??1)*.95*(.7+.5*p()),i.spread??.35,i.wobble??.35,(i.rise??.42)*(.7+.6*p()),d,i.plane)}let _=[h,o];return i.on===!1&&g(_,0),_}function g(e,t){if(e){for(let n=e[0];n<e[1];n++)i[n*z+15]=a[n]*t;s=!0}}function _(t,n,r,i,a={}){let o=(n-t)*(i-r),s=Math.min(400,Math.round(o*(a.density??.09))),c=i-r>n-t;for(let o=0;o<s;o++){let o=t+p()*(n-t),s=r+p()*(i-r),l=a.floorY??(e.groundY?e.groundY(o,s):0),u=(a.size??.75)*(.7+.7*p()),d=(.05+.1*p())*(p()<.5?-1:1),f=26+30*p();m(R.MIST,o,l+u*(.45+.5*p()),s,u,c?.01:d,0,c?d:.01,u,p()*f,f,p(),.8,.82,.88,(a.alpha??.085)*(.6+.8*p()),2.2+2.2*p(),.06,.2+.25*p(),l,null)}}function y(t,n,r,i={}){let a=i.floorY??(e.groundY?e.groundY(t,r):0);if(!(n>a+.3))return;let o=p(),s=i.period??.9+2.6*p(),c=p()*s,l=9.8,u=i.skip??.3;m(R.DROP,t,n,r,.004,0,0,0,0,c,s,o,.85,.9,1,.45,l,u,0,a,null),m(R.RING,t,n,r,.01,0,0,0,.05+.04*p(),c,s,o,.85,.9,1,.55,l,u,0,a,null);for(let e=0;e<2;e++){let e=p()*Math.PI*2,i=.25+.4*p();m(R.CROWN,t,n,r,.0035,Math.cos(e)*i,.7+.7*p(),Math.sin(e)*i,0,c,s,o,.85,.9,1,.6,l,u,0,a,null)}}function b(n,r,i,a={}){let o=a.count??14,s=a.radius??3.2,c=p(),l=t.uniforms.uWind.value;for(let t=0;t<o;t++){let t=p()*Math.PI*2,o=Math.sqrt(p())*s,u=n+Math.cos(t)*o,d=i+Math.sin(t)*o,f=a.floorY??(e.groundY?e.groundY(u,d):0),h=r+.6-p()*1.5,g=6.5+2.5*p(),_=(h-f)/g;_>.1&&m(R.DRIZZLE,u,h,d,.0028,l.x*1.6,-g,l.z*1.6,0,p()*_,_,p(),.8,.86,1,(a.alpha??.22)*(.5+p()),.1+.08*p(),c,0,f,null)}}function x(e,t,n,r,i,a,o,s,c,l={}){let u=i/(Math.hypot(r[0],r[1],r[2])||1);m(R.CONE,e,t,n,a*.5,r[0]*u,r[1]*u,r[2]*u,0,0,1,p(),o,s,c,l.alpha??1,l.neck??.08,l.maxDist??130,0,0,null)}function S(t,n,r={}){let i=r.floorY??(e.groundY?e.groundY(t,n):0),a=r.period??2.2+5*p();m(R.RING,t,i,n,.01,0,0,0,r.size??.06+.1*p(),p()*a,a,p(),.85,.9,1,r.alpha??.5,9.8,r.skip??.35,0,i,null)}function C(e,t,n,r,i={}){let a=Math.hypot(n-e,r-t);if(!(a>.5))return;let o=Math.min(40,Math.max(2,Math.round(a*(i.density??1.2)))),s=(n-e)/a,c=(r-t)/a,l=i.floorY??0;for(let n=0;n<o;n++){let n=p(),r=.25+.35*p(),o=2.5+3*p(),u=(p()-.5)*(i.width??.16);m(R.GUTTER,e+s*a*n-c*u,l,t+c*a*n+s*u,.004+.004*p(),s*r,0,c*r,0,p()*o,o,p(),.8,.86,.96,(i.alpha??.5)*(.5+p()),.05+.09*p(),0,0,l,null)}}function w(){s&&(s=!1,c.instanceCount=o,d.needsUpdate=!0),f.visible=o>0&&(T||r.always===!0)}let T=!0;return e.tod?.on(e=>{T=(e.mist??1)>.01},`fx weather`),{mesh:f,steamVent:h,fade:g,mist:_,drip:y,drizzle:b,cone:x,puddleRing:S,gutter:C,update:w,get count(){return o}}}var V=[600,1e4,9e3,2600,160],ne=`./assets/world/kloofendal_overcast_puresky/kloofendal_overcast_puresky_2k.hdr`,H=`
  attribute vec4 aSeed; attribute vec4 aKind;
  uniform float uTime; uniform vec3 uWind; uniform float uRain; uniform float uWet; uniform vec3 uFall; uniform float uStreaksOnly;
  varying vec2 vUv; varying vec4 vColor; varying vec4 vMisc; varying vec4 vExtra; varying vec4 vPlane; varying vec3 vWorld; varying vec3 vLit; varying float vFog;
  ${T} ${E} ${D} ${k}
  float rh(float n) { return fract(sin(n * 127.1) * 43758.5453); }
  void hideIt() { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vColor = vec4(0.0); vLit = vec3(0.0); vUv = vec2(0.0); vMisc = vec4(0.0); vExtra = vec4(0.0); vPlane = vec4(0.0, 0.0, 0.0, 1e4); vWorld = vec3(0.0); vFog = 0.0; }
  // a world-locked position that wraps round the camera in a square of half-size R
  vec2 wrapXZ(vec2 p, float R) { vec2 d = p - cameraPosition.xz; d -= 2.0 * R * floor(d / (2.0 * R) + 0.5); return cameraPosition.xz + d; }
  void main() {
    float kind = aKind.x;
    vec3 c; float size, alpha, shape = 1.0, orient = 1.0, addMix = 1.0, emis = 0.0, soft = 0.0, erode = 0.0, k = 0.0, R = 1.0, rot = 0.0;
    vec3 axis = vec3(0.0, 1.0, 0.0); vec3 col = vec3(0.78, 0.84, 0.95);
    float dens = kind > 4.5 ? uWet * step(0.02, uRain) * uRain : uRain;
    if (aSeed.w > dens || (uStreaksOnly > 0.5 && kind > 2.5)) { hideIt(); return; }   // (uStreaksOnly: tools/weather.mjs measures the drops alone)
    if (kind < 2.5) {
      // falling drops: near, mid and far layers. Longer streaks further out (more of them blur into one).
      R = kind < 0.5 ? 5.0 : kind < 1.5 ? 15.0 : 42.0;
      float Hh = kind < 0.5 ? 7.0 : kind < 1.5 ? 14.0 : 30.0;
      vec2 xz = wrapXZ(aSeed.xy * 2.0 * R + uFall.xz * uTime, R);
      float y0 = max(0.0, cameraPosition.y - Hh * 0.3);
      // height above the bottom of the column, falling: uFall.y is negative, so the phase must DECREASE with time
      // (it used to add the fall speed, and every drop rose from the ground into the sky)
      float y = y0 + Hh * fract(aSeed.z + uTime * uFall.y / Hh);
      c = vec3(xz.x, y, xz.y);
      axis = uFall * (kind < 0.5 ? 0.009 : kind < 1.5 ? 0.016 : 0.024);   // the blur of a 1/60 s exposure: short dashes
      size = kind < 0.5 ? 0.0008 : kind < 1.5 ? 0.0012 : 0.002;          // under a pixel: the floor in fxQuad widens them to one and fades them to match
      alpha = kind < 0.5 ? 0.3 : kind < 1.5 ? 0.3 : 0.24;
      float dd = length(xz - cameraPosition.xz);
      alpha *= 1.0 - smoothstep(0.75 * R, R, dd);
      if (kind < 0.5) alpha *= smoothstep(2.0, 3.5, length(c - cameraPosition));   // nothing right in front of the lens (or through the player)
    } else if (kind < 3.5) {
      // a drop hitting the road: a small ring that opens in a fifth of a second, somewhere new every cycle
      float period = 0.45 + 0.3 * aSeed.z, TT = uTime / period + aSeed.z * 7.0, cyc = floor(TT); k = TT - cyc;
      R = 16.0;
      vec2 xz = wrapXZ((aSeed.xy + vec2(rh(cyc + aSeed.x * 91.0), rh(cyc * 1.7 + aSeed.y * 53.0))) * 2.0 * R, R);
      c = vec3(xz.x, 0.014, xz.y);
      orient = 2.0; shape = 3.0; addMix = 0.85; size = mix(0.012, 0.075, sqrt(k)); alpha = (1.0 - k) * 0.55 * step(k, 0.6) * (1.0 - smoothstep(0.7 * R, R, length(xz - cameraPosition.xz)));
      k = clamp(k / 0.6, 0.0, 1.0);
    } else if (kind < 4.5) {
      // the mist band heavy rain throws up off the ground, lit like steam by the lamps and screens
      R = 45.0;
      vec2 xz = wrapXZ(aSeed.xy * 2.0 * R + uWind.xz * uTime * 1.5, R);
      c = vec3(xz.x, 0.35 + 0.9 * aSeed.z, xz.y);
      shape = 0.0; orient = 0.0; addMix = 0.0; emis = -2.0; soft = 1.0; erode = -0.25; size = 3.5 + 3.0 * aSeed.z;
      axis = vec3(1.6, 0.55, 0.0); rot = aSeed.x * 0.3;
      float dd = length(xz - cameraPosition.xz);
      alpha = 0.025 * smoothstep(0.5, 1.0, uRain) * (1.0 - smoothstep(0.6 * R, R, dd)) * smoothstep(3.0, 9.0, dd);
      k = fract(uTime * 0.02 + aSeed.z); col = vec3(0.92, 0.94, 0.97);
    } else {
      // rings on standing water (positions sampled from the puddle field when the level loaded)
      float period = 0.7 + 0.5 * aKind.w, TT = uTime / period + aSeed.z * 13.0, cyc = floor(TT); k = TT - cyc;
      vec2 jit = (vec2(rh(cyc + aSeed.z * 77.0), rh(cyc * 1.3 + aSeed.z * 31.0)) - 0.5) * 0.9;
      c = vec3(aSeed.x + jit.x, aKind.z + 0.006, aSeed.y + jit.y);
      orient = 2.0; shape = 3.0; addMix = 0.7; size = mix(0.02, 0.2, sqrt(k));
      alpha = (1.0 - k) * 0.5 * smoothstep(0.0, 0.15, uWet - aKind.y);
      R = 32.0; if (length(c - cameraPosition) > R) { hideIt(); return; }
      alpha *= 1.0 - smoothstep(0.7 * R, R, length(c - cameraPosition));
    }
    if (alpha < 0.002) { hideIt(); return; }
    if (kind < 2.5) size = max(size, length(c - cameraPosition) * uPixel * 0.75);   // a drop is drawn at the one-pixel floor, not faded below it
    float thin; vec2 q = position.xy;
    vec3 wp = fxQuad(c, size, axis, rot, orient, q, thin);
    vUv = q * 0.5 + 0.5;
    vMisc = vec4(shape, k, aSeed.w, addMix); vExtra = vec4(0.0, soft * size, erode, 0.0); vPlane = vec4(0.0, 0.0, 0.0, 1e4); vWorld = wp;
    if (kind < 2.5 || kind > 2.5 && kind < 3.5 || kind > 4.5) {
      // water lit by the lamps, screens and headlights near it, and by the grey air
      // a drop is a tiny lens: against a dark wall it is next to invisible, crossing a lamp, a screen or a headlight it lights up
      vLit = kind < 2.5 ? uAmbient * 0.9 + vec3(0.03, 0.032, 0.036) + fxLight(c) * 0.42 + uSunCol * 0.004
                       : uAmbient * 1.4 + vec3(0.1, 0.11, 0.12) + fxLight(c) * 0.16 + uSunCol * 0.006;
    } else vLit = fxParticleLit(c, emis);
    vec4 mv = viewMatrix * vec4(wp, 1.0);
    vFog = fxFog(length(mv.xyz));
    vColor = vec4(col, alpha * thin);
    gl_Position = projectionMatrix * mv;
  }
`;function re(e,t,n={}){let r=e.weather;if(!r)return{update(){}};let i=e.rng.fork(`fx-rain`),a=[];if(e.mats?.puddleAt&&e.surfaceAt&&e.params.rain!==`lite`){let t=e.mats.uniforms.uWetness,n=t.value,r=e.level.playable||{minX:-150,maxX:150,minZ:-130,maxZ:130},o=Math.min(3.2,Math.max(1,(r.maxX-r.minX)*(r.maxZ-r.minZ)/395616)),s=Math.round(22e3*o);for(let n=0;n<16e4*o&&a.length<s;n++){let n=r.minX+i()*(r.maxX-r.minX),o=r.minZ+i()*(r.maxZ-r.minZ),s=e.surfaceAt(n,o);if(s!==`road`&&s!==`sidewalk`&&s!==`alley`||(t.value=1,e.mats.puddleAt(n,o)<.35))continue;t.value=.75;let c=e.mats.puddleAt(n,o);a.push(n,o,c>.3?.6:.85,e.groundY(n,o))}t.value=n}let o=a.length/4,s=V.reduce((e,t)=>e+t,0)+o,c=new Float32Array(s*4),u=new Float32Array(s*4),d=0;V.forEach((e,t)=>{for(let n=0;n<e;n++,d++)c.set([i(),i(),i(),(n+i())/e],d*4),u.set([t,0,0,i()],d*4)});for(let e=0;e<o;e++,d++)c.set([a[e*4],a[e*4+1],i(),(e+i())/o],d*4),u.set([5,a[e*4+2],a[e*4+3],i()],d*4);let p=A(),h=new f;h.index=p.index,h.setAttribute(`position`,p.attributes.position),h.setAttribute(`aSeed`,new g(c,4)),h.setAttribute(`aKind`,new g(u,4)),h.instanceCount=s;let _={value:0},v={value:0},y={value:0},b={value:new m(.6,-8.5,.3)},x=j({...t.uniforms,uRain:v,uWet:y,uFall:b,uStreaksOnly:_},H),C=S(e),w=new l(h,x);w.name=`fx_rain`,w.frustumCulled=!1,w.renderOrder=20,w.visible=!1,w.layers.set(0),e.render?.setPassMask?.(w,{mirror:!1,shadow:!1});let T=e.render,E=T?.post,D=T?.cascades,O=-1,k=``,M=null;T?.sky?.load&&T.sky.load(ne).then(e=>{M=e,O=-1}).catch(e=>console.warn(`[rain] overcast sky: `+(e&&e.message)));let N=(e,t,n)=>e+(t-e)*n,P=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function F(t){let n=e.tod.cur,r=e.tod.name,i=r===`night`,a=r===`sunset`;if(!n||!E?.setLook)return;let o=n.post,s=t,c=a?.35:.8,l=n.rainLook,u=o.tone.map((e,t)=>N(e,[.94,1,1.1,.97,1,1.04][t],s*c));E.setLook({...o,exposure:o.exposure*N(1,l?.exposure??(i?1:a?1.12:1.08),s),bloom:o.bloom*N(1,l?.bloom??(i?1.6:1.25),s),bloomThresh:o.bloomThresh*N(1,i?.82:.95,s),contrast:N(o.contrast,1+(o.contrast-1)*(a?.8:.55),s),sat:N(o.sat,o.sat*(a?.95:.82),s),rays:o.rays*(1-s*(a?.55:.9)),vignette:o.vignette,tone:u}),e.scene.fog&&(e.scene.fog.density=n.fog.density*N(1,l?.fog??(i?2.1:a?1.35:2.6),s));let d=n.sun.intensity,f=i?d*.5:a?Math.min(d*.3,10):Math.min(d*.12,1.3);D?.setLight&&D.setLight(n.sun.color,N(d,f,s)),e.scene.environmentIntensity=(n.sky.env??1)*N(1,i?1:.8,s),T.sky?.uniforms?.uSat&&(T.sky.uniforms.uSat.value=n.sky.sat??1,T.sky.uniforms.uCon.value=n.sky.contrast??1),T.sky?.overlay&&(!l&&i||!M?T.sky.overlay(null,0,0):T.sky.overlay(M,Math.atan2(T.sunDir.z,T.sunDir.x),P(.05,.95,s)*(l?.skyMix??(a?.72:1)),l?.skyGain??(a?.8:r===`midday`?.45:.75))),T.renderer&&(T.renderer.toneMappingExposure=E.exposure)}e.tod?.on(()=>{O=-1},`rain look`);let I=0,L=new m;function ee(t){e.input?.pressed?.(`KeyY`)&&r.toggle();let a=r.rain,o=r.wet;if(C&&(C.value=a),v.value=a,y.value=Math.max(o,e.tod?.cur?.wetness??0),w.visible=a>.003,b.value.set(.22,-8.5,.12),e.mats?.uniforms?.uWetness&&e.params.wet===void 0&&(e.mats.uniforms.uWetness.value=Math.max(e.tod?.cur?.wetness??0,o)),e.tod?.cur&&e.tod.presets){let t=e.tod.presets[e.tod.name]?.headlights;e.tod.cur.headlights=!!t||a>.25}let s=Math.round(a*200)/200;if((s!==O||e.tod.name!==k)&&(O=s,k=e.tod.name,F(s)),a>.05&&n.splash){I+=t*a*26;let r=e.camera.position;for(;I>1;){--I;let t=i()*6.283,a=1.5+13*Math.sqrt(i()),o=r.x+Math.cos(t)*a,s=r.z+Math.sin(t)*a,c=e.groundY?e.groundY(o,s):0,l=!1;for(let t of e.vehicles?.list||[]){if(!t.pos||Math.abs(t.pos.x-o)>3||Math.abs(t.pos.z-s)>3)continue;let e=t.heading||0,n=Math.sin(e),r=Math.cos(e),i=o-t.pos.x,a=s-t.pos.z,u=t.dims||{length:4.6,width:1.8,height:1.4};if(Math.abs(i*n+a*r)<u.length*.32&&Math.abs(i*r-a*n)<u.width*.42){c=t.pos.y+u.height,l=!0;break}}(l||c>.05)&&n.splash(L.set(o,c,s),l)}}}return{mesh:w,update:ee,rings:o,instances:s}}var U=256,W=4,G=2,K={CONCRETE:0,ASPHALT:2,METAL:4,GLASS:6};function ie(e){let t=document.createElement(`canvas`);t.width=U*W,t.height=U*G;let n=t.getContext(`2d`),r=U/2,o=(t,r,i,a,o,s=1)=>{n.beginPath();let c=e()*6.28;for(let l=0;l<i;l++){let u=c+(l+(e()-.5)*.7*s)/i*Math.PI*2,d=a+(o-a)*e(),f=t+Math.cos(u)*d,p=r+Math.sin(u)*d;l?n.lineTo(f,p):n.moveTo(f,p)}n.closePath()},s=(e,t,n,r)=>`rgba(${e|0},${t|0},${n|0},${r})`,c=e=>[e%W*U+r,Math.floor(e/W)*U+r];for(let t=0;t<2;t++){let[i,a]=c(K.CONCRETE+t);n.save(),n.beginPath(),n.rect(i-r,a-r,U,U),n.clip();for(let t=0;t<90;t++){let t=e()*6.28,o=r*(.3+.62*e()**.7);n.fillStyle=s(165,158,146,.1+.25*e()),n.beginPath(),n.arc(i+Math.cos(t)*o,a+Math.sin(t)*o,.8+2.6*e(),0,6.28),n.fill()}n.filter=`blur(3px)`,o(i,a,15,r*.5,r*.8),n.fillStyle=s(150,144,133,.5),n.fill(),n.filter=`none`,o(i,a,17,r*.38,r*.7),n.fillStyle=s(158,151,139,.95),n.fill(),o(i,a,13,r*.24,r*.46),n.fillStyle=s(118,112,103,.95),n.fill();for(let t=0;t<9;t++){let t=e()*6.28,c=r*(.3+.3*e());o(i+Math.cos(t)*c,a+Math.sin(t)*c,4,3,11+8*e()),n.fillStyle=e()<.6?s(196,189,176,.75):s(84,80,74,.7),n.fill()}o(i,a,10,r*.13,r*.24),n.fillStyle=s(62,58,54,1),n.fill();let l=n.createRadialGradient(i,a,0,i,a,r*.17);l.addColorStop(0,s(6,6,6,1)),l.addColorStop(.7,s(14,13,12,1)),l.addColorStop(1,s(40,38,35,0)),n.fillStyle=l,n.beginPath(),n.arc(i,a,r*.17,0,6.28),n.fill(),n.strokeStyle=s(28,26,24,.6),n.lineWidth=1.3;for(let t=0;t<5;t++){let t=e()*6.28,o=r*.3,s=i+Math.cos(t)*o,c=a+Math.sin(t)*o;n.beginPath(),n.moveTo(s,c);for(let i=0;i<4;i++)t+=(e()-.5)*.7,o=r*(.1+.1*e()),s+=Math.cos(t)*o,c+=Math.sin(t)*o,n.lineTo(s,c);n.stroke()}n.restore()}for(let t=0;t<2;t++){let[i,a]=c(K.ASPHALT+t);n.save(),n.beginPath(),n.rect(i-r,a-r,U,U),n.clip(),n.filter=`blur(4px)`,o(i,a,14,r*.4,r*.72),n.fillStyle=s(92,88,82,.55),n.fill(),n.filter=`none`,o(i,a,15,r*.28,r*.56),n.fillStyle=s(74,70,65,.95),n.fill();for(let t=0;t<46;t++){let t=e()*6.28,c=r*.62*Math.sqrt(e()),l=1.5+4*e();o(i+Math.cos(t)*c,a+Math.sin(t)*c,5,l*.6,l),n.fillStyle=e()<.55?s(150,144,132,.85):s(40,38,36,.85),n.fill()}o(i,a,9,r*.1,r*.2),n.fillStyle=s(8,8,8,1),n.fill(),n.restore()}for(let t=0;t<2;t++){let[i,a]=c(K.METAL+t);n.save(),n.beginPath(),n.rect(i-r,a-r,U,U),n.clip(),n.filter=`blur(1.5px)`,o(i,a,22,r*.5,r*.86),n.fillStyle=s(16,15,15,.45),n.fill(),n.filter=`none`,o(i,a,26,r*.44,r*.8),n.fillStyle=s(128,126,120,1),n.fill();for(let t=0;t<12;t++){let t=e()*6.28,c=r*(.62+.3*e());o(i+Math.cos(t)*c,a+Math.sin(t)*c,5,2,5+7*e()),n.fillStyle=s(124,122,116,.95),n.fill()}for(let t=0;t<40;t++){let t=e()*6.28,o=r*.7*Math.sqrt(e());n.fillStyle=e()<.5?s(88,62,44,.5):s(60,60,60,.5),n.beginPath(),n.arc(i+Math.cos(t)*o,a+Math.sin(t)*o,1+2*e(),0,6.28),n.fill()}o(i,a,18,r*.3,r*.42,.6),n.fillStyle=s(178,181,184,1),n.fill();let l=n.createRadialGradient(i,a,0,i,a,r*.34);l.addColorStop(0,s(8,8,9,1)),l.addColorStop(.34,s(30,30,32,1)),l.addColorStop(.56,s(232,235,238,1)),l.addColorStop(.8,s(150,153,156,1)),l.addColorStop(1,s(178,181,184,1)),n.fillStyle=l,n.beginPath(),n.arc(i,a,r*.34,0,6.28),n.fill(),n.strokeStyle=s(255,255,255,.9),n.lineWidth=3;let u=e()*6.28;n.beginPath(),n.arc(i,a,r*.21,u,u+1.6),n.stroke(),n.strokeStyle=s(190,192,195,.85),n.lineWidth=1.4;for(let t=0;t<8;t++){let t=e()*6.28,o=r*.36,s=r*(.6+.38*e());n.beginPath(),n.moveTo(i+Math.cos(t)*o,a+Math.sin(t)*o),n.lineTo(i+Math.cos(t+.05)*s,a+Math.sin(t+.05)*s),n.stroke()}o(i,a,11,r*.08,r*.12,.5),n.fillStyle=s(3,3,3,1),n.fill(),n.restore()}for(let t=0;t<2;t++){let[i,a]=c(K.GLASS+t);n.save(),n.beginPath(),n.rect(i-r,a-r,U,U),n.clip();let l=n.createRadialGradient(i,a,0,i,a,r*.2);l.addColorStop(0,s(235,242,246,.9)),l.addColorStop(.4,s(225,235,240,.55)),l.addColorStop(1,s(220,232,238,0)),n.fillStyle=l,n.beginPath(),n.arc(i,a,r*.2,0,6.28),n.fill();let u=12+Math.floor(e()*6),d=[],f=[];for(let t=0;t<u;t++)d.push((t+(e()-.5)*.85)/u*6.28),f.push(r*(.3+.68*e()*e()+.25*e()));n.lineCap=`round`;for(let t=0;t<u;t++){let o=d[t],c=i+Math.cos(o)*r*.04,l=a+Math.sin(o)*r*.04,u=Math.min(f[t],r*.97);for(let t=0;t<6;t++){let r=c+Math.cos(o)*u/6,i=l+Math.sin(o)*u/6;n.strokeStyle=s(238,246,250,.95-.11*t),n.lineWidth=1.7-.2*t,n.beginPath(),n.moveTo(c,l),n.lineTo(r,i),n.stroke(),c=r,l=i,o+=(e()-.5)*.16}}n.strokeStyle=s(232,242,247,.75),n.lineWidth=1;for(let t=0;t<u;t++)for(let o=0;o<3;o++){if(e()<.3)continue;let o=(t+1)%u,s=r*(.08+.42*e()*e()+.1*e());s>f[t]||s>f[o]||(n.beginPath(),n.moveTo(i+Math.cos(d[t])*s,a+Math.sin(d[t])*s),n.lineTo(i+Math.cos(d[o])*s*(.9+.2*e()),a+Math.sin(d[o])*s*(.9+.2*e())),n.stroke())}for(let t=0;t<90;t++){let t=e()*6.28,o=r*.17*Math.sqrt(e());n.fillStyle=s(255,255,255,.5+.5*e()),n.fillRect(i+Math.cos(t)*o,a+Math.sin(t)*o,1.4,1.4)}o(i,a,9,r*.03,r*.05),n.fillStyle=s(4,5,6,.92),n.fill(),n.restore()}let l=new a(t);return l.colorSpace=i,l.anisotropy=4,l.generateMipmaps=!0,l.minFilter=d,l}var ae=`
  attribute vec4 dPos; attribute vec4 dNrm; attribute vec4 dInfo;
  uniform float uTime;
  varying vec2 vUv; varying vec3 vLit; varying float vFade; varying float vKind; varying float vHot; varying float vFog; varying vec3 vSpec;
  ${T} ${E}
  void main() {
    float age = uTime - dInfo.y, life = dInfo.z;
    if (life <= 0.0 || age < 0.0 || age > life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vUv = vec2(0.0); vLit = vec3(0.0); vFade = 0.0; vKind = 0.0; vHot = 0.0; vFog = 0.0; vSpec = vec3(0.0); return; }
    vec3 n = normalize(dNrm.xyz);
    vec3 t = normalize(abs(n.y) > 0.99 ? cross(n, vec3(1.0, 0.0, 0.0)) : cross(vec3(0.0, 1.0, 0.0), n));
    vec3 b = cross(n, t);
    float cs = cos(dNrm.w), sn = sin(dNrm.w);
    vec2 q = position.xy; vec2 p = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs);
    vec3 wp = dPos.xyz + n * 0.005 + (t * p.x + b * p.y) * dPos.w;
    float tile = dInfo.x;
    vUv = (vec2(mod(tile, ${W}.0), floor(tile / ${W}.0)) + q * 0.5 + 0.5) / vec2(${W}.0, ${G}.0);
    vUv.y = 1.0 - vUv.y;
    vFade = 1.0 - smoothstep(life * 0.8, life, age);
    vKind = dInfo.w; vHot = exp(-age * 5.0);
    vLit = uAmbient * 1.6 + fxLightN(wp, n) * 0.32 + uSunCol * 0.03;
    // a cheap glint for bare metal and broken glass: light reflected toward the eye
    vec3 v = normalize(cameraPosition - wp); vec3 sp = vec3(0.0);
    for (int i = 0; i < 4; i++) { vec3 l = uLPos[i].xyz - wp; float d2 = dot(l, l); l *= inversesqrt(d2 + 1e-5); vec3 h = normalize(l + v); sp += uLCol[i].rgb * pow(max(dot(n, h), 0.0), 24.0) / (d2 + 0.5); }
    vSpec = sp * 0.25 + uAmbient * 0.5;
    vec4 mv = viewMatrix * vec4(wp, 1.0);
    vFog = fxFog(length(mv.xyz));
    gl_Position = projectionMatrix * mv;
  }
`,oe=`
  precision highp float;
  uniform sampler2D uAtlas; uniform vec3 uFogCol;
  varying vec2 vUv; varying vec3 vLit; varying float vFade; varying float vKind; varying float vHot; varying float vFog; varying vec3 vSpec;
  void main() {
    vec4 tex = texture2D(uAtlas, vUv);
    float a = tex.a * vFade; if (a < 0.01) discard;
    vec3 c = tex.rgb * vLit;
    float bright = smoothstep(0.25, 0.8, tex.r);
    if (vKind > 0.5 && vKind < 1.5) c += tex.rgb * vSpec * bright * 2.0 + vec3(5.0, 1.7, 0.35) * vHot * bright;    // metal: glint, then cooling glow
    else if (vKind > 1.5) c = tex.rgb * (vLit * 0.7 + vSpec * 0.8);                                                             // glass edges catch light
    c = mix(c, uFogCol, vFog);
    gl_FragColor = vec4(c, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function se(e,t,n=192){let r=new Float32Array(n*12),i=0,a=A(),o=new u(r,12,1);[`dPos`,`dNrm`,`dInfo`].forEach((e,t)=>a.setAttribute(e,new v(o,4,t*4))),a.instanceCount=n;let s={...t.uniforms,uAtlas:{value:ie(e.rng.fork(`fx-decals`))}},c=new x({uniforms:s,vertexShader:ae,fragmentShader:oe,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),d=new l(a,c);d.name=`fx_decals`,d.frustumCulled=!1,d.renderOrder=15,d.visible=!1;let f=e.rng.fork(`fx-decal-spawn`),p=0,m=0;function h(t,a,s,c,l,u,h,g,_,v=45){if(!Number.isFinite(t+a+s+c+l+u+h))return;let y=i*12;i=(i+1)%n,r[y]=t,r[y+1]=a,r[y+2]=s,r[y+3]=h,r[y+4]=c,r[y+5]=l,r[y+6]=u,r[y+7]=f()*6.283,r[y+8]=g+(f()<.5?0:1),r[y+9]=e.time.t,r[y+10]=v,r[y+11]=_,o.needsUpdate=!0,d.visible=!0,p++,m=Math.max(m,e.time.t+v)}function g(){d.visible&&e.time.t>m&&(d.visible=!1,p=0)}return{mesh:d,add:h,update:g}}var q=.6;function J(e){return e?typeof e.x==`number`?[e.x,e.y??0,e.z??0]:e.pos?J(e.pos):typeof e[0]==`number`?[e[0],e[1]??0,e[2]??0]:null:null}function ce(e,t,n){let r=null,i=1e9;for(let a of e.lots||[]){let e=Math.max(a.minX,Math.min(a.maxX,t)),o=Math.max(a.minZ,Math.min(a.maxZ,n)),s=t-e,c=n-o,l=Math.hypot(s,c),u,d,f=e,p=o,m=!1;if(l<1e-4){let e=t-a.minX,r=a.maxX-t,i=n-a.minZ,o=a.maxZ-n;l=Math.min(e,r,i,o),m=!0,l===e?(u=-1,d=0,f=a.minX):l===r?(u=1,d=0,f=a.maxX):l===i?(u=0,d=-1,p=a.minZ):(u=0,d=1,p=a.maxZ)}else u=s/l,d=c/l;l<i&&(i=l,r={nx:u,nz:d,wx:f,wz:p,d:l,inside:m})}return r}function le(e){let t=e.rng.fork(`street`).fork(`iron`),n=[];for(let r of e.level.intersections||[]){let e=r.x+t.range(-2.5,2.5),i=r.z+t.range(-2.5,2.5);t(),n.push({x:e,z:i}),t.chance(.7)&&(t.range(-.8,.8),t.range(-.8,.8),t())}return n}function ue(e,t){let n=e.level,r=e.rng.fork(`fx-weather`),i={vents:0,drips:0,lamps:0,mist:0},a=(e,t)=>Math.abs(e)<160&&Math.abs(t)<142,o=[];for(let t of[e.props,e.buildings])if(t&&Array.isArray(t.steamVents))for(let e of t.steamVents){let t=J(e);t&&o.push({p:t,v:e})}for(let{p:e,v:r}of o){let a=ce(n,e[0],e[2]),o=Array.isArray(r.dir)?r.dir:void 0,s=Array.isArray(r.plane)?r.plane:void 0,c=e[0],l=e[2],u;a&&a.d<2.4&&(s||=[a.nx,0,a.nz,-(a.nx*a.wx+a.nz*a.wz)],e[1]>1&&(o||(o=[a.nx*.78,.5,a.nz*.78],u=1.3),(a.inside||a.d<.15)&&(c=a.wx+a.nx*.15,l=a.wz+a.nz*.15))),t.steamVent(c,e[1],l,{strength:r.strength??(e[1]>1?.8:1.2),dir:o,plane:s,up:u}),i.vents++}for(let e of n.alleys||[]){if(o.some(({p:t})=>Math.abs(t[0]-e.c)<=e.half+.5&&t[2]>=e.from&&t[2]<=e.to))continue;let n=e.to-e.from;[[.12,0,1.2],[.3,2.7,.8],[.5,0,1.4],[.68,3.1,.8],[.86,0,1.3]].forEach(([a,o,s],c)=>{let l=(c%2?1:-1)*(r()<.5?1:-1),u=e.from+n*(a+(r()-.5)*.08);if(o>0){let n=e.c+l*(e.half-.05);t.steamVent(n,o,u,{strength:s,dir:[-l*.75,.55,0],up:1.3,plane:[-l,0,0,l*n],floorY:0})}else{let n=e.c+l*e.half;t.steamVent(e.c+l*(e.half-1),0,u,{strength:s,floorY:0,plane:[-l,0,0,l*n]})}i.vents++})}let s=e.street&&Array.isArray(e.street.manholes)?e.street.manholes:null;if(s&&s.length)s.forEach((e,n)=>{let o=J(e);o&&n%3==1&&a(o[0],o[2])&&(t.steamVent(o[0],.01,o[2],{strength:.6+.6*r(),floorY:0}),i.vents++)});else if(e.street)for(let n of le(e))r.chance(.62)&&a(n.x,n.z)&&(t.steamVent(n.x,.01,n.z,{strength:.9+.6*r(),floorY:0,radius:.3}),i.vents++);else for(let[e,n]of[[-63,1.65],[-21,-4.95],[33,4.95],[71,-1.65],[1.75,-47],[-1.75,43],[-98.25,-22],[101.75,26]])t.steamVent(e,.01,n,{strength:.6+.6*r(),floorY:0}),i.vents++;for(let e of n.alleys||[])t.mist(e.c-e.half+.3,e.c+e.half-.3,e.from+1,e.to-1,{density:.3,floorY:0,alpha:.15,size:.9}),i.mist++;for(let e of n.lots||[])if(!e.outer)for(let n of e.fronts||[]){let a=n===`N`||n===`S`,o=a?e.minX:e.minZ,s=a?e.maxX:e.maxZ,c=n===`N`?e.minZ:n===`S`?e.maxZ:n===`W`?e.minX:e.maxX,l=n===`N`||n===`W`?-1:1,u=Math.max(1,Math.round((s-o)/4.5));for(let d=0;d<u;d++){let u=o+.8+r()*Math.max(.1,s-o-1.6),d=e.groundFloor===`retail`&&n===e.fronts[0]&&r()<.6?1+.5*r():.12+.3*r(),f=d>.9?2.75+.3*r():r()<.5?4.6:3.2+4*r(),p=a?u:c+l*d,m=a?c+l*d:u;t.drip(p,f,m,{}),i.drips++}}let c=e.street&&Array.isArray(e.street.lamps)?e.street.lamps:null;if(!c&&e.render&&Array.isArray(e.render.lights)&&(c=e.render.lights.filter(e=>e&&e.pos&&e.pos.y>5&&e.intensity>150)),c){let e=0;for(let n of c){let r=J(n);if(r&&a(r[0],r[2])&&r[1]>3){if(e++>170)break;t.drizzle(r[0],r[1],r[2],{count:12}),i.lamps++}}}if(i.cones=0,c&&t.cone)for(let n of c){let r=J(n);if(!r||!a(r[0],r[2])||!(r[1]>2.5))continue;let o=n.light||n,s=o.color&&typeof o.color.r==`number`?o.color:null;if(o.on===!1)continue;let c=1,l=.48,u=.16;s&&(c=s.r,l=s.g,u=s.b);let d=r[1]>6,f=e.groundY?e.groundY(r[0],r[2]):0,p=o.type===`spot`&&o.dir&&o.dir.y<-.3?[o.dir.x,o.dir.y,o.dir.z]:[0,-1,0],m=(r[1]-f)/-p[1]*1.04,h=d?q:q*.6;t.cone(r[0],r[1]-.05,r[2],p,m,d?m*.95:m*1.25,c*h,l*h,u*h,{neck:d?.07:.12,maxDist:d?150:80}),i.cones++}i.rings=0;let l=e.mats&&typeof e.mats.puddleAt==`function`?(t,n)=>{let r=e.mats.puddleAt(t,n);return Number.isFinite(r)?r:0}:null;if(l&&t.puddleRing)for(let n=0;n<9e3&&i.rings<1100;n++){let n=r.range(-150,150),a=r.range(-132,132);e.surfaceAt&&e.surfaceAt(n,a)!==`road`||l(n,a)<.5||(t.puddleRing(n,a,{floorY:.004}),i.rings++)}i.treeDrips=0;let u=e.street&&Array.isArray(e.street.treePits)?e.street.treePits:null;if(u)for(let e of u){let n=J(e);if(n&&a(n[0],n[2]))for(let e=0;e<4;e++){let e=r()*6.2832,a=.5+2.1*Math.sqrt(r());t.drip(n[0]+Math.cos(e)*a,3.2+2.2*r(),n[2]+Math.sin(e)*a,{period:1.6+3.5*r(),skip:.4}),i.treeDrips++}}if(i.gutters=0,t.gutter)for(let e of n.streets||[]){let r=e.axis===`x`,a=(n.intersections||[]).filter(t=>Math.abs((r?t.z:t.x)-e.c)<1).map(e=>[r?e.x:e.z,(r?e.halfX:e.halfZ)||8]).sort((e,t)=>e[0]-t[0]);for(let n=0;n+1<a.length;n++){let o=a[n][0]+a[n][1]+1.5,s=a[n+1][0]-a[n+1][1]-1.5,c=(o+s)/2;if(s-o>6)for(let n of[-1,1]){let a=e.c+n*(e.half-.14);for(let[e,n]of[[c,o],[c,s]])r?t.gutter(e,a,n,a,{density:.42,floorY:0}):t.gutter(a,e,a,n,{density:.42,floorY:0}),i.gutters++}}}return i}var de=8,fe=1.1,pe=.09;async function Y(t,r={}){let i=C(t),o=ee(t,i,r.capacity||3072),s=te(t,i),c=se(t,i),u=o.S,d=new e;d.name=`fx`,d.add(c.mesh,s.mesh,o.mesh),t.scene.add(d);let f=t.rng.fork(`fx-sim`),p=new m,h=new m,g=new m,_=new m,v=new m,y=new m,x=(e,n)=>t.groundY?t.groundY(e,n):0;function S(e,t){if(!e)return!1;if(typeof e.x==`number`)t.set(e.x,e.y,e.z||0);else if(typeof e[0]==`number`)t.set(e[0],e[1],e[2]||0);else return!1;return Number.isFinite(t.x+t.y+t.z)}function w(e,t,n=0,r=1,i=0){return(!S(e,t)||t.lengthSq()<1e-10)&&t.set(n,r,i),t.normalize()}function T(e){Math.abs(e.y)>.99?_.set(1,0,0):_.set(0,1,0),_.cross(e).normalize(),v.crossVectors(e,_)}function E(e,t){let n=t*Math.sqrt(f()),r=f()*6.2832,i=Math.sin(n),a=Math.cos(n),o=Math.cos(r)*i,s=Math.sin(r)*i;return y.set(e.x*a+_.x*o+v.x*s,e.y*a+_.y*o+v.y*s,e.z*a+_.z*o+v.z*s)}let D=(e,n,r)=>{let i=t.camera.position;return(i.x-e)*(i.x-e)+(i.y-n)*(i.y-n)+(i.z-r)*(i.z-r)},O=(e,t,n,r)=>D(e,t,n)>r*r,k=r.ambient??!t.params.show,A=new Float32Array([0,0,0,1e4]);function j(){A[0]=0,A[1]=0,A[2]=0,A[3]=1e4}function N(e,n){if(j(),!k)return;let r=ce(t.level,e,n);r&&!r.inside&&r.d<3&&(A[0]=r.nx,A[2]=r.nz,A[3]=-(r.nx*r.wx+r.nz*r.wz))}function P(e,t,n,r,i,a,s,c,l,d,p,m,h){let g=o.add(e,t,n,r,i,a,s,c,l,d,p,m,h,F.PUFF,I.FACE);return g<0||(u[g+M.SEED]=f(),u[g+M.ROT]=f()*6.283,u[g+M.ROTV]=(f()-.5)*1.4,u[g+M.FADEIN]=.1,u[g+M.SOFT]=.7,u[g+M.AOUT]=1.5,u[g+M.DRAG]=2.2,u[g+M.WINDK]=.8,u[g+M.ER0]=.12,u[g+M.ER1]=.7,u[g+M.PNX]=A[0],u[g+M.PNY]=A[1],u[g+M.PNZ]=A[2],u[g+M.PND]=A[3]),g}function L(e,t,n,r,i,a,s,c,l,d){let p=o.add(e,t,n,r,i,a,s,c,c*.6,14*d,6.4*d,1.9*d,1,F.DOT,I.STRETCH);return p<0||(u[p+M.EMIS]=1,u[p+M.ADD]=1,u[p+M.GRAV]=9.8,u[p+M.DRAG]=.6,u[p+M.STRETCH]=.016,u[p+M.COOL]=.85,u[p+M.FLOOR]=l,u[p+M.BOUNCE]=.42,u[p+M.AOUT]=.6,u[p+M.SEED]=f()),p}function R(e,t,n,r,i,a,s,c,l,d){let p=o.add(e,t,n,r,i,a,s,c,c,.8,.86,.95,d,F.DOT,I.STRETCH);return p<0||(u[p+M.ADD]=1,u[p+M.GRAV]=9.8,u[p+M.DRAG]=.5,u[p+M.STRETCH]=.014,u[p+M.FLOOR]=l,u[p+M.BOUNCE]=0,u[p+M.AOUT]=.4,u[p+M.SEED]=f()),p}function z(e,t,n,r,i,a,s,c,l,d,p,m,h){let g=o.add(e,t,n,r,i,a,s,c,c,l,d,p,1,F.CHIP,I.FACE);return g<0||(u[g+M.GRAV]=9.8,u[g+M.DRAG]=.4,u[g+M.FLOOR]=m,u[g+M.BOUNCE]=.3,u[g+M.ROT]=f()*6.283,u[g+M.ROTV]=(f()-.5)*30,u[g+M.AOUT]=.3,u[g+M.SEED]=f(),u[g+M.GLINT]=h,u[g+M.ADD]=h>0?.85:0,u[g+M.AX]=.6+.8*f(),u[g+M.AY]=.5+.7*f()),g}function B(e,t,n,r,i,a,s,c,l,d,p){let m=o.add(e,t,n,0,0,0,s,c,l,.85,.9,.98,d,F.RING,I.PLANE);return m<0||(u[m+M.AX]=r,u[m+M.AY]=i,u[m+M.AZ]=a,u[m+M.ADD]=.8,u[m+M.SEED]=f(),u[m+M.AOUT]=1.2,u[m+M.FADEIN]=.08,u[m+M.ROT]=f()*6.283,u[m+M.AGE]=-(p||0),u[m+M.EMIS]=-.9),m}let V=[];if(t.render&&t.render.addLight)for(let e=0;e<4;e++)try{V.push({h:t.render.addLight({type:`point`,pos:[0,-50,0],color:0xffb060,intensity:0,distance:18,on:!1}),t:0,life:0,peak:0})}catch{}let ne=0;function H(e,t,n,r,i,a){if(!V.length)return;let o=V[ne];ne=(ne+1)%V.length,o.h.pos.set(e,t,n),o.h.color.set(r),o.h.intensity=i,o.h.on=!0,o.t=0,o.life=a,o.peak=i}function U(e,t){if(!S(e,p)||(w(t,h,0,0,1),O(p.x,p.y,p.z,160)))return;let n=p.x,r=p.y,i=p.z,a=h.x,s=h.y,c=h.z;N(n,i),H(n+a*.35,r+s*.35+.05,i+c*.35,0xffb468,140,.07);let l=o.add(n+a*.07,r+s*.07,i+c*.07,a,s,c,.05,.15,.24,9,5.4,2,1,F.STAR,I.FACE);l>=0&&(u[l+M.EMIS]=1,u[l+M.ADD]=1,u[l+M.SEED]=f(),u[l+M.ROT]=f()*6.283,u[l+M.AOUT]=.5,u[l+M.SPOW]=1),l=o.add(n+a*.17,r+s*.17,i+c*.17,a*5,s*5,c*5,.045,.06,.035,10,6.2,2.4,1,F.DOT,I.STRETCH),l>=0&&(u[l+M.EMIS]=1,u[l+M.ADD]=1,u[l+M.STRETCH]=.034,u[l+M.AOUT]=.5),l=o.add(n+a*.1,r+s*.1,i+c*.1,0,0,0,.065,.5,.75,1.5,.75,.26,.5,F.DOT,I.FACE),l>=0&&(u[l+M.EMIS]=1,u[l+M.ADD]=1,u[l+M.AOUT]=1),T(h);for(let e=0;e<4;e++){E(h,.35);let e=9+16*f();l=L(n+a*.1,r+s*.1,i+c*.1,y.x*e,y.y*e,y.z*e,.06+.1*f(),.004,-1e4,.8),l>=0&&(u[l+M.BOUNCE]=-1)}for(let e=0;e<3;e++){E(h,.3);let e=.8+2.2*f();l=P(n+a*.08,r+s*.08,i+c*.08,y.x*e,y.y*e+.25,y.z*e,.9+.8*f(),.035,.26+.14*f(),.7,.7,.72,.2),l>=0&&(u[l+M.DRAG]=3.2,u[l+M.SOFT]=.6,u[l+M.ER0]=.2)}}function W(e,t){if(!S(e,p)||!S(t,g))return;h.subVectors(g,p);let n=h.length();if(n<2.5)return;h.multiplyScalar(1/n);let r=Math.min(4.5,n*.3),i=Math.max(.034,(n-2*r)/300),a=(n-2*r)/i,s=o.add(p.x+h.x*r,p.y+h.y*r,p.z+h.z*r,h.x*a,h.y*a,h.z*a,i,.009,.009,2.6,1.9,1.05,.5,F.DOT,I.STRETCH);s>=0&&(u[s+M.EMIS]=1,u[s+M.ADD]=1,u[s+M.STRETCH]=r/a,u[s+M.AOUT]=.3)}let G=new Float32Array(32),ie=0;function ae(e,n,r){let i=t.time.frame;for(let t=0;t<8;t++){let a=t*4;if(G[a+3]===i&&Math.abs(G[a]-e)+Math.abs(G[a+1]-n)+Math.abs(G[a+2]-r)<.02)return!0}let a=ie*4;return ie=(ie+1)%8,G[a]=e,G[a+1]=n,G[a+2]=r,G[a+3]=i,!1}function oe(e,n){let r=t.vehicles&&t.vehicles.list;if(!r)return!1;for(let t=0;t<r.length;t++){let i=r[t];if(!i||i.parked||!i.pos)continue;let a=e-i.pos.x,o=n-i.pos.z,s=(i.dims&&i.dims.length||4.8)*.5+.3;if(a*a+o*o<s*s)return!0}return!1}function q(e,t,n){if(!S(e,p))return;let r=w(t,h,0,1,0);j();let i=p.x,a=p.y,s=p.z;if(ae(i,a,s)||O(i,a,s,140))return;let l=r.x,d=r.y,m=r.z,g=-(l*i+d*a+m*s),_=d>.7?a:x(i+l*.3,s+m*.3);T(r);let v=n||`concrete`,b;if(v===`body`){J(i,a,s,l,d,m,_);return}if(v===`water`){Oe(i,a,s,.55,_);return}if(v===`metal`){c.add(i,a,s,l,d,m,.05+.02*f(),K.METAL,1,oe(i,s)?.5:40),H(i+l*.15,a+d*.15,s+m*.15,0xffa050,140,.09),b=o.add(i+l*.02,a+d*.02,s+m*.02,0,0,0,.05,.06,.11,9,6,2.6,1,F.STAR,I.FACE),b>=0&&(u[b+M.EMIS]=1,u[b+M.ADD]=1,u[b+M.SEED]=f(),u[b+M.AOUT]=.6);let e=12+(f()*7|0);for(let t=0;t<e;t++){E(r,1.15);let e=2.5+9*f()*f();L(i+l*.01,a+d*.01,s+m*.01,y.x*e,y.y*e,y.z*e,.25+.6*f(),.0035+.002*f(),_,.6+.8*f())}b=P(i+l*.05,a+d*.05,s+m*.05,l*.5,d*.5+.3,m*.5,.8,.03,.22,.55,.55,.57,.14),b>=0&&(u[b+M.PNX]=l,u[b+M.PNY]=d,u[b+M.PNZ]=m,u[b+M.PND]=g);return}if(v===`glass`){c.add(i,a,s,l,d,m,.17+.09*f(),K.GLASS,2,oe(i,s)?.5:60);for(let e=0;e<14;e++){E(r,1.3);let e=.5+2.4*f();b=z(i+l*.02,a+d*.02,s+m*.02,y.x*e,y.y*e+.4,y.z*e,.7+.7*f(),.004+.007*f(),.75,.85,.9,_,1)}b=P(i+l*.05,a+d*.05,s+m*.05,l*.7,d*.7,m*.7,.5,.03,.2,.8,.85,.9,.1),b>=0&&(u[b+M.PNX]=l,u[b+M.PNY]=d,u[b+M.PNZ]=m,u[b+M.PND]=g);return}let C=v===`asphalt`;c.add(i,a,s,l,d,m,C?.04+.02*f():.06+.035*f(),C?K.ASPHALT:K.CONCRETE,0,oe(i,s)?.5:50);let D=C?.3:.62,k=C?.29:.59,A=C?.28:.54;for(let e=0;e<6;e++){E(r,.55);let e=.6+3.2*f()*f();b=P(i+l*.04,a+d*.04,s+m*.04,y.x*e,y.y*e+.15,y.z*e,.8+1.1*f(),.05,.3+.3*f(),D,k,A,C?.24:.34),b>=0&&(u[b+M.DRAG]=3.4,u[b+M.ER0]=.18,u[b+M.ER1]=.75,u[b+M.PNX]=l,u[b+M.PNY]=d,u[b+M.PNZ]=m,u[b+M.PND]=g,u[b+M.FLOOR]=_,u[b+M.SOFT]=.8)}for(let e=0;e<8;e++){E(r,1.1);let e=1.5+5*f(),t=.5+.7*f();z(i+l*.02,a+d*.02,s+m*.02,y.x*e,y.y*e+.6,y.z*e,.5+.6*f(),.006+.012*f(),D*t,k*t,A*t,_,0)}if(C)for(let e=0;e<5;e++){E(r,.8);let e=1.2+2.5*f();R(i,a+.02,s,y.x*e,y.y*e,y.z*e,.5,.004,_,.5)}else if(f()<.5){E(r,.9);let e=4+4*f();L(i+l*.01,a+d*.01,s+m*.01,y.x*e,y.y*e,y.z*e,.12+.15*f(),.003,_,.7)}}function J(e,t,n,r,i,a,o){h.set(r,i,a),T(h);for(let r=0;r<3;r++){E(h,.5);let r=.5+1.6*f(),i=P(e,t,n,y.x*r,y.y*r,y.z*r,.28+.2*f(),.025,.11+.07*f(),.16,.012,.012,.5);i>=0&&(u[i+M.DRAG]=5,u[i+M.SOFT]=.6,u[i+M.ER0]=.25,u[i+M.ER1]=.8,u[i+M.WINDK]=0)}for(let r=0;r<4;r++){E(h,.7);let r=1+2.5*f(),i=z(e,t,n,y.x*r,y.y*r+.5,y.z*r,.4+.3*f(),.004+.005*f(),.12,.008,.008,o,0);i>=0&&(u[i+M.BOUNCE]=0)}}function le(e,t){if(!S(e,p))return;let n=w(t,g,0,1,0);O(p.x,p.y,p.z,80)||(N(p.x,p.z),J(p.x,p.y,p.z,n.x,n.y,n.z,x(p.x,p.z)))}let Y=new Float32Array([0,0,0,-1]);function me(e,n,r){let i=Y[3]===t.time.frame&&Math.abs(Y[0]-e)+Math.abs(Y[1]-n)+Math.abs(Y[2]-r)<3;return Y[0]=e,Y[1]=n,Y[2]=r,Y[3]=t.time.frame,i}function he(e,t,n){if(!S(e,p))return;let r=w(t,g,0,1,0),i=p.x,a=p.y,s=p.z;if(O(i,a,s,120)||n>=4&&me(i,a,s))return;let c=Math.max(1,Math.min(60,Math.round(Number.isFinite(n)?n:12))),l=Math.min(a,x(i,s));T(r);for(let e=0;e<c;e++){E(r,.5);let e=2.5+8.5*f();L(i,a,s,y.x*e,y.y*e+.6,y.z*e,.25+.75*f()*f(),.003+.0025*f(),l,.55+.9*f())}if(c>=4){let e=o.add(i,a,s,0,0,0,.05,.035,.07,8,5,2,1,F.STAR,I.FACE);e>=0&&(u[e+M.EMIS]=1,u[e+M.ADD]=1,u[e+M.SEED]=f(),u[e+M.AOUT]=.6),H(i,a+.1,s,0xff9a48,25+c*4,.08)}}let X=new Float32Array(40),ge=0;for(let e=0;e<8;e++)X[e*5+3]=-1e9;function _e(e,n={}){if(!S(e,p))return;n&&typeof n==`object`||(n={});let r=p.x,i=p.y,a=p.z;if(O(r,i,a,130))return;N(r,a);let o=t.time.t,s=n.rate??22,c=-1;for(let e=0;e<8;e++){let t=e*5,n=o-X[t+3];if(n>=0&&n<.25&&Math.abs(X[t]-r)+Math.abs(X[t+1]-i)+Math.abs(X[t+2]-a)<2.5){X[t+4]+=s*n,c=Math.floor(X[t+4]),X[t+4]-=c,X[t]=r,X[t+1]=i,X[t+2]=a,X[t+3]=o;break}}if(c<0){let e=ge*5;ge=(ge+1)%8,X[e]=r,X[e+1]=i,X[e+2]=a,X[e+3]=o,X[e+4]=0,c=n.count??2}let l=n.dark?.06:.5,u=n.dark?.06:.5,d=n.dark?.065:.53;typeof n.color==`number`?(l=(n.color>>16&255)/255,u=(n.color>>8&255)/255,d=(n.color&255)/255,l*=l,u*=u,d*=d):n.color&&typeof n.color[0]==`number`&&(l=n.color[0],u=n.color[1],d=n.color[2]);let f=n.size??1,m=n.rise??1.5,h=n.life??3.4,g=n.alpha??.8,_=n.vel?n.vel.x??n.vel[0]??0:0,v=n.vel?n.vel.y??n.vel[1]??0:0,y=n.vel?n.vel.z??n.vel[2]??0:0;for(let e=0;e<Math.min(c,24);e++)ve(r,i,a,_,v,y,l,u,d,f,m,h,g)}function ve(e,t,n,r,i,a,o,s,c,l,d,p,m){let h=f()*6.283,g=.25*f(),_=.75+.5*f(),v=P(e+Math.cos(h)*.06*l,t,n+Math.sin(h)*.06*l,r+Math.cos(h)*g,i+d*(.7+.6*f()),a+Math.sin(h)*g,p*(.7+.6*f()),.1*l,1.25*l*_,o*_,s*_,c*_,m);v>=0&&(u[v+M.DRAG]=.35,u[v+M.GRAV]=-.25,u[v+M.WINDK]=.55,u[v+M.SPOW]=.7,u[v+M.ER0]=.16,u[v+M.ER1]=.72,u[v+M.SOFT]=.6,u[v+M.FADEIN]=.06,u[v+M.WOB]=1.1)}function ye(e){let n=t.vehicles&&t.vehicles.list;if(!n)return;let r=t.time.t;for(let t=0;t<n.length;t++){let i=n[t];if(!i||!i.pos||!(i.health<60)||O(i.pos.x,1,i.pos.z,80))continue;let a=!1;for(let e=0;e<40;e+=5)if(r-X[e+3]<.3&&Math.abs(X[e]-i.pos.x)+Math.abs(X[e+2]-i.pos.z)<4){a=!0;break}if(a)continue;let o=1-Math.max(0,i.health)/60,s=i.heading||0,c=i.dims&&i.dims.length||4.6,l=i.dims&&i.dims.height||1.45,u=Math.floor((3+19*o)*e+f()),d=i.pos.x+Math.sin(s)*(c*.5-.8),p=i.pos.z+Math.cos(s)*(c*.5-.8),m=(i.pos.y||0)+l*.62;N(d,p);let h=i.health<20,g=h?.06:.5,_=i.vel?i.vel.x*.35:0,v=i.vel?i.vel.z*.35:0;for(let e=0;e<u;e++)ve(d,m,p,_,0,v,g,g,g*1.05,.55+.6*o,1.3,2.6+1.2*o,h?.9:.55+.25*o)}}let Z=new Float32Array(96),be=0;for(let e=0;e<16;e++)Z[e*6+2]=-1e9;function xe(e,n,r,i,a){let o=t.time.t,s=-1,c=.45;for(let t=0;t<16;t++){let r=t*6,i=o-Z[r+2];if(i<=0||i>.3||Z[r+5]!==a)continue;let l=Math.hypot(e-(Z[r]+Z[r+3]*i),n-(Z[r+1]+Z[r+4]*i));l<c&&(c=l,s=t)}let l=t.time.dt||1/60;s<0?(s=be,be=(be+1)%16):l=o-Z[s*6+2];let u=s*6;return Z[u]=e,Z[u+1]=n,Z[u+2]=o,Z[u+3]=r,Z[u+4]=i,Z[u+5]=a,l}function Se(e,n,r,i){let a=t.time.t;for(let t=0;t<16;t++){let o=t*6,s=a-Z[o+2];if(s>=0&&s<.3&&Z[o+5]===i&&Math.abs(e-Z[o])+Math.abs(n-Z[o+1])<r)return!0}return!1}let Ce=(e,n)=>{let r=t.mats;if(!r||typeof r.puddleAt!=`function`)return .25;let i=r.puddleAt(e,n);return i>0?i<1?i:1:0},we=0,Te=0;function Ee(e,n,r,i,a,o,s){let c=Math.hypot(i,a);if(c<2.5)return;j();let l=Math.min(1,(c-2.5)/20),d=Math.min(1,(c-4)/10),p=Ce(e,r),m=(.55+.9*p)*Math.min(1,(t.mats?.uniforms?.uWetness?.value??.85)/.85)*(1+.9*(t.weather?.rain||0));we+=(.4+.6*Math.min(1,o))*(o>0)*m*(.35+.65*d)*400*s;let h=Math.floor(we);we-=h,h>10&&(h=10);let g=i/c,_=a/c,v=n,y=Math.min(1.3,.6+.4*o)*(.8+.5*p)*.8;for(let t=0;t<h;t++){let t=(f()-.5)*2,o=f(),c=f()*s,d=e-i*c+(f()-.5)*.2,p=r-a*c+(f()-.5)*.2;if(o<.3){let e=(.25+.4*f())*(.5+.7*l),r=.12+.3*f(),o=P(d-g*e*.5,n+.06+.1*f()+e*r*.5,p-_*e*.5,i*.5-_*t*.45,.25+.5*f(),a*.5+g*t*.45,.35+.4*f(),.05,.11+.12*f(),1.7,1.78,1.95,(.28+.2*f())*y);o>=0&&(u[o+M.CODE]=F.PUFF+8*I.STRETCH,u[o+M.STRETCH]=-1,u[o+M.AX]=g*e,u[o+M.AY]=-r*e,u[o+M.AZ]=_*e,u[o+M.DRAG]=4,u[o+M.FLOOR]=v,u[o+M.SOFT]=.5,u[o+M.ER0]=-.15,u[o+M.ER1]=-.62,u[o+M.GRAV]=0,u[o+M.WINDK]=.4,u[o+M.AOUT]=1.2,u[o+M.ROTV]=0,u[o+M.ROT]=0,u[o+M.FADEIN]=.07,u[o+M.EMIS]=-1)}else if(o<.48){let e=P(d,n+.06+.1*f(),p,i*.45-_*t*.6,(.3+.6*f())*(.5+.7*l),a*.45+g*t*.6,.4+.5*f(),.07,(.18+.2*f())*(.7+.5*l),1.6,1.68,1.85,(.09+.06*f())*y);e>=0&&(u[e+M.DRAG]=3.6,u[e+M.FLOOR]=v,u[e+M.SOFT]=1,u[e+M.ER0]=-.15,u[e+M.ER1]=-.62,u[e+M.GRAV]=.1,u[e+M.WINDK]=.5,u[e+M.AOUT]=1.3,u[e+M.AX]=1.7,u[e+M.AY]=.6,u[e+M.ROTV]=0,u[e+M.ROT]=(f()-.5)*.25,u[e+M.FADEIN]=.14,u[e+M.EMIS]=-1)}else{let e=.3+.4*f(),r=R(d,n+.04,p,i*e-_*t*.9,(.5+1.6*f())*(.5+.8*l),a*e+g*t*.9,.18+.3*f(),.003+.004*f(),v,.7);r>=0&&(u[r+M.STRETCH]=.012+.016*f(),u[r+M.EMIS]=-1,u[r+M.R]=2.4,u[r+M.G]=2.55,u[r+M.B]=2.85)}}if(p>.4){Te+=(p-.3)*(.4+.6*l)*80*s;let t=Math.floor(Te);Te-=t,t>6&&(t=6);for(let n=0;n<t;n++){let t=f()<.5?-1:1,o=(1.2+2.6*f())*(.5+.7*l),s=(.8+1.6*f())*(.5+.7*l),c=R(e+(f()-.5)*.3,v+.03,r+(f()-.5)*.3,i*.35-_*t*o,s,a*.35+g*t*o,.6,.003+.004*f(),v,.45);if(c>=0&&(u[c+M.STRETCH]=.012,u[c+M.EMIS]=-.9),n===0){let n=P(e,v+.06,r,i*.3-_*t*o*.5,s*.6,a*.3+g*t*o*.5,.35+.25*f(),.07,.3+.2*f(),.85,.89,.95,.16*y);n>=0&&(u[n+M.FLOOR]=v,u[n+M.SOFT]=.7,u[n+M.ER0]=-.3,u[n+M.ER1]=-.85,u[n+M.GRAV]=5,u[n+M.DRAG]=1.2,u[n+M.WINDK]=0,u[n+M.AX]=1.5,u[n+M.AY]=.8,u[n+M.ROTV]=0,u[n+M.EMIS]=-1,u[n+M.FADEIN]=.05),B(e-i*.03,v+.012,r-a*.03,0,1,0,.6+.4*f(),.1,.3+.25*f(),.11,0)}}}}function De(e,n,r){if(!S(e,p)||!S(n,g)||O(p.x,p.y,p.z,90))return;let i=Number.isFinite(r)?Math.max(0,Math.min(2,r)):1,a=x(p.x,p.z),o=Math.min(Math.max(p.y-.02,a),a+.1),s=t.vehicles&&t.vehicles.list;if(s)for(let e=0;e<s.length;e++){let t=s[e];if(!t||!t.pos||t.parked)continue;let n=p.x-t.pos.x,r=p.z-t.pos.z;if(!(n*n+r*r<=9))continue;let a=t.heading||0,c=Math.cos(a),l=-Math.sin(a);if(Math.abs(n*c+r*l)<.3){let e=xe(p.x,p.z,g.x,g.z,1);if(Se(t.pos.x,t.pos.z,4,0))return;let n=(t.dims&&t.dims.width||1.8)*.42;Ee(p.x+c*n,o,p.z+l*n,g.x,g.z,i*.6,e),Ee(p.x-c*n,o,p.z-l*n,g.x,g.z,i*.6,e);return}break}Ee(p.x,o,p.z,g.x,g.z,i,xe(p.x,p.z,g.x,g.z,0))}function Oe(e,t,n,r,i){let a=Math.sqrt(r);j(),B(e,i+.012,n,0,1,0,.6+.4*a,.05*a,.6*a,.3,0),B(e,i+.012,n,0,1,0,.6+.4*a,.03*a,.4*a,.2,.14),r>.4&&B(e,i+.012,n,0,1,0,.6+.4*a,.03*a,.3*a,.14,.3);let s=Math.round(6+12*r);for(let t=0;t<s;t++){let r=(t+f())/s*6.283,o=(.05+.05*f())*a,c=(1.6+1.4*f())*a,l=(.25+.35*f())*a,d=R(e+Math.cos(r)*o,i+.02,n+Math.sin(r)*o,Math.cos(r)*l,c,Math.sin(r)*l,.9,.003+.003*f()*a,i,.45);d>=0&&(u[d+M.STRETCH]=.022)}let c=Math.round(4+14*r);for(let t=0;t<c;t++){let t=f()*6.283,r=(.3+1.5*f())*a,o=(1.2+2.6*f())*a,s=.06*a*f();R(e+Math.cos(t)*s,i+.03,n+Math.sin(t)*s,Math.cos(t)*r,o,Math.sin(t)*r,1.2,.0025+.003*f()*a,i,.5)}let l=Math.round(3+5*r);for(let t=0;t<l;t++){let t=f()*6.283,r=(.15+.5*f())*a,o=P(e+Math.cos(t)*.04*a,i+.05,n+Math.sin(t)*.04*a,Math.cos(t)*r,(1.3+1.2*f())*a,Math.sin(t)*r,.3+.25*f(),.05*a,(.13+.12*f())*a,.9,.93,.97,.42);o>=0&&(u[o+M.FLOOR]=i,u[o+M.SOFT]=.5,u[o+M.ER0]=-.45,u[o+M.ER1]=-.9,u[o+M.AY]=1.5,u[o+M.ROTV]=0,u[o+M.ROT]=(f()-.5)*.6,u[o+M.GRAV]=7,u[o+M.DRAG]=.8,u[o+M.WINDK]=0,u[o+M.ADD]=.35,u[o+M.FADEIN]=.03,u[o+M.AOUT]=.7)}for(let t=0;t<2+Math.round(2*r);t++){let t=f()*6.283,r=.4*f()*a,o=P(e,i+.08,n,Math.cos(t)*r,(.4+.5*f())*a,Math.sin(t)*r,.6+.5*f(),.06*a,(.25+.2*f())*a,.84,.87,.93,.12);o>=0&&(u[o+M.FLOOR]=i,u[o+M.SOFT]=.9,u[o+M.ER0]=-.28,u[o+M.ER1]=-.7,u[o+M.GRAV]=.8)}for(let t=0;t<Math.round(3+5*r);t++){let t=f()*6.283,r=(.4+1.2*f())*a,s=(1.5+2.2*f())*a,c=o.add(e,i+.04,n,Math.cos(t)*r,s,Math.sin(t)*r,1,.006+.007*f()*a,.004,.85,.9,.97,.7,F.CHIP,I.FACE);c>=0&&(u[c+M.GRAV]=9.8,u[c+M.FLOOR]=i,u[c+M.BOUNCE]=0,u[c+M.ADD]=.8,u[c+M.GLINT]=.6,u[c+M.SEED]=f(),u[c+M.ROT]=f()*6.283,u[c+M.AOUT]=.3)}}function ke(e,t){if(!S(e,p)||O(p.x,p.y,p.z,90))return;let n=Number.isFinite(t)?Math.max(.05,Math.min(3,t)):1;Oe(p.x,p.y,p.z,n,Math.max(x(p.x,p.z),Math.min(p.y,x(p.x,p.z)+.3)))}if(t.events&&t.events.on){t.events.on(`footstep`,e=>{if(!e||!e.wet||!S(e.pos,p)||O(p.x,p.y,p.z,35))return;let t=x(p.x,p.z),n=f()*6.283,r=p.x+Math.cos(n)*.13,i=p.z+Math.sin(n)*.13,a=(t>.05?.15:Ce(r,i))>.35,o=e.run?1.5:1;B(r,t+.012,i,0,1,0,a?.6:.35,.03,a?.3:.11,a?.4:.2,0),a&&B(r,t+.012,i,0,1,0,.6,.02,.2,.25,.12);let s=a?6:2;for(let e=0;e<s;e++){let e=f()*6.283,n=(.3+.8*f())*o*(a?1.4:1),s=R(r,t+.02,i,Math.cos(e)*n,(.5+.9*f())*o*(a?1.3:.8),Math.sin(e)*n,.5,.0022+.002*f(),t,a?.5:.3);s>=0&&(u[s+M.STRETCH]=.016,u[s+M.EMIS]=-1)}}),t.events.on(`impact`,e=>{e&&q(e.pos,e.normal,e.surface)});let e=-1,n=0;t.events.on(`vehicle_hit`,r=>{if(!r||(t.time.frame!==e&&(e=t.time.frame,n=0),++n>3)||!S(r.pos,p)&&!(r.vehicle&&S(r.vehicle.pos,p)))return;let i=Number.isFinite(r.speed)?Math.abs(r.speed):3;if(i<1)return;let a=x(p.x,p.z);p.y<a+.3&&(p.y=a+.45);let o=p.x,s=p.y,c=p.z;if(!O(o,s,c,90)&&(N(o,c),w(r.normal,h,0,1,0),h.multiplyScalar(.25),h.y=1,he(p.set(o,s,c),h,Math.min(34,3+i*2.4)),i>5)){h.set(0,1,0),T(h);for(let e=0;e<10;e++){E(h,1.2);let e=1+3*f();z(o,s,c,y.x*e,y.y*e+1,y.z*e,.7+.6*f(),.005+.008*f(),.75,.85,.9,a,1)}for(let e=0;e<3;e++){E(h,1.2);let e=P(o,s,c,y.x,y.y*.6,y.z,.8+.6*f(),.1,.5+.3*f(),.45,.44,.43,.22);e>=0&&(u[e+M.FLOOR]=a,u[e+M.SOFT]=.8)}}})}let Ae=r.ambient??!t.params.show,je=null;if(Ae)try{je=ue(t,s)}catch(e){console.warn(`[fx] level weather skipped: `+(e&&e.message))}let Q=te(t,i,3072,{always:!0});if(Q.mesh.name=`fx_stacks`,d.add(Q.mesh),Ae&&t.props?.stacks){for(let e of t.props.stacks.list){let t={strength:1.5,radius:.1,up:1.5,puffs:56,size0:.55,size1:2.6,life:7,rise:.5,spread:.4,wobble:.5,floorY:0,alpha:.95},n=Q.steamVent(e.x,3,e.z,t),r=Q.steamVent(e.x,.06,e.z,{...t,radius:.24,up:1.9,alpha:.55,on:!1});e.plume=e=>{Q.fade(n,+!e),Q.fade(r,+!!e)},e.down&&e.plume(!0)}for(let e of t.props.stacks.manholes)Q.steamVent(e.x,.01,e.z,{strength:.5,radius:.26,puffs:18,up:.45,floorY:0,alpha:.75})}let $=null;if(Ae||t.params.rain)try{$=re(t,i,{splash(e,t){j();let n=e.y;B(e.x,n+.01,e.z,0,1,0,.32,.01,t?.06:.08,.35,0);for(let t=0;t<3;t++){let t=f()*6.283,r=.25+.5*f();R(e.x,n+.012,e.z,Math.cos(t)*r,.7+.9*f(),Math.sin(t)*r,.4,.0022,n,.45)}}}),d.add($.mesh)}catch(e){console.error(`[fx] rain failed: `+(e&&e.stack||e))}function Me(e){let n=t.vehicles&&t.vehicles.list;if(n)for(let r=0;r<n.length;r++){let i=n[r];if(!i||i.parked||!i.pos||!(Math.abs(i.speed)>6)||O(i.pos.x,0,i.pos.z,70)||Se(i.pos.x,i.pos.z,4,0)||Se(i.pos.x,i.pos.z,4,1))continue;let a=i.heading||0,o=Math.sin(a),s=Math.cos(a),c=i.dims&&i.dims.wheelbase||2.7,l=(i.dims&&i.dims.width||1.8)*.42,u=i.vel?i.vel.x:o*i.speed,d=i.vel?i.vel.z:s*i.speed;for(let n=-1;n<=1;n+=2){let r=i.pos.x-o*c*.5+s*l*n,a=i.pos.z-s*c*.5-o*l*n,f=t.mats&&t.mats.puddleAt?.5+t.mats.puddleAt(r,a):.7;Ee(r,x(r,a),a,u,d,f*.85,e)}}}let Ne=[],Pe=0;function Fe(e){if(Pe-=e,Pe<=0){Pe=.5,Ne.length=0;let e=t.render&&t.render.lights;if(e)for(let t=0;t<e.length;t++){let n=e[t];n&&n.type===`spot`&&n.pos&&n.dir&&n.color&&n.pos.y<1.6&&n.distance>=30&&Ne.push(n)}}for(let t=0;t<Ne.length;t++){let n=Ne[t];if(!n.on||!(n.intensity>400)||O(n.pos.x,n.pos.y,n.pos.z,70))continue;let r=n.dir.x,i=n.dir.y*.3,a=n.dir.z,s=Math.hypot(r,i,a);if(!(s>1e-4))continue;r/=s,i/=s,a/=s;let c=de*.5,l=pe*Math.min(1.5,n.intensity/2400),d=n.color,f=o.add(n.pos.x+r*4.12,n.pos.y+i*c,n.pos.z+a*c,r,i,a,e*.2,fe,fe,d.r*l,d.g*l,d.b*l,1,F.BEAM,I.STRETCH);f>=0&&(u[f+M.AGE]=-e*.9,u[f+M.EMIS]=1,u[f+M.ADD]=1,u[f+M.AOUT]=0,u[f+M.STRETCH]=c,u[f+M.ER0]=.1,u[f+M.ER1]=.1,u[f+M.SEED]=t%16/16)}}let Ie=new m,Le=new m,Re=!1,ze=0,Be=0;function Ve(e){let n=t.camera.position;if(!Re){Re=!0,Ie.copy(n);return}let r=(n.x-Ie.x)/e,i=(n.z-Ie.z)/e,a=Math.hypot(r,i),s=ze;if(Ie.copy(n),ze=a,!(a>8)||a>70||Math.abs(a-s)>12)return;let c=Math.min(1,(a-8)/12),l=r/a,d=i/a;t.camera.getWorldDirection(Le);let p=Le.x,m=Le.z,h=Math.hypot(p,m);if(h<.2||(p/=h,m/=h,p*l+m*d<.3))return;Be+=(.25+.75*c)*380*e;let g=Math.floor(Be);Be-=g,g>8&&(g=8),j();for(let e=0;e<g;e++){let e=3.5+13*f()**1.3,t=(f()<.5?-1:1)*(e>5?1.2+3.4*f():2.6*f()),s=n.x+p*e-m*t,c=n.z+m*e+p*t,h=x(s,c);if(h>.05)continue;let g=f(),_=Math.min(.2+.25*f(),(e-1.6)/(a*.9));if(!(_>.05))continue;let v=a*(.007+.009*f()),y=o.add(s,h+.04+.55*g*g,c,r*.1,(f()-.6)*.5,i*.1,_,.006+.01*f(),.005,4.2,4.5,5,.2+.28*f(),F.DOT,I.STRETCH);y>=0&&(u[y+M.STRETCH]=-1,u[y+M.AX]=l*v,u[y+M.AY]=-.03*v,u[y+M.AZ]=d*v,u[y+M.ADD]=1,u[y+M.EMIS]=-1,u[y+M.FADEIN]=.25,u[y+M.AOUT]=.7,u[y+M.SEED]=f())}}let He=(()=>{let e=document.createElement(`canvas`);e.width=e.height=128;let r=e.getContext(`2d`),i=t.rng.fork(`fx-scorch`),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,`rgba(0,0,0,0.95)`),o.addColorStop(.35,`rgba(0,0,0,0.8)`),o.addColorStop(.7,`rgba(0,0,0,0.3)`),o.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=o,r.fillRect(0,0,128,128),r.strokeStyle=`rgba(0,0,0,0.5)`,r.lineCap=`round`;for(let e=0;e<26;e++){let e=i()*6.283,t=14+16*i(),n=40+22*i();r.lineWidth=1.5+4*i(),r.beginPath(),r.moveTo(64+Math.cos(e)*t,64+Math.sin(e)*t),r.lineTo(64+Math.cos(e)*n,64+Math.sin(e)*n),r.stroke()}let s=new a(e),c=new n(1,1).rotateX(-Math.PI/2),u=[],p=0;for(let e=0;e<6;e++){let e=new l(c,new b({map:s,color:0,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-7}));e.name=`fx_scorch`,e.visible=!1,e.renderOrder=3,d.add(e),u.push({m:e,t0:0})}return{pool:u,add(e,n,r,i){let a=u[p];p=(p+1)%u.length,a.m.position.set(e,n+.02,r),a.m.scale.set(i,1,i),a.m.rotation.y=f()*6.283,a.m.material.opacity=.9,a.m.visible=!0,a.t0=t.time.t},update(){for(let e of u)if(e.m.visible){let n=t.time.t-e.t0;n>90?e.m.visible=!1:e.m.material.opacity=.9*Math.min(1,(90-n)/30)}}}})();function Ue(e,t={}){if(!S(e,p))return;let n=p.x,r=p.y,i=p.z,a=t&&t.size||1,s=x(n,i);if(t.airborne||He.add(n,s,i,3.2*a),O(n,r,i,220))return;j(),H(n,r+.7,i,16754e3,15e3*a,.34);let c=o.add(n,r+.4,i,0,0,0,.1,1.4*a,5.5*a,12,8,3.6,1,F.DOT,I.FACE);c>=0&&(u[c+M.EMIS]=1,u[c+M.ADD]=1,u[c+M.AOUT]=1);for(let e=0;e<10;e++){let e=f()*6.283,t=f()*1.3,s=(1.5+4.5*f())*a;c=o.add(n,r+.3,i,Math.cos(e)*Math.cos(t)*s,Math.sin(t)*s+1.5,Math.sin(e)*Math.cos(t)*s,.24+.22*f(),.5*a,(2+1.5*f())*a,9,4.4,1.2,.9,F.PUFF,I.FACE),c>=0&&(u[c+M.EMIS]=1,u[c+M.ADD]=1,u[c+M.SEED]=f(),u[c+M.ROT]=f()*6.283,u[c+M.AOUT]=.7,u[c+M.DRAG]=3,u[c+M.SOFT]=.6,u[c+M.ER0]=.2,u[c+M.ER1]=.75)}for(let e=0;e<48;e++){let e=f()*6.283,t=f()*1.45,a=7+20*f();L(n,r+.2,i,Math.cos(e)*Math.cos(t)*a,Math.sin(t)*a,Math.sin(e)*Math.cos(t)*a,.35+.8*f(),.011,s,1.2)}for(let e=0;e<26;e++){let e=f()*6.283,t=.2+f()*1.2,a=4+10*f();z(n,r+.2,i,Math.cos(e)*Math.cos(t)*a,Math.sin(t)*a,Math.sin(e)*Math.cos(t)*a,1.1+f(),.03+.04*f(),.05,.05,.05,s,0)}for(let e=0;!t.airborne&&e<14;e++){let t=(e+f())/14*6.283,r=4+4.5*f();c=P(n+Math.cos(t)*.5,s+.3,i+Math.sin(t)*.5,Math.cos(t)*r,.5,Math.sin(t)*r,1.5+f(),.6*a,2.8*a,.3,.29,.27,.5),c>=0&&(u[c+M.DRAG]=2.6)}for(let e=0;e<16;e++)ve(n+(f()-.5)*1.4*a,r+.4+f()*1.3,i+(f()-.5)*1.4*a,0,0,0,.07,.07,.075,2.4*a,1.8,4.4,.85)}function We(e){e>0||(e=1/60),e>.1&&(e=.1);let n=t.time.t;i.uniforms.uWind.value.set(.3+.12*Math.sin(n*.07),0,.13+.09*Math.sin(n*.05+1));for(let t=0;t<V.length;t++){let n=V[t];n.h.on&&(n.t+=e,n.t>=n.life?(n.h.on=!1,n.h.intensity=0):n.h.intensity=n.peak*(1-n.t/n.life))}Me(e),ye(e),Fe(e),Ve(e),$&&$.update(e),i.update(),o.update(e),s.update(),Q.update(),c.update(),He.update()}return{rocketTrail(e){O(e.x,e.y,e.z,180)||(j(),ve(e.x,e.y,e.z,0,.12,0,.57,.55,.5,.51,.38,.78,.82))},muzzleFlash:U,tracer:W,impact:q,bloodPuff:le,sparks:he,tireSpray:De,splash:ke,smoke:_e,explosion:Ue,update:We,group:d,weather:je,rain:$,addSteamVent:(e,t)=>{S(e,p)&&s.steamVent(p.x,p.y,p.z,t||{})},addMist:(e,t,n,r,i)=>s.mist(e,t,n,r,i||{}),addDrip:(e,t)=>{S(e,p)&&s.drip(p.x,p.y,p.z,t||{})},addDrizzle:(e,t)=>{S(e,p)&&s.drizzle(p.x,p.y,p.z,t||{})},setGround:e=>{typeof e==`function`&&(x=e)},stats:()=>({particles:o.count,capacity:o.capacity,ambient:s.count,drawCalls:3})}}export{Y as create};