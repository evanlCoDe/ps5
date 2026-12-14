import{At as e,Ft as t,Lt as n,R as r,U as i,bt as a,dt as o,on as s,rn as c,sn as l,ut as u,yt as d}from"./index-CxsWJM-c.js";var f=8192;function p(e,t){let n=Math.imul(e+f,374761393)+Math.imul(t+f,668265263)>>>0;return n=Math.imul(n^n>>>13,0x4bf19f61)>>>0,n=(n^n>>>16)>>>0,(n&65535)/65535}function m(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=p(n,r),s=p(n+1,r),c=p(n,r+1),l=p(n+1,r+1);return o+(s-o)*i+(c+(l-c)*i-(o+(s-o)*i))*a}var h=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function g(e){let t=e.streets.map(e=>({x:e.axis===`x`,c:e.c,half:e.half})),n=(e,n)=>{let r=1e3,i=0,a=0;for(let o of t){let t=Math.abs((o.x?n:e)-o.c),s=t-o.half;s<r&&(r=s,i=t,a=+!o.x)}return{e:r,d:i,axis:a}},r=`void rfStreet(vec2 xz, out float e, out float d, out float axis) {
  e = 1000.0; d = 0.0; axis = 0.0; float dd; float ee;
`;for(let e of t)r+=`  dd = abs(${e.x?`xz.y`:`xz.x`} - (${e.c.toFixed(3)})); ee = dd - ${e.half.toFixed(3)}; if (ee < e) { e = ee; d = dd; axis = ${e.x?`0.0`:`1.0`}; }\n`;return r+=`}
`,{js:n,glsl:r}}var _=.1,v=e=>.86+-.26*Math.min(1,Math.max(0,e));function y(e,t){return m(e*.13+3.7,t*.13+9.1)*.5+m(e*.41+17.3,t*.41+4.9)*.32+m(e*1.27+31,t*1.27+8)*.18}function b(e,t){let n=e/1.5,r=t/1.5,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=p(i,a),l=p(i+57,a+113),u=(1-h(0,.16,Math.min(o,1-o,s,1-s)*1.5))*.07+((c-.5)*(o-.5)+(l-.5)*(s-.5))*.3-.13;return y(e*2.1+40,t*2.1+11)+u}function x(e,t,n){let r=y(e,t),i=n.e<0?h(-.9,-.1,n.e):0,a=(Math.abs((n.d%3.3+3.3)%3.3-1.65)-.8)/.25,o=n.e<-2.4?Math.exp(-a*a):0;return r*.62+.14+i*.3+o*.11}function S(r,a,s,l){let d=new i(r,a,s,e,c);return d.wrapS=d.wrapT=t,d.magFilter=u,d.minFilter=o,d.generateMipmaps=!0,d.anisotropy=2,d.colorSpace=l?n:``,d.needsUpdate=!0,d}var C=(e,t,n,r)=>p((e%n+n)%n+r*131,(t%n+n)%n+r*977);function w(e,t,n,r,i=n){let a=e*n,o=t*i,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c;l=l*l*(3-2*l),u=u*u*(3-2*u);let d=(e,t)=>p((e%n+n)%n+r*131,(t%i+i)%i+r*977),f=d(s,c),m=d(s+1,c),h=d(s,c+1),g=d(s+1,c+1);return f+(m-f)*l+(h+(g-h)*l-(f+(m-f)*l))*u}function T(e,t,n,r,i){let a=0,o=.5,s=0;for(let c=0;c<r;c++)a+=w(e,t,n<<c,i+c*7)*o,s+=o,o*=.5;return a/s}function E(e,t,n,r,i){let a=e*n,o=t*n,s=Math.floor(a),c=Math.floor(o),l=9,u=0,d=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=s+t,f=c+e,p=i+C(i,f,n,r),m=f+C(i,f,n,r+3),h=Math.hypot(p-a,m-o);h<l&&(l=h,u=i,d=f)}return i&&(i.i=(u%n+n)%n,i.j=(d%n+n)%n),l}function D(e){let t=Float32Array.from(e).sort(),n=t[Math.floor(t.length*.01)],r=t[Math.floor(t.length*.99)];for(let t=0;t<e.length;t++)e[t]=Math.min(1,Math.max(0,(e[t]-n)/(r-n||1)));return e}function O(e=256){let t=new Float32Array(e*e),n=new Float32Array(e*e),r=new Float32Array(e*e),i=new Float32Array(e*e);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let s=o/e,c=a/e,l=a*e+o;t[l]=T(s,c,4,5,1),n[l]=T(s,c,5,5,23),r[l]=T(s,c,32,3,51),i[l]=E(s,c,9,77)*.7+T(s,c,12,3,91)*.5}D(t),D(n),D(r),D(i);let a=new Uint8Array(e*e*4);for(let o=0;o<e*e;o++)a[o*4]=t[o]*255,a[o*4+1]=n[o]*255,a[o*4+2]=r[o]*255,a[o*4+3]=i[o]*255;return S(a,e,e,!1)}function k(){let e=new Float32Array(262144).fill(10),t=new Float32Array(262144).fill(10),n=0,r=()=>p(n++*7+3,9001+n*13%977);function i(e,t,n,r,i){let a=Math.floor(Math.min(t,r)-10),o=Math.ceil(Math.max(t,r)+10),s=Math.floor(Math.min(n,i)-10),c=Math.ceil(Math.max(n,i)+10),l=r-t,u=i-n,d=l*l+u*u||1e-6;for(let r=s;r<=c;r++)for(let i=a;i<=o;i++){let a=((i-t)*l+(r-n)*u)/d;a=a<0?0:a>1?1:a;let o=Math.hypot(i-(t+l*a),r-(n+u*a)),s=(r%512+512)%512*512+(i%512+512)%512;o<e[s]&&(e[s]=o)}}function a(e,t,n,o,s,c,l,u){let d=3.5;for(let f=0;f<s;f+=d){o+=(r()-.5)*c,r()<.06&&(o+=(r()-.5)*1.4);let f=t+Math.cos(o)*d,p=n+Math.sin(o)*d;i(e,t,n,f,p),t=f,n=p,u<2&&r()<l&&a(e,t,n,o+(r()<.5?1:-1)*(.6+r()*.9),s*(.25+r()*.3),c,l*.6,u+1)}}for(let t=0;t<6;t++)a(e,r()*512,r()*512,Math.floor(r()*4)*Math.PI/2+(r()-.5)*.5,140+r()*320,.38,.022,0);for(let e=0;e<46;e++)a(t,r()*512,r()*512,r()*Math.PI*2,30+r()*110,.7,.05,1);let o=[];for(let e=0;e<4;e++){let e=60+r()*150,t=20+r()*30,n=r()<.5;o.push({cx:r()*512,cy:r()*512,hx:(n?e:t)/2,hy:(n?t:e)/2,tone:r()})}let s=new Uint8Array(1048576);for(let n=0;n<512;n++)for(let r=0;r<512;r++){let i=1e3,a=0;for(let e of o){let t=Math.abs(r-e.cx);t=Math.min(t,512-t);let o=Math.abs(n-e.cy);o=Math.min(o,512-o);let s=t-e.hx,c=o-e.hy,l=Math.hypot(Math.max(s,0),Math.max(c,0))+Math.min(Math.max(s,c),0);l<i&&(i=l,a=e.tone)}let c=(n*512+r)*4;s[c]=Math.min(1,e[n*512+r]/10)*255,s[c+1]=Math.min(1,Math.max(0,.5+i/20))*255,s[c+2]=a*255,s[c+3]=Math.min(1,t[n*512+r]/10)*255}return S(s,512,512,!1)}function A(e,t,n){let r=new Float32Array(e*e),i=new Uint8Array(e*e*4),a=new Uint8Array(e*e*4),o=new Uint8Array(e*e*4),s={h:0,r:1,g:1,b:1,a:1,rough:.5,ao:1,metal:0};for(let n=0;n<e;n++)for(let o=0;o<e;o++){s.h=0,s.r=s.g=s.b=1,s.a=1,s.rough=.5,s.ao=1,s.metal=0,t(o/e,n/e,s);let c=n*e+o;r[c]=s.h,i[c*4]=Math.min(1,Math.max(0,s.r))*255,i[c*4+1]=Math.min(1,Math.max(0,s.g))*255,i[c*4+2]=Math.min(1,Math.max(0,s.b))*255,i[c*4+3]=s.a*255,a[c*4]=Math.min(1,Math.max(0,s.ao))*255,a[c*4+1]=Math.min(1,Math.max(0,s.rough))*255,a[c*4+2]=s.metal*255,a[c*4+3]=255}for(let t=0;t<e;t++)for(let i=0;i<e;i++){let a=(i+e-1)%e,s=(i+1)%e,c=(t+e-1)%e,l=(t+1)%e,u=(r[t*e+s]-r[t*e+a])*n,d=(r[l*e+i]-r[c*e+i])*n,f=Math.hypot(u,d,1),p=(t*e+i)*4;o[p]=(-u/f*.5+.5)*255,o[p+1]=(-d/f*.5+.5)*255,o[p+2]=(1/f*.5+.5)*255,o[p+3]=255}return{alb:S(i,e,e,!0),nor:S(o,e,e,!1),arm:S(a,e,e,!1),proc:!0}}function j(){let e={};e.grain=A(256,(e,t,n)=>{let r=T(e,t,40,3,5),i=T(e,t,64,2,9);n.h=r,n.r=n.g=n.b=.94+.06*i,n.rough=.5+(r-.5)*.22+(i-.5)*.12,n.ao=.85+.15*r},5),e.brushed=A(256,(e,t,n)=>{let r=w(e,t,2,14,128)*.5+w(e,t,5,15,256)*.5,i=T(e,t,5,3,31);n.h=r,n.r=n.g=n.b=.96+.04*r,n.rough=.5+(r-.5)*.16+(i-.5)*.2},2.5),e.weave=A(256,(e,t,n)=>{let r=e*32,i=t*32,a=Math.floor(r),o=Math.floor(i),s=(a+o)%2==0,c=Math.sin((r-a)*Math.PI),l=Math.sin((i-o)*Math.PI),u=c*(s?1:.55),d=l*(s?.55:1),f=w(e,t,128,3);n.h=Math.max(u,d)*.85+f*.15,n.r=n.g=n.b=.72+.28*n.h,n.rough=.5+(f-.5)*.2,n.ao=.55+.45*n.h},6),e.tile=A(512,(e,t,n)=>{let r=e*4,i=t*4,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=Math.min(s,1-s,c,1-c),u=.022,d=C(a,o,4,61),f=T(e,t,6,3,67),p=T(e,t,48,2,71);if(l<u)n.h=.25+p*.1,n.r=.2,n.g=.19,n.b=.175,n.a=0,n.rough=.92,n.ao=.6;else{let e=Math.min(1,(l-u)/.035);n.h=.4+.6*e*(2-e)+f*.12,n.r=n.g=n.b=.86+.14*d,n.a=1,n.rough=.1+p*.12+(d>.8?.1:0),n.ao=.75+.25*e}},9),e.speckle=A(256,(e,t,n)=>{let r=w(e,t,72,81),i=w(e,t,110,83),a=T(e,t,96,2,87),o=r<.36?.1:i>.66?.9:.5,s=o<.3?.26:o<.72?.62:1;s*=.88+.24*a,n.r=s*(o>.72?1:.98),n.g=s*.97,n.b=s*(o>.72?.93:1),n.h=.5+(r-.3)*.08,n.rough=o<.3?.42:.5+(a-.5)*.2},1);let t=(e,t,n,r,i)=>{let a=S(new Uint8Array([e,t,n,r]),1,1,i);return a.generateMipmaps=!1,a.minFilter=u,a};return e.flat={alb:t(255,255,255,255,!0),nor:t(128,128,255,255,!1),arm:t(255,128,0,255,!1),proc:!0},e}var M=`
varying vec3 vRfWp;
varying vec3 vRfWn;
#ifdef RF_OBJECT
varying vec3 vRfOp;
varying vec3 vRfOn;
varying mat3 vRfO2W;
#endif
`,N=`
vRfWp = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);
vRfWn = inverseTransformDirection(transformedNormal, viewMatrix);
#ifdef RF_OBJECT
  vRfOp = transformed; vRfOn = objectNormal;
  #ifdef USE_INSTANCING
    vRfO2W = mat3(modelMatrix) * mat3(instanceMatrix);
  #else
    vRfO2W = mat3(modelMatrix);
  #endif
#endif
`;function P(e){return F(e).replace(/dFd([xy])\(/g,`uRfMip * dFd$1(`)}function F(e){return`
uniform float uRfMip;
uniform sampler2D tRfAlb;
uniform sampler2D tRfNor;
uniform sampler2D tRfArm;
uniform sampler2D tRfNoise;
uniform sampler2D tRfFeat;
uniform float uWetness;
uniform float uTime;
uniform float uRfLow;   // 1 while the wet-road mirror pass is drawing: skip what a blurred reflection cannot show
uniform float uRfScale;
uniform vec3 uRfTint;
uniform vec3 uRfTint2;
uniform vec4 uRfP0;   // roughMul, roughAdd, metal, normal strength
uniform vec4 uRfP1;   // porosity, macro variation, grime, paint cover (0 = no paint layer)
uniform vec4 uRfP2;   // wet roughness (high points), wet roughness (pits), micro relief at puddle rims, paint roughness
uniform vec4 uRfP3;   // arm mode (1 = roughness-only map), opacity, metal-from-texture, wetness scale
varying vec3 vRfWp;
varying vec3 vRfWn;
#ifdef RF_OBJECT
varying vec3 vRfOp;
varying vec3 vRfOn;
varying mat3 vRfO2W;
#endif
#ifdef RF_PLANAR
uniform sampler2D tPlanar;
uniform mat4 uPlanarMatrix;
uniform float uPlanarOn;
uniform float uRfCeil;
#endif

vec3 rfAlb; vec3 rfNW; vec3 rfNG; float rfRough; float rfMetal; float rfAO; float rfWater; float rfAlpha; float rfSpecK; float rfRoughM; float rfFilmK; vec3 rfFilmSpec; float rfNVar; float rfSteer = 1.0;

// integer hash: identical to hash2() in noise.js, so the CPU sees the same puddles
float rfHash(ivec2 p) {
  p += 8192;
  uint h = uint(p.x) * 374761393u + uint(p.y) * 668265263u;
  h = (h ^ (h >> 13u)) * 1274126177u;
  h = h ^ (h >> 16u);
  return float(h & 65535u) / 65535.0;
}
float rfVNoise(vec2 p) {
  ivec2 i = ivec2(floor(p)); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = rfHash(i), b = rfHash(i + ivec2(1, 0)), c = rfHash(i + ivec2(0, 1)), d = rfHash(i + ivec2(1, 1));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
${e}
float rfPuddleNoise(vec2 xz) {
  return rfVNoise(xz * 0.13 + vec2(3.7, 9.1)) * 0.5 + rfVNoise(xz * 0.41 + vec2(17.3, 4.9)) * 0.32 + rfVNoise(xz * 1.27 + vec2(31.0, 8.0)) * 0.18;
}
// Water stands where the road is low: along the kerb and in the wheel ruts. The open carriageway only
// ponds in its deepest hollows. (CPU twin: puddleRaw in noise.js.)
float rfPuddleRaw(vec2 xz, float e, float d) {
  float gut = e < 0.0 ? smoothstep(-0.9, -0.1, e) : 0.0;
  float lane = abs(mod(d, 3.3) - 1.65);
  float q = (lane - 0.8) / 0.25;
  float rut = e < -2.4 ? exp(-q * q) : 0.0;
  return rfPuddleNoise(xz) * 0.62 + 0.14 + gut * 0.30 + rut * 0.11;
}
vec4 rfN(vec2 uv) { return texture2D(tRfNoise, uv); }

// Triplanar lookup of the texture set with explicit gradients, so a face that looks along one
// axis only pays for one projection.
void rfTri(vec3 p, vec3 n, vec3 w, float scale, out vec4 alb, out vec3 nrm, out vec3 arm) {
  vec3 q = p / scale; vec3 gx = dFdx(q), gy = dFdy(q);
  alb = vec4(0.0); arm = vec3(0.0); nrm = vec3(0.0);
  float ns = uRfP0.w; bool lo = uRfLow > 0.5;
  if (w.x > 0.003) {
    vec2 uv = q.zy; alb += textureGrad(tRfAlb, uv, gx.zy, gy.zy) * w.x;
    if (!lo) {
      vec3 t = textureGrad(tRfNor, uv, gx.zy, gy.zy).xyz * 2.0 - 1.0; t.xy *= ns;
      vec3 tn = vec3(t.xy + n.zy, abs(t.z) * n.x);
      nrm += tn.zyx * w.x; arm += textureGrad(tRfArm, uv, gx.zy, gy.zy).rgb * w.x;
    }
  }
  if (w.y > 0.003) {
    vec2 uv = q.xz; alb += textureGrad(tRfAlb, uv, gx.xz, gy.xz) * w.y;
    if (!lo) {
      vec3 t = textureGrad(tRfNor, uv, gx.xz, gy.xz).xyz * 2.0 - 1.0; t.xy *= ns;
      vec3 tn = vec3(t.xy + n.xz, abs(t.z) * n.y);
      nrm += tn.xzy * w.y; arm += textureGrad(tRfArm, uv, gx.xz, gy.xz).rgb * w.y;
    }
  }
  if (w.z > 0.003) {
    vec2 uv = q.xy; alb += textureGrad(tRfAlb, uv, gx.xy, gy.xy) * w.z;
    if (!lo) {
      vec3 t = textureGrad(tRfNor, uv, gx.xy, gy.xy).xyz * 2.0 - 1.0; t.xy *= ns;
      vec3 tn = vec3(t.xy + n.xy, abs(t.z) * n.z);
      nrm += tn * w.z; arm += textureGrad(tRfArm, uv, gx.xy, gy.xy).rgb * w.z;
    }
  }
  if (lo) { nrm = n; arm = vec3(0.9, 0.75, 0.2); }
  else { nrm = normalize(nrm); arm = mix(arm, vec3(1.0, arm.g, 0.0), uRfP3.x); }
}

void rfSurface() {
  vec3 wp = vRfWp;
  vec3 ng = normalize(vRfWn);
  #ifdef DOUBLE_SIDED
    if (!gl_FrontFacing) ng = -ng;
  #endif
  rfNG = ng;
  float wet = uWetness * uRfP3.w;
  float camD = distance(cameraPosition, wp);
  float wy = smoothstep(0.45, 0.8, abs(ng.y));
  vec2 ht = normalize(vec2(-ng.z, ng.x) + vec2(1e-5, 0.0));
  // side-face coordinate: continuous on any orientation (no seams on columns), exact on axis-aligned walls
  vec2 uvS = vec2(wp.x * 0.9 + wp.z * 0.7, wp.y);
  vec2 uvT = wp.xz;
  vec3 tanT = vec3(ht.x, 0.0, ht.y);
  rfWater = 0.0; rfAlpha = 1.0; rfSpecK = 1.0; rfFilmK = 0.0; rfFilmSpec = vec3(0.0); rfNVar = 0.0;
  vec2 uvN = wy > 0.5 ? uvT : uvS;
  #define RFNZ(s) rfN(uvN / (s))

#if RF_KIND == 0 || RF_KIND == 3 || RF_KIND == 6
  // ============================ triplanar surfaces ============================
  #ifdef RF_OBJECT
    vec3 mp = vRfOp; vec3 mn = normalize(vRfOn);
    #ifdef DOUBLE_SIDED
      if (!gl_FrontFacing) mn = -mn;
    #endif
  #else
    vec3 mp = wp; vec3 mn = ng;
  #endif
  vec3 tw = pow(abs(mn), vec3(8.0)); tw /= (tw.x + tw.y + tw.z);
  vec4 alb4; vec3 nrm; vec3 arm;
  rfTri(mp, mn, tw, uRfScale, alb4, nrm, arm);
  #ifdef RF_OBJECT
    nrm = normalize(vRfO2W * nrm);
  #endif
  vec4 nzL = RFNZ(23.0); vec4 nzM = RFNZ(4.7); vec4 nzS = RFNZ(0.83);
  vec3 base = mix(alb4.rgb, alb4.rgb * uRfTint, alb4.a);
  float rough = arm.g * uRfP0.x + uRfP0.y;
  float metal = uRfP0.z * mix(1.0, arm.b, uRfP3.z);
  float por = uRfP1.x; float mv = uRfP1.y;

  #if RF_KIND == 6
    // ---- glass: a nearly flat pane that is never quite flat
    vec2 wv = (rfN(uvS / 1.9).rg - 0.5) * 0.034 + (rfN(uvS / 0.41 + 0.3).gb - 0.5) * 0.007;
    vec3 tanB = cross(ng, tanT);
    nrm = normalize(ng + tanT * wv.x + tanB * wv.y);
    float film = uRfP1.z * (0.3 + 0.7 * nzS.b) * (0.6 + 0.6 * smoothstep(2.4, 0.2, wp.y));
    float beads = smoothstep(0.70, 0.82, rfN(vec2(uvS.x * 5.1, uvS.y * 0.09)).b) * smoothstep(0.4, 0.7, nzM.g) * wet;
    vec4 dz = rfN(uvS * 5.7 + 0.13);
    float drops = smoothstep(0.13, 0.06, dz.a) * smoothstep(0.55, 0.8, nzM.r) * wet;
    nrm = normalize(nrm + (tanT * (dz.r - 0.5) + tanB * (dz.g - 0.5)) * 0.16 * drops + tanT * (dz.b - 0.5) * 0.04 * beads);
    base = mix(base, vec3(0.32, 0.30, 0.27), film * 0.22);
    rough = uRfP0.y + film * 0.16 + beads * 0.03;
    rfAlpha = clamp(uRfP3.y + film * 0.25, 0.0, 1.0);
    rfAlb = base; rfNW = nrm; rfRough = clamp(rough, 0.02, 1.0); rfMetal = metal; rfAO = 1.0;
    return;
  #endif

  // ---- large-scale variation so no repeat reads down a street or up a wall
  base *= 1.0 + mv * ((nzL.r - 0.5) * 1.3 + (nzM.g - 0.5) * 0.8);
  base = mix(base, base * vec3(1.07, 1.0, 0.92), clamp((nzL.g - 0.5) * 2.0 * mv, -1.0, 1.0));
  rough *= 1.0 + mv * (nzM.r - 0.5) * 0.5;

  // ---- optional paint layer over the base (painted brick, painted metal, painted wood)
  if (uRfP1.w > 0.0) {
    float lowWear = smoothstep(1.6, 0.1, wp.y - 0.15) * 0.16;      // paint fails first near the ground
    float q = clamp(0.55 + (nzM.b - 0.5) * 0.62 + (nzS.r - 0.5) * 0.42 + (nzS.b - 0.5) * 0.22 + (nzL.r - 0.5) * 0.3 - lowWear - (1.0 - arm.r) * 0.25, 0.0, 1.0);
    float t = 1.0 - uRfP1.w;
    float cover = smoothstep(t - 0.035, t + 0.035, q);
    vec3 pc = uRfTint2 * (1.0 + mv * ((nzM.r - 0.5) * 0.5 + (nzL.g - 0.5) * 0.4));
    pc *= mix(0.55, 1.0, smoothstep(0.35, 0.9, arm.r)) * (0.92 + 0.16 * alb4.g);                                   // paint follows the relief underneath
    float edge = cover * (1.0 - smoothstep(t + 0.035, t + 0.12, q));  // lifted rim of each chip
    base = mix(base, pc, cover); base *= 1.0 - 0.25 * edge;
    rough = mix(rough, uRfP2.w * (0.85 + 0.3 * nzS.g), cover);
    metal *= 1.0 - cover;
    por = mix(por, 0.15, cover);
    nrm = normalize(mix(nrm, mix(nrm, mn, 0.2), cover));
  }

  // ---- close range: relief and speckle finer than the scan resolves. Within a few metres a 1k or 2k
  // scan is magnified, so the surface would go smooth exactly where the camera looks hardest; a fine
  // noise (features of 2 to 7 mm) carries the grain of brick, stone and render down to the pixel.
  // Scaled by the material's own normal strength, so polished metal and glass stay clean.
  #ifndef RF_OBJECT
  {
    float dK = smoothstep(7.0, 1.0, camD) * clamp(uRfP0.w, 0.0, 1.5) * (1.0 - uRfLow);
    vec2 uvD = uvN / 0.23; vec2 dDx = dFdx(uvD), dDy = dFdy(uvD);
    if (dK > 0.001) {
      const float de = 1.5 / 256.0;
      float h0 = textureGrad(tRfNoise, uvD, dDx, dDy).b;
      float hx = textureGrad(tRfNoise, uvD + vec2(de, 0.0), dDx, dDy).b - h0;
      float hy = textureGrad(tRfNoise, uvD + vec2(0.0, de), dDx, dDy).b - h0;
      vec3 dT = wy > 0.5 ? vec3(1.0, 0.0, 0.0) : tanT * sign(dot(vec2(tanT.x, tanT.z), vec2(0.9, 0.7)));
      vec3 dB = wy > 0.5 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
      nrm = normalize(nrm - (dT * hx + dB * hy) * (2.0 * dK));
      base *= 1.0 + (h0 - 0.5) * 0.20 * dK;
      rough = clamp(rough + (0.5 - h0) * 0.10 * dK, 0.0, 1.0);
    }
  }
  #endif

  // ---- grime: splash zone at the foot of walls, streaks under ledges, dirt in crevices
  float side = 1.0 - wy;
  float splash = smoothstep(1.4, 0.05, wp.y - 0.15) * side;
  float ledge = wp.y > 4.6 ? fract((wp.y - 4.6) / 3.5) : wp.y / 4.6;
  float drip = smoothstep(0.2, 1.0, ledge);
  float shelter = smoothstep(0.93, 0.985, ledge);                 // just under an overhang stays dry
  // narrow runs a few centimetres wide and a metre or two long, gathered into wetter zones
  float sFine = 0.0;
  if (uRfLow < 0.5) sFine = rfN(vec2(uvS.x * 1.1, uvS.y * 0.021)).b * 0.6 + rfN(vec2(uvS.x * 2.7 + 0.3, uvS.y * 0.05)).b * 0.4;
  float sZone = nzM.r * 0.6 + nzL.a * 0.4;
  float streak = smoothstep(0.58, 0.80, sFine) * smoothstep(0.35, 0.7, sZone + drip * 0.3) * side;
  float dirt = uRfP1.z * clamp(splash * 0.6 + streak * 0.22 + (1.0 - arm.r) * 0.45 + (nzL.b - 0.5) * 0.3, 0.0, 1.0);
  base = mix(base, base * vec3(0.34, 0.31, 0.28), dirt);
  rough = mix(rough, max(rough, 0.75), dirt * 0.6);

  #if RF_KIND == 3
    // ---- kerb: dark and wet at the gutter, scuffed arris, a joint every 2.4 m
    float sE; float sD; float sAx; rfStreet(wp.xz, sE, sD, sAx);
    float gut = smoothstep(0.14, 0.0, wp.y) * side;
    base *= mix(1.0, 0.42, gut);
    float arris = smoothstep(0.085, 0.15, wp.y) * side + wy * smoothstep(0.06, 0.0, abs(sE));
    float scuff = smoothstep(0.55, 0.8, rfN(vec2(uvS.x * 0.31, 0.37)).g + (nzS.b - 0.5) * 0.4) * arris;
    base = mix(base, vec3(0.03), scuff * 0.55);
    base *= 1.0 + 0.18 * arris * (1.0 - scuff) * nzS.g;
    float run = mix(abs(ng.x) > abs(ng.z) ? wp.z : wp.x, sAx < 0.5 ? wp.x : wp.z, wy);
    float jt = abs(fract(run / 2.4) - 0.5) * 2.4;
    float joint = 1.0 - smoothstep(0.003, 0.008, jt);
    base *= 1.0 - 0.8 * joint; rough = mix(rough, 0.95, joint);
    splash = max(splash, gut);
  #endif

  // ---- rain: vertical faces streak, horizontal faces soak and pool
  float rainV = clamp(streak * 0.8 + splash * 0.8 + smoothstep(0.55, 0.9, sZone) * 0.3, 0.0, 1.0) * (1.0 - shelter * 0.8);
  rainV *= smoothstep(-0.35, 0.05, ng.y);                         // undersides stay dry
  float rainH = 0.8 + 0.2 * nzM.r;
  float w = wet * mix(rainV * mix(0.45, 1.0, smoothstep(0.1, 0.5, por)), rainH, smoothstep(0.3, 0.75, ng.y));
  float pool = wet * smoothstep(0.75, 0.95, ng.y) * smoothstep(0.5, 0.7, nzM.a * 0.6 + nzS.r * 0.4);
  base *= mix(1.0, mix(0.94, mix(0.66, 0.5, smoothstep(0.3, 0.75, ng.y)), por), w);
  rough = mix(rough, mix(max(rough * 0.6, 0.07), rough * 0.74, por), w);
  rough = mix(rough, 0.05, pool * 0.85);
  nrm = normalize(mix(nrm, ng, pool * 0.85));
  rfWater = pool;
  rfAlb = base; rfNW = nrm; rfRough = clamp(rough, 0.03, 1.0); rfMetal = clamp(metal, 0.0, 1.0); rfRoughM = rfRough;
  rfAO = mix(1.0, arm.r, 0.85 * (1.0 - pool));

#else
  // ============================ ground: top-down planar mapping ============================
  bool top = ng.y > 0.5;
  vec2 xz = top ? wp.xz : uvS + vec2(733.0, 0.0);              // side faces: unwrap, away from any street
  vec3 tanB = top ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
  vec3 tanA = top ? vec3(1.0, 0.0, 0.0) : tanT;
  float sE; float sD; float sAx; rfStreet(xz, sE, sD, sAx);
  vec4 nzL = rfN(xz / 37.0); vec4 nzM = rfN(xz / 6.3 + 0.21); vec4 nzS = rfN(xz / 1.07 + 0.57);

  // two copies of the scan at different scale and rotation, blended by noise: no visible tile
  const float RC = 0.7986; const float RS = 0.6018;
  vec2 uvA = xz / uRfScale;
  vec2 uvB = vec2(RC * xz.x - RS * xz.y, RS * xz.x + RC * xz.y) / (uRfScale * 1.31) + vec2(0.37, 0.71);
  float bm = smoothstep(0.38, 0.62, rfN(xz / 11.3 + 0.4).g + (nzS.b - 0.5) * 0.25);
  vec2 gAx = dFdx(uvA), gAy = dFdy(uvA), gBx = dFdx(uvB), gBy = dFdy(uvB);
  vec3 alb = vec3(0.0); vec3 nt = vec3(0.0); vec3 arm = vec3(0.0);
  if (bm < 0.999) {
    float wA = 1.0 - bm;
    alb += textureGrad(tRfAlb, uvA, gAx, gAy).rgb * wA; nt += (textureGrad(tRfNor, uvA, gAx, gAy).xyz * 2.0 - 1.0) * wA; arm += textureGrad(tRfArm, uvA, gAx, gAy).rgb * wA;
  }
  if (bm > 0.001) {
    vec3 nB = textureGrad(tRfNor, uvB, gBx, gBy).xyz * 2.0 - 1.0;
    nB.xy = vec2(RC * nB.x + RS * nB.y, -RS * nB.x + RC * nB.y);
    alb += textureGrad(tRfAlb, uvB, gBx, gBy).rgb * bm; nt += nB * bm; arm += textureGrad(tRfArm, uvB, gBx, gBy).rgb * bm;
  }
  arm = mix(arm, vec3(1.0, arm.g, 0.0), uRfP3.x);
  // the same normal map again, much finer, for the first few metres in front of the camera
  float nearK = smoothstep(14.0, 1.5, camD);
  vec2 uvD = xz / (uRfScale * 0.19) + 0.5; vec2 gDx = dFdx(uvD), gDy = dFdy(uvD);
  if (nearK > 0.0) {
    vec4 dnt = textureGrad(tRfNor, uvD, gDx, gDy);
    float dAO = textureGrad(tRfArm, uvD, gDx, gDy).r;
    nt.xy += (dnt.xy * 2.0 - 1.0) * uRfP1.w * nearK;
    alb *= mix(1.0, 0.55 + 0.62 * dAO, nearK * (1.0 - uRfP3.x));
    arm.r = mix(arm.r, arm.r * (0.5 + 0.62 * dAO), nearK * (1.0 - uRfP3.x));
  }

  float hgt = arm.r;                                            // AO stands in for height: 1 on stone tops, 0 in pits
  float rough = arm.g * uRfP0.x + uRfP0.y;
  vec3 base = alb * uRfTint;
  float por = uRfP1.x; float normK = uRfP0.w; float metal = uRfP0.z;
  float extraDamp = 0.0; float pbias = 0.0; float oil = 0.0; float gloss = 0.0; float crownDry = 0.0;

  #if RF_KIND == 1 || RF_KIND == 4
    // ---- asphalt: age, wheel tracks, oil, trench repairs, cracks and tar seals
    base *= 0.74 + 0.52 * nzL.r;
    base = mix(base, base * vec3(1.10, 1.03, 0.90), nzM.g * 0.45);
    float lane = abs(mod(sD, 3.3) - 1.65);
    float trackZone = smoothstep(-2.3, -2.7, sE);
    float tq = (lane - 0.80) / 0.30;
    float track = exp(-tq * tq) * trackZone * (0.55 + 0.45 * nzM.r);
    // wheel tracks: polished, a little lower, so they hold the water longest and read darker and glossier
    base *= 1.0 - 0.16 * track; rough -= 0.08 * track; normK *= 1.0 - 0.3 * track; gloss += track * 0.4;
    float centre = exp(-(lane / 0.30) * (lane / 0.30)) * trackZone;
    // the crown between the tracks (and the strip between lanes) drains and dries first: lighter, rougher
    float lq = (lane - 1.65) / 0.42;
    crownDry = max(exp(-(lane / 0.42) * (lane / 0.42)), exp(-lq * lq)) * trackZone * (0.45 + 0.55 * nzM.g);
    float park = smoothstep(-2.35, -2.0, sE) * smoothstep(-0.25, -0.7, sE);
    float blot = smoothstep(0.50, 0.74, nzS.r * 0.55 + nzM.b * 0.5);
    float blot2 = smoothstep(0.55, 0.8, nzS.a * 0.5 + nzM.a * 0.6);
    oil = clamp(centre * (0.2 + 0.6 * blot) + park * (blot * 0.6 + blot2 * 0.7), 0.0, 1.0);
    base *= 1.0 - 0.6 * oil; rough = mix(rough, rough * 0.72, oil);
    // the gutter: silt and grit washed against the kerb, always the last place to dry
    float gutz = smoothstep(-0.6, -0.04, sE) * step(sE, 0.0) * (0.45 + 0.55 * nzS.r);
    base = mix(base, base * vec3(0.62, 0.56, 0.48), gutz * 0.7);
    rough += 0.08 * gutz;
    vec4 ft = texture2D(tRfFeat, xz / 16.0);
    vec4 ft2 = texture2D(tRfFeat, vec2(xz.y, -xz.x) / 21.7 + 0.31);
    vec4 nzG = rfN(xz / 47.0 + 0.3);
    float pgate = smoothstep(0.56, 0.60, nzG.g);
    float psd = (ft.g - 0.5) * 0.625;
    float patch_ = (1.0 - smoothstep(-0.012, 0.012, psd + (nzS.b - 0.5) * 0.02)) * pgate;
    base = mix(base, alb * uRfTint * mix(0.38, 0.6, ft.b) * (0.9 + 0.2 * nzM.r), patch_);
    rough = mix(rough, rough * 0.88, patch_); normK *= 1.0 - 0.3 * patch_; oil *= 1.0 - 0.7 * patch_;
    float seam = (1.0 - smoothstep(0.010, 0.022, abs(psd) + (nzS.g - 0.5) * 0.012)) * pgate;
    float cgate = smoothstep(0.48, 0.60, nzL.g) * (1.0 - patch_);
    float cgate2 = smoothstep(0.62, 0.72, nzL.a) * (1.0 - patch_);
    float cd = min(ft.r * 0.3125 + (1.0 - cgate) * 9.0, ft2.r * 0.424 + (1.0 - cgate2) * 9.0);
    float cw = 0.0022 + 0.0045 * nzS.g;
    float crack = 1.0 - smoothstep(cw, cw + 0.0035, cd);
    float sealGate = smoothstep(0.60, 0.68, nzG.r * 0.6 + nzM.g * 0.4);
    float tar = max(seam, (1.0 - smoothstep(0.014, 0.022, cd + (nzS.b - 0.5) * 0.014)) * sealGate);
    float alli = smoothstep(0.70, 0.78, nzL.b * 0.5 + nzM.r * 0.5) * (1.0 - patch_);      // fatigue (alligator) cracking in places
    if (alli > 0.0) {
      vec2 uvC = xz / 3.7 + 0.13;
      float cdA = textureGrad(tRfFeat, uvC, dFdx(xz) / 3.7, dFdy(xz) / 3.7).a * 0.0723;
      crack = max(crack, (1.0 - smoothstep(0.0012, 0.0035, cdA)) * alli);
    }
    base = mix(base, vec3(0.011, 0.011, 0.012), tar); rough = mix(rough, 0.34, tar); normK *= 1.0 - 0.8 * tar;
    base *= 1.0 - 0.8 * crack; rough = mix(rough, 0.95, crack); hgt = mix(hgt, 0.0, crack);
    extraDamp = (1.0 - smoothstep(0.0, 0.05, cd)) * 0.4 + alli * 0.2 + gutz * 0.35;
    gloss += tar * 0.5 + oil * 0.35;
    #ifdef RF_TERMINAL_X
      // Resurfaced intersection and its four approaches. Blend back into the older avenue paving.
      vec2 junction = abs(xz - vec2(RF_TERMINAL_X,RF_TERMINAL_Z));
      float resurfaced = 1.0 - smoothstep(41.0,83.0,max(junction.x,junction.y));
      float aggregate = dot(base,vec3(.299,.587,.114));
      base=mix(base,vec3(.43,.44,.48)*aggregate*.43,resurfaced);
      rough=mix(rough,max(rough,.86),resurfaced*(1.0-smoothstep(.25,.75,uWetness)));
    #endif
    #if RF_KIND == 4
      // ---- thermoplastic road paint: worn off the stone tops and the wheel tracks, crazed, beaded
      float lum = dot(alb, vec3(0.333));
      // wear differs from stripe to stripe and along each one: a noise a couple of metres across (so
      // neighbouring stripes land on different values) decides how much of this stretch is left at all
      vec4 nzW = rfN(xz / 2.9 + 0.43); vec4 nzW2 = rfN(vec2(xz.y, xz.x) / 0.71 + 0.17);
      float wearZ = (nzW.r - 0.5) * 0.75 + (nzW.b - 0.5) * 0.4 + (nzL.a - 0.5) * 0.3;
      float pq = clamp(0.60 + wearZ + (nzM.b - 0.5) * 0.4 + (nzW2.g - 0.5) * 0.3 + (nzS.r - 0.5) * 0.2 - (hgt - 0.7) * 1.7 - (lum - 0.1) * 1.8 - track * 0.5, 0.0, 1.0);
      float cover = smoothstep(0.30, 0.56, pq) * (1.0 - crack) * (1.0 - tar);
      float craze = texture2D(tRfFeat, xz / 2.3 + 0.61).a;
      cover *= 0.4 + 0.6 * smoothstep(0.0, 0.05, craze);
      #ifdef RF_TERMINAL_X
        cover = mix(cover,max(cover,.78+.13*nzS.g),resurfaced);
      #endif
      cover *= 0.82;                                             // old thermoplastic is thin: the road shows through it
      // wet, dirty road paint is a mid grey, not white
      vec3 pcol = uRfTint2 * (0.42 + 0.16 * nzS.g) * (0.75 + 0.5 * nzW.g);
      pcol = mix(pcol, pcol * vec3(0.5, 0.47, 0.43), smoothstep(0.3, 0.8, nzM.r * 0.6 + nzS.a * 0.4) * 0.75);
      pcol *= 0.8 + 0.3 * hgt;
      base = mix(base, pcol, cover); rough = mix(rough, 0.42, cover); normK *= mix(1.0, 0.5, cover);
      por = mix(por, 0.42, cover);
      gloss += cover * 0.3;                                    // it holds a water film like the road around it, so reflections run across it
    #endif
  #elif RF_KIND == 2
    // ---- sidewalk: poured slabs 1.5 m square, each a little different, with gum and stains
    vec2 sl = xz / 1.5; vec2 sc = floor(sl); vec2 sf = sl - sc;
    float sh1 = rfHash(ivec2(sc)); float sh2 = rfHash(ivec2(sc) + ivec2(57, 113)); float sh3 = rfHash(ivec2(sc) + ivec2(211, 19));
    vec2 jv = min(sf, 1.0 - sf) * 1.5; float jd = min(jv.x, jv.y);
    base *= 0.74 + 0.44 * sh1;
    base = mix(base, base * vec3(1.16, 1.14, 1.10), step(0.88, sh2));
    base *= 0.84 + 0.32 * nzL.r;
    float stain = smoothstep(0.50, 0.78, nzM.r * 0.6 + nzS.g * 0.45);
    base *= 1.0 - 0.38 * stain;
    base = mix(base, base * vec3(1.05, 0.98, 0.86), smoothstep(0.5, 0.9, nzM.a) * 0.5);
    // the strip along the kerb takes the splash, the tyre scuffs and the dirt
    float kerbWear = smoothstep(0.75, 0.05, sE) * step(0.0, sE) * (0.45 + 0.55 * nzS.r);
    base *= 1.0 - 0.34 * kerbWear;
    // dirt gathers along the joints and darkens a hand's width either side
    base *= 1.0 - 0.22 * (1.0 - smoothstep(0.0, 0.11, jd)) * (0.5 + 0.5 * nzS.a);
    nt.xy += (vec2(sh1, sh2) - 0.5) * 0.04;
    // the joint is a 2 cm tooled groove; further off it is kept at least a pixel wide (and fainter) so the slab grid still reads
    float jpx = max(fwidth(xz.x), fwidth(xz.y));
    float jw = max(0.011, jpx * 0.75);
    float groove = (1.0 - smoothstep(jw * 0.55, jw, jd)) * min(1.0, 0.03 / jw);
    float margin = 1.0 - smoothstep(0.03, 0.055, jd);
    base *= 1.0 + 0.07 * margin * (1.0 - groove); rough -= 0.06 * margin; normK *= 1.0 - 0.5 * margin;
    base = mix(base, vec3(0.022, 0.021, 0.02), groove * 0.92);
    vec2 jdir = jv.x < jv.y ? vec2(sign(sf.x - 0.5), 0.0) : vec2(0.0, sign(sf.y - 0.5));
    nt.xy += jdir * (1.0 - smoothstep(0.003, 0.022, jd)) * 0.55;
    hgt = mix(hgt, 0.0, groove);
    vec2 gc = floor(xz / 0.37); ivec2 gi = ivec2(gc);
    float gh = rfHash(gi + ivec2(5, 71));
    vec2 gp = (gc + 0.22 + 0.56 * vec2(rfHash(gi + ivec2(13, 7)), rfHash(gi + ivec2(29, 43)))) * 0.37;
    float gumR = 0.010 + 0.013 * rfHash(gi + ivec2(91, 3));
    float gum = gh < 0.20 ? 1.0 - smoothstep(gumR * 0.75, gumR, distance(xz, gp) * (1.0 + 0.3 * (nzS.b - 0.5))) : 0.0;
    base = mix(base, vec3(0.045, 0.043, 0.04) * (0.6 + 1.2 * gh * 5.0 * 0.2), gum * 0.88);
    rough = mix(rough, 0.55, gum); normK *= 1.0 - 0.7 * gum;
    vec2 cuv = xz / 9.0; vec2 cgx = dFdx(cuv); vec2 cgy = dFdy(cuv);
    float cdS = textureGrad(tRfFeat, cuv + sc * 0.37, cgx, cgy).a * 0.1758;
    float crack = sh3 < 0.34 ? 1.0 - smoothstep(0.0012, 0.0032, cdS) : 0.0;
    base *= 1.0 - 0.75 * crack; hgt = mix(hgt, 0.0, crack);
    extraDamp = (sh3 < 0.34 ? (1.0 - smoothstep(0.0, 0.05, cdS)) * 0.4 : 0.0) + (1.0 - smoothstep(0.0, 0.06, jd)) * 0.35;
    pbias = (1.0 - smoothstep(0.0, 0.16, jd)) * 0.07 + dot(vec2(sh1, sh2) - 0.5, sf - 0.5) * 0.30 - 0.13;
  #else
    // ---- generic ground (alley slab, roof, gravel, dirt)
    base *= 0.80 + 0.40 * nzL.r;
    base *= 1.0 - 0.35 * smoothstep(0.5, 0.8, nzM.r * 0.6 + nzS.g * 0.45);
    base = mix(base, base * vec3(1.08, 1.0, 0.88), nzM.a * 0.4);
    float cdG = texture2D(tRfFeat, xz / 13.0 + 0.2).r * 0.254;
    float crack = (1.0 - smoothstep(0.002, 0.006, cdG)) * smoothstep(0.35, 0.5, nzL.g) * uRfP1.z;
    base *= 1.0 - 0.8 * crack; hgt = mix(hgt, 0.0, crack);
    extraDamp = (1.0 - smoothstep(0.0, 0.08, cdG)) * 0.4 * uRfP1.z;
    pbias = 0.02;
  #endif

  // ---- water: damp everywhere, a glossy film in the pits, standing water in the low spots
  float waterK = top ? 1.0 : 0.0;
  #if RF_KIND == 2
    float pf = rfPuddleNoise(xz * 2.1 + vec2(40.0, 11.0)) + pbias;
  #elif RF_KIND == 5
    float pf = rfPuddleNoise(xz * 1.3 + vec2(7.0, 90.0)) + pbias;
  #else
    float pf = rfPuddleRaw(xz, sE, sD);
  #endif
  float level = mix(0.86, 0.60, clamp(wet, 0.0, 1.0));
  float pd = (pf - level) / 0.10;
  float hn = smoothstep(0.35, 0.92, hgt);
  // open water fades into damp ground over a wide soft margin (a hard edge reads as a cut-out mirror)
  float water = smoothstep(-0.35, 0.75, pd - (hn - 0.5) * uRfP2.z); water *= water * waterK * step(0.001, wet);
  float sat = smoothstep(-1.1, 0.2, pd) * waterK;
  float dry = smoothstep(0.35, 0.75, nzM.a * 0.55 + nzL.b * 0.45);        // patches that have started to dry
  #if RF_KIND == 2
    // pavement dries in patches: the damp ones are clearly darker and glossier than the ones that have begun to dry
    float damp = clamp(wet * (1.0 - 0.5 * dry) + (sat * 0.5 + extraDamp) * wet, 0.0, 1.0);
    gloss += (1.0 - dry) * 0.6;
  #else
    float damp = clamp(wet * (1.0 - 0.3 * dry) * (1.0 - 0.16 * crownDry) + (sat * 0.5 + extraDamp) * wet, 0.0, 1.0);
    gloss -= crownDry * 0.25;
  #endif
  base *= mix(1.0, mix(0.9, 0.36, por), damp);
  float pit = clamp((1.0 - hn) * 1.1 + sat * 0.3 + gloss - dry * 0.3, 0.0, 1.0);
  rough = mix(rough, mix(uRfP2.x, uRfP2.y, pit), damp);
  // meniscus: the wetted rim of a puddle is the darkest thing on the road
  float rim = smoothstep(-0.9, 0.1, pd) * (1.0 - smoothstep(0.1, 0.8, pd)) * waterK * step(0.001, wet);
  base *= 1.0 - 0.22 * rim;
  base = mix(base, base * 0.5 + vec3(0.0025, 0.003, 0.003), water);
  // the film thickens toward the puddle: roughness falls steadily across the damp margin, no step at the waterline
  rough = mix(rough, min(rough, uRfP2.y), sat * 0.6 * damp);
  rough = mix(rough, 0.022, water);
  // a water film fills the fine texture of the stone, so wet ground has a calmer normal than dry
  // (only partly: the aggregate still stands proud of a damp film, and that is what breaks a reflection into a rough streak)
  nt = normalize(vec3(nt.xy * normK * (1.0 - water) * (1.0 - 0.34 * damp * (0.35 + 0.65 * pit)), nt.z));
  // the meniscus also bends the mirror at the waterline
  vec2 jx = dFdx(xz), jy = dFdy(xz); float det = jx.x * jy.y - jx.y * jy.x;
  vec2 dp = vec2(dFdx(pd), dFdy(pd));
  vec2 grad = abs(det) > 1e-9 ? vec2(jy.y * dp.x - jx.y * dp.y, -jy.x * dp.x + jx.x * dp.y) / det : vec2(0.0);
  grad = grad / (length(grad) + 1e-4);
  float lip = smoothstep(0.0, 0.08, pd) * (1.0 - smoothstep(0.08, 0.3, pd)) * waterK;
  nt.xy -= grad * lip * 0.05;
  // a breath of wind on the open water
  if (water > 0.01) {
    vec2 rx = dFdx(xz), ry = dFdy(xz);
    vec2 rip = textureGrad(tRfNoise, xz * 0.55 + vec2(uTime * 0.021, uTime * 0.013), rx * 0.55, ry * 0.55).rg + textureGrad(tRfNoise, xz * 1.9 - vec2(uTime * 0.017, uTime * 0.03), rx * 1.9, ry * 1.9).gb - 1.0;
    nt.xy += rip * 0.006 * water;
  }
  rfNW = normalize(tanA * nt.x + tanB * nt.y + ng * nt.z);
  rfWater = water;
  // where the bumps get smaller than a pixel, fold them into roughness instead of letting them sparkle
  vec3 vx = dFdx(rfNW), vy = dFdy(rfNW);
  // the mirror lookup follows the water film, which stays flat however rough the stone under it is
  rfRoughM = mix(mix(rough, min(rough, uRfP2.y * 1.6), damp * 0.6), 0.022, water);
  // (a breath of wind keeps open water from being a perfect mirror: the mirrored lookup of a puddle is slightly soft)
  rfRoughM = max(rfRoughM, 0.05 * water);
  // how much of the surface is under a continuous film (it mirrors at grazing angles even where the stone is rough)
  rfFilmK = damp * (0.3 + 0.7 * pit) * (1.0 - water) * waterK;
  rfNVar = sqrt(max(dot(vx, vx), dot(vy, vy)));
  rough += min(rfNVar * 0.9, 0.34) * (1.0 - water);
  // Direct light (lamps, headlights) sees the road's large-scale unevenness as well, so its highlight is a
  // long soft streak, never a mirror-sharp burn: floor the roughness the light loop uses. The mirror
  // lookup keeps its own, lower value (rfRoughM), so reflections stay crisp.
  #ifdef RF_SPECAA
    // Specular anti-aliasing for lamps and headlights. The road's relief and its patchwork of wet and
    // dry are finer than a pixel from a few metres out, so each pixel caught a different glint, and the
    // glints changed with every sub-pixel move of the camera: the wet road shimmered whenever the view
    // turned (tools/flicker.mjs, pan case: 79% of the ground's flicker went when the pool lights were
    // switched off). Where a pixel covers more road than the relief resolves, the light loop is given
    // the roughness of the whole patch instead: the highlight of a lamp becomes the soft streak a camera
    // sees, at the same total energy. Within a couple of metres nothing changes. The mirror lookup keeps
    // its own roughness (rfRoughM), so reflections stay as crisp as they were.
    float rfFoot = max(length(jx), length(jy));                  // metres of ground under this pixel
    float rfAA = smoothstep(RF_SPECAA_NEAR, RF_SPECAA_FAR, rfFoot);
    rfSteer = 1.0 - rfAA;
    rfAlb = base; rfRough = clamp(max(rough, mix(mix(0.16, RF_SPECAA, rfAA), mix(0.035, RF_SPECAA_WATER, rfAA), water)), 0.02, 1.0); rfMetal = metal;
  #else
  rfAlb = base; rfRough = clamp(max(rough, mix(0.16, 0.035, water)), 0.02, 1.0); rfMetal = metal;
  #endif
  rfAO = mix(mix(1.0, arm.r, 0.9), 1.0, water);
  rfSpecK = mix(0.55, 1.0, max(water, pit));
#endif
}

#ifdef RF_PLANAR
// The wet-road mirror. A rough wet surface smears a reflection mostly along the view direction
// (up and down the screen), so sample a vertical run of taps from a blurrier mip level.
vec3 rfPlanarRadiance(vec3 envRad) {
  // (wave 3: every upward face mirrors, rough or not; roughness only blurs and dims it through the BRDF. The old gate,
  // mirror below roughness 0.55 and dark environment above 0.85, cut the road into hard-edged patches of bright
  // mirrored screen beside dark ones: the lime and magenta blobs at the lead's feet.)
  float k = uPlanarOn * smoothstep(0.7, 0.95, rfNG.y);
  if (k <= 0.001) return envRad;
  vec3 V = normalize(cameraPosition - vRfWp);
  // The mirror is rendered about y = 0. A surface at height h (the sidewalk, 0.15) mirrors about y = h:
  // something standing on it lines up when looked up at the surface point itself, something far away
  // when looked up 2h lower. Reflected things are mostly a few metres beyond the point, so go part way.
  vec3 lp = vRfWp; lp.y -= max(vRfWp.y, 0.0) * 0.5;
  vec4 pc = uPlanarMatrix * vec4(lp, 1.0);
  if (pc.w <= 0.0001) return envRad;
  vec2 uv = pc.xy / pc.w;
  vec2 f = normalize(-V.xz + vec2(1e-5, 0.0)); vec2 s = vec2(-f.y, f.x);
  float sinE = clamp(V.y, 0.04, 1.0);
  // bumps smaller than a pixel must not steer the lookup: each pixel would fetch a different lit window
  // and the road would glitter. Fall back to the flat normal as the per-pixel normal variation grows.
  #ifdef RF_SPECAA
  // ...and bumps a pixel cannot resolve at all (rfSteer falls to 0 as a pixel comes to cover more ground than the relief's grain)
  vec3 nL = normalize(mix(rfNG, rfNW, rfSteer / (1.0 + rfNVar * rfNVar * 400.0)));
  #else
  vec3 nL = normalize(mix(rfNG, rfNW, 1.0 / (1.0 + rfNVar * rfNVar * 400.0)));
  #endif
  vec2 tilt = vec2(dot(nL.xz, s), dot(nL.xz, f));
  vec2 off = clamp(vec2(tilt.x * sinE * 0.3, tilt.y * 0.5), -0.05, 0.05);
  vec2 ts = vec2(textureSize(tPlanar, 0));
  float a = rfRoughM * rfRoughM;
  // A damp road smears each light into a long streak up and down the screen (toward the camera on the
  // ground) and hardly at all sideways. Half-length of the streak in mirror UV:
  float sv = clamp(a * 2.4, 0.0, 0.2);
  float sh = a * 0.9 * sinE * ts.x;
  // Each tap is an anisotropic footprint: as long as the gap to the next tap, a quarter of that across.
  // The streak then stays narrow sideways (a lamp's reflection is a line, not a smear) at the same tap count.
  float majT = sv * ts.y * 0.25;
  float minT = max(1.0, max(sh, majT * 0.25));
  float lod = log2(minT);
  vec2 gX = vec2(minT / ts.x, 0.0); vec2 gY = vec2(0.0, max(majT, minT) / ts.y);
  vec3 acc = vec3(0.0); float ws = 0.0;
  if (sv < 0.003) { acc = textureLod(tPlanar, uv + off, lod).rgb; ws = 1.0; }
  else {
    #ifdef RF_MIRROR_JITTER
    float jit = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) * 0.16;
    #else
    const float jit = 0.0;   // (was per-pixel noise: a grain fixed to the screen that crawled over the reflection whenever the camera moved)
    #endif
    for (int i = -4; i <= 4; i++) {
      float t = float(i) * 0.25 + jit; float wgt = exp(-1.7 * t * t);
      vec3 tap = min(textureGrad(tPlanar, uv + off + vec2(0.0, t * sv), gX, gY).rgb, vec3(9.0));   // a headlight lens must not flood the whole streak
      float tl = dot(tap, vec3(0.3333));
      // (wave 3: no extra weight for bright taps; it was a gain of up to 4x on lamps and screens inside a streak)
      acc += tap * wgt; ws += wgt;
    }
  }
  // a facet tilted toward the eye mirrors the road in front of it, not the sky: keep the (dark) environment there
  vec3 R = reflect(-V, nL);
  float above = smoothstep(-0.02 - rfRoughM * 0.3, 0.03 + rfRoughM * 0.3, R.y);
  vec3 pr = acc / ws;
  // What the mirror saw, as it is: no lift and no extra saturation (wave 3: the lift, a 3.4x gain on bright taps,
  // on top of a 2x gain on the screens in the mirror pass, laid lime and magenta sheets on the ground at the
  // lead's feet). The angle does the rest: this radiance goes through the surface's own BRDF (Fresnel from
  // F0 0.04: a few percent looking down, most of it at grazing angles), so the far avenue still carries long
  // coloured streaks from the screens while the ground at the feet only takes a tint.
  float pl = dot(pr, vec3(0.2126, 0.7152, 0.0722));
  // A soft ceiling, hue kept: past about paper white a screen filling the mirror under the camera rolls off
  // instead of painting the ground in its flat colour. A lamp or a lens stays the brightest thing in its streak.
  // The ceiling is judged on the mirror three mip levels coarser (an area about eight times wider): a screen
  // that fills the mirror is bright there too and is rolled off, a lamp or a lens in the dark is not, so the
  // highlights of a wet road keep their sparkle.
  vec3 prA = textureLod(tPlanar, uv + off, lod + 3.0).rgb;
  float pm = max(prA.r, max(prA.g, prA.b)), pmC = uRfCeil;
  // (the roll-off point rises toward grazing angles, where the surface returns nearly all it sees: there a long
  // coloured streak from a screen is the look of a wet avenue at night; looking down, where a few percent come back,
  // a mirrored screen must not read as a patch of its flat colour)
  pmC *= mix(5.0, 1.0, smoothstep(0.08, 0.45, V.y));
  pr *= pmC * (1.0 - exp(-pm / pmC)) / max(pm, 1e-4);   // (no tail: a screen filling the mirror tops out at the ceiling)
  // The water film over the stone mirrors on its own, with water's Fresnel (F0 0.02), and what it reflects is
  // taken from what reaches the stone below (energy kept: film plus stone never return more than arrived).
  float fres = 0.02 + 0.98 * pow(1.0 - clamp(V.y, 0.0, 1.0), 5.0);
  float fk = fres * rfFilmK * uPlanarOn * above;
  rfFilmSpec = pr * fk;
  return mix(envRad, pr, k * above) * (1.0 - fk);
}
#endif
`}function I(e,t){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+M).replace(`#include <project_vertex>`,`#include <project_vertex>
`+N);let n=e.fragmentShader;n=n.replace(`#include <clipping_planes_pars_fragment>`,`#include <clipping_planes_pars_fragment>
`+t),n=n.replace(`#include <map_fragment>`,`rfSurface();
	diffuseColor.rgb *= rfAlb;
	#ifdef RF_GLASS_T
	diffuseColor.a = rfAlpha;
	#endif`),n=n.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = rfRough;`),n=n.replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = rfMetal;`),n=n.replace(`#include <normal_fragment_maps>`,`normal = normalize(mat3(viewMatrix) * rfNW);`),n=n.replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
	#if RF_KIND == 1 || RF_KIND == 2 || RF_KIND == 4 || RF_KIND == 5
	material.specularColor = mix( material.specularColor, vec3( 0.02 ), rfWater );
	#endif`),n=n.replace(`#include <lights_fragment_end>`,`
	#if defined( RF_PLANAR ) && defined( RE_IndirectSpecular )
		radiance = rfPlanarRadiance( radiance );
	#endif
	#include <lights_fragment_end>
	#if defined( RF_PLANAR ) && defined( RE_IndirectSpecular )
		reflectedLight.indirectSpecular += rfFilmSpec;
	#endif`),n=n.replace(`#include <aomap_fragment>`,`
	{
		float rfNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectDiffuse *= rfAO;
		reflectedLight.indirectSpecular *= saturate( pow( rfNV + rfAO, exp2( - 16.0 * material.roughness - 1.0 ) ) - 1.0 + rfAO ) * mix( 1.0, rfSpecK, pow2( 1.0 - rfNV ) );
	}`),n=n.replace(`#include <opaque_fragment>`,`
	#if RF_KIND == 1 || RF_KIND == 2 || RF_KIND == 4 || RF_KIND == 5
	{
		// Pavement under a headlight or a shop window is bright, never a clipped white sheet: a camera
		// exposed for the street keeps texture in it. Roll the ground's own radiance off above a knee,
		// hue kept; coloured light (signals, tail lamps, signs) and open water are given more room.
		float rfL = dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) );
		#if RF_KIND == 2
			float rfKnee = 0.8;
		#else
			float rfKnee = 1.3;
		#endif
		// judge by the light falling on the surface, not by the lit result, so dark joints, stains and
		// aggregate keep their full contrast inside the bright patch
		#if RF_KIND == 2
			float rfA = ( dot( rfAlb, vec3( 0.2126, 0.7152, 0.0722 ) ) + 0.03 ) / 0.18;
		#else
			float rfA = ( dot( rfAlb, vec3( 0.2126, 0.7152, 0.0722 ) ) + 0.03 ) / 0.07;
		#endif
		rfKnee *= clamp( rfA, 0.25, 1.6 );
		if ( rfL > rfKnee ) {
			float rfMx = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) ), rfMn = min( outgoingLight.r, min( outgoingLight.g, outgoingLight.b ) );
			// logarithmic above the knee: ratios in the light become steps, so texture and gradient survive inside the bright patch
			// (never above 1: a slope over 1 at the knee is a gain; saturated light had up to 3.4 of it, an acid sheet round a lime screen)
			float rfC = min( mix( 0.5, 1.0, smoothstep( 0.1, 0.6, ( rfMx - rfMn ) / max( rfMx, 1e-4 ) ) ) * ( 1.0 + 0.8 * rfWater ), 1.0 );
			outgoingLight *= rfKnee * ( 1.0 + log( rfL / rfKnee ) * rfC ) / rfL;
		}
	}
	#endif
	#ifdef RF_GLASS_T
	{
		float rfNV = saturate( dot( normal, normalize( vViewPosition ) ) );
		float rfF = 0.045 + 0.955 * pow( 1.0 - rfNV, 5.0 );
		outgoingLight = totalDiffuse * diffuseColor.a + totalSpecular + totalEmissiveRadiance;
		diffuseColor.a = clamp( diffuseColor.a + rfF * 0.85, 0.0, 1.0 );
	}
	#endif
	#include <opaque_fragment>`),e.fragmentShader=n}var L=`./assets/materials/`,R=(e,t=`1k`,n=`diff`,r=t)=>({alb:`${L}${e}/${e}_${n}_${t}.jpg`,nor:`${L}${e}/${e}_nor_gl_${t}.jpg`,arm:`${L}${e}/${e}_arm_${r}.jpg`}),z={asphalt:R(`asphalt_02`,`2k`),sidewalk:R(`brushed_concrete`,`2k`),brick_red:R(`red_brick_03`),brick_mixed:R(`brick_wall_001`,`1k`,`diffuse`),brick_tan:R(`brown_brick_02`),limestone:R(`sandstone_blocks_08`,`2k`,`diff`,`1k`),concrete:R(`concrete_wall_008`,`2k`,`diff`,`1k`),concrete_floor:R(`concrete_floor_02`,`2k`,`diff`,`1k`),plaster:R(`painted_plaster_wall`,`2k`,`diff`,`1k`),rust:R(`rusty_metal_04`),planks:R(`weathered_brown_planks`),plywood:R(`plywood`),bark:R(`bark_brown_02`),steel:{alb:`${L}Metal009/Metal009_1K-JPG_Color.jpg`,nor:`${L}Metal009/Metal009_1K-JPG_NormalGL.jpg`,arm:`${L}Metal009/Metal009_1K-JPG_Roughness.jpg`,roughOnly:!0}},B=e=>({set:`rust`,scale:2,metal:.85,texMetal:1,paint:.93,paintColor:e,paintRough:.4,por:.1,macro:.3,grime:.45,nor:.8}),V=(e,t=.42)=>({set:`grain`,scale:.35,color:e,rough:[t*2,0],nor:.35,por:.05,macro:.3,grime:.6}),H=e=>({set:`tile`,scale:.6,color:e,rough:[1,0],nor:1,por:.1,macro:.2,grime:.5}),U={asphalt_wet:{set:`asphalt`,kind:1,scale:3,mul:.9,nor:1.9,detail:.8,por:1,wetHi:.31,wetLo:.078,relief:.55},asphalt_dry:{set:`asphalt`,kind:1,scale:3,mul:.9,nor:2.1,detail:1.1,por:1,wetHi:.34,wetLo:.08,relief:.55,wet:0},asphalt_patch:{set:`asphalt`,kind:1,scale:2.2,mul:.6,nor:.9,rough:[.92,0],por:1,wetHi:.45,wetLo:.1,relief:.4},sidewalk_concrete:{set:`sidewalk`,kind:2,scale:2.5,mul:.66,nor:.7,detail:.25,por:.95,wetHi:.26,wetLo:.07,relief:.2},curb:{set:`sidewalk`,kind:3,scale:2.5,recolor:.55,color:9408396,mul:1.15,nor:1,por:.8,macro:.35,grime:.85},alley_concrete:{set:`concrete_floor`,kind:5,scale:2,mul:.8,nor:1.1,por:.95,grime:1,wetHi:.5,wetLo:.14,relief:.35},road_paint_white:{set:`asphalt`,kind:4,scale:3,mul:.9,nor:1.9,detail:.8,por:1,paintColor:0xdad8d0,wetHi:.31,wetLo:.078,relief:.55,offset:!0},road_paint_yellow:{set:`asphalt`,kind:4,scale:3,mul:.9,nor:1.9,detail:.8,por:1,paintColor:0xd9a514,wetHi:.31,wetLo:.078,relief:.55,offset:!0},roof_tar:{set:`grain`,kind:5,scale:.9,color:1842206,rough:[1.7,0],nor:1.4,por:.5,grime:.6,wetHi:.4,wetLo:.1,relief:.2},gravel:{set:`asphalt`,kind:5,scale:1.4,recolor:.8,color:6973023,nor:1.8,por:.9,grime:0,wetHi:.55,wetLo:.2,relief:1.2},dirt:{set:`concrete_floor`,kind:5,scale:1.7,recolor:.9,color:4010793,nor:1.4,rough:[1.1,.05],por:1,grime:.3,wetHi:.55,wetLo:.12,relief:.6},soil_planter:{set:`concrete_floor`,kind:0,scale:.9,recolor:1,color:2761243,nor:1.8,rough:[1.1,.1],por:1,macro:.4,grime:.2},brick_red:{set:`brick_red`,scale:.9,por:.8,macro:.3,grime:.55,nor:1.1},brick_brown:{set:`brick_mixed`,scale:1.25,recolor:.45,color:5980724,por:.85,macro:.3,grime:.6,nor:1.2},brick_tan:{set:`brick_tan`,scale:.8,recolor:.35,color:0x9a7f62,por:.85,macro:.3,grime:.6,nor:1.1},brick_painted:{set:`brick_red`,scale:.9,por:.8,macro:.25,grime:.5,nor:1,paint:.9,paintColor:0xb9b3a6,paintRough:.62},stone_limestone:{set:`limestone`,scale:3,recolor:.5,color:0xa59d8c,por:.75,macro:.25,grime:.7,nor:1},stone_granite:{set:`speckle`,scale:.22,color:9211024,rough:[.55,0],nor:.3,por:.15,macro:.12,grime:.35},concrete_panel:{set:`concrete`,scale:2.71,por:.8,macro:.25,grime:.6,nor:1},concrete_dirty:{set:`concrete`,scale:2.71,mul:.72,por:.85,macro:.4,grime:1,nor:1.2},stucco:{set:`plaster`,scale:2,recolor:.7,color:0xb7a892,por:.75,macro:.3,grime:.6,nor:2},terracotta:{set:`limestone`,scale:2.2,recolor:1,color:9722175,rough:[.9,0],por:.55,macro:.4,grime:.6,nor:1.2},metal_dark:{set:`grain`,scale:.4,color:1842464,metal:.85,rough:[.9,0],nor:.3,por:.05,macro:.25,grime:.4},metal_galvanized:{set:`steel`,scale:1.1,recolor:.6,color:0x9aa0a6,metal:.95,rough:[1,.08],nor:.7,por:.05,macro:.3,grime:.4},metal_rusty:{set:`rust`,scale:2,metal:.9,texMetal:1,por:.6,macro:.3,grime:.4,nor:1.2},metal_painted_green:B(2047276),metal_painted_black:B(921104),metal_painted_red:B(9182488),metal_painted_blue:B(1981030),metal_painted_yellow:B(0xc79a12),chrome:{set:`flat`,scale:1,color:0xd6d8da,metal:1,rough:[0,.06],nor:0,por:0,macro:.5,grime:.12},aluminium:{set:`flat`,scale:1,color:0xa9adb0,metal:1,rough:[0,.3],nor:0,por:0,macro:.45,grime:.25},cast_iron:{set:`grain`,scale:.22,color:2828843,metal:.7,rough:[1.25,0],nor:1.3,por:.3,macro:.3,grime:.6},glass_window:{set:`flat`,kind:6,color:263946,rough:[0,.035],ior:2,grime:.5,physical:!0},glass_storefront:{set:`flat`,kind:6,color:791576,rough:[0,.03],ior:1.52,grime:.35,physical:!0,see:!0,opacity:.1},glass_dark:{set:`flat`,kind:6,color:66051,rough:[0,.05],ior:1.7,grime:.4,physical:!0},rubber:{set:`grain`,scale:.3,color:855310,rough:[1.75,0],nor:.6,por:.2,macro:.2,grime:.5},plastic_black:V(1118740,.48),plastic_white:V(0xd9d9d6),plastic_red:V(0xa01c16),plastic_blue:V(1854620),plastic_orange:V(0xe0621a,.46),plastic_green:V(1927994),wood_painted:{set:`planks`,scale:1.8,por:.6,macro:.25,grime:.5,nor:1,paint:.86,paintColor:4863270,paintRough:.55},wood_plank:{set:`planks`,scale:1.8,recolor:.35,color:7033143,por:.85,macro:.25,grime:.45,nor:1.1},wood_dark:{set:`planks`,scale:1.8,recolor:.8,color:2891801,rough:[.85,0],por:.7,macro:.25,grime:.4,nor:1},plywood:{set:`plywood`,scale:1.2,recolor:.3,color:0x9a7b52,por:.9,macro:.3,grime:.6,nor:1},bark:{set:`bark`,scale:1,recolor:.3,color:3812642,por:.7,macro:.3,grime:.3,nor:1.5},fabric_awning:{set:`weave`,scale:.05,color:8002074,rough:[1.8,0],nor:.7,por:.6,macro:.32,grime:.7},fabric_canvas:{set:`weave`,scale:.07,color:9077876,rough:[1.9,0],nor:.8,por:.7,macro:.32,grime:.75},tarp_blue:{set:`weave`,scale:.03,color:1788556,rough:[1.1,0],nor:.35,por:.1,macro:.3,grime:.5},cardboard:{set:`brushed`,scale:.12,color:9136709,rough:[1.85,0],nor:.45,por:1,macro:.3,grime:.6},tile_white:H(0xcfcdc6),tile_green:H(2050620),tile_black:H(1118482),leaves:{set:`grain`,scale:.6,color:3033636,rough:[1.3,0],nor:1.5,por:.3,macro:.7,grime:.2},emissive_warm:{emissive:0xffc98a,intensity:6},emissive_cool:{emissive:0xbfd8ff,intensity:6},emissive_sodium:{emissive:0xffa040,intensity:8}},W=new Set([1,2,4,5]);function G(e){try{let t=document.createElement(`canvas`);t.width=t.height=16;let i=t.getContext(`2d`,{willReadFrequently:!0});i.drawImage(e,0,0,16,16);let a=i.getImageData(0,0,16,16).data,o=new r(0,0,0),s=new r;for(let e=0;e<a.length;e+=4)s.setRGB(a[e]/255,a[e+1]/255,a[e+2]/255,n),o.r+=s.r,o.g+=s.g,o.b+=s.b;let c=a.length/4;return o.setRGB(o.r/c,o.g/c,o.b/c)}catch{return new r(.2,.2,.2)}}async function K(e){let t={uWetness:{value:e.params.wet===void 0?.85:Number(e.params.wet)},uTime:{value:0}},n=e.params.specaa===`0`?null:(()=>{let t=(e.params.specaa||``).split(`,`).map(Number);return[.34,.12,.003,.03].map((e,n)=>t[n]>0?t[n]:e)})(),i=g(e.level),o=P(i.glsl),c=e.render&&e.render.planar&&e.render.planar.uniforms?e.render.planar.uniforms:null,u={tRfNoise:{value:O()},tRfFeat:{value:k()},uWetness:t.uWetness,uTime:t.uTime,uRfLow:{value:0},uRfMip:e.render&&e.render.mipScale||{value:1},uRfCeil:{value:1.3}};e.tod?.on?.(e=>{u.uRfCeil.value=1.2+6*(e.sky?.gain??.3)},`mirror ceiling`);let f=e.render&&e.render.planar?e.render.planar:null,p=f?()=>{u.uRfLow.value=+!!f.rendering}:null;c&&(u.tPlanar=c.tPlanar,u.uPlanarMatrix=c.uPlanarMatrix,u.uPlanarOn=c.uPlanarOn);let m=j();for(let e in m)m[e].avg=new r(1,1,1);let h=[];for(let[t,n]of Object.entries(z)){let i={aniso:n.aniso||16},a={alb:e.assets.texture(n.alb,{...i,srgb:!0}),nor:e.assets.texture(n.nor,i),arm:e.assets.texture(n.arm,{aniso:4}),roughOnly:!!n.roughOnly,avg:new r(.2,.2,.2)};m[t]=a,h.push(a.alb,a.nor,a.arm)}let y=performance.now(),S=e=>e.image&&(e.image.width>0||e.image.naturalWidth>0);for(;!h.every(S)&&performance.now()-y<2e4;)await new Promise(e=>setTimeout(e,25));for(let e of Object.keys(z))S(m[e].alb)&&(m[e].avg=G(m[e].alb.image));let C=new Map,w=e=>new r(e);function T(e,t,n){let r=new s(1,1,1);if(t.proc){let t=w(n??e.color??0xffffff);r.set(t.r,t.g,t.b)}else{let i=t.avg,a=.001;if(n!=null&&!e.paint){let e=w(n);r.set(e.r/(i.r+a),e.g/(i.g+a),e.b/(i.b+a))}else if(e.recolor&&e.color!==void 0){let t=w(e.color),n=e.recolor;r.set(1+(t.r/(i.r+a)-1)*n,1+(t.g/(i.g+a)-1)*n,1+(t.b/(i.b+a)-1)*n)}}return r.multiplyScalar(e.mul??1).clampScalar(0,6)}function E(t,r){let i=U[t];if(i.emissive!==void 0)return M.emissive(r&&r.color!==void 0?r.color:i.emissive,i.intensity);let f=m[i.set],h=i.kind||0,g=i.physical?new d({color:0xffffff,roughness:1,metalness:0,ior:i.ior||1.5}):new a({color:0xffffff,roughness:1,metalness:0});g.name=t;let _={RF_KIND:h},v=e.level?.terminalJunction;v&&(h===1||h===4)&&(_.RF_TERMINAL_X=v.x.toFixed(1),_.RF_TERMINAL_Z=v.z.toFixed(1)),c&&(W.has(h)||h===3)&&(_.RF_PLANAR=``,e.params.mirrorjit===`1`&&(_.RF_MIRROR_JITTER=``)),W.has(h)&&n&&(_.RF_SPECAA=n[0].toFixed(3),_.RF_SPECAA_WATER=n[1].toFixed(3),_.RF_SPECAA_NEAR=n[2].toFixed(4),_.RF_SPECAA_FAR=n[3].toFixed(4)),r&&r.object&&(_.RF_OBJECT=``),i.see&&(_.RF_GLASS_T=``,g.transparent=!0,g.depthWrite=!1,g.blending=5,g.blendSrc=201,g.blendDst=205,g.blendEquation=100),i.offset&&(g.polygonOffset=!0,g.polygonOffsetFactor=-2,g.polygonOffsetUnits=-4),g.defines={...g.defines||{},..._};let y=r&&r.color!==void 0&&(i.paint||h===4)?r.color:i.paintColor,b=w(y??0xffffff),x=i.rough||[1,0],S={...u,tRfAlb:{value:f.alb},tRfNor:{value:f.nor},tRfArm:{value:f.arm},uRfScale:{value:i.scale||1},uRfTint:{value:T(i,f,h===4?void 0:r&&r.color)},uRfTint2:{value:new s(b.r,b.g,b.b)},uRfP0:{value:new l(x[0],x[1],i.metal||0,i.nor??1)},uRfP1:{value:new l(i.por??.5,i.macro??.25,i.grime??.4,W.has(h)?i.detail??.7:i.paint||0)},uRfP2:{value:new l(i.wetHi??.5,i.wetLo??.14,i.relief??.4,i.paintRough??.5)},uRfP3:{value:new l(+!!f.roughOnly,i.opacity??1,i.texMetal||0,i.wet??1)}};return g.userData.rf=S,g.userData.rfKind=h,g.userData.rfName=t,g.userData.rfOpts=r||null,g.onBeforeCompile=e=>{Object.assign(e.uniforms,S),I(e,o)},g.customProgramCacheKey=()=>`rf1`,p&&(g.onBeforeRender=p),g.clone=function(){let e=E(t,r);for(let t of[`side`,`transparent`,`opacity`,`depthWrite`,`depthTest`,`alphaTest`,`visible`,`polygonOffset`,`polygonOffsetFactor`,`polygonOffsetUnits`,`shadowSide`,`colorWrite`,`envMapIntensity`,`flatShading`])e[t]=this[t];return e.color.copy(this.color),e},g}let D=new Map,A=1,M={isStub:!1,names:Object.keys(U),uniforms:t,get(e,t){U[e]||(console.warn(`[mats] unknown material: `+e),e=`concrete_panel`);let n=t&&(t.color!==void 0||t.object)?t:null,i=e+(n?`|`+(n.color===void 0?``:new r(n.color).getHexString())+(n.object?`|o`:``):``),a=C.get(i);return a||(a=E(e,n),C.set(i,a)),a},emissive(e,t=6){let n=new r(e).getHexString()+`:`+t,i=D.get(n);return i||(i=new a({color:0,emissive:e,emissiveIntensity:t,roughness:.4,metalness:0}),i.name=`emissive`,i.userData.todBase=t,i.emissiveIntensity=t*A,D.set(n,i)),i},puddleAt(n,r){let a=t.uWetness.value;if(a<=.001)return 0;let o=e.surfaceAt&&e.surfaceAt(n,r)===`sidewalk`?b(n,r):x(n,r,i.js(n,r));return Math.min(1,Math.max(0,(o-v(a))/_))},objectSpace(e){let t=e&&e.userData&&e.userData.rfName;return t?M.get(t,{...e.userData.rfOpts||{},object:!0}):e},update(e){t.uTime.value+=e},sets:m,defs:U};return e.tod?.on(n=>{e.params.wet===void 0&&(t.uWetness.value=n.wetness),A=n.glow.fixtures;for(let e of D.values())e.emissiveIntensity=e.userData.todBase*A},`materials`),M}export{K as create};