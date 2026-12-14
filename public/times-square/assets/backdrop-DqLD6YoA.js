import{$ as e,Et as t,M as n,Ot as r,R as i,S as a,U as o,Wt as s,X as c,_t as l,an as u,gt as d,j as f,jt as p,kt as m,mt as h,on as g,ot as _,rt as v,sn as y,ut as b,zt as x}from"./index-CxsWJM-c.js";function S(e,t){let n=new Uint8Array(73728);function r(e,t,r,i,a,o,s){let c=Math.cos(a),l=Math.sin(a),u=(Math.abs(c)*r+Math.abs(l)*i)/2,d=(Math.abs(l)*r+Math.abs(c)*i)/2,f=e=>Math.floor((e/768+.5)*192),p=Math.min(255,Math.round(o*255/320));for(let a=Math.max(0,f(t-d));a<=Math.min(191,f(t+d));a++){let o=(a+.5)*768/192-384-t;for(let t=Math.max(0,f(e-u));t<=Math.min(191,f(e+u));t++){let u=(t+.5)*768/192-384-e;if(Math.abs(u*c-o*l)>r/2||Math.abs(u*l+o*c)>i/2)continue;let d=2*(a*192+t);p>n[d]&&(n[d]=p,n[d+1]=s)}}}for(let e of t)r((e.minX+e.maxX)/2,(e.minZ+e.maxZ)/2,e.maxX-e.minX,e.maxZ-e.minZ,0,e.height,115);for(let t of e)t.style<=2&&t.sy>8&&r(t.x,t.z,t.sx,t.sz,t.yaw,t.y+t.sy,t.style===2?88:165);let i=new o(n,192,192,p);return i.magFilter=i.minFilter=b,i.needsUpdate=!0,i}var C=e=>new i(e).toArray(),w=C(4351864),T=C(2308949),E=C(0xa6b4ba),D=C(3685184),O=C(0xb6ac98),k=C(9859924);function A(e,t,n,r,i,a,o){if(![`bertelsmann`,`astor`,`paramount`].includes(e))return!1;let s=r-n,c=a-i,l=(n+r)/2,u=(i+a)/2,d=e===`bertelsmann`?{col:w,style:2,seed:24,fH:3.96,bW:2.25,lit:.26}:e===`astor`?{col:D,style:2,seed:48,fH:3.85,bW:1.75,lit:.19}:{col:k,style:0,seed:73,fH:3.45,bW:2.35,lit:.19},f=(e,n,r,i,a,o,s)=>t({...d,x:e,y:n,z:r,sx:i,sy:a,sz:o,...s}),p=(e,t,n,r,i,a,o,s)=>f(e,t,n,r,i,a,{style:3,col:o,...s});function m(e,t,n,r,i,a,o){for(let s=-n/2+a;s<n/2-.8;s+=a)for(let n of[-1,1])p(e+s,0,t+n*r/2,.44,i,.75,o)}if(e===`bertelsmann`){let e=o-35,t=n+s*.16,r=a-c*.2;f(l+s*.07,0,u,s*.86,e-11,c*.87),f(l-s*.17,0,u+c*.15,s*.54,e,c*.57,{col:T}),f(l+s*.19,0,u+c*.39,s*.47,e-24,c*.18),m(l-s*.17,u+c*.15,s*.54,c*.57,e,6.75,E);for(let t=15.84;t<e-25;t+=15.84)p(l+s*.19,t,u+c*.39,s*.47+.48,.62,c*.18+.68,E);let i=6.4,d=i/2;for(let e of[-3.2,d])for(let n of[-3.2,d])p(t+e,0,r+n,1,o-(e+d)*1.25,1,E);for(let e=0;e<o-9;e+=5.8){for(let n of[-3.2,d])p(t,e,r+n,i,.48,1,E);for(let n of[-3.2,d])p(t+n,e,r,1,.48,i,E)}for(let n=e-5;n+6<o-7;n+=5.8){let a=Math.round((n-e+5)/5.8)%2==0?1:-1;p(t-a*d,n,r+d,.48,Math.hypot(i,5.8),.48,E,{leanX:a*i/5.8})}}else if(e===`astor`){let e=o-13;f(l,0,u,s*.85,e,c*.86),m(l,u,s*.85,c*.86,e,7,D);for(let t of[-1,1]){p(l+t*s*.433,0,u,s*.034,o-3,c*.77,O);for(let n of[-1,1])p(l+t*s*.409,0,u+n*c*.415,s*.032,o,c*.085,O,{taper:.65}),p(l+t*s*.32,0,u+n*c*.434,.85,e+4,.55,E)}f(l,e-25,u,s*.856,2.8,c*.868,{col:T,style:3}),p(l,e,u,s*.72,3,c*.72,O)}else{let e=o-14,t=0;for(let[n,r,i]of[[.35,.96,.97],[.51,.9,.86],[.65,.8,.73],[.77,.66,.6],[.87,.53,.49],[.95,.4,.39],[1,.27,.3]]){let a=e*n;f(l+s*.1*(1-r),t,u,s*r,a-t,c*i),p(l+s*.1*(1-r),a-.52,u,s*r+.35,.55,c*i+.35,O),t=a}f(l+s*.08,e,u,8,7,8,{col:O,style:9}),p(l+s*.08,e+7,u,8.4,3.2,8.4,O,{taper:.3}),p(l+s*.08,e+10.1,u,4.1,3.9,4.1,E,{round:!0})}return!0}function j(e,t,n){let{point:r,box:i,steam:a,ringDist:o,lin:s,EXTENT:c,GRID_X:l,GRID_Z:u}=n,d=e.level,f=d.bounds,p=(e,t,n=0)=>e>f.minX-n&&e<f.maxX+n&&t>f.minZ-n&&t<f.maxZ+n,m=e=>e===0||Math.abs(e)===80,h=e=>e===0||Math.abs(e)===100,g=[1,.6,.25],_=[1,.84,.64],v=[.88,.93,1],y=s(2369322),b=-Math.floor(c/u)*u;function x(e,t,n,a,s){let c=o(e,t);if(r({x:e,y:8.25,z:t,type:0,size:c<230?.85:1.1,r:n[0],g:n[1],b:n[2]}),c>230)return;let l=a===`x`?e:e+s*1.3,u=a===`x`?t+s*1.3:t;i({x:l,y:0,z:u,sx:.2,sy:8.5,sz:.2,taper:.6,col:y}),i({x:(l+e)/2,y:8.42,z:(u+t)/2,sx:a===`x`?.1:1.5,sy:.1,sz:a===`x`?1.5:.1,col:y}),i({x:e,y:8.28,z:t,sx:a===`x`?.3:.7,sy:.16,sz:a===`x`?.7:.3,col:y})}for(let e=b;e<=c;e+=u){let t=e===0?9:6,n=m(e);for(let r=-c+7;r<c;r+=30)for(let i of[-1,1]){let a=r+(i>0?15:0),s=e+i*(t-.4);p(a,s)||Math.abs(a-Math.round(a/l)*l)<9||!n&&o(a,s)>520&&(r+c-7)/30%2>.5||x(a,s,n?g:Math.abs(e)%160==0?_:v,`x`,i)}}for(let e=-c;e<=c;e+=l){let t=h(e);for(let n=-c+11;n<c;n+=30)for(let r of[-1,1]){let i=n+(r>0?15:0),a=e+r*5.6;p(a,i)||Math.abs(i-Math.round(i/u)*u)<(Math.round(i/u)===0?12:9)||!t&&o(a,i)>520&&(n+c-11)/30%2>.5||x(a,i,t||Math.abs(e)%200==0?g:_,`z`,r)}}for(let e=-c;e<=c;e+=l)for(let n=b;n<=c;n+=u){if(p(e,n,5))continue;let a=o(e,n);if(!(h(e)||m(n))&&a>300)continue;let c=t(),l=n===0?9:6;for(let t of[-1,1]){let o={x:e+t*7,z:n+t*(l-2.2)},u={x:e+t*3.6,z:n-t*(l+1)},d=h(e)||m(n)?1.5:0;r({...o,y:5.7,type:2,phase:c,size:.42,streak:d}),r({...u,y:5.7,type:2,phase:c+.5,size:.42,streak:d}),a>230||(i({x:e+t*7,y:0,z:n+t*(l+.9),sx:.22,sy:6.4,sz:.22,col:y}),i({x:e+t*7,y:6.2,z:n+t*(l-.9),sx:.14,sy:.14,sz:3.8,col:y}),i({x:o.x,y:5.15,z:o.z,sx:.36,sy:1.05,sz:.36,col:s(1184532)}),i({x:e+t*6.9,y:0,z:n-t*(l+1),sx:.22,sy:6.4,sz:.22,col:y}),i({x:e+t*5.2,y:6.2,z:n-t*(l+1),sx:3.6,sy:.14,sz:.14,col:y}),i({x:u.x,y:5.15,z:u.z,sx:.36,sy:1.05,sz:.36,col:s(1184532)}))}}let S=[855568,1711136,2829617,3816769,3150351,1055276,1843224,3025702,1382426,657932];function C(e,n,a,o,c){let l=s(t.pick(S)),u=t.range(4.3,4.9),d=t.range(1.75,1.9),f=t.chance(.3),p=a===`x`?u:d,m=a===`x`?d:u,h=u*(f?.66:.52),g=-o*u*(f?.07:.05),_=f?.34:.27,v=f?.66:.55;i({x:e,y:_,z:n,sx:p,sy:v,sz:m,col:l}),i({x:e+(a===`x`?g:0),y:_+v,z:n+(a===`z`?g:0),sx:a===`x`?h:d*.86,sy:f?.6:.48,sz:a===`x`?d*.86:h,taper:f?.84:.7,col:s(329224),style:3});for(let t of[-1,1]){let r=t*u*.31;i({x:e+(a===`x`?r:0),y:0,z:n+(a===`z`?r:0),sx:a===`x`?.66:d+.04,sy:.66,sz:a===`x`?d+.04:.66,col:s(328965)})}if(!c)return;let y=a===`x`?o:0,b=a===`z`?o:0;for(let i of[-.68,.68]){let o=a===`x`?0:i,s=a===`x`?i:0,c=i<0?1.6:0;r({x:e+y*(u/2+.05)+o,y:.66,z:n+b*(u/2+.05)+s,type:5,vx:y,vz:b,size:.34,r:1,g:.93,b:.8,phase:6,streak:c}),r({x:e-y*(u/2+.05)+o,y:.88,z:n-b*(u/2+.05)+s,type:5,vx:-y,vz:-b,size:.28,r:1,g:.04,b:.02,phase:t.chance(.6)?4.5:1.6,streak:c})}}for(let e of d.streets)for(let n of[-1,1]){let r=e.axis===`x`?n<0?f.minX:f.maxX:n<0?f.minZ:f.maxZ,i=e.axis===`x`?200:160;for(let i of[-1,1]){let a=e.c+i*e.parking[1]*1;for(let o=t.range(12,18);o<230;o+=t.range(5.6,7.2)){let s=r+n*o,c=Math.abs(s),d=e.axis===`x`?l:u;if(Math.abs(c-Math.round(c/d)*d)<15||t.chance(.3))continue;let f=e.axis===`x`?i:-i;e.axis===`x`?C(s,a+t.range(-.15,.15),`x`,f,!1):C(a+t.range(-.15,.15),s,`z`,f,!1)}}for(let a of e.lanes){let o=e.axis===`x`?Math.sign(a):-Math.sign(a),s=o===-n,c=s?t.int(3,5):0,l=s?e.axis===`x`?t.range(46,52):t.range(24,29):t.range(60,150);for(let s=0;s<c;s++){let s=r+n*l;Math.abs(Math.abs(s)-i)>10&&(e.axis===`x`?C(s,e.c+a,`x`,o,!0):C(e.c+a,s,`z`,o,!0)),l+=t.range(6.4,9.5)}}}let w=e=>e>8?[1.65,4.95]:[1.75];function T(e,n,a,o,c,l,u){let d=c-o;if(d<60)return;let f=t.range(8.5,13.5),p=t.range(0,30);for(;p<d-2;){let c=t.int(1,u?7:4);for(let l=0;l<c&&p<d-2;l++){let c=p/d,l=t.range(1.75,1.9),m=t.range(4.3,4.9),h=e===`x`?a*f:0,g=e===`x`?0:a*f,_=n+t.range(-.2,.2);for(let t of[-.66,.66]){let n={type:1,phase:c,range:d,size:.36,y:.7,vx:h,vz:g,streak:t<0?1.6:0};r(e===`x`?{...n,x:o,z:_+t}:{...n,x:_+t,z:o})}if(u){let n=s(t.pick(S)),r=t.chance(.3),a=[h,g,c,d],u=e===`x`?o:_,f=e===`x`?_:o,p=e===`x`?m:l,v=e===`x`?l:m;i({x:u,y:.28,z:f,sx:p,sy:r?.72:.58,sz:v,col:n,mov:a}),i({x:u,y:r?1:.86,z:f,sx:p*(e===`x`?.56:.86),sy:r?.6:.48,sz:v*(e===`x`?.86:.56),taper:.76,col:s(329224),mov:a})}p+=t.range(7.5,13)}p+=t.range(24,110)/l}}function E(e,t,n,r,i,a,o,s,c){for(let l of[-1,1])for(let u of w(n)){let n=e===`x`?t+l*u:t-l*u,d=r,f=i;l===s&&(l>0?f=i-c:d=r+c),T(e,n,l,d,f,a,o)}}for(let e=b;e<=c;e+=u){let t=e===0?9:6;e>=f.minZ&&e<=f.maxZ?(E(`x`,e,t,-c,-200,e===0?1.6:1.1,!0,1,72),E(`x`,e,t,200,c,e===0?1.6:1.1,!0,-1,72)):Math.abs(e)>f.maxZ+60&&E(`x`,e,t,-c,c,Math.abs(e)<500?.7:.35,!1,0,0)}for(let e=-c;e<=c;e+=l)e>=f.minX&&e<=f.maxX?(E(`z`,e,6,b,-160,1.1,!0,1,68),E(`z`,e,6,160,c,1.1,!0,-1,68)):Math.abs(e)>f.maxX+60&&E(`z`,e,6,b,c,Math.abs(e)<500?.7:.35,!1,0,0)}function M(e,t,n){let{point:r,xs:i,zs:a,ringDist:o,EXTENT:s,GX:c,OZ:l}=n,u=e.level.bounds,d=e.level.backdrop,f=(e,t,n=0)=>e>u.minX-n&&e<u.maxX+n&&t>u.minZ-n&&t<u.maxZ+n,p=[1,.6,.25],m=[1,.84,.64],h=d.west!=null&&d.highway?d.highway.c-d.highway.half-1:-1/0,g=(e,t)=>e.reduce((e,n)=>Math.min(e,Math.abs(t-n)),1e9);for(let e of a)for(let t=Math.ceil(-s/30);t*30<s;t++)for(let n of[-1,1]){let a=(n>0?12:27)+t*30,s=e+n*(d.halfZ-.4);a<h||f(a,s)||o(a,s)>620||g(i,a)<d.walkX+2||r({x:a,y:8.25,z:s,type:0,size:1,r:m[0],g:m[1],b:m[2]})}for(let e of i)for(let t=Math.ceil(-s/30);t*30<s;t++)for(let n of[-1,1]){let i=(n>0?16:1)+t*30+l,s=e+n*5.6;s<h||f(s,i)||o(s,i)>620||g(a,i)<d.walkZ+3||r({x:s,y:8.25,z:i,type:0,size:1.1,r:p[0],g:p[1],b:p[2]})}for(let e of i)for(let n of a){if(e<h||f(e,n,5)||o(e,n)>420)continue;let i=t();for(let t of[-1,1])r({x:e+t*7,y:5.7,z:n+t*3,type:2,phase:i,size:.42,streak:1.5}),r({x:e+t*3.6,y:5.7,z:n-t*6.5,type:2,phase:i+.5,size:.42,streak:1.5})}function _(e,n,i,a,o,s,c){let l=s-o;if(l<80)return;let u=t.range(8.5,13);for(let s=t.range(0,40);s<l-2;s+=t.range(26,120)/c){let c=t.int(1,4);for(let d=0;d<c&&s<l-2;d++,s+=t.range(8,13))for(let t of[-.66,.66]){let c={type:1,phase:s/l,range:l,size:.36,y:.7,vx:e===`x`?a*u:0,vz:e===`x`?0:a*u,streak:t<0?1.6:0};r(e===`x`?{...c,x:o,z:n+i+t}:{...c,x:n+i+t,z:o})}}}for(let e of i){let t=e>u.minX&&e<u.maxX,n=(Math.round(e/c)%2+2)%2?1:-1;for(let r of[-1.65,1.65,4.95])t?(_(`z`,e,r,n,-s,u.minZ-90,1.2),_(`z`,e,r,n,u.maxZ+90,s,1.2)):Math.abs(e)<900&&_(`z`,e,r,n,-s,s,.6)}a.forEach((e,t)=>{let n=e>u.minZ&&e<u.maxZ,r=t%2?1:-1;n?(h===-1/0&&_(`x`,e,0,r,-s,u.minX-90,.8),_(`x`,e,0,r,u.maxX+90,s,.8)):Math.abs(e)<700&&_(`x`,e,0,r,Math.max(-s,h+14),s,.4)})}var N=1300,P=e=>{let t=new i(e);return[t.r,t.g,t.b]},F={brick:[7223852,5914419,8079926,9071186,5060142,9663836],stone:[0x9a917f,8748399,0xa89f8c,7828331,9274484],concrete:[7565934,6250075,8815484,6908003,8157813],glass:[1844784,1581610,2305075,1450026,2502712,1976878],dark:[2105894,2763566,1711136]},I=[[1,.1,.06],[1,.55,.14],[1,.88,.68],[.15,.85,1],[1,.16,.62],[.2,1,.4],[.22,.42,1],[.88,.94,1],[1,.1,.06],[1,.88,.68]];function L(e){let t=e.level,n=t.bounds,r=e.rng.fork(`backdrop-city`),i=[],a=[],o={buildings:0},s=t.backdrop||null,c=s?s.gridX:100,l=s?s.gridZ:80,u=s&&s.offZ||0,d=s?t.streets.filter(e=>e.axis===`x`):[],f=s?t.streets.filter(e=>e.axis===`z`):[],p=e=>{if(!s)return e===0?14:10;let t=d.find(t=>t.c===e);return t?t.half+t.sidewalk:s.walkZ},m=e=>{if(!s)return 10;let t=f.find(t=>t.c===e);return t?t.half+t.sidewalk:s.walkX},g=(e,t)=>Math.max(Math.max(n.minX-e,e-n.maxX,0),Math.max(n.minZ-t,t-n.maxZ,0)),_=0,v=!1,y=0;function b(e){let t={yaw:0,style:3,seed:r()*100,fH:3.5,bW:3,lit:.3,gH:0,taper:1,shadowH:40,col:[.1,.1,.1],...e};_&&(t.y+=_,t.gH=0,t.shadowH=0),y&&t.style<2.5&&(t.towerProfile=y),i.push(t)}function x(e){let t={vx:0,vy:0,vz:0,type:0,phase:r(),range:1,size:1,r:1,g:1,b:1,...e};_&&(t.y+=_),a.push(t)}function S(e,t,n,i,a,o){let s=r.range(-.25,.25),c=r.range(-.25,.25),l=r();for(let r=0;r<7;r++)x({x:e,y:t,z:n,vx:s,vy:1,vz:c,type:6,phase:l+r/7,range:i,size:a,r:o[0],g:o[1],b:o[2]})}function C(e,t){let r=e<n.minX?1:e>n.maxX?-1:0,i=t<n.minZ?1:t>n.maxZ?-1:0;return r&&(!i||Math.abs(e)-n.maxX>Math.abs(t)-n.maxZ)?[r,0]:[0,i||1]}function w(e,t,n,r,i,a,o,s,c){b({x:e+n*i,y:a,z:t+r*i,sx:n?.5:o,sy:s,sz:n?o:.5,...c})}function T(e,t){let n=h.clamp(-e/700,-.6,1),r=h.clamp(-t/700,-.6,1),i=Math.max(n,0)*.9+Math.max(r,0)*.75-Math.max(-n,0)*.25-Math.max(-r,0)*.35;if(s?.west!=null&&e-s.west<1100){let t=h.clamp((e-s.west)/1100,0,1),n=i*t-(1-t)*.5,r=s.tall||1;return{base:(40+14*n)*r*(.55+.45*t),tallP:h.clamp(.3+.12*n,.15,.5)*(.3+.7*t),tallMax:(150+60*r+40*Math.max(n,0))*(.6+.4*t)}}if(s){let e=s.tall||1;return{base:(40+14*i)*e,tallP:h.clamp(.3+.12*i,.15,.5),tallMax:150+60*e+40*Math.max(i,0)}}return{base:36+26*i,tallP:h.clamp(.13+.2*i,.04,.42),tallMax:150+110*Math.max(i,0)}}function E(e,r){let i=400;return!s&&r>n.maxZ&&r<430&&Math.abs(e)<260&&(i=Math.min(i,78)),t.terminalJunction&&e<t.grid.AVE.eighth&&e>t.grid.AVE.tenth&&r>t.grid.ST[41]&&r<t.grid.ST[41]+330&&(i=Math.min(i,55)),i}function D(e,t,n,r,i,a,s,c){let l=n-t,u=i-r,d=(t+n)/2,f=(r+i)/2;if(l<4||u<4)return;o.buildings++;let p=e()*97+1,m=c||(a>95?e.pick([`glass`,`glass`,`deco`,`modern`,`glass`]):a>48?e.pick([`glass`,`modern`,`masonry`,`deco`,`modern`,`glass`]):e.pick([`masonry`,`masonry`,`masonry`,`modern`,`glass`])),h,g,_,y,T;m===`masonry`?(h=P(e.pick(e.chance(.65)?F.brick:F.stone)),g=0,_=e.range(3.3,3.8),y=e.range(2.3,3.4),T=e.range(.16,.32)):m===`deco`?(h=P(e.pick(F.stone)),g=0,_=e.range(3.5,4),y=e.range(2.2,3),T=e.range(.14,.28)):m===`modern`?(h=P(e.pick(F.concrete)),g=1,_=e.range(3.4,3.9),y=e.range(3.2,6),T=e.range(.16,.38)):(h=P(e.pick(F.glass)),g=2,_=e.range(3.7,4.2),y=e.range(1.5,3),T=e.range(.1,.32)),e.chance(.07)&&(T*=.25),e.chance(.06)&&(T=Math.min(.8,T*2.2));let E=e.range(22,58),D={col:h,style:g,seed:p,fH:_,bW:y,lit:T,shadowH:E},O=4.6,k=a,A=l,j=u,M=d,N=f,L=e.fork(`d${Math.round(t)},${Math.round(r)}`),R=!0,z=!0,B=0,V=s===2?0:m===`deco`?e.int(2,3):a>60&&e.chance(.55)?e.int(1,2):a>30&&e.chance(.25)?1:0;if(V===0){let t=a>62?e():1;if(t<.2)b({...D,x:d,y:0,z:f,sx:l*.68,sy:a,sz:u,gH:O}),b({...D,x:d,y:0,z:f,sx:l,sy:a*e.range(.84,.96),sz:u*.68,gH:O}),A=l*.68,j=u*.68,z=!1;else if(t<.33){let e=Math.min(l,u)*.7;b({...D,x:d,y:0,z:f,sx:l,sy:Math.min(14,a*.2),sz:u,gH:O}),b({...D,x:d,y:Math.min(14,a*.2),z:f,sx:e,sy:a-Math.min(14,a*.2),sz:e,yaw:Math.PI/4}),A=j=e*.62,R=!1}else if(t<.5){let t=e.range(.52,.66),n=e.chance(.5)?-1:1,r=a*e.range(.45,.72);l>=u?(b({...D,x:d+n*l*(1-t)/2,y:0,z:f,sx:l*t,sy:a,sz:u,gH:O}),b({...D,x:d-n*l*t/2,y:0,z:f,sx:l*(1-t),sy:r,sz:u*.9,gH:O}),M=d+n*l*(1-t)/2,A=l*t):(b({...D,x:d,y:0,z:f+n*u*(1-t)/2,sx:l,sy:a,sz:u*t,gH:O}),b({...D,x:d,y:0,z:f-n*u*t/2,sx:l*.9,sy:r,sz:u*(1-t),gH:O}),N=f+n*u*(1-t)/2,j=u*t)}else if(s===0&&a>30&&l>14&&u>14&&L.chance(.5)){let e=Math.max(8.1,Math.round(a*L.range(.22,.55)/_)*_),t=Math.min(l*.22,L.range(2.2,5.5)),n=Math.min(u*.22,L.range(2.2,5.5));b({...D,x:d,y:0,z:f,sx:l,sy:e,sz:u,gH:O}),M=d+L.range(-.5,.5)*t,N=f+L.range(-.5,.5)*n,A=l-t,j=u-n,B=e,b({...D,x:M,y:e,z:N,sx:A,sy:a-e,sz:j})}else b({...D,x:d,y:0,z:f,sx:l,sy:a,sz:u,gH:O})}else{let t=0,n=l,r=u,i=[];for(let t=0;t<V;t++)i.push(a*(m===`deco`?[.42,.7,.86][t]:[e.range(.14,.4),e.range(.7,.85)][t]));i.push(a);for(let a=0;a<i.length&&(b({...D,x:M,y:t,z:N,sx:n,sy:i[a]-t,sz:r,gH:a===0?O:0}),B=t,t=i[a],A=n,j=r,a!==i.length-1);a++){let t=n*e.range(.1,.24),i=r*e.range(.1,.24);m!==`deco`&&(M+=e.range(-.4,.4)*t,N+=e.range(-.4,.4)*i),n-=t,r-=i}}if(a>70&&m!==`deco`&&e.chance(.22)){let t=e.pick([[1,.92,.78],[.75,.88,1],[1,.66,.3],[1,.2,.12],[.5,1,.9]]);b({x:M,y:a-1.5,z:N,sx:A+.3,sy:.9,sz:j+.3,style:6,col:t.map(e=>e*1.3),bW:100})}if(s===2){a>95&&x({x:M,y:a+1.5,z:N,type:3,size:2.2});return}let H=P(e.pick(F.dark));if(m===`deco`&&a>60){let t=Math.min(A,j)*.62;b({x:M,y:k,z:N,sx:t,sy:t*.5,sz:t,style:4,col:h}),b({x:M,y:k+t*.5,z:N,sx:t*.7,sy:t*1.1,sz:t*.7,taper:.12,style:4,col:h});let n=e.range(14,34);b({x:M,y:k+t*1.6,z:N,sx:.9,sy:n,sz:.9,taper:.2,col:H}),k+=t*1.6+n}else if(m===`glass`&&a>80&&e.chance(.5)){let t=e.range(10,26);if(b({...D,x:M,y:k,z:N,sx:A*.85,sy:t,sz:j*.85,taper:e.range(.35,.7),gH:0,lit:.05}),k+=t,e.chance(.6)){let t=e.range(12,30);b({x:M,y:k,z:N,sx:.7,sy:t,sz:.7,taper:.3,col:H}),k+=t}}else{let t=s===0?e.int(1,3):e.int(0,1);for(let n=0;n<t;n++){let t=Math.min(A,30)*e.range(.18,.5),n=Math.min(j,30)*e.range(.18,.5),r=e.range(2.2,6.5);b({x:M+e.range(-.25,.25)*A*.8,y:k,z:N+e.range(-.25,.25)*j*.8,sx:t,sy:r,sz:n,col:e.chance(.5)?H:h.map(e=>e*.7)})}if(m===`masonry`&&a<60&&e.chance(.4)){let t=M+e.range(-.3,.3)*A*.8,n=N+e.range(-.3,.3)*j*.8;b({x:t,y:k,z:n,sx:2.6,sy:3.2,sz:2.6,col:H}),b({x:t,y:k+3.2,z:n,sx:3.4,sy:3.6,sz:3.4,col:P(3812386),yaw:.78}),b({x:t,y:k+6.8,z:n,sx:3.6,sy:1.3,sz:3.6,col:H,taper:.1,yaw:.78})}if(s===0&&a<70&&e.chance(.1)&&S(M+e.range(-.2,.2)*A,k+1,N+e.range(-.2,.2)*j,e.range(14,24),e.range(3.5,6),[.55,.58,.68]),a>70&&e.chance(.5)){let t=e.range(8,26);b({x:M+e.range(-.2,.2)*A,y:k,z:N,sx:.6,sy:t,sz:.6,taper:.35,col:H}),k+=t}}let[U,W]=C(d,f),G=U?j:A,K=(U?A:j)/2+.3;if(R&&z&&m!==`deco`){if(a>84&&L.chance(.34)){let e=G*L.range(.4,.7),t=Math.min(e/L.int(5,9)/.74,4.8);w(M,N,U,W,K,a-t-2.4,e,t,{style:8,col:L.pick(I),lit:L.range(1.8,2.8),seed:L()*90})}else if(a>70&&L.chance(.2)){let e=L.pick(I);b({x:M,y:a-1.3,z:N,sx:A+.3,sy:.8,sz:j+.3,style:6,col:e.map(e=>e*1.4),bW:100})}if(!v&&a>44&&m!==`masonry`&&L.chance(s===0?.16:.09)){let e=Math.min(G*.84,L.range(12,24)),t=e*L.range(.5,.78),n=Math.max(B+2,a-t-L.range(7,26));n+t<a-3&&w(M,N,U,W,K,n,e,t,{style:7,fH:L.chance(.65)?L.range(6,11):0,lit:L.range(2,3),seed:L()*90})}if(!v&&s===0&&a<56&&L.chance(.2)){let e=Math.min(G*.8,L.range(9,15)),t=e*L.range(.36,.5),n=K-1.6;for(let r of[-.32,.32])b({x:M+U*(n-.5)+(U?0:r*e),y:a,z:N+W*(n-.5)+(U?r*e:0),sx:.3,sy:2.2+t,sz:.3,col:H});w(M,N,U,W,n,a+2.2,e,t,{style:7,fH:L.chance(.3)?L.range(7,12):0,lit:L.range(1.2,2),seed:L()*90})}}if(s===0&&R&&m!==`deco`&&!(m===`glass`&&a>80)){m===`masonry`&&b({x:M,y:a-.5,z:N,sx:A+.7,sy:.5,sz:j+.7,col:h.map(e=>Math.min(e*1.25+.01,1))});let e=M+L.range(-.28,.28)*A,t=N+L.range(-.28,.28)*j;b({x:e,y:a,z:t,sx:3.2,sy:L.range(2.6,3.6),sz:4.4,col:h.map(e=>e*.75)});let n=A>j,r=(n?A:j)*.6,i=Math.min(L.int(2,6),Math.floor(r/2.3)),o=(n?M:N)-r/2,s=(n?N:M)+L.range(-.3,.3)*(n?j:A);for(let e=0;e<i;e++)b({x:n?o+e*2.3:s,y:a,z:n?s:o+e*2.3,sx:1.7,sy:L.range(1.1,1.7),sz:1.7,col:P(4540234)});L.chance(.4)&&b({x:e+.8,y:a,z:t+1.2,sx:.14,sy:L.range(6,14),sz:.14,col:H})}k>88&&(x({x:M,y:k+.8,z:N,type:3,size:2.4}),a>150&&(x({x:M-A*.4,y:a+1,z:N-j*.4,type:3,size:1.8}),x({x:M+A*.4,y:a+1,z:N+j*.4,type:3,size:1.8})))}function O(e,t,n,r){let i=T(t,n),a=i.base*e.range(.5,1.45);return e.chance(i.tallP)&&(a=e.range(80,i.tallMax)),r===0&&(a=Math.max(a,26)),Math.min(a,E(t,n))}function k(e,t,n,i,a){let o=(e+t)/2,s=(n+i)/2,c=g(o,s),l=c<240?0:c<640?1:2,u=r.fork(`b${e},${n}`),d=t-e,f=i-n,p=(e,t,n,r)=>!a.some(i=>e<i.x1&&t>i.x0&&n<i.z1&&r>i.z0);if(l===2){let r=T(o,s);p(e,t,n,i)&&b({x:o,y:0,z:s,sx:d-2,sy:r.base*u.range(.3,.75),sz:f-2,style:+!u.chance(.5),col:P(u.pick(u.chance(.5)?F.brick:F.concrete)),fH:3.6,bW:3.2,lit:u.range(.12,.28),gH:4.6,seed:u()*97});let a=u.chance(r.tallP*2.2)?u.chance(.3)?2:1:0;for(let o=0;o<a;o++){let a=u.range(26,44),o=u.range(24,40),s=u.range(e+a/2,t-a/2),c=u.range(n+o/2,i-o/2);p(s-a/2,s+a/2,c-o/2,c+o/2)&&D(u,s-a/2,s+a/2,c-o/2,c+o/2,u.range(80,r.tallMax),2)}return}let m=l===0?15:24,h=l===0?32:46,_=d>=f,v=_?[e,t]:[n,i],y=_?[n,i]:[e,t],x=y[1]-y[0],S=x>=44?[[y[0],y[0]+x/2],[y[0]+x/2,y[1]]]:[y];for(let[e,t]of S){let n=v[0];for(;n<v[1]-.5;){let r=u.range(m,h);v[1]-(n+r)<m&&(r=v[1]-n);let i=n+r,a=_?n:e,o=_?i:t,s=_?e:n,c=_?t:i,d=O(u,(a+o)/2,(s+c)/2,l),f=d<40&&S.length>1&&u.chance(.5)?u.range(3,9):0,g=+(e===y[0]),b=a,x=o,C=s,w=c;_?g?w-=f:C+=f:g?x-=f:b+=f,p(b,x,C,w)&&!u.chance(l===0?.03:.06)&&D(u,b,x,C,w,d,l),n=i}}}let L=[];function R(e,t,n,r){L.push({x0:e-n/2-3,x1:e+n/2+3,z0:t-r/2-3,z1:t+r/2+3})}function z(e,t,n,r,i){R(e,t,n,n);let a=P(9537914),o={col:a,style:0,seed:i,fH:3.8,bW:2.6,lit:.3,shadowH:30},s=[.3,.55,.74,.88,1].map(e=>e*r),c=0,l=n;s.forEach((n,r)=>{b({...o,x:e,y:c,z:t,sx:l,sy:n-c,sz:l,gH:r?0:4.6}),c=n,l*=.8}),b({x:e,y:r,z:t,sx:l,sy:l*.6,sz:l,style:4,col:a}),b({x:e,y:r+l*.6,z:t,sx:l*.8,sy:l*1.9,sz:l*.8,taper:.08,style:4,col:a}),b({x:e,y:r+l*2.5,z:t,sx:1.2,sy:46,sz:1.2,taper:.15,col:P(2105894)}),x({x:e,y:r+l*2.5+47,z:t,type:3,size:3}),x({x:e,y:r+l*2.5+20,z:t,type:3,size:2,phase:.5})}function B(e,t,n,r,i,a,o,s){R(e,t,n,r);{let[o,c]=C(e,t),l=o?r:n,u=(o?n:r)/2+.3;w(e,t,o,c,u,i-7.6,l*.62,4.4,{style:8,col:I[Math.floor(a)%I.length],lit:2.4,seed:a}),s&&w(e,t,o,c,u,i*.6,l*.82,l*.5,{style:7,fH:9,lit:2.8,seed:a+3})}let c={col:P(1713196),style:2,seed:a,fH:4,bW:1.8,lit:.34,shadowH:30};b({...c,x:e,y:0,z:t,sx:n+14,sy:22,sz:r+10,gH:4.6}),b({...c,x:e,y:22,z:t,sx:n,sy:i-22,sz:r}),b({x:e,y:i,z:t,sx:n*.8,sy:5,sz:r*.6,col:P(1842722)}),b({x:e,y:i+5,z:t,sx:n*.8,sy:2.4,sz:r*.6+.4,style:6,col:[1,.9,.75],bW:100});for(let r=0;r<o;r++){let a=e+(o===1?0:(r-.5)*n*.45);b({x:a,y:i+5,z:t,sx:1,sy:38,sz:1,taper:.2,col:P(2105894)}),x({x:a,y:i+44,z:t,type:3,size:2.6,phase:r*.5})}}function V(e,t,n,r,i){R(e,t,n,n);let a={col:P(1976880),style:2,seed:i,fH:4,bW:2,lit:.3,shadowH:30};b({...a,x:e,y:0,z:t,sx:n,sy:r*.72,sz:n,gH:4.6}),b({...a,x:e,y:r*.72,z:t,sx:n,sy:r*.28,sz:n,taper:.45}),b({x:e,y:r,z:t,sx:n*.4,sy:30,sz:n*.4,taper:.05,style:4,col:P(9080726)}),x({x:e,y:r+31,z:t,type:3,size:3})}function H(e,t,n,r){R(e,t,80,34);for(let i of[-1,1])b({col:P(7039590),style:1,seed:r+i,fH:3.7,bW:3.6,lit:.4,shadowH:30,x:e+i*24,y:0,z:t,sx:28,sy:n+i*9,sz:28,gH:4.6}),b({x:e+i*24,y:n+i*9,z:t,sx:14,sy:6,sz:14,col:P(2105894)}),x({x:e+i*24,y:n+i*9+7,z:t,type:3,size:2.4,phase:i*.25});b({col:P(7039590),style:1,seed:r,fH:3.7,bW:3.6,lit:.5,x:e,y:0,z:t,sx:78,sy:18,sz:34,gH:4.6})}s||(z(-545,-46,42,190,11.3),B(-350,42,44,30,168,23.1,2,!0),V(-760,42,46,250,31.7),H(-650,-205,150,41.9),V(52,-520,40,225,52.3),z(-62,-440,36,150,63.7),B(-350,-360,56,30,205,71.1,1),B(455,-42,40,30,138,83.9,1,!0),z(560,280,34,120,91.3),H(-150,610,105,97.7),V(350,-440,38,180,17.9),B(-850,-440,60,34,230,29.3,2),U(-262,-196,118,2.2),U(238,-212,104,-.9),U(-428,196,126,.6));function U(e,t,n,r){let i=P(9071132),a=P(2105894);b({x:e,y:0,z:t,sx:30,sy:n*.7,sz:26,style:1,col:P(6052696),lit:.04,gH:0,fH:3.8,bW:4}),R(e,t,30,26),b({x:e+12,y:0,z:t+10,sx:1.8,sy:n,sz:1.8,col:i});let o=Math.cos(r),s=Math.sin(r),c=e+12,l=t+10;b({x:c+s*18,y:n,z:l+o*18,sx:1.3,sy:1.5,sz:68,yaw:r,col:i}),b({x:c,y:n+1.5,z:l,sx:1.2,sy:8,sz:1.2,taper:.3,col:i}),b({x:c-s*14,y:n-3,z:l-o*14,sx:2.2,sy:3,sz:4.5,yaw:r,col:a}),b({x:c+s*2.5,y:n-2.6,z:l+o*2.5,sx:1.9,sy:2.4,sz:2.2,yaw:r,col:a}),x({x:c,y:n+10,z:l,type:3,size:2.2}),x({x:c+s*52,y:n+2,z:l+o*52,type:3,size:1.8,phase:.4}),x({x:c+s*52*.5,y:n+.2,z:l+o*52*.5,type:0,size:1.6,r:1,g:.95,b:.85})}let W=[],G=[];if(!s){for(let e=-1300;e<=N;e+=100)W.push(e);for(let e=-Math.floor(N/80)*80;e<=N;e+=80)G.push(e)}else if(s.avenues){let e=s.avenues,t=e[e.length-1];W.push(...e);for(let e=t+c;e<=N+c;e+=c)W.push(e);for(let e of d)G.push(e.c);for(let e=u-Math.floor((N+u)/l)*l;e<=N;e+=l)(e<n.minZ||e>n.maxZ)&&G.push(e);G.sort((e,t)=>e-t)}else{for(let e=-Math.floor(N/c)*c;e<=N;e+=c)W.push(e);for(let e of d)G.push(e.c);for(let e=u-Math.floor((N+u)/l)*l;e<=N;e+=l)(e<n.minZ||e>n.maxZ)&&G.push(e);G.sort((e,t)=>e-t)}for(let e=0;e<W.length-1;e++)for(let r=0;r<G.length-1;r++){let i=W[e]+m(W[e]),a=W[e+1]-m(W[e+1]),o=G[r]+p(G[r]),s=G[r+1]-p(G[r+1]);if(o>=n.minZ&&s<=n.maxZ&&!(a<=n.minX||i>=n.maxX)){if(i<n.minX)a=n.minX;else if(a>n.maxX)i=n.maxX;else continue}if(a-i<6)continue;let c=t.terminalJunction;c&&a<=c.x&&i>=t.grid.AVE.ninth&&o>=t.grid.ST[41]&&o<t.grid.ST[41]+85?s>n.maxZ&&b({x:(i+a)/2,y:0,z:(Math.max(n.maxZ,o)+s)/2,sx:a-i,sy:20,sz:s-Math.max(n.maxZ,o),style:3,col:[.14,.16,.16],seed:21,lit:.13}):k(i,a,o,s,L)}if(s?.farShore!=null){let e=r.fork(`far-shore`),t=s.farShore,n=-1700,i=1700;b({x:t-150,y:0,z:0,sx:90,sy:52,sz:3400,style:3,col:[.035,.042,.03],seed:3,lit:0}),b({x:t-92,y:0,z:0,sx:40,sy:52*.45,sz:3400,style:3,col:[.04,.046,.034],seed:5,lit:0,taper:.4});for(let r=n;r<i;){let n=e.range(40,110),i=e.range(20,70);e.chance(.75)&&D(e,t-e.range(55,75),t-e.range(6,14),r,r+n,e.range(14,48),1),r+=n+i}_=52;for(let r=n;r<i;r+=e.range(30,70)){let n=t-200-e.range(0,20),i=n-e.range(40,90),a=e.range(24,50);D(e,i,n,r,r+a,e.chance(.08)?e.range(70,120):e.range(9,26),2)}_=0;for(let e of[[t-30,-900],[t-30,-300],[t-30,420],[t-30,1100]])x({x:e[0],y:1.2,z:e[1],type:0,size:1.4,r:1,g:.8,b:.55})}{let e=r.fork(`blades`);for(let r of t.streets)for(let t of[-1,1]){let i=r.axis===`x`?t<0?n.minX:n.maxX:t<0?n.minZ:n.maxZ;if((t<0?r.from>i+1:r.to<i-1)||s?.west!=null&&r.axis===`x`&&t<0)continue;let a=r.half+r.sidewalk,o=r.axis===`x`?100:80;for(let n=e.range(34,50);n<560;n+=e.range(14,44)){let c=i+t*n,l=e.chance(.5)?-1:1,u=e.range(4.5,12.5),d=e.range(5.2,9.5),f=e.range(1.2,1.9),p=e.pick(I),m=e.range(1.8,3.2),h=e()*90;if(!s&&Math.abs(c-Math.round(c/o)*o)<15||s&&(r.axis===`x`?W:G).some(e=>Math.abs(c-e)<19))continue;let g=r.c+l*(a-f/2-.25),_=r.axis===`x`?c:g,v=r.axis===`x`?g:c,y=r.axis===`x`?c:r.c+l*(a+4),x=r.axis===`x`?r.c+l*(a+4):c;!s&&Math.abs(_-300)<14||L.some(e=>y>e.x0-8&&y<e.x1+8&&x>e.z0-8&&x<e.z1+8)||b({x:_,y:d,z:v,sx:r.axis===`x`?.3:f,sy:u,sz:r.axis===`x`?f:.3,style:8,col:p,lit:m,seed:h})}}}let K=8.6;if(!s){let e=P(2304042);b({x:300,y:K,z:0,sx:8.4,sy:1.5,sz:1500,col:e}),b({x:295.9,y:10.1,z:0,sx:.25,sy:1.1,sz:1500,col:e}),b({x:304.1,y:10.1,z:0,sx:.25,sy:1.1,sz:1500,col:e});for(let t=-730;t<=730;t+=20){for(let n of[-1,1])b({x:300+n*3.4,y:0,z:t,sx:.7,sy:K,sz:.7,col:e});b({x:300,y:7.699999999999999,z:t,sx:8.2,sy:.9,sz:.8,col:e})}b({x:300,y:10.1,z:0,sx:10.5,sy:.4,sz:46,col:e}),b({x:300,y:13.6,z:0,sx:11.5,sy:.5,sz:46,col:P(2898486)}),b({x:294.6,y:11.1,z:0,sx:.3,sy:1.7,sz:46,style:6,col:[.5,.56,.5],bW:2.2}),b({x:305.4,y:11.1,z:0,sx:.3,sy:1.7,sz:46,style:6,col:[.5,.56,.5],bW:2.2});for(let[e,t,n]of[[1,0,-1.9],[-1,.55,1.9]])for(let r=0;r<6;r++)for(let i=0;i<7;i++)x({x:300+n,y:12,z:-700,vz:e*16,type:4,phase:t+e*-(r*17+i*2.1)/1400,range:1400,size:.5,r:1,g:.93,b:.74})}let q=P(5591629);for(let e of t.streets)for(let r of[-1,1]){let i=e.axis===`x`?r<0?n.minX:n.maxX:r<0?n.minZ:n.maxZ;if((r<0?e.from>i+1:e.to<i-1)||s?.west!=null&&e.axis===`x`&&r<0)continue;let a=i+r*190/2;for(let n of[-1,1]){let r=e.c+n*(e.half+e.sidewalk/2);e.axis===`x`?b({x:a,y:0,z:r,sx:190,sy:t.curbH,sz:e.sidewalk,style:5,col:q}):b({x:r,y:0,z:a,sx:e.sidewalk,sy:t.curbH,sz:190,style:5,col:q})}}s?M(e,r.fork(`lights`),{point:x,xs:W,zs:G,ringDist:g,EXTENT:N,GX:c,GZ:l,OZ:u}):j(e,r.fork(`lights`),{point:x,box:b,steam:S,ringDist:g,lin:P,EXTENT:N,GRID_X:100,GRID_Z:80});for(let e of t.lots)if(e.tower){let n=e.tower,i=r.fork(`tower`+e.id),a=e.diag,s=e.minX,c=e.maxX;if(a){let t=(a.xN+a.xS)/2;a.f===`W`?s=t:c=t,Math.atan2(a.xS-a.xN,e.maxZ-e.minZ)*.5}a&&(a.f===`W`?s=Math.max(a.xN,a.xS):c=Math.min(a.xN,a.xS));let l=e.height-.4,u=n.h-l;if(c-s-2*n.inset<8||e.maxZ-e.minZ-2*n.inset<8||u<10)continue;_=l,v=!0,t.grid&&Math.abs(e.minX)<340&&Math.abs(e.minZ)<340&&(y={bertelsmann:1,astor:2,paramount:3}[e.id]||4);let d=[s+n.inset,c-n.inset,e.minZ+n.inset,e.maxZ-n.inset,u];A(e.id,b,...d)||D(i,...d,0,n.kind||`glass`),_=0,v=!1,y=0,o.buildings++}let J=new Map;if(e.lod?.on){let n=r.fork(`proxies`),i=e=>/curtain|glass/.test(e)?`glass`:/modern|slab|concrete/.test(e)?`concrete`:/stone|lime|deco/.test(e)?`stone`:`brick`;for(let r of t.lots){if(r.custom)continue;let t=r.minX,a=r.maxX,o=r.diag;if(o){let e=(o.xN+o.xS)/2;o.f===`W`?t=e:a=e}let s=e.lod.cellAt((t+a)/2,(r.minZ+r.maxZ)/2),c=n.fork(r.id),l=i(r.style||``),u=P(c.pick(l===`glass`?F.glass:l===`concrete`?F.concrete:l===`stone`?F.stone:F.brick)),d={x:(t+a)/2,y:0,z:(r.minZ+r.maxZ)/2,sx:a-t,sy:r.height,sz:r.maxZ-r.minZ,yaw:0,col:u,style:l===`glass`?2:+(l===`concrete`),seed:c()*97+1,fH:3.5,bW:l===`glass`?2.2:l===`concrete`?3.8:c.range(2.6,3.4),lit:c.range(.18,.32)*(r.litK||1),gH:4.6,taper:1,shadowH:30};J.has(s)||J.set(s,[]),J.get(s).push(d)}}return{boxes:i,points:a,stats:o,EL_X:300,proxies:J}}var R=`
vec3 towerOpening(vec2 uv, vec2 bay, vec2 lo, vec2 hi, vec2 footprint, vec3 V, vec3 N, bool sideX, bool stone) {
  vec2 opening = (hi-lo) * bay;
  vec2 front = (uv-lo) * bay;
  vec2 cameraSide = vec2(sideX ? V.z : V.x, V.y);
  float depth = stone ? .38 : .18;
  vec2 back = front - clamp(cameraSide / max(.23, dot(V,N)), vec2(-2.3), vec2(2.3)) * depth;
  vec2 edge = min(back,opening-back);
  vec2 aa = max(footprint*bay*.72, vec2(.018));
  vec2 inside = smoothstep(-aa,aa,edge);
  float recessed = 1.0-inside.x*inside.y;
  float sill = 1.0-smoothstep(.055-aa.y,.055+aa.y,abs(front.y));
  float jamb = 1.0-smoothstep(.055-aa.x,.055+aa.x,abs(front.x));
  float resolved = 1.0-smoothstep(.26,.88,max(footprint.x,footprint.y));
  return vec3(recessed,sill,jamb)*resolved;
}`,z=`
uniform sampler2D uCityHeights;
uniform sampler2D uTowerSky, uTowerOvercast;
uniform float uTowerRot, uTowerFlip, uTowerSkyGain, uTowerRot2, uTowerFlip2, uTowerOvercastGain, uTowerCloud;
vec2 towerSkyUv(vec3 dir,float rot,float flipV) {
  float v=asin(clamp(dir.y,-1.0,1.0))/3.14159+.5;
  return vec2(fract((atan(dir.z,dir.x)-rot)/6.283185+.5),mix(v,1.0-v,flipV));
}
vec3 cityReflection(vec3 ray,vec3 origin) {
  vec3 sky = texture2D(uTowerSky,towerSkyUv(ray,uTowerRot,uTowerFlip)).rgb;
  if(uTowerCloud>.001) sky=mix(sky,texture2D(uTowerOvercast,towerSkyUv(ray,uTowerRot2,uTowerFlip2)).rgb*uTowerOvercastGain,uTowerCloud);
  sky = min(sky,vec3(4.5))*uTowerSkyGain;
  vec3 reflected=sky;
  // Sample far to near so the nearest visible street wall wins. The height map is baked from
  // this map's footprints at load time. No second camera or per-frame render target.
  for(int i=3;i>=0;i--) {
    float travel=35.0+float(i)*54.0;
    vec3 pos=origin+ray*travel;
    vec2 uv=pos.xz/768.0+.5;
    vec2 block=texture2D(uCityHeights,clamp(uv,0.0,1.0)).rg;
    float inside=step(0.0,min(uv.x,uv.y))*step(max(uv.x,uv.y),1.0);
    float mask=(1.0-smoothstep(-2.2,2.2,pos.y-block.r*320.0))*inside;
    float floors=.82+.18*sin(pos.y*1.53);
    reflected=mix(reflected,sky*(.16+.17*block.g)*floors+vec3(.014,.018,.024),mask);
  }
  return reflected;
}
`,B=`
// Each suite keeps its lights, shades and partitions as the viewer moves. The rear
// wall and ceiling are sampled behind the glass while the blind stays at the frame.
vec3 officeRooms(vec2 cell,vec2 uv,vec2 fw,vec2 lo,vec2 hi,vec2 sight,float seed,float face,float profile,float litP) {
  float floorId=cell.y;
  float stack = floor((cell.x+floor(mod(seed,4.0)))/5.0);
  float tenant = h21(vec2(stack+face*13.0,floor(floorId*.5)+seed));
  float wholeFloor = h21(vec2(floorId,seed+12.7));
  float density = clamp(litP*1.5+.12,.22,.75);
  float occupied = max(step(tenant, density),step(.89,wholeFloor))*step(.12,wholeFloor);
  float bay=h21(cell+vec2(seed,face*21.3));
  vec2 front=clamp((uv-lo)/(hi-lo),0.0,1.0);
  vec2 back=front-clamp(sight,vec2(-1.7),vec2(1.7))*vec2(.25,.32);
  float shade=mix(.02,.80,step(.53,bay)*fract(bay*9.4));
  float openShade=1.0-smoothstep(1.0-shade-.04,1.0-shade+.04,front.y);
  float ceiling=smoothstep(.28,.91,back.y);
  float jamb=smoothstep(.03,.21,min(front.x,1.0-front.x));
  float divider=1.0-.38*(1.0-smoothstep(.02,.085,abs(fract(back.x+tenant*.54)-.5)));
  float interior=mix(.28,.95,ceiling)*divider*(.76+.24*jamb);
  float blindFace=.30+.13*front.y;
  float detail=mix(blindFace,interior,openShade)*(.74+.25*bay);
  float resolve=1.0-smoothstep(.22,1.0,max(fw.x,fw.y));
  float temp=h21(vec2(stack+face,floor(floorId*.5)+seed*2.1));
  vec3 warm=profile==3.0 ? vec3(1.0,.61,.32) : vec3(1.0,.78,.55);
  vec3 lamp=mix(warm,vec3(.75,.86,1.0),smoothstep(.43,.76,temp));
  return lamp*mix(density*.56,occupied*detail,resolve)*2.0;
}`;function V(e){return e?/runoffFogV/.test(a.fog_fragment||``)?{BD_SCENE_FOG:1,BD_FOG_ONEPASS:1}:{BD_SCENE_FOG:1}:{}}var H=`
uniform vec3 uFogCol;      // colour near geometry fades to (the level's own fog colour)
uniform vec4 uFog;         // x: exp2 density near the camera, y: d0 (m) where the slow tail starts, z: tail length (m), w: low-mist strength
uniform vec2 uSkyFade;     // distance range over which haze stops being fog colour and becomes "see the sky behind"
uniform vec3 uSunDir;      // toward the sun
uniform vec3 uSunCol;      // sun colour * intensity / PI
uniform vec3 uAmb;         // flat ambient added to the sky irradiance
uniform samplerCube uEnv;  // scene.environment (PMREM cube with mips) when available
uniform vec3 uEnvP;        // x: 1 if uEnv is valid, y: intensity, z: max lod
uniform float uTime;

float h11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float h21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
}

// Analytic dusk sky, used only when the scene has no environment map.
vec3 bdSkyAnalytic(vec3 d) {
  float up = clamp(d.y, 0.0, 1.0);
  float w = max(dot(normalize(d.xz + vec2(1e-5)), normalize(uSunDir.xz)), 0.0);
  vec3 c = mix(vec3(0.62, 0.50, 0.52), vec3(0.30, 0.29, 0.38), pow(up, 0.45));
  c += vec3(2.6, 1.25, 0.5) * pow(w, 5.0) * exp(-up * 6.0);
  return c * mix(0.35, 1.0, smoothstep(-0.15, 0.02, d.y));
}
vec3 bdEnv(vec3 d, float lod) {
  vec3 c = uEnvP.x > 0.5 ? textureLod(uEnv, d, lod).rgb : bdSkyAnalytic(d);
  return c * uEnvP.y;
}

// Haze amount 0..1 for a point at distance d and height y. Follows the level's own fog up to
// d0 (so the join with the real buildings is seamless), then a slow exponential tail so the
// skyline keeps some contrast out to a kilometre. A low mist layer thickens it near the ground.
float bdHaze(float d, float y) {
  float dn = min(d, uFog.y);
  float f0 = 1.0 - exp(-uFog.x * uFog.x * dn * dn);
  float mist = 1.0 + uFog.w * exp(-max(y, 0.0) / 38.0);
  return 1.0 - (1.0 - f0) * exp(-max(d - uFog.y, 0.0) * mist / uFog.z);
}
// Writes premultiplied colour: the fog-coloured part of the haze is added, the rest lets the
// real sky show through, so far towers melt into whatever sky the renderer draws.
vec4 bdCompose(vec3 lit, vec3 emis, float d, float y, float up) {
  float f = bdHaze(d, y);
  float s = smoothstep(uSkyFade.x, uSkyFade.y, d) * smoothstep(-0.03, 0.04, up);
  float fe = f * 0.55;                                  // lights punch through haze
  vec3 c = lit * (1.0 - f) + emis * (1.0 - fe) + uFogCol * f * (1.0 - s);
  return vec4(c, 1.0 - f * s);
}
`,U=`
vec4 bdTravel(vec2 vel, float phase, float range) {
  float sp = length(vel); vec2 dir = vel / max(sp, 1e-5);
  float s = fract(phase + sp * uTime / range) * range;
  float along = (dir.x + dir.y) > 0.0 ? s : range - s;
  return vec4(abs(dir.x) * along, 0.0, abs(dir.y) * along, min(along, range - along));
}
`,W=`
  #ifdef BD_SCENE_FOG
  #ifdef BD_FOG_ONEPASS
    // the render module's fog leaves its result in runoffFogV (rgb in-scatter colour, a amount)
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
    #include <fog_fragment>
    #ifdef USE_FOG
      vec3 bdIn = runoffFogV.rgb * runoffFogV.a; float bdT = 1.0 - runoffFogV.a;
    #else
      vec3 bdIn = vec3(0.0); float bdT = 1.0;
    #endif
  #else
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
    {
    #include <fog_fragment>
    }
    vec3 bdIn = gl_FragColor.rgb;
    gl_FragColor = vec4(1.0);
    {
    #include <fog_fragment>
    }
    float bdT = clamp(gl_FragColor.r - bdIn.r, 0.0, 1.0);
  #endif
    // only above the horizon: below it the sky dome is not what the haze should turn into
    float bdS = smoothstep(uSkyFade.x, uSkyFade.y, bdDist) * smoothstep(-0.03, 0.04, bdUp);
    vec4 bdOut = vec4(bdLit * bdT + bdEmis * mix(bdT, 1.0, 0.42) + bdIn * (1.0 - bdS), 1.0 - (1.0 - bdT) * bdS);
  #else
    vec4 bdOut = bdCompose(bdLit, bdEmis, bdDist, bdY, bdUp);
  #endif
`,G=`
  float bdA = max(bdOut.a, 1e-3);
  gl_FragColor = vec4(bdOut.rgb / bdA, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * bdOut.a, bdOut.a);
`,K=`
attribute vec4 iCol; attribute vec4 iPar; attribute vec4 iExt; attribute vec4 iMov;
uniform float uTime;
varying vec3 vW; varying vec3 vL; varying vec3 vNl; varying vec3 vN; varying vec3 vSc;
varying vec4 vCol; varying vec4 vPar; varying vec4 vExt;
${U}
#include <fog_pars_vertex>
void main() {
  vec3 p = position;
  p.xz *= mix(1.0, iExt.y, p.y);
  vSc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  vL = p * vSc; vNl = normal;
  vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.0);
  if (iMov.w > 0.5) {
    // a car body on a run (iMov: velocity x, z, phase, run length); it shrinks away where the run ends
    vec4 t = bdTravel(iMov.xy, iMov.z, iMov.w);
    vec3 c = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    w.xyz = c + (w.xyz - c) * smoothstep(1.0, 9.0, t.w) + t.xyz;
  }
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * (normal / vSc));
  vCol = iCol; vPar = iPar; vExt = iExt;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,q=`
${H}
#include <fog_pars_fragment>
uniform float uWinGain;
varying vec3 vW; varying vec3 vL; varying vec3 vNl; varying vec3 vN; varying vec3 vSc;
varying vec4 vCol; varying vec4 vPar; varying vec4 vExt;

#ifdef TOWER_FACADE
${R}
${z}
${B}
#endif

// Homes: mostly warm lamps, the odd cool one, a television, an old green-white tube.
vec3 lightColour(float t) {
  return t < 0.30 ? vec3(1.0, 0.58, 0.27) : t < 0.60 ? vec3(1.0, 0.74, 0.46) : t < 0.78 ? vec3(1.0, 0.87, 0.68)
       : t < 0.90 ? vec3(0.82, 0.91, 1.0) : t < 0.96 ? vec3(0.46, 0.63, 1.0) : vec3(0.72, 1.0, 0.84);
}
// Offices: cool and neutral fluorescent floors, some warm ones.
vec3 officeColour(float t) {
  return t < 0.34 ? vec3(0.84, 0.92, 1.0) : t < 0.64 ? vec3(1.0, 0.93, 0.80) : t < 0.92 ? vec3(1.0, 0.77, 0.50) : vec3(0.74, 1.0, 0.88);
}

void main() {
  vec3 toCam = cameraPosition - vW; float d = length(toCam); vec3 V = toCam / d;
  vec3 N = normalize(vN);
  float style = vCol.a, seed = vPar.x;
  bool isRoof = vNl.y > 0.5;
  bool sideX = abs(vNl.x) > abs(vNl.z);
  float along = sideX ? vL.z : vL.x;
  float faceId = sideX ? (vNl.x > 0.0 ? 1.0 : 2.0) : (vNl.z > 0.0 ? 3.0 : 4.0);
  float h = vL.y, yW = vW.y, H = vSc.y;

  // ---- wall: breakup at two scales, damp streaks from the parapet, darker toward the pavement
  vec3 albedo = vCol.rgb;
  float n1 = vnoise(vec2(along * 0.09 + seed * 7.0, h * 0.06 + faceId * 3.0));
  float n2 = vnoise(vec2(along * 0.8 + seed, h * 0.3));
  albedo *= 0.74 + 0.34 * n1 + 0.12 * n2;
  if (h > H - 26.0) {
    float streak = vnoise(vec2(along * 1.7 + seed * 3.0, h * 0.05));
    albedo *= 1.0 - 0.38 * smoothstep(0.45, 0.9, streak) * smoothstep(H - 26.0, H, h);
  }
  albedo *= 0.82 + 0.18 * smoothstep(0.0, 9.0, h + (H < 9.0 ? 9.0 : 0.0));

  #ifdef TOWER_FACADE
    if (!isRoof && style < 1.5) {
      vec2 panel = vec2(along / (style < .5 ? 1.65 : 3.1), yW / (style < .5 ? .82 : 2.1));
      panel.x += .5 * mod(floor(panel.y),2.0) * step(style,.5);
      vec2 delta = .5-abs(fract(panel)-.5), aa = max(fwidth(panel),.005);
      vec2 seam = smoothstep(vec2(.025)-aa,vec2(.025)+aa,delta);
      float resolved = 1.0-smoothstep(.25,.85,max(aa.x,aa.y));
      float grain = h21(floor(panel)+seed);
      albedo *= mix(1.0,(.80+.39*grain)*(.64+.36*seam.x*seam.y),resolved);
    }
  #endif
  vec3 emis = vec3(0.0);
  float win = 0.0, f0 = 0.06, frameMask = 0.0, revealMask = 0.0;
  vec2 cell = vec2(0.0);
  #ifdef TOWER_FACADE
    vec3 opening = vec3(0.0);
  #endif

  if (!isRoof && style < 2.5) {
    float gH = vExt.x, fH = vPar.y, bW = vPar.z, litP = vPar.w;
    vec2 q = vec2(along / bW + 500.0, (h - gH) / fH);
    vec2 fw = fwidth(q);
    cell = floor(q); vec2 uv = q - cell;
    vec2 lo, hi;
    if (style < 0.5) { lo = vec2(0.25, 0.20); hi = vec2(0.75, 0.80); }
    else if (style < 1.5) { lo = vec2(0.035, 0.32); hi = vec2(0.965, 0.86); }
    else { lo = vec2(0.035, 0.045); hi = vec2(0.965, 0.80); f0 = 0.16; }
    #ifdef TOWER_FACADE
      opening = towerOpening(uv,vec2(bW,fH),lo,hi,fw,V,N,sideX,style<.5);
    #endif
    vec2 e = max(fw * 0.75, vec2(0.004));
    vec2 m2 = smoothstep(lo - e, lo + e, uv) * (1.0 - smoothstep(hi - e, hi + e, uv));
    win = m2.x * m2.y * step(gH, h) * (1.0 - smoothstep(H - 1.3, H - 0.9, h));
    // curtain wall: the spandrel between floors is glass too, slightly darker
    if (style > 1.5) { float sp = m2.x * step(hi.y, uv.y) * step(gH, h); albedo = mix(albedo, albedo * 0.55, sp); }
    else {
      // sill and lintel lines on masonry, floor bands on strip-window blocks
      float band = smoothstep(lo.y - 0.07, lo.y - 0.03, uv.y) * (1.0 - smoothstep(lo.y - 0.03, lo.y, uv.y));
      albedo *= 1.0 + 0.16 * band * step(gH, h);
      // up close: coursed masonry / concrete panels, a string course at each floor, a cornice
      float mpp = fwidth(h) + fwidth(along);                       // metres per pixel on the wall
      float nearW = 1.0 - smoothstep(0.02, 0.09, mpp);
      if (nearW > 0.001) {
        vec2 unit = style < 0.5 ? vec2(0.64, 0.30) : vec2(bW, fH * 0.5);
        vec2 bq = vec2(along / unit.x + step(0.5, fract(h / (unit.y * 2.0))) * 0.5 * step(style, 0.5), h / unit.y);
        vec2 bf = fract(bq);
        float bh = h21(floor(bq) + seed * 3.0);
        float joint = 1.0 - smoothstep(0.0, 0.035, min(bf.x, 1.0 - bf.x) * unit.x) * smoothstep(0.0, 0.03, min(bf.y, 1.0 - bf.y) * unit.y);
        albedo *= mix(1.0, (0.84 + 0.32 * bh) * (1.0 - 0.34 * joint), nearW * step(gH, h));
        float course = 1.0 - smoothstep(0.0, 0.05, uv.y * fH) ;
        albedo *= 1.0 + 0.22 * course * nearW * step(gH, h) * step(style, 0.5);
      }
      float cor = smoothstep(H - 1.25, H - 1.15, h);
      albedo = mix(albedo, albedo * 1.3 + 0.012, cor * step(8.0, H));
      albedo *= 1.0 - 0.4 * smoothstep(H - 1.9, H - 1.25, h) * (1.0 - cor) * step(8.0, H);   // shadow under the cornice
    }

    #ifdef TOWER_FACADE
    if (uWinGain > .001) {
      vec2 sight=vec2(sideX ? V.z : V.x,V.y)/max(.25,dot(V,N));
      emis = officeRooms(cell,uv,fw,lo,hi,sight,seed,faceId,vExt.w,litP)
           * win * (1.0-.70*opening.x) * uWinGain;
    }
    #else
    // ---- which windows are lit
    float hw = h21(cell + vec2(seed * 13.7 + faceId * 57.0, seed * 5.3));
    float hfl = h21(vec2(cell.y, seed * 91.7));
    float hc = h21(cell.yx + vec2(seed * 3.1, faceId * 11.0));
    float tB = h11(seed * 1.7 + 0.3);
    float kB = litP / 0.26;                  // how busy this building is tonight
    float p, br, brAvg; vec3 lc, lcAvg;
    if (style > 0.5) {
      // offices: whole floors lit, floors lit in runs of bays (one tenant working late, the cleaners), dark floors
      float a = 0.30 * kB, b = a + 0.34 * kB;
      float run = vnoise(vec2(cell.x * 0.30 + seed * 7.0 + faceId * 9.0, cell.y * 17.3));
      p = hfl < a ? 0.95 : hfl < b ? 0.9 * smoothstep(0.40, 0.56, run) : 0.035;
      float tf = h21(vec2(cell.y * 1.3 + 0.7, seed * 5.1));
      lcAvg = officeColour(tf > 0.5 ? fract(tf * 7.0) : tB);
      lc = lcAvg; brAvg = 0.75 + 0.9 * fract(tf * 13.0);
      br = brAvg * (0.8 + 0.4 * hc);
      // plant floors: a band of louvres with no windows at all
      float every = 11.0 + floor(h11(seed * 4.1) * 9.0);
      if (H > 50.0 && h > gH && mod(cell.y + floor(seed), every) < 1.0) { win = 0.0; p = 0.0; albedo *= 0.42 + 0.2 * step(0.5, fract(uv.y * 7.0)); }
    } else {
      // homes: scattered windows, and a stair or lift lobby lit on every floor
      p = min(litP * 1.7, 0.7) * (hfl > 0.82 ? 0.35 : 1.0);
      float core = step(h21(vec2(cell.x, seed * 7.7 + faceId * 3.0)), 0.05);
      p = mix(p, 0.93, core);
      lcAvg = lightColour(tB * 0.7);
      lc = mix(lightColour(h21(cell + 3.3) > 0.5 ? hc : tB * 0.7), vec3(0.80, 0.95, 0.88), core);
      brAvg = 1.2; br = mix(0.4 + 2.4 * hc * hc, 0.7, core);
    }
    float lit = step(hw, p);
    br *= 1.0 + 3.5 * step(0.955, h21(cell + 77.7));     // a few bare bulbs and floodlit rooms that clip
    float blind = h21(cell + vec2(9.1, seed));
    vec2 wuv = clamp((uv - lo) / (hi - lo), 0.0, 1.0);      // 0..1 inside the window opening
    float nearK = 1.0 - smoothstep(0.015, 0.09, max(fw.x, fw.y));   // 1 when a bay covers many pixels
    // the room behind the glass: ceiling light at the top, darker toward the floor, curtains, clutter
    float room = 0.32 + 0.95 * smoothstep(0.45, 1.0, wuv.y);
    float cur = step(h21(cell + 21.3), 0.45) * (1.0 - smoothstep(0.10, 0.20, min(wuv.x, 1.0 - wuv.x)));
    room = mix(room, 0.85, cur);
    float furn = step(0.5, h21(floor(vec2(wuv.x * 3.0, wuv.y * 2.5)) + cell * 7.0 + seed)) * (1.0 - smoothstep(0.25, 0.5, wuv.y));
    room *= 1.0 - 0.55 * furn;
    float bl = step(0.55, blind) * step(1.0 - (blind - 0.55) * 1.9, wuv.y);
    room = mix(room, 0.72 * (0.86 + 0.14 * step(0.5, fract(wuv.y * 16.0))), bl);
    float simple = (0.55 + 0.5 * smoothstep(0.15, 0.9, wuv.y)) * (wuv.y > 1.0 - blind * 0.7 ? 1.0 : 0.72);
    float iv = mix(simple, room, nearK);
    // frame, sash bars and the shadow of the reveal: only resolved up close
    float edge = min(min(wuv.x, 1.0 - wuv.x) * (hi.x - lo.x) * bW, min(wuv.y, 1.0 - wuv.y) * (hi.y - lo.y) * fH);   // metres to the opening's edge
    float bars = style < 0.5
      ? min(abs(wuv.y - 0.5) * (hi.y - lo.y) * fH, abs(wuv.x - 0.5) * (hi.x - lo.x) * bW + 100.0 * step(bW * (hi.x - lo.x), 1.5))
      : abs(fract(wuv.x * floor(max(bW * (hi.x - lo.x) / 1.4, 1.0)) + 0.5) - 0.5) * 1.4;
    float frame = (1.0 - smoothstep(0.05, 0.08, min(edge, bars + 0.03))) * nearK * win;
    float reveal = (1.0 - smoothstep(0.0, 0.28, (1.0 - wuv.y) * (hi.y - lo.y) * fH)) * nearK;
    float lodK = smoothstep(0.55, 1.5, max(fw.x, fw.y));
    vec3 eDetail = win * lit * lc * br * iv * (1.0 - frame) * (1.0 - 0.5 * reveal);
    vec3 eAvg = (hi.x - lo.x) * (hi.y - lo.y) * p * lcAvg * brAvg * 0.9 * step(gH, h);
    emis += mix(eDetail, eAvg, lodK) * uWinGain;
    frameMask = frame; revealMask = reveal * win;
    #endif

    // ---- ground floor: shopfronts and a sign band
    if (gH > 0.5 && h < gH) {
      float shopW = clamp(bW * 2.4, 5.0, 9.0);
      float sb = along / shopW + 300.0; float sc = floor(sb), su = sb - sc;
      float hs = h21(vec2(sc, seed * 77.0 + faceId));
      // not every building has shops: some have a lobby or a blank base with the odd lit bay
      float shopLit = step(hs, h11(seed * 2.3 + 0.7) < 0.66 ? 0.82 : 0.22);
      float aa = max(fwidth(sb), 0.002), ah = max(fwidth(h), 0.01);
      // piers between shops, a stall riser, glass to 3.05 m, then the fascia with the sign
      float pane = smoothstep(0.035 - aa, 0.035 + aa, su) * (1.0 - smoothstep(0.965 - aa, 0.965 + aa, su))
                 * smoothstep(0.5 - ah, 0.5 + ah, h) * (1.0 - smoothstep(3.05 - ah, 3.05 + ah, h));
      float nP = floor(shopW / 1.5);
      float mu = abs(fract(su * nP + 0.5) - 0.5) / nP * shopW;                      // metres to the nearest mullion
      float glassM = pane * smoothstep(0.03, 0.03 + aa * shopW + 0.01, mu);
      vec3 scol = lightColour(fract(hs * 7.3));
      // inside: ceiling lights high up, stock on shelves lower down, floor in shadow
      float ig = 0.30 + 0.85 * smoothstep(0.6, 3.0, h);
      float shelf = 0.72 + 0.4 * vnoise(vec2(along * 4.5 + seed * 9.0, floor(h / 0.42) * 3.7)) - 0.3 * step(fract(h / 0.42), 0.12);
      float goods = mix(1.0, shelf, step(h, 2.2) * step(0.35, fract(hs * 11.0)) * (1.0 - smoothstep(0.05, 0.3, aa * shopW)));
      float door = step(abs(su - (0.3 + 0.4 * fract(hs * 5.1))), 0.6 / shopW);          // a recessed door, darker
      emis += glassM * shopLit * scol * (0.7 + 1.9 * fract(hs * 3.7) * fract(hs * 3.7)) * ig * goods * (1.0 - 0.45 * door) * uWinGain;
      win = max(win, glassM);
      float hsg = h21(vec2(sc + 0.5, seed * 31.0 + faceId));
      float gx = (su - 0.14) / 0.72;
      float inSign = step(0.0, gx) * step(gx, 1.0) * step(3.4, h) * step(h, 3.95) * step(hsg, 0.62) * shopLit;
      float nG = 9.0 + floor(hsg * 40.0);
      float glyph = step(0.3, h21(vec2(floor(gx * nG), sc * 3.0 + seed))) * step(0.18, fract(gx * nG)) * step(0.12, fract((h - 3.4) / 0.55 * (1.0 + step(0.5, fract(hsg * 13.0))) ));
      vec3 sgc = 0.6 + 0.4 * cos(6.2832 * (hsg * 9.0 + vec3(0.0, 0.33, 0.67)));
      sgc = mix(sgc, vec3(1.0, 0.92, 0.8), step(0.6, fract(hsg * 17.0)));
      emis += inSign * mix(0.9, glyph * 2.6 + 0.12, 1.0 - smoothstep(0.02, 0.2, aa * shopW)) * sgc * uWinGain;
      albedo *= mix(0.55, 0.3, step(3.2, h));
    }
  }

  // ---- light on the wall
  float sunVis = smoothstep(vExt.z, vExt.z + 22.0, yW);
  float ndl = max(dot(N, normalize(uSunDir)), 0.0);
  float occ = isRoof ? 1.0 : mix(0.42, 1.0, smoothstep(0.0, 80.0, yW));
  vec3 irr = bdEnv(N, uEnvP.z) * occ + uAmb;
  vec3 light = uSunCol * ndl * sunVis + irr;
  light += vec3(1.0, 0.56, 0.26) * 0.42 * exp(-max(yW, 0.0) / 6.5) * (isRoof ? 0.0 : 1.0);   // street-lamp wash
  vec3 col = albedo * light;

  if (isRoof) {
    // wet roofing felt: dark, with a sheen of sky
    float fr = 0.03 + 0.97 * pow(1.0 - max(dot(V, N), 0.0), 5.0);
    col = vec3(0.045, 0.045, 0.05) * (0.7 + 0.5 * n1) * light + bdEnv(reflect(-V, N), 3.0) * fr * 0.55;
    if (H > 6.0 && style < 4.5) {
      // a real roof: lighter coping round the parapet, its shadow inside, patched felt, ponding
      vec2 hs = 0.5 * vSc.xz * vExt.y;
      float edge = min(hs.x - abs(vL.x), hs.y - abs(vL.z));
      float cop = 1.0 - smoothstep(0.3, 0.45, edge);
      float patchy = vnoise(vL.xz * 0.16 + seed * 5.0);
      col *= 0.75 + 0.6 * smoothstep(0.35, 0.7, patchy);
      col *= 1.0 - 0.45 * (1.0 - smoothstep(0.45, 1.6, edge)) * (1.0 - cop);
      col += bdEnv(reflect(-V, N), 1.5) * fr * 0.5 * smoothstep(0.62, 0.7, vnoise(vL.xz * 0.07 + seed * 9.0));
      col = mix(col, vCol.rgb * 0.55 * light, cop * step(style, 2.5) + cop * 0.5 * step(2.5, style));
    }
    if (style > 4.5 && style < 5.5) col = albedo * light * 0.55 + bdEnv(reflect(-V, N), 3.0) * fr * 0.22;   // pavement
  } else if (style < 2.5) {
    // glass: each pane tilts a hair, so the sky breaks into panels
    vec3 jit = vec3(h21(cell + 1.7), h21(cell + 4.1), h21(cell + 8.3)) - 0.5;
    vec3 Ng = normalize(N + jit * (style > 1.5 ? 0.07 : 0.035));
    vec3 R = reflect(-V, Ng);
    float fr = f0 + (1.0 - f0) * pow(1.0 - max(dot(V, Ng), 0.0), 5.0);
    vec3 refl = bdEnv(R, style > 1.5 ? 1.0 : 2.0) * mix(0.22, 1.0, smoothstep(-0.2, 0.06, R.y));
    vec3 glassCol = refl * fr * vec3(0.86, 0.93, 1.0) * (1.0 - 0.6 * revealMask) + vec3(0.010, 0.012, 0.016) * light;
    glassCol = mix(glassCol, (style < 0.5 ? vec3(0.16, 0.15, 0.14) : vec3(0.03, 0.032, 0.036)) * light, frameMask);
    #ifdef TOWER_FACADE
      if (uTowerSkyGain > 0.0) {
        // Shallow pane tilt breaks a continuous reflection at structural bays. Larger
        // blue and green bays belong to 1540 Broadway; the Astor curtain is dark bronze.
        vec3 ray = reflect(-V,normalize(N+jit*.019));
        vec3 tint = vExt.w == 1.0 ? mix(vec3(.47,.77,.86),vec3(.29,.49,.72),step(2.0,mod(floor(cell.x/3.0),4.0))) :
                    vExt.w == 2.0 ? vec3(.48,.45,.40) : vec3(.69,.78,.86);
        vec3 response = cityReflection(ray,vW) * tint * (.38+.55*pow(1.0-max(dot(V,N),0.0),3.0));
        glassCol = response + vec3(.010,.014,.018)*light;
        glassCol = mix(glassCol,vec3(.08)*light,frameMask*.70);
      }
      glassCol = mix(glassCol, albedo * light * .27, opening.x * .90);
      glassCol = mix(glassCol, albedo * light * 1.65, opening.y * .75);
      glassCol = mix(glassCol, albedo * light * 1.28, opening.z * .48);
    #endif
    col = mix(col, glassCol, win);
  } else if (style > 3.5 && style < 4.5) {
    // crown lit from below by floodlights
    emis += albedo * vec3(1.0, 0.78, 0.5) * (0.5 + 1.6 * exp(-h / max(H * 0.45, 2.0))) * (0.75 + 0.5 * n2);
  } else if (style > 5.5 && style < 6.5) {
    emis += vCol.rgb * (vPar.z > 50.0 ? 1.0 : 0.7 + 0.6 * step(0.35, fract(along / max(vPar.z, 0.1) + 0.5))) * uWinGain;
  } else if (style > 6.5 && style < 7.5) {
    // advertising screen or lit poster on its two large faces: invented artwork, no words, no marks.
    // iPar.y: seconds per advert (0 = a printed poster), iPar.w: brightness
    float fwid = sideX ? vSc.z : vSc.x;
    col = vec3(0.010, 0.010, 0.012) * light;
    if (fwid > 1.5) {
      vec2 su = vec2(along / fwid + 0.5, h / H);
      float bez = smoothstep(0.18, 0.26, min(min(su.x, 1.0 - su.x) * fwid, min(su.y, 1.0 - su.y) * H));
      float ad = vPar.y > 0.5 ? floor(uTime / vPar.y + seed * 3.0) : 0.0;
      float ha = h11(ad * 7.31 + seed * 17.0 + 1.0), hb = h11(ad * 3.17 + seed * 5.0 + 2.0);
      vec3 c1 = 0.5 + 0.5 * cos(6.2832 * (ha + vec3(0.0, 0.33, 0.67)));
      vec3 c2 = 0.5 + 0.5 * cos(6.2832 * (ha + 0.38 + 0.25 * hb + vec3(0.0, 0.33, 0.67)));
      vec3 c = mix(c1 * 0.12, c1 * 0.9, smoothstep(0.0, 1.0, su.y + 0.25 * sin(su.x * 3.0 + ha * 6.0)));
      vec2 pc = (su - vec2(0.28 + 0.44 * hb, 0.60)) * vec2(fwid / H, 1.0);
      float shape = hb < 0.34 ? 1.0 - smoothstep(0.23, 0.25, length(pc))
                  : hb < 0.67 ? step(abs(pc.x + pc.y * 0.7), 0.11) + step(abs(pc.x + pc.y * 0.7 - 0.3), 0.04)
                  : step(abs(pc.y + 0.08 * sin(pc.x * 9.0)), 0.13);
      c = mix(c, c2 * 1.25 + 0.12, clamp(shape, 0.0, 1.0));
      // two lines of blocks where the lettering would be
      float rowA = step(0.10, su.y) * step(su.y, 0.19), rowB = step(0.24, su.y) * step(su.y, 0.30);
      float gq = su.x * fwid / (H * 0.075);
      float glyph = step(0.22, h21(vec2(floor(gq), ad + seed + rowB * 5.0))) * step(0.18, fract(gq));
      float txt = (rowA * step(0.08, su.x) * step(su.x, 0.50 + 0.3 * ha) + rowB * step(0.08, su.x) * step(su.x, 0.30 + 0.3 * hb)) * glyph;
      c = mix(c, vec3(1.0, 0.98, 0.94), txt);
      emis += c * bez * vPar.w * uWinGain;
    }
  } else if (style > 7.5) {
    // name board: a row (or a stack, on a blade sign) of lit block letters from no alphabet
    float fwid = sideX ? vSc.z : vSc.x;
    col = vec3(0.012, 0.012, 0.014) * light;
    if (fwid > 0.8) {
      bool vert = H > fwid;
      float cw = vert ? fwid : H * 0.74;
      float major = vert ? (H - h) : along + 0.5 * fwid;
      float i = floor(major / cw), fm = fract(major / cw);
      vec2 g = vert ? vec2(along / fwid + 0.5, 1.0 - fm) : vec2(fm, h / H);
      vec2 gg = (g - vec2(0.15, 0.16)) / vec2(0.70, 0.68);
      float inb = step(0.0, gg.x) * step(gg.x, 1.0) * step(0.0, gg.y) * step(gg.y, 1.0);
      vec2 bc = floor(gg * vec2(3.0, 5.0));
      float bit = max(step(0.45, h21(bc + vec2(i * 7.0 + seed * 3.0, seed))), step(bc.x, 0.5));
      float sp = step(0.13, h21(vec2(i, seed * 9.0)));
      emis += vCol.rgb * inb * bit * sp * vPar.w * uWinGain;
    }
  }

  if (!isRoof && style > 8.5 && style < 9.5) {
    vec2 dial = vec2(along, h - H * .5) / (H * .43);
    float radius = length(dial), aa = max(fwidth(radius), .015);
    float disk = 1.0 - smoothstep(.94-aa, .94+aa, radius);
    float rim = 1.0 - smoothstep(1.02-aa, 1.02+aa, radius);
    float marks = smoothstep(.77, .85, radius) * smoothstep(.75, .95, cos(12.0 * atan(dial.x, dial.y)));
    float hands = max(step(abs(dial.x-.55*dial.y),.045)*step(0.0,dial.y)*step(dial.y,.65),
                      step(abs(dial.x+.8*dial.y),.06)*step(0.0,dial.y)*step(dial.y,.40));
    vec3 face = vec3(.72,.68,.50) * (1.0-max(marks,hands)*.94);
    col = mix(mix(col, vec3(.12)*light, rim),face*light,disk);
    emis += disk * face * min(uWinGain,.9);
  }
  vec3 bdLit = col, bdEmis = emis; float bdDist = d, bdY = yW, bdUp = -V.y;
  ${W}
  ${G}
}`;function J(e,t,n=!1){return new x({name:n?`tower_facade`:`backdrop_facade`,uniforms:e,defines:{...V(t),...n?{TOWER_FACADE:1}:{}},vertexShader:K,fragmentShader:q,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,fog:!!t})}function Y(){let e=new n,t=[],r=[],i=[],a=(e,n,a,o,s)=>{let c=t.length/3;for(let i of[n,a,o,s])t.push(...i),r.push(...e);i.push(c,c+1,c+2,c,c+2,c+3)},o=-.5,s=.5,l=-.5,u=.5;return a([0,0,1],[o,0,u],[s,0,u],[s,1,u],[o,1,u]),a([0,0,-1],[s,0,l],[o,0,l],[o,1,l],[s,1,l]),a([1,0,0],[s,0,u],[s,0,l],[s,1,l],[s,1,u]),a([-1,0,0],[o,0,l],[o,0,u],[o,1,u],[o,1,l]),a([0,1,0],[o,1,u],[s,1,u],[s,1,l],[o,1,l]),e.setAttribute(`position`,new c(t,3)),e.setAttribute(`normal`,new c(r,3)),e.setIndex(i),e}var X=`
${H}
#include <fog_pars_fragment>
uniform sampler2D tPlanar; uniform mat4 uPlanarMatrix; uniform float uPlanarOn;
uniform vec4 uGrid; uniform vec4 uRoad; uniform vec4 uMajor;
uniform vec4 uRiver;   // a level on a river: x the bulkhead (water west of it), y the riverside highway's centre, z its half width, w the far shore (0: no river)
varying vec3 vW;
// The river: dark green-grey water roughened by the wind, mirroring the sky and the city (the renderer's planar
// mirror when it has one). Returns premultiplied, hazed colour like the ground.
vec4 riverColour(vec3 V, float d) {
  vec2 p = vW.xz;
  float t = uTime;
  // wind ripples at three scales, drifting downstream (+z) and with the wind (+x)
  vec2 g = vec2(0.0);
  for (int i = 0; i < 3; i++) {
    float sc = i == 0 ? 0.045 : i == 1 ? 0.21 : 0.9, sp = i == 0 ? 0.35 : i == 1 ? 0.9 : 1.6, a = i == 0 ? 0.55 : i == 1 ? 0.3 : 0.15;
    vec2 q = p * sc + vec2(t * sp * 0.11, t * sp * 0.07);
    float e = 0.15, n0 = vnoise(q), nx = vnoise(q + vec2(e, 0.0)), nz = vnoise(q + vec2(0.0, e));
    g += vec2(nx - n0, nz - n0) / e * a;
  }
  float fade = 1.0 / (1.0 + d * 0.004);                    // far away the ripples average out into a smoother sheen
  vec3 Nn = normalize(vec3(-g.x * 0.09 * fade, 1.0, -g.y * 0.09 * fade));
  float fr = 0.02 + 0.98 * pow(1.0 - max(dot(V, Nn), 0.0), 5.0);
  vec3 refl;
  if (uPlanarOn > 0.5) {
    vec4 pc = uPlanarMatrix * vec4(vW.x, 0.0, vW.z, 1.0);
    vec2 uv = pc.xy / pc.w + Nn.xz * vec2(0.35, 1.2) * 0.5;
    float lod = clamp(1.5 + 2.0 * fade, 0.0, 6.0);
    refl = textureLod(tPlanar, clamp(uv, 0.001, 0.999), lod).rgb * 0.85;
  } else refl = bdEnv(reflect(-V, Nn), 1.5);
  vec3 body = vec3(0.010, 0.014, 0.013) * (bdEnv(vec3(0.0, 1.0, 0.0), uEnvP.z) * 0.6 + uAmb);
  vec3 col = body * (1.0 - fr) + refl * fr;
  vec3 bdLit = col, bdEmis = vec3(0.0); float bdDist = d, bdY = 0.0, bdUp = -V.y;
  ${W}
  return bdOut;
}
float lampPool(vec2 p, vec2 lamp) { vec2 q = p - lamp; return pow(1.0 + dot(q, q) / 60.0, -1.6); }
void main() {
  vec3 toCam = cameraPosition - vW; float d = length(toCam); vec3 V = toCam / d;
  // the street grid: uGrid = spacing in x and z, then the offset of the lines; uRoad = half road width and
  // half corridor (to the building line) of the N-S streets, then of the E-W streets; uMajor.x = 1 when the
  // E-W street through the origin is the wide one (downtown's avenue)
  float x = vW.x - uGrid.z, z = vW.z - uGrid.w;
  bool river = uRiver.w < -1.0;
  if (river && vW.x < uRiver.x && vW.x > uRiver.w) {
    vec4 bdOut = riverColour(V, d);
    ${G}
    return;
  }
  float cx = floor(x / uGrid.x + 0.5) * uGrid.x, cz = floor(z / uGrid.y + 0.5) * uGrid.y;
  float dx = abs(x - cx), dz = abs(z - cz);
  bool major = uMajor.x > 0.5 && abs(cz) < 1.0;
  float hx = uRoad.x, wx = uRoad.y;
  // west of the riverside highway's east pavement: the highway, then the park (no cross streets); the far shore has none
  if (river && vW.x < uRiver.y + uRiver.z + 5.5) { dx = abs(vW.x - uRiver.y); hx = uRiver.z; wx = uRiver.z + 5.0; if (vW.x < uRiver.y) dz = 1e4; }
  if (river && vW.x <= uRiver.w) { dx = 1e4; dz = 1e4; }
  float hz = major ? 9.0 : uRoad.z, wz = major ? 14.0 : uRoad.w;
  float ax = max(fwidth(x), 0.02), az = max(fwidth(z), 0.02);
  float roadX = 1.0 - smoothstep(hx - ax, hx + ax, dx);
  float roadZ = 1.0 - smoothstep(hz - az, hz + az, dz);
  float road = max(roadX, roadZ);
  float walk = max(1.0 - smoothstep(wx - ax, wx + ax, dx), 1.0 - smoothstep(wz - az, wz + az, dz)) * (1.0 - road);

  float n = vnoise(vW.xz * 0.13), n2 = vnoise(vW.xz * 0.8 + 7.0), n3 = vnoise(vW.xz * 0.031 + 3.0);
  vec3 alb = mix(vec3(0.05, 0.048, 0.046), vec3(0.10, 0.097, 0.09), walk);
  alb = mix(alb, vec3(0.018, 0.018, 0.02), road);
  alb *= 0.62 + 0.5 * n + 0.25 * n2;
  // close to the level the surface needs grain, patches and cracks like the real road next to it
  float nearG = 1.0 - smoothstep(0.02, 0.12, max(ax, az));
  vec2 fineTilt = vec2(0.0);
  if (nearG > 0.001) {
    float grain = vnoise(vW.xz * 6.0) * 0.6 + vnoise(vW.xz * 19.0) * 0.4;
    float crack = smoothstep(0.035, 0.0, abs(vnoise(vW.xz * 0.45 + 11.0) - 0.5)) * step(0.45, vnoise(vW.xz * 0.12 + 5.0));
    alb *= mix(1.0, (0.72 + 0.56 * grain) * (1.0 - 0.6 * crack), nearG);
    float patch_ = step(0.72, vnoise(floor(vW.xz / vec2(3.5, 2.2)) * 1.7)) * road;
    alb *= 1.0 - 0.28 * patch_ * nearG;
    fineTilt = (vec2(vnoise(vW.xz * 7.0 + 3.0), vnoise(vW.xz * 7.0 + 17.0)) - 0.5) * 0.09 * nearG;
  }
  // paving joints on the pavement, patches and seams on the road (fade out with distance)
  float near = 1.0 - smoothstep(0.15, 0.6, max(ax, az));
  alb *= 1.0 - 0.25 * walk * near * step(0.94, fract(max(dx, dz) / 1.5));
  // centre lines and kerb
  float cl = (1.0 - smoothstep(0.06, 0.06 + az, abs(dz - 0.2))) * roadZ * (1.0 - roadX) + (1.0 - smoothstep(0.06, 0.06 + ax, abs(dx - 0.2))) * roadX * (1.0 - roadZ);
  alb = mix(alb, vec3(0.42, 0.30, 0.05), clamp(cl, 0.0, 1.0) * 0.7 * (0.5 + 0.5 * n2));
  float lane = (1.0 - smoothstep(0.07, 0.07 + az, abs(dz - 3.3))) * step(0.5, fract(x / 9.0)) * step(8.0, hz) * roadZ * (1.0 - roadX);
  alb = mix(alb, vec3(0.5), lane * 0.6);
  float kerb = (1.0 - smoothstep(0.0, 0.25 + az, abs(dz - hz))) * (1.0 - roadX) + (1.0 - smoothstep(0.0, 0.25 + ax, abs(dx - hx))) * (1.0 - roadZ);
  alb = mix(alb, vec3(0.2, 0.195, 0.185), clamp(kerb, 0.0, 1.0) * 0.6);

  // pools of light under the street lamps (same positions as the lamp points)
  float lxa = floor((x - 27.0) / 30.0 + 0.5) * 30.0 + 27.0, lxb = floor((x - 12.0) / 30.0 + 0.5) * 30.0 + 12.0;
  float lza = floor((z - 1.0) / 30.0 + 0.5) * 30.0 + 1.0, lzb = floor((z - 16.0) / 30.0 + 0.5) * 30.0 + 16.0;
  float pe = lampPool(vec2(x, z), vec2(lxa, cz - hz + 0.4)) * step(9.0, abs(lxa - floor(lxa / uGrid.x + 0.5) * uGrid.x))
           + lampPool(vec2(x, z), vec2(lxb, cz + hz - 0.4)) * step(9.0, abs(lxb - floor(lxb / uGrid.x + 0.5) * uGrid.x));
  float pn = lampPool(vec2(x, z), vec2(cx - 5.6, lza)) * step(12.0, abs(lza - floor(lza / uGrid.y + 0.5) * uGrid.y))
           + lampPool(vec2(x, z), vec2(cx + 5.6, lzb)) * step(12.0, abs(lzb - floor(lzb / uGrid.y + 0.5) * uGrid.y));
  vec3 lampCol = vec3(1.0, 0.64, 0.30);
  vec3 lamp = lampCol * pe * 1.5 + vec3(1.0, 0.76, 0.5) * pn * 1.5;
  // spill from shop windows along the building lines
  float spill = (1.0 - smoothstep(0.0, 7.0, abs(dz - wz))) + (1.0 - smoothstep(0.0, 7.0, abs(dx - wx)));
  lamp += vec3(1.0, 0.74, 0.46) * 0.22 * clamp(spill, 0.0, 1.0) * (0.4 + 0.6 * vnoise(vW.xz * 0.07));

  vec3 light = bdEnv(vec3(0.0, 1.0, 0.0), uEnvP.z) * mix(0.35, 0.8, road) + uAmb + lamp;
  vec3 col = alb * light;

  // wet: water film everywhere, standing water where the noise is high
  float puddle = smoothstep(0.52, 0.7, n3 * 0.6 + n * 0.4);
  vec2 tilt = vec2(n2 - 0.5, vnoise(vW.xz * 0.8 + 31.0) - 0.5) * 0.05
            + fineTilt;
  vec3 Nn = normalize(vec3(tilt.x * (1.0 - puddle), 1.0, tilt.y * (1.0 - puddle)));
  vec3 R = reflect(-V, Nn);
  float fr = 0.025 + 0.975 * pow(1.0 - max(dot(V, Nn), 0.0), 5.0);
  vec3 mirror;
  if (uPlanarOn > 0.5) {
    // the renderer's planar mirror of the scene about y = 0: the far road reflects the towers, the
    // lamps and the head lamps exactly as the level's own road does. Smeared along the line of sight.
    vec4 pc = uPlanarMatrix * vec4(vW.x, 0.0, vW.z, 1.0);
    vec2 uv = pc.xy / pc.w + Nn.xz * vec2(0.25, 1.0) * 0.6;
    float rough = mix(0.30, 0.05, puddle);
    float streak = 0.004 + pow(rough, 1.35) * 0.62;
    float lod = clamp(max(rough * 6.0, log2(max(streak * float(textureSize(tPlanar, 0).y) / 7.0, 1.0)) + 0.3), 0.0, 6.5);
    vec3 acc = vec3(0.0); float ws = 0.0;
    for (int i = 0; i < 5; i++) {
      float t = (float(i) + 0.5) / 5.0 * 2.0 - 1.0; float wgt = exp(-t * t * 2.2);
      acc += textureLod(tPlanar, clamp(uv + vec2(t * streak * 0.035, t * streak), 0.001, 0.999), lod).rgb * wgt; ws += wgt;
    }
    mirror = acc / ws;
  } else {
    float open = mix(0.3, 1.0, road);               // between buildings a mirror mostly shows dark walls
    mirror = bdEnv(R, mix(2.5, 0.5, puddle)) * open;
  }
  vec3 refl = mirror * fr * mix(0.3, 1.0, puddle);
  refl += lamp * 0.05 * mix(0.6, 2.0, puddle);       // lamp glare smeared in the film
  col = col * (1.0 - 0.5 * fr) + refl;

  vec3 bdLit = col, bdEmis = vec3(0.0); float bdDist = d, bdY = 0.0, bdUp = -V.y;
  ${W}
  ${G}
}`;function Z(e){let t=e.backdrop;if(!t)return{uGrid:{value:new y(100,80,0,0)},uRoad:{value:new y(6,10,6,10)},uMajor:{value:new y(1,0,0,0)},uRiver:{value:new y(0,0,0,0)}};let n=t.west!=null&&t.highway?new y(t.west,t.highway.c,t.highway.half,t.farShore??-1e5):new y(0,0,0,0);return{uGrid:{value:new y(t.gridX,t.gridZ,0,t.offZ||0)},uRoad:{value:new y(t.halfX,t.walkX,t.halfZ,t.walkZ)},uMajor:{value:new y(0,0,0,0)},uRiver:{value:n}}}function Q(e,t,r){let i=e.level.bounds,a=N+500,o=e.level.backdrop,s=o?.waterY??-.02,u=[[-a,i.minX,-a,a],[i.maxX,a,-a,a],[i.minX,i.maxX,-a,i.minZ],[i.minX,i.maxX,i.maxZ,a]];o?.west!=null&&u[0].push(s);let f=[],p=[];for(let[e,t,n,r,i=-.02]of u){let a=f.length/3;f.push(e,i,n,e,i,r,t,i,r,t,i,n),p.push(a,a+1,a+2,a,a+2,a+3)}let m=new n;m.setAttribute(`position`,new c(f,3)),m.setIndex(p),m.computeVertexNormals();let h=e.render?.planar?.uniforms;t={...t,tPlanar:h?.tPlanar||{value:null},uPlanarMatrix:h?.uPlanarMatrix||{value:new d},uPlanarOn:h?.uPlanarOn||{value:0},...Z(e.level)};let g=new x({name:`backdrop_ground`,uniforms:t,defines:V(r),vertexShader:`
      varying vec3 vW;
      #include <fog_pars_vertex>
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        vec4 mvPosition = viewMatrix * w;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:X,transparent:!0,premultipliedAlpha:!0,depthWrite:!0,fog:!!r}),_=new l(m,g);return _.name=`backdrop_ground`,_.frustumCulled=!1,_.renderOrder=-11,_}var $=`
${H}
${U}
attribute vec3 aVel; attribute vec4 aInfo; attribute vec3 aCol;
uniform float uViewH; uniform float uLightGain;
uniform vec3 uCarGain;     // head lamp, tail lamp, road-reflection gains
uniform vec4 uBounds;      // the level: min x, max x, min z, max z
varying vec3 vCol; varying float vSoft; varying float vStreak; varying float vPeak; varying vec2 vDz;
void main() {
  vSoft = 0.0; vStreak = 0.0; vPeak = 0.5; vDz = vec2(0.0);
  vec3 p = position; float type = aInfo.x; vec3 col = aCol; float I = 3.4; float size = aInfo.w;
  // types 10 and up: not the lamp itself but the smear of its reflection on the wet road
  bool streak = type > 9.5; if (streak) type -= 10.0;
  if ((type > 0.5 && type < 1.5) || (type > 3.5 && type < 4.5)) {
    vec4 tr = bdTravel(aVel.xz, aInfo.y, aInfo.z);
    p += tr.xyz;
    if (type < 1.5) {
      float facing = dot(normalize(aVel), normalize(cameraPosition - p));
      bool head = facing > 0.0;
      col = head ? vec3(1.0, 0.94, 0.82) : vec3(1.0, 0.045, 0.02);
      I = (head ? uCarGain.x : uCarGain.y) * smoothstep(0.0, 0.2, abs(facing)); size *= head ? 1.35 : 1.0;
      p += normalize(aVel) * (head ? 2.5 : -2.5);   // lamps at the nose when it comes toward you, at the tail when it goes
      I *= smoothstep(1.0, 12.0, tr.w);   // turns in from a side street, turns off into one
    } else I = 1.3;
  } else if (type > 5.5) {
    // steam: rises, spreads, fades
    float k = fract(aInfo.y + uTime * 0.06);
    p += vec3(aVel.x * k * aInfo.z + sin(k * 5.0 + aInfo.y * 40.0) * 0.5, k * aInfo.z, aVel.z * k * aInfo.z);
    size = aInfo.w * (0.45 + 1.5 * k);
    I = 0.16 * sin(k * 3.14159) * (1.0 - 0.5 * k); vSoft = 1.0;
    #ifndef BD_SCENE_FOG
      I *= 0.3;
    #endif
  } else if (type > 4.5) {
    // a lamp that shines one way (the head and tail lamps of standing cars)
    I = aInfo.y * smoothstep(0.02, 0.45, dot(normalize(aVel), normalize(cameraPosition - p)));
  } else if (type > 1.5 && type < 2.5) {
    float ph = fract(aInfo.y + uTime / 46.0);
    col = ph < 0.44 ? vec3(0.08, 1.0, 0.42) : ph < 0.5 ? vec3(1.0, 0.55, 0.04) : vec3(1.0, 0.06, 0.03);
    I = 5.0;
  } else if (type > 2.5 && type < 3.5) {
    float ph = fract(aInfo.y + uTime / 2.8);
    I = 0.3 + 3.0 * smoothstep(0.0, 0.2, ph) * (1.0 - smoothstep(0.4, 0.75, ph));
    col = vec3(1.0, 0.045, 0.02);
  }
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float dist = length(mv.xyz);
  float want = size * 4.0 * uViewH * projectionMatrix[1][1] * 0.5 / dist;
  float ps = clamp(want, 2.4, vSoft > 0.5 ? 220.0 : 64.0);
  I *= max(pow(clamp(want / ps, 0.0, 1.0), 1.6), 0.1);
  #ifdef BD_SCENE_FOG
    I *= mix(exp(-uFog.x * dist * (0.4 + 0.6 * exp(-max(p.y, 0.0) / 60.0))), 1.0, 0.55);
  #else
    I *= 1.0 - 0.6 * bdHaze(dist, p.y);
  #endif
  vCol = col * I * uLightGain;
  gl_PointSize = ps;
  gl_Position = projectionMatrix * mv;
  if (streak) {
    // The mirror image of the lamp lies on the road at G; wet asphalt smears it toward the viewer as
    // far as K. The sprite spans G..K on screen and takes K's depth, so the road never cuts it off
    // while anything standing nearer still hides it.
    float camY = cameraPosition.y;
    vec2 toG = (p.xz - cameraPosition.xz) * (camY / max(camY + p.y, 0.01));
    float dg = length(toG);
    float len = min(4.0 + 0.085 * dg, dg * 0.5);
    vec4 cG = projectionMatrix * viewMatrix * vec4(cameraPosition.x + toG.x, 0.06,cameraPosition.z + toG.y, 1.0);
    vec2 toK = toG * (1.0 - len / max(dg, 0.01));
    vec4 cK = projectionMatrix * viewMatrix * vec4(cameraPosition.x + toK.x, 0.06,cameraPosition.z + toK.y, 1.0);
    // only on the backdrop's own road: the level's road has the renderer's mirror for this
    vec2 gW = cameraPosition.xz + toG, kW = cameraPosition.xz + toK;
    float outG = max(max(uBounds.x - gW.x, gW.x - uBounds.y), max(uBounds.z - gW.y, gW.y - uBounds.w));
    float outK = max(max(uBounds.x - kW.x, kW.x - uBounds.y), max(uBounds.z - kW.y, kW.y - uBounds.w));
    vCol *= smoothstep(0.0, 6.0, outG) * smoothstep(-2.0, 10.0, outK);
    if (camY < 0.4 || cG.w < 0.5 || cK.w < 0.5 || outG < 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vCol = vec3(0.0); }
    else {
      // on screen the smear runs from the road under the lamp (B), through the mirror image (G), to K
      vec4 cB = projectionMatrix * viewMatrix * vec4(p.x, 0.06,p.z, 1.0);
      vec2 nB = cB.xy / max(cB.w, 0.5), nG = cG.xy / cG.w, nK = cK.xy / cK.w;
      float hpx = abs(nB.y - nK.y) * 0.5 * uViewH;
      float sps = clamp(hpx * 1.1, 3.0, 64.0);
      gl_Position = vec4(0.5 * (nB + nK) * cK.w, cK.z, cK.w);
      gl_PointSize = sps;
      vStreak = clamp(max(want * 0.17, 1.1) / sps, 0.02, 0.32);
      vPeak = clamp((nB.y - nG.y) / max(nB.y - nK.y, 1e-5), 0.1, 0.8);
      // depth of the road itself under every pixel of the sprite (a plane is linear in screen space),
      // so a car or kerb standing on the smear hides it
      float zB = cB.z / max(cB.w, 0.5) * 0.5 + 0.5, zK = cK.z / cK.w * 0.5 + 0.5;
      float slope = abs(nB.y - nK.y) > 1e-4 ? (zB - zK) / (nB.y - nK.y) : 0.0;
      vDz = vec2(zK + (0.5 * (nB.y + nK.y) - nK.y) * slope, -2.0 * sps / uViewH * slope);
      vCol *= uCarGain.z * min(hpx / 3.0, 1.0);
    }
  }
}`,ee=`
varying vec3 vCol; varying float vSoft; varying float vStreak; varying float vPeak; varying vec2 vDz;
void main() {
  vec2 q = gl_PointCoord - 0.5; float r2 = dot(q, q) * 4.0;
  float a = (exp(-r2 * 15.0) + 0.10 * exp(-r2 * 3.0)) * (1.0 - smoothstep(0.7, 1.0, r2));
  a = mix(a, exp(-r2 * 3.2) * (1.0 - smoothstep(0.55, 1.0, r2)), vSoft);
  if (vStreak > 0.0) {
    float y = gl_PointCoord.y;
    float t = (y - vPeak) / (y < vPeak ? vPeak : 1.0 - vPeak);
    a = exp(-q.x * q.x / (vStreak * vStreak)) * exp(-t * t * 2.2) * smoothstep(0.0, 0.08, y) * (1.0 - smoothstep(0.85, 1.0, y));
    gl_FragDepth = clamp(vDz.x + (y - 0.5) * vDz.y, 0.0, 1.0);
  } else gl_FragDepth = gl_FragCoord.z;
  gl_FragColor = vec4(vCol * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function te(e,t,i){let a=[];for(let t of e)a.push(t),t.streak&&a.push({...t,type:t.type+10,size:t.size*t.streak});let o=a.length,s=new Float32Array(o*3),c=new Float32Array(o*3),l=new Float32Array(o*4),d=new Float32Array(o*3);a.forEach((e,t)=>{s.set([e.x,e.y,e.z],t*3),c.set([e.vx,e.vy,e.vz],t*3),l.set([e.type,e.phase,e.range,e.size],t*4),d.set([e.r,e.g,e.b],t*3)});let p=new n;p.setAttribute(`position`,new f(s,3)),p.setAttribute(`aVel`,new f(c,3)),p.setAttribute(`aInfo`,new f(l,4)),p.setAttribute(`aCol`,new f(d,3));let m=new x({name:`backdrop_lights`,uniforms:t,defines:V(i),vertexShader:$,fragmentShader:ee,transparent:!0,blending:2,depthWrite:!1,fog:!1}),h=new r(p,m);h.name=`backdrop_lights`,h.frustumCulled=!1,h.renderOrder=-8;let g=new u;return h.onBeforeRender=e=>{let n=e.getRenderTarget();t.uViewH.value=n?n.height:e.getDrawingBufferSize(g).y,m.uniformsNeedUpdate=!0},h}async function ne(n){let r=new e;r.name=`backdrop`;let a=n.params||{},o={uFogCol:{value:new i(7234680)},uFog:{value:new y(.0042,200,760,1.6)},uSkyFade:{value:new u(260,1250)},uSunDir:{value:new g(...n.level.sun.dir).normalize()},uSunCol:{value:new i(n.level.sun.color).multiplyScalar(n.level.sun.intensity/Math.PI)},uAmb:{value:new i(.035,.035,.045)},uEnv:{value:null},uEnvP:{value:new g(0,1,8)},uTime:{value:0},uWinGain:{value:Number(a.bdwin||1)},uLightGain:{value:Number(a.bdlights||1)},uCarGain:{value:new g(9,4.2,Number(a.bdstreak??.4))},uViewH:{value:1080},uBounds:{value:new y(n.level.bounds.minX,n.level.bounds.maxX,n.level.bounds.minZ,n.level.bounds.maxZ)},fogColor:{value:new i(7234680)},fogDensity:{value:.0034},fogNear:{value:1},fogFar:{value:2e3},...n.render?.fogUniforms||{fogSun:{value:new g(...n.level.sun.dir).normalize()},fogWarm:{value:new i(.3,.2,.15)}}},c=a.bdhaze?a.bdhaze===`scene`:n.render?.kind===`full`,f=L(n),p=n.level.bounds,h=e=>Math.max(p.minX-e.x,e.x-p.maxX,0)+Math.max(p.minZ-e.z,e.z-p.maxZ,0);f.boxes.forEach((e,t)=>{e._d=h(e),e._i=t}),f.boxes.sort((e,t)=>e._d-t._d||e._i-t._i);let b=f.boxes.length,C=J(o,c),w=new d,T=new m,E=new g(0,1,0),D=new g,O=new g,k=(e,t=Y(),n=C)=>{let r=e.length,i=new Float32Array(r*4),a=new Float32Array(r*4),o=new Float32Array(r*4),s=new Float32Array(r*4),c=new _(t,n,r);return e.forEach((e,t)=>{e.leanX?T.setFromAxisAngle(new g(0,0,1),-Math.atan(e.leanX)):T.setFromAxisAngle(E,e.yaw),D.set(e.x,e.y,e.z),O.set(e.sx,e.sy,e.sz),c.setMatrixAt(t,w.compose(D,T,O)),i.set([e.col[0],e.col[1],e.col[2],e.style],t*4),a.set([e.seed,e.fH,e.bW,e.lit],t*4),o.set([e.gH,e.taper,e.shadowH,e.towerProfile||0],t*4),e.mov&&s.set(e.mov,t*4)}),t.setAttribute(`iMov`,new v(s,4)),t.setAttribute(`iCol`,new v(i,4)),t.setAttribute(`iPar`,new v(a,4)),t.setAttribute(`iExt`,new v(o,4)),c.instanceMatrix.needsUpdate=!0,c.castShadow=!1,c.receiveShadow=!1,c},A=k(f.boxes.filter(e=>!e.round&&!e.towerProfile)),j=f.boxes.filter(e=>e.towerProfile);if(j.length){let e=n.render?.sky?.uniforms,t={...o,uCityHeights:{value:S(f.boxes,n.level.lots)},uTowerSky:e?.uMap??{value:null},uTowerRot:e?.uRot??{value:0},uTowerFlip:e?.uFlipV??{value:0},uTowerSkyGain:e?.uIntensity??{value:0},uTowerOvercast:e?.uMap2??{value:null},uTowerRot2:e?.uRot2??{value:0},uTowerFlip2:e?.uFlipV2??{value:0},uTowerCloud:e?.uMix??{value:0},uTowerOvercastGain:e?.uK2??{value:1}},i=k(j,Y(),J(t,c,!0));i.name=`times_square_tower_walls`,i.renderOrder=-12,r.add(i)}let M=f.boxes.filter(e=>e.round);if(M.length){let e=new s(.5,16,10).translate(0,.5,0);r.add(k(M,e))}A.name=`backdrop_city`,A.frustumCulled=!1,A.renderOrder=-12;for(let[e,t]of f.proxies||[]){t.sort((e,t)=>e.x-t.x||e.z-t.z);let i=k(t);i.name=`backdrop_proxies@`+n.lod.cells[e].id,i.renderOrder=-12,i.geometry.computeBoundingSphere(),i.computeBoundingSphere(),i.visible=!1,n.lod.track(i,e,`far`),r.add(i)}let N=Q(n,o,c),P=te(f.points,o,c);r.add(N,A,P);let F=new l(new t(1,1),new x({name:`backdrop_glow`,uniforms:{uGlow:{value:Number(a.bdglow??.55)}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform float uGlow; varying vec2 vUv;
        void main() {
          vec2 p = (vUv - vec2(0.5, 0.0)) * vec2(2.0, 1.0);
          float a = exp(-p.x * p.x * 4.0) * exp(-p.y * 3.0) * smoothstep(0.0, 0.03, vUv.y) * (1.0 - smoothstep(0.75, 1.0, vUv.y)) * (1.0 - smoothstep(0.7, 1.0, abs(p.x)));
          gl_FragColor = vec4(mix(vec3(1.0, 0.50, 0.20), vec3(1.0, 0.72, 0.46), p.y * 1.5) * a * uGlow, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,blending:2,depthWrite:!1,fog:!1})),I=n.level.sun.dir,R=n.level.backdrop?.farShore==null?-1180:n.level.backdrop.farShore+260;F.position.set(R,0,I[2]/-I[0]*-R*.35),F.rotation.y=Math.PI/2,F.scale.set(900,330,1),F.position.y=165,F.name=`backdrop_glow`,F.frustumCulled=!1,F.renderOrder=-9,r.add(F),n.scene.add(r);let z=new u,B;function V(){let e=n.scene.fog;e&&!a.bdfog&&(o.uFogCol.value.copy(e.color),e.isFogExp2?o.uFog.value.x=e.density:e.isFog&&(o.uFog.value.x=1/Math.max(e.far,50)));let t=n.scene.environment;if(t!==B){B=t;let e=!!(t&&t.isCubeTexture)&&a.bdenv!==`0`;o.uEnv.value=e?t:null;let n=e&&(t.image?.width||t.image?.[0]?.width)||256;o.uEnvP.value.set(+!!e,1,Math.max(0,Math.log2(n)-.5))}o.uEnvP.value.y=o.uEnvP.value.x>.5?n.scene.environmentIntensity??1:1;let r=n.render?.sun;r&&r.isLight&&o.uSunCol.value.copy(r.color).multiplyScalar(r.intensity/Math.PI),n.render?.sunDir&&o.uSunDir.value.copy(n.render.sunDir),n.renderer&&(n.renderer.getDrawingBufferSize(z),o.uViewH.value=z.y)}{let e=o.uWinGain.value,t=o.uLightGain.value,r=o.uCarGain.value.clone(),i=F.material.uniforms.uGlow.value;n.tod?.on(n=>{let a=n.glow;o.uWinGain.value=e*a.skyline,o.uLightGain.value=t*a.skylineLamps;let s=a.skylineLamps>.001?a.skylineCars/a.skylineLamps:0;o.uCarGain.value.set(r.x*s,r.y*s,r.z),F.material.uniforms.uGlow.value=i*(n.sky.glow??1),F.visible=(n.sky.glow??1)>.001},`backdrop`)}if(a.bdfog){let e=String(a.bdfog).split(`,`).map(Number);o.uFog.value.set(e[0]??.0042,e[1]??200,e[2]??760,e[3]??1.6)}V();let H=(b-M.length)*10+M.length*288+8+2;return{group:r,uniforms:o,counts:{instances:b,buildings:f.stats.buildings,points:f.points.length,triangles:H,drawCalls:4+Number(j.length>0)+Number(M.length>0)},haze:c?`scene`:`own`,update(e){o.uTime.value=n.time?n.time.t:o.uTime.value+e,V()}}}export{ne as create};