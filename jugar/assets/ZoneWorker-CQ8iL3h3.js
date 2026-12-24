(function(){let e=(e,t)=>({min:{x:e.x-t.x/2,y:e.y-t.y/2,z:e.z-t.z/2},max:{x:e.x+t.x/2,y:e.y+t.y/2,z:e.z+t.z/2}});function t(e){let t=/* @__PURE__ */ new Uint8Array(512),n=e>>>0||1,r=()=>(n=n*1664525+1013904223>>>0)/4294967296,i=Array.from({length:256},(e,t)=>t);for(let e=255;e>0;e--){let t=Math.floor(r()*(e+1));[i[e],i[t]]=[i[t],i[e]]}for(let e=0;e<512;e++)t[e]=i[e&255];let a=e=>e*e*e*(e*(e*6-15)+10),o=(e,t,n)=>{switch(e&7){case 0:return t+n;case 1:return-t+n;case 2:return t-n;case 3:return-t-n;case 4:return t;case 5:return-t;case 6:return n;default:return-n}};return(e,n)=>{let r=Math.floor(e)&255,i=Math.floor(n)&255,s=e-Math.floor(e),c=n-Math.floor(n),l=a(s),u=a(c),d=t[t[r]+i],f=t[t[r]+i+1],p=t[t[r+1]+i],m=t[t[r+1]+i+1],h=o(d,s,c)+l*(o(p,s-1,c)-o(d,s,c));return(h+u*(o(f,s,c-1)+l*(o(m,s-1,c-1)-o(f,s,c-1))-h))*.7+.5}}function n(e,t,n,r=4,i=.5){let a=0,o=1,s=0,c=1;for(let l=0;l<r;l++)a+=(e(t*c,n*c)-.5)*o,s+=o,o*=i,c*=2;return a/s+.5}let r=e=>e*e*(3-2*e);function i(e,t,n){return Math.sin(e*3+t)*.5+Math.sin(e*5+t*1.7)*.3+Math.sin(e*n+t*2.3)*.2}function a(e,t,n){let a=t-e.x,o=n-e.z,s=Math.hypot(a,o),c=e.seed??1,l=Math.atan2(o,a),u=r(Math.min(1,Math.max(0,(s/e.radius-.35)/.5))),d=e.radius*(1+.07*i(l,c,7)*u);if(s>=d)return 0;let f=s/d,p=Math.min(.5,(e.crater??0)/e.radius),m=e.height;if(p>0&&f<p){let t=f/p;return m-(e.craterDepth??p*e.radius*.8)*(1-r(t**1.6))}let h=p>0?(f-p)/(1-p):f,g=m*(1-h)**1.32;p>0&&(g+=m*.025*Math.exp(-((h/.1)**2)));let _=e.gullies??0;if(_>0){let e=Math.max(0,Math.cos(l*_+i(l,c+3,11)*1.4))**6;g-=e*m*.07*Math.sin(Math.PI*Math.min(1,h*1.15))}return g}function o(e,t,n){let r=1/0,i=0,a=0,o=[];for(let t=0;t+1<e.points.length;t++){let n=Math.hypot(e.points[t+1].x-e.points[t].x,e.points[t+1].z-e.points[t].z);o.push(n),a+=n}let s=0;for(let c=0;c+1<e.points.length;c++){let l=e.points[c],u=e.points[c+1],d=u.x-l.x,f=u.z-l.z,p=d*d+f*f||1,m=((t-l.x)*d+(n-l.z)*f)/p;m=m<0?0:m>1?1:m;let h=Math.hypot(t-(l.x+d*m),n-(l.z+f*m));h<r&&(r=h,i=(s+o[c]*m)/(a||1)),s+=o[c]}return{d:r,t:i}}function s(e){let t=e.width+4;return{minX:Math.min(...e.points.map(e=>e.x))-t,maxX:Math.max(...e.points.map(e=>e.x))+t,minZ:Math.min(...e.points.map(e=>e.z))-t,maxZ:Math.max(...e.points.map(e=>e.z))+t}}function c(e,t,n,i){let{d:a}=o(e,t,n),s=e.width/2,c=Math.max(2,e.width*.6);return a>=s+c?i:i-(e.depth??1.1)*(a<=s?1:1-r((a-s)/c))}function l(e,t,n){return o(e,t,n).d<e.width/2-.2}function u(e,t){return(Math.imul(Math.round(e*100)|0,73856093)^Math.imul(Math.round(t*100)|0,19349663))&8191}function d(e,t=1){if(e.length<3)return e.map(e=>({x:e.x,z:e.z}));let n=[];for(let r=0;r+1<e.length;r++){let i=e[Math.max(0,r-1)],a=e[r],o=e[r+1],s=e[Math.min(e.length-1,r+2)],c=Math.max(1,Math.ceil(Math.hypot(o.x-a.x,o.z-a.z)/t));for(let e=0;e<c;e++){let t=e/c,r=t*t,l=r*t,u=(e,n,i,a)=>.5*(2*n+(-e+i)*t+(2*e-5*n+4*i-a)*r+(-e+3*n-3*i+a)*l);n.push({x:u(i.x,a.x,o.x,s.x),z:u(i.z,a.z,o.z,s.z)})}}let r=e[e.length-1];return n.push({x:r.x,z:r.z}),n}function f(e,t,n,r,i,a){let o=e-n,s=t-r,c=i+a;if(o>=c||o<=-c||s>=c||s<=-c)return 0;let l=Math.sqrt(o*o+s*s);if(l<=i)return 1;if(l>=c)return 0;let u=(l-i)/a;return 1-u*u*(3-2*u)}let p=e=>e*e*(3-2*e);function m(e,t,n,r){let i=e.to.x-e.from.x,a=e.to.z-e.from.z,o=Math.hypot(i,a)||1,s=i/o,c=a/o,l=t-e.from.x,u=n-e.from.z,d=l*s+u*c,f=Math.abs(-l*c+u*s)-e.width/2,m=d<0?-d:d>o?d-o:0;if(f>=e.blend||m>=e.blend)return r;let h=(f<=0?1:1-p(f/e.blend))*(m<=0?1:1-p(m/e.blend)),g=d<0?0:d>o?1:d/o;return r+(e.from.y+(e.to.y-e.from.y)*g-r)*h}function h(e,t,n){let r=t.length;if(r<3)return;let i=t.slice();for(let e=0;e<r;e++){let n=0,a=0;for(let t=Math.max(0,e-10);t<=Math.min(r-1,e+10);t++)n+=i[t],a++;t[e]=n/a}t[0]=i[0],t[r-1]=i[r-1];let a=t=>Math.hypot(e[t].x-e[t-1].x,e[t].z-e[t-1].z);for(let e=0;e<2;e++){for(let e=1;e<r;e++){let r=a(e)*n;t[e]=Math.min(t[e-1]+r,Math.max(t[e-1]-r,t[e]))}for(let e=r-2;e>=0;e--){let r=a(e+1)*n;t[e]=Math.min(t[e+1]+r,Math.max(t[e+1]-r,t[e]))}}}function g(e,t,n){let r=1/0;for(let i=0;i+1<n.length;i++){let a=n[i],o=n[i+1],s=o.x-a.x,c=o.z-a.z,l=s*s+c*c||1,u=((e-a.x)*s+(t-a.z)*c)/l;u=u<0?0:u>1?1:u;let d=Math.hypot(e-(a.x+s*u),t-(a.z+c*u));d<r&&(r=d)}return r}function _(e){let t=new Float64Array(e.length*3);return e.forEach((e,n)=>t.set([e.x,e.z,e.radius+e.blend],n*3)),t}let v=(e,t)=>(Math.floor(e/24)+4096)*8192+(Math.floor(t/24)+4096);var y=class{noise;detail;warpA;warpB;edge;tmp={x:0,z:0};tmpShift={x:0,z:0};tmpRiver={x:0,z:0};tmpRoadD=/* @__PURE__ */ new Float64Array(256);tmpRoadH=/* @__PURE__ */ new Float64Array(256);roads=[];bridges=[];floors;def;constructor(e){this.def=e,this.regionBox=_(e.regions),this.flatBox=_(e.flats),this.floors=e.floors??[];for(let e of this.floors){let t=this.floorBands.find(t=>e.minX<=t.maxX+40&&e.maxX>=t.minX-40&&e.minZ<=t.maxZ+40&&e.maxZ>=t.minZ-40);t||this.floorBands.push(t={minX:e.minX,maxX:e.maxX,minZ:e.minZ,maxZ:e.maxZ,items:[]}),t.minX=Math.min(t.minX,e.minX),t.maxX=Math.max(t.maxX,e.maxX),t.minZ=Math.min(t.minZ,e.minZ),t.maxZ=Math.max(t.maxZ,e.maxZ),t.items.push(e)}this.noise=t(e.seed),this.detail=t(e.seed+977),this.warpA=t(e.seed+311),this.warpB=t(e.seed+523),this.edge=t(e.seed+1301);for(let t of e.lavaFlows??[])this.flows.push({def:t,box:s(t)});for(let t of e.roads??[]){let e=(t.width??3.6)/2,n=3.2,r=e+n,i=d(t.points),a=i.map(e=>this.base(e.x,e.z,!1));t.grade!==void 0&&h(i,a,t.grade);for(let t=0;t+1<i.length;t+=12){let o=i.slice(t,t+13);this.roads.push({pts:o,hs:a.slice(t,t+13),half:e,blend:n,minX:Math.min(...o.map(e=>e.x))-r,maxX:Math.max(...o.map(e=>e.x))+r,minZ:Math.min(...o.map(e=>e.z))-r,maxZ:Math.max(...o.map(e=>e.z))+r})}}this.indexRoads();for(let t of e.rivers??[]){let n=t.width/2+t.bank*1.6+(e.warp?e.warp.amplitude*.35*2+1:0)+2;this.riverBoxes.set(t,{minX:Math.min(...t.points.map(e=>e.x))-n,maxX:Math.max(...t.points.map(e=>e.x))+n,minZ:Math.min(...t.points.map(e=>e.z))-n,maxZ:Math.max(...t.points.map(e=>e.z))+n})}for(let t of e.bridges??[]){let n=t.to.x-t.from.x,r=t.to.z-t.from.z,i=Math.hypot(n,r)||1,a=n/i,o=r/i,s=t.style===`drawbridge`||t.style===`viaduct`||t.style===`pier`,c=(e,t,n)=>Math.max(this.natural(e,t),this.natural(e+a*2*n,t+o*2*n)),l=t.height??c(t.from.x,t.from.z,-1),u=t.height??c(t.to.x,t.to.z,1),d=(t,n,r)=>{let i=this.natural(t,n);return i>e.waterLevel-.3&&Math.abs(i-r)<4},f=t.style===`pier`?8:4,p=t.width/2+2.5+f;this.bridges.push({def:t,ax:t.from.x,az:t.from.z,dx:a,dz:o,len:i,half:t.width/2,ha:l,hb:u,arch:s?0:.5+i*.025,landA:d(t.from.x,t.from.z,l),landB:d(t.to.x,t.to.z,u),apron:f,box:{minX:Math.min(t.from.x,t.to.x)-p,maxX:Math.max(t.from.x,t.to.x)+p,minZ:Math.min(t.from.z,t.to.z)-p,maxZ:Math.max(t.from.z,t.to.z)+p}})}}warped(e,t,r=this.tmp,i=1){let a=this.def.warp;if(!a||i===0)return r.x=e,r.z=t,r;let o=1/a.wavelength,s=a.amplitude*i*2,c=this.shiftMix(e,t),l=0,u=0;for(let r=0;r<c;r++){let i=this.mixW[r],a=e-this.mixDX[r],s=t-this.mixDZ[r];l+=i*n(this.warpA,a*o,s*o,3,.5),u+=i*n(this.warpB,a*o+37.1,s*o-19.7,3,.5)}return r.x=e+(l-.5)*s,r.z=t+(u-.5)*s,r}shiftMix(e,t){if(this.mixX===e&&this.mixZ===t)return this.mixN;let n=this.def.shifts,r=0,i=0;if(n)for(let a of n){let n=f(e,t,a.x,a.z,a.radius,a.blend);n<=0||(r<this.mixW.length-1&&(this.mixW[r]=n,this.mixDX[r]=a.dx,this.mixDZ[r]=a.dz,r++),i+=n)}if(i<1)this.mixW[r]=1-i,this.mixDX[r]=0,this.mixDZ[r]=0,r++;else for(let e=0;e<r;e++)this.mixW[e]=this.mixW[e]/i;return this.mixX=e,this.mixZ=t,this.mixN=r,r}mixW=/* @__PURE__ */ new Float64Array(9);mixDX=/* @__PURE__ */ new Float64Array(9);mixDZ=/* @__PURE__ */ new Float64Array(9);mixX=NaN;mixZ=NaN;mixN=0;shiftAt(e,t,n=this.tmpShift){n.x=0,n.z=0;let r=this.def.shifts;if(!r)return n;let i=0;for(let a of r){let r=f(e,t,a.x,a.z,a.radius,a.blend);r<=0||(i+=r,n.x+=a.dx*r,n.z+=a.dz*r)}return i>1&&(n.x/=i,n.z/=i),n}land(e,t){if(!this.def.coast)return 1;let n=this.warped(e,t);return this.landAt(n.x,n.z)}landAt(e,t){let n=this.def.coast,r=f(e,t,0,0,n.radius,n.blend);if(r<1&&n.islands)for(let i of n.islands)r=Math.max(r,f(e,t,i.x,i.z,i.radius,i.blend));return r}height(e,t){let n=u(e,t),r=this.heightCache;if(r[n*3]===e&&r[n*3+1]===t)return r[n*3+2];let i=this.natural(e,t),a=this.bridges.length?this.fitBridges(e,t,i):i;return r[n*3]=e,r[n*3+1]=t,r[n*3+2]=a,a}heightCache=(/* @__PURE__ */ new Float64Array(24576)).fill(NaN);natural(e,t){let n=this.base(e,t,!0);if(this.roads.length&&(n=this.flattenRoads(e,t,n)),this.def.rivers)for(let r of this.def.rivers)n=this.carveRiver(r,e,t,n);for(let r of this.flows){let i=r.box;e>=i.minX&&e<=i.maxX&&t>=i.minZ&&t<=i.maxZ&&(n=c(r.def,e,t,n))}return n}flows=[];lavaAt(e,t){for(let n of this.flows){let r=n.box;if(e>=r.minX&&e<=r.maxX&&t>=r.minZ&&t<=r.maxZ&&l(n.def,e,t))return!0}for(let n of this.def.peaks??[])if(!(!n.lava||!n.crater||Math.hypot(e-n.x,t-n.z)>=n.crater)&&this.height(e,t)<this.lavaLevel(n)+.3)return!0;return!1}lavaLevel(e){return this.height(e.x,e.z)+(e.lava??0)}fitBridges(e,t,n){for(let r of this.bridges){let i=r.box;if(e<i.minX||e>i.maxX||t<i.minZ||t>i.maxZ)continue;let a=e-r.ax,o=t-r.az,s=a*r.dx+o*r.dz,c=Math.abs(-a*r.dz+o*r.dx)-r.half-.3;if(c>=2.2)continue;let l=c<=0?1:1-p(c/2.2);if(s>=0&&s<=r.len){let e=s/r.len,t=r.ha+(r.hb-r.ha)*e+Math.sin(Math.PI*e)*r.arch,i=Math.min(s,r.len-s),a=t-.7*p(Math.min(1,i/1.5));n>a?n+=(a-n)*l:i<1.5&&(s<r.len/2?r.landA:r.landB)&&(n+=(a-n)*l*(1-p(i/1.5)))}else{let e=s<0;if(!(e?r.landA:r.landB))continue;let t=e?-s:s-r.len;if(t>=r.apron)continue;let i=(1-p(t/r.apron))*l;n+=((e?r.ha:r.hb)-n)*i}}return n}surface(e,t){let n=this.floorAt(e,t);if(n!==null)return n;let r=this.height(e,t),i=this.deckAt(e,t);return i>r?i:r}floorAt(e,t){for(let n of this.floorBands)if(!(e<n.minX||e>n.maxX||t<n.minZ||t>n.maxZ)){for(let r of n.items)if(e>=r.minX&&e<=r.maxX&&t>=r.minZ&&t<=r.maxZ)return r.y}return null}regionBox;flatBox;floorBands=[];deckAt(e,t){for(let n of this.bridges){let r=e-n.ax,i=t-n.az,a=r*n.dx+i*n.dz;if(a<0||a>n.len)continue;let o=-r*n.dz+i*n.dx;if(Math.abs(o)>n.half)continue;let s=a/n.len;return n.ha+(n.hb-n.ha)*s+Math.sin(Math.PI*s)*n.arch}return-1/0}base(e,t,r){let i=this.def,o=this.warped(e,t),s=o.x,c=o.z,l=0,u=0,d=0,p=0,h=this.regionBox;for(let e=0;e<i.regions.length;e++){let t=h[e*3+2],n=s-h[e*3];if(n>=t||n<=-t)continue;let r=c-h[e*3+1];if(r>=t||r<=-t)continue;let a=i.regions[e],o=f(s,c,a.x,a.z,a.radius,a.blend);o<=0||(l+=o,u+=a.height*o,d+=a.relief*o,p+=(a.wavelength??i.wavelength)*o)}let g=Math.max(0,1-l),_=l+g;u=(u+i.baseHeight*g)/_,d=(d+i.baseRelief*g)/_,p=(p+i.wavelength*g)/_;let v=this.shiftMix(e,t),y=-.5,b=0;for(let i=0;i<v;i++){let a=this.mixW[i],o=e-this.mixDX[i],s=t-this.mixDZ[i];y+=a*n(this.noise,o/p,s/p,4,.5),r&&(b+=a*(this.detail(o/7,s/7)-.5)*.35*Math.min(1,d))}let x=u+y*d*12+b,S=this.flatBox;for(let n=0;n<i.flats.length;n++){let r=S[n*3+2],a=e-S[n*3];if(a>=r||a<=-r)continue;let o=t-S[n*3+1];if(o>=r||o<=-r)continue;let s=i.flats[n],c=f(e,t,s.x,s.z,s.radius,s.blend);c>0&&(x+=(s.height-x)*c)}if(i.ramps)for(let n of i.ramps)x=m(n,e,t,x);if(i.peaks)for(let n of i.peaks)x+=a(n,e,t);if(i.coast){let e=this.landAt(s,c);e<1&&(x=i.coast.seaFloor+(x-i.coast.seaFloor)*e)}return x}roadCells=/* @__PURE__ */ new Map;indexRoads(){this.roads.forEach((e,t)=>{for(let n=Math.floor(e.minZ/24);n<=Math.floor(e.maxZ/24);n++)for(let r=Math.floor(e.minX/24);r<=Math.floor(e.maxX/24);r++){let e=(r+4096)*8192+(n+4096),i=this.roadCells.get(e);i?i.push(t):this.roadCells.set(e,[t])}})}flattenRoads(e,t,n){let r=0,i=1/0,a=0,o=1,s=this.tmpRoadD,c=this.tmpRoadH,l=this.roadCells.get(v(e,t));if(!l)return n;for(let n of l){let l=this.roads[n];if(e<l.minX||e>l.maxX||t<l.minZ||t>l.maxZ)continue;let u=l.half+l.blend;for(let n=0;n+1<l.pts.length;n++){let d=l.pts[n],f=l.pts[n+1],p=f.x-d.x,m=f.z-d.z,h=p*p+m*m||1,g=((e-d.x)*p+(t-d.z)*m)/h;g=g<0?0:g>1?1:g;let _=Math.hypot(e-(d.x+p*g),t-(d.z+m*g));if(_>=u)continue;let v=_-l.half;r<s.length&&(s[r]=v,c[r]=l.hs[n]+(l.hs[n+1]-l.hs[n])*g,r++),v<i-a&&(i=_,a=l.half,o=l.blend)}}if(!r)return n;let u=i-a,d=0,f=0;for(let e=0;e<r;e++){let t=s[e]-u;if(t>3)continue;let n=Math.exp(-t/.6);d+=n,f+=n*c[e]}let m=f/d,h=i<=a?1:1-p((i-a)/o);return n+(m-n)*h}riverBoxes=/* @__PURE__ */ new Map;carveRiver(e,t,n,r){let i=this.riverBoxes.get(e);if(i&&(t<i.minX||t>i.maxX||n<i.minZ||n>i.maxZ))return r;let a=this.warped(t,n,this.tmpRiver,.35),o=g(a.x,a.z,e.points),s=e.width/2,c=0;for(let r of e.fords??[])c=Math.max(c,f(t,n,r.x,r.z,r.radius,r.radius*.6));let l=e.bank*(1+.6*c);if(o>=s+l)return r;let u=this.def.waterLevel,d=u-e.depth,m=d+(u-.55-d)*c,h=o<=s?1:1-p((o-s)/l);return r+(Math.min(r,m)-r)*h}normal(e,t,n={x:0,y:1,z:0}){let r=.5,i=this.height(e-r,t),a=this.height(e+r,t),o=this.height(e,t-r),s=this.height(e,t+r),c=i-a,l=o-s,u=Math.hypot(c,1,l)||1;return n.x=c/u,n.y=1/u,n.z=l/u,n}slope(e,t){let n=this.normal(e,t);return Math.sqrt(1-n.y*n.y)/Math.max(1e-4,n.y)}broadSlope(e,t){let n=1.5,r=this.height(e+n,t)-this.height(e-n,t),i=this.height(e,t+n)-this.height(e,t-n);return Math.hypot(r,i)/(2*n)}isWater(e,t){return this.floorAt(e,t)===null&&this.surface(e,t)<this.def.waterLevel}walkable(e,t){return this.floorAt(e,t)!==null||this.bridges.length&&this.deckAt(e,t)>this.height(e,t)?!0:this.height(e,t)<this.def.waterLevel-1.2||(this.flows.length||this.def.peaks)&&this.lavaAt(e,t)?!1:this.slope(e,t)<=this.def.maxSlope||this.broadSlope(e,t)<=this.def.maxSlope}deepWater(e,t){return this.floorAt(e,t)!==null||this.bridges.length&&this.deckAt(e,t)>this.height(e,t)?!1:this.height(e,t)<this.def.waterLevel-1.2}passable(e,t,n=!1){return this.walkable(e,t)||n&&!this.def.noSwim&&this.deepWater(e,t)}slideToWalkable(e,t=!1){if(this.passable(e.x,e.z,t))return;let n=this.normal(e.x,e.z),r=(!t||!!this.def.noSwim)&&this.height(e.x,e.z)<this.def.waterLevel-1.2,i=r?-n.x:n.x,a=r?-n.z:n.z,o=Math.hypot(i,a);o<1e-4?(i=1,a=0):(i/=o,a/=o);for(let n=1;n<=8;n++){let r=e.x+i*.35*n,o=e.z+a*.35*n;if(this.passable(r,o,t)){e.x=r,e.z=o;return}}}biomeBlendAt(e,t){let n=this.biomeBlend(e,t);return n.w>.5?n.b:n.a}blendOut={a:null,b:null,w:0};biomeBlend(e,t){let r=this.blendOut,i=this.warped(e,t),a=null,o=0;for(let e of this.def.regions){let t=f(i.x,i.z,e.x,e.z,e.radius,e.blend);t>o&&(o=t,a=e.biome)}if(r.a=a,r.b=a,r.w=0,o<=0)return r;let s=null,c=0;for(let e of this.def.regions){if(e.biome===a)continue;let t=f(i.x,i.z,e.x,e.z,e.radius,e.blend);t>c&&(c=t,s=e.biome)}if(o>=1&&(c>=1||c<=0)||(c<=0&&(c=1-o),s===a))return r;let l=c/(o+c),u=Math.min(1,Math.max(0,(n(this.edge,e/22,t/22,3,.55)-.5)*2.6+.5)),d=Math.min(1,Math.max(0,(l-u+.09)/.18));return r.b=s,r.w=d*d*(3-2*d),r}biomeAt(e,t){let n=this.warped(e,t),r=null,i=0;for(let e of this.def.regions){let t=f(n.x,n.z,e.x,e.z,e.radius,e.blend);t>i&&(i=t,r=e.biome)}return r}};function b(t){let n=(t.shape??(t.look===`tree`||t.look===`rock`||t.look===`pillar`?`circle`:`box`))===`circle`?{kind:`circle`,x:t.center.x,z:t.center.z,r:t.radius??Math.min(t.size.x,t.size.z)*.5,id:t.id}:{kind:`box`,box:e(t.center,t.size),id:t.id};return t.floorY!==void 0&&(n.minY=t.floorY-1,n.maxY=t.floorY+t.size.y-Math.min(.5,t.size.y*.25)),n}let x=/* @__PURE__ */ new Set([`volcano`,`moonportal`,`earth`,`colosseum`,`ribcage`,`rug`,`blanket`,`nightwindow`,`gatehouse`,`palisadegate`,`archgate`,`lintel`,`paving`,`archway`,`aqueduct`,`dolmen`,`dungeongate`,`castlegate`,`bunting`,`lanterns`,`stall`,`cart`,`vegpatch`,`laundry`,`hens`]);function S(e,t){let n=e.center.y-e.size.y/2;return n<-10||!t?n:t.surface(e.center.x,e.center.z)+n}let C=/* @__PURE__ */ new Set([`none`,`rail`,`campfire`,`sign`,`fountain`,`cauldron`,`vines`,`water`,`tree`,`bigtree`,`tombstones`,`haystack`,`flowerpots`,`trough`]);function w(e){if(e.kind===`circle`){let t=e.r*Math.SQRT1_2;return{x:t,z:t}}return{x:(e.box.max.x-e.box.min.x)/2,z:(e.box.max.z-e.box.min.z)/2}}function T(e,t){let n=e.look??``;if(e.bridge||x.has(n)||C.has(n)||e.size.y>2.2||e.size.y<.3)return!1;let r=w(t);return Math.min(r.x,r.z)*2>=.8}let E=[{r:2.5,y:.18},{r:2.15,y:.36},{r:1.8,y:.54}];function D(e,t){let n=e.bell?.position;if(!n)return[];let r=t?Math.max(n.y,t.surface(n.x,n.z)):n.y,i=[];for(let e of E)for(let t=1;t<=4;t++){let a=t/5*(Math.PI/2),o=e.r*Math.cos(a),s=e.r*Math.sin(a);i.push({minX:n.x-o,maxX:n.x+o,minZ:n.z-s,maxZ:n.z+s,y:r+e.y,look:`none`})}return i}function O(e,t){let n=D(e,t);for(let r of e.colliders){let e=b(r);if(!T(r,e))continue;let i=r.floorY??S(r,t),a=w(e);n.push({minX:r.center.x-a.x,maxX:r.center.x+a.x,minZ:r.center.z-a.z,maxZ:r.center.z+a.z,y:i+r.size.y,look:`none`})}return n}let ee={bell:2.4,chest:1.9,mechanism:1.8,revive:1.8},te=.25;ee.mechanism+te,ee.chest+te,ee.revive,ee.bell+te;let ne=.6,re=(e,t)=>(e+2048)*4096+(t+2048);var ie=class e{terrain;layered;floorless;fallY;decks;all;cells=/* @__PURE__ */ new Map;voidY;constructor(e,t=[],n=[]){this.terrain=e,this.decks=t,this.all=n.length?[...t,...n]:t,this.layered=t.length>0,this.floorless=this.layered&&!e;let r=1/0;for(let e of t)r=Math.min(r,e.y);this.all.forEach((e,t)=>{for(let n=Math.floor(e.minX/8);n<=Math.floor(e.maxX/8);n++)for(let r=Math.floor(e.minZ/8);r<=Math.floor(e.maxZ/8);r++){let e=re(n,r),i=this.cells.get(e);i?i.push(t):this.cells.set(e,[t])}}),this.fallY=Number.isFinite(r)?r-6:-1/0,this.voidY=Number.isFinite(r)?r-18:0}static top(e,t,n){if(!e.ramp)return e.y;let{axis:r,rise:i}=e.ramp,a=r===`x`?e.minX:e.minZ,o=(r===`x`?e.maxX:e.maxZ)-a||1,s=((r===`x`?t:n)-a)/o;return s=s<0?0:s>1?1:s,e.y+i*((e.ramp.up??1)===1?s:1-s)}base(e,t){return this.terrain?this.terrain.surface(e,t):this.floorless?this.voidY:0}deckAt(t,n,r=1/0){if(!this.cells.size)return-1;let i=this.cells.get(re(Math.floor(t/8),Math.floor(n/8)));if(!i)return-1;let a=-1,o=-1/0,s=r+ne;for(let r of i){let i=this.all[r];if(t<i.minX||t>i.maxX||n<i.minZ||n>i.maxZ)continue;let c=e.top(i,t,n);c<=s&&c>o&&(o=c,a=r)}return a>=0&&this.terrain&&this.terrain.surface(t,n)>o?-1:a}at(t,n,r=1/0,i=!0){let a=this.base(t,n);if(!this.cells.size)return a;let o=this.cells.get(re(Math.floor(t/8),Math.floor(n/8)));if(!o)return a;let s=a,c=r+ne;for(let r of o){if(!i&&r>=this.decks.length)continue;let a=this.all[r];if(t<a.minX||t>a.maxX||n<a.minZ||n>a.maxZ)continue;let o=e.top(a,t,n);o<=c&&o>s&&(s=o)}return s}floorOf(e,t=!0){return this.at(e.x,e.z,e.y+.5,t)}solid(e,t,n=1/0){return!this.floorless||this.at(e,t,n)>this.fallY}sameFloor(e,t,n=2.6){if(!this.layered)return!0;let r=this.deckAt(e.x,e.z,e.y+.5),i=this.deckAt(t.x,t.z,t.y+.5);return r<0&&i<0&&!this.floorless||Math.abs(this.at(e.x,e.z,e.y+.5)-this.at(t.x,t.z,t.y+.5))<=n}ceiling(t,n,r,i=1.9){if(!this.layered)return null;let a=this.cells.get(re(Math.floor(t/8),Math.floor(n/8)));if(!a)return null;let o=null;for(let s of a){if(s>=this.decks.length)continue;let a=this.decks[s];if(t<a.minX||t>a.maxX||n<a.minZ||n>a.maxZ)continue;let c=e.top(a,t,n)-(a.thick??.6);c>=r+i&&(o===null||c<o)&&(o=c)}return o}};function ae(e,t){return new ie(t,e.decks,O(e,t))}
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let oe=1e3,se=1001,ce=1002,le=1003,ue=1006,de=1008,fe=1009,pe=1023,me=2300,he=2301,ge=2302,_e=2303,ve=2400,ye=2401,be=2402,xe=`srgb`,Se=`srgb-linear`,Ce=`linear`,we=7680,Te=35044,Ee=2e3;function De(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Oe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ke(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}let Ae={};function je(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Me(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Ne(...e){e=Me(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Pe(...e){e=Me(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Fe(...e){let t=e.join(` `);t in Ae||(Ae[t]=!0,Ne(...e))}var Ie=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};let Le=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Re=1234567,ze=Math.PI/180,Be=180/Math.PI;function Ve(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Le[e&255]+Le[e>>8&255]+Le[e>>16&255]+Le[e>>24&255]+`-`+Le[t&255]+Le[t>>8&255]+`-`+Le[t>>16&15|64]+Le[t>>24&255]+`-`+Le[n&63|128]+Le[n>>8&255]+`-`+Le[n>>16&255]+Le[n>>24&255]+Le[r&255]+Le[r>>8&255]+Le[r>>16&255]+Le[r>>24&255]).toLowerCase()}function He(e,t,n){return Math.max(t,Math.min(n,e))}function Ue(e,t){return(e%t+t)%t}function We(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Ge(e,t,n){return e===t?0:(n-e)/(t-e)}function Ke(e,t,n){return(1-n)*e+n*t}function qe(e,t,n,r){return Ke(e,t,1-Math.exp(-n*r))}function Je(e,t=1){return t-Math.abs(Ue(e,t*2)-t)}function Ye(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Xe(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ze(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Qe(e,t){return e+Math.random()*(t-e)}function $e(e){return e*(.5-Math.random())}function et(e){e!==void 0&&(Re=e);let t=Re+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tt(e){return e*ze}function nt(e){return e*Be}function rt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function it(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function at(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ot(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:Ne(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function st(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function ct(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}let lt={DEG2RAD:ze,RAD2DEG:Be,generateUUID:Ve,clamp:He,euclideanModulo:Ue,mapLinear:We,inverseLerp:Ge,lerp:Ke,damp:qe,pingpong:Je,smoothstep:Ye,smootherstep:Xe,randInt:Ze,randFloat:Qe,randFloatSpread:$e,seededRandom:et,degToRad:tt,radToDeg:nt,isPowerOfTwo:rt,ceilPowerOfTwo:it,floorPowerOfTwo:at,setQuaternionFromProperEuler:ot,normalize:ct,denormalize:st};var k=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Ne(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ft.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ft.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dt.copy(this).projectOnVector(e),this.sub(dt)}reflect(e){return this.sub(dt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let dt=/*@__PURE__*/ new A,ft=/*@__PURE__*/ new ut;var pt=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Fe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mt.makeScale(e,t)),this}rotate(e){return Fe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mt.makeRotation(-e)),this}translate(e,t){return Fe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};let mt=/*@__PURE__*/ new pt,ht=/*@__PURE__*/ new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gt=/*@__PURE__*/ new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _t(){let e={enabled:!0,workingColorSpace:Se,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yt(e.r),e.g=yt(e.g),e.b=yt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bt(e.r),e.g=bt(e.g),e.b=bt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ce:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Fe(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Fe(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Se]:{primaries:t,whitePoint:r,transfer:Ce,toXYZ:ht,fromXYZ:gt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:t,whitePoint:r,transfer:`srgb`,toXYZ:ht,fromXYZ:gt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}}),e}let vt=/*@__PURE__*/ _t();function yt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let xt;var St=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xt===void 0&&(xt=ke(`canvas`)),xt.width=e.width,xt.height=e.height;let t=xt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ke(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yt(t[e]/255)*255):t[e]=yt(t[e]);return{data:t,width:e.width,height:e.height}}return Ne(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let Ct=0;var wt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ct++}),this.uuid=Ve(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tt(r[t].image)):e.push(Tt(r[t]))}else e=Tt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?St.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ne(`Texture: Unable to serialize Texture.`),{})}let Et=0,Dt=/*@__PURE__*/ new A;var Ot=class e extends Ie{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=se,i=se,a=ue,o=de,s=pe,c=fe,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Et++}),this.uuid=Ve(),this.name=``,this.source=new wt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new k(0,0),this.repeat=new k(1,1),this.center=new k(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Dt).x}get height(){return this.source.getSize(Dt).y}get depth(){return this.source.getSize(Dt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Ne(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oe:e.x-=Math.floor(e.x);break;case se:e.x=e.x<0?0:1;break;case ce:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case oe:e.y-=Math.floor(e.y);break;case se:e.y=e.y<0?0:1;break;case ce:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null,Ot.DEFAULT_MAPPING=300,Ot.DEFAULT_ANISOTROPY=1;var kt=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},At=class extends Ot{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=le,this.minFilter=le,this.wrapR=se,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=/* @__PURE__ */ new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},jt=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Mt.setFromMatrixColumn(e,0).length(),i=1/Mt.setFromMatrixColumn(e,1).length(),a=1/Mt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pt,e,Ft)}lookAt(e,t,n){let r=this.elements;return Rt.subVectors(e,t),Rt.lengthSq()===0&&(Rt.z=1),Rt.normalize(),It.crossVectors(n,Rt),It.lengthSq()===0&&(Math.abs(n.z)===1?Rt.x+=1e-4:Rt.z+=1e-4,Rt.normalize(),It.crossVectors(n,Rt)),It.normalize(),Lt.crossVectors(Rt,It),r[0]=It.x,r[4]=Lt.x,r[8]=Rt.x,r[1]=It.y,r[5]=Lt.y,r[9]=Rt.y,r[2]=It.z,r[6]=Lt.z,r[10]=Rt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],te=r[6],ne=r[10],re=r[14],ie=r[3],ae=r[7],oe=r[11],se=r[15];return i[0]=a*x+o*T+s*ee+c*ie,i[4]=a*S+o*E+s*te+c*ae,i[8]=a*C+o*D+s*ne+c*oe,i[12]=a*w+o*O+s*re+c*se,i[1]=l*x+u*T+d*ee+f*ie,i[5]=l*S+u*E+d*te+f*ae,i[9]=l*C+u*D+d*ne+f*oe,i[13]=l*w+u*O+d*re+f*se,i[2]=p*x+m*T+h*ee+g*ie,i[6]=p*S+m*E+h*te+g*ae,i[10]=p*C+m*D+h*ne+g*oe,i[14]=p*w+m*O+h*re+g*se,i[3]=_*x+v*T+y*ee+b*ie,i[7]=_*S+v*E+y*te+b*ae,i[11]=_*C+v*D+y*ne+b*oe,i[15]=_*w+v*O+y*re+b*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let te=1/ee;return e[0]=(o*O-s*D+c*E)*te,e[1]=(r*D-n*O-i*E)*te,e[2]=(m*S-h*x+g*b)*te,e[3]=(d*x-u*S-f*b)*te,e[4]=(s*T-a*O-c*w)*te,e[5]=(t*O-r*T+i*w)*te,e[6]=(h*y-p*S-g*v)*te,e[7]=(l*S-d*y+f*v)*te,e[8]=(a*D-o*T+c*C)*te,e[9]=(n*T-t*D-i*C)*te,e[10]=(p*x-m*y+g*_)*te,e[11]=(u*y-l*x-f*_)*te,e[12]=(o*w-a*E-s*C)*te,e[13]=(t*E-n*w+r*C)*te,e[14]=(m*v-p*b-h*_)*te,e[15]=(l*b-u*v+d*_)*te,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Mt.set(r[0],r[1],r[2]).length(),o=Mt.set(r[4],r[5],r[6]).length(),s=Mt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Nt.copy(this);let c=1/a,l=1/o,u=1/s;return Nt.elements[0]*=c,Nt.elements[1]*=c,Nt.elements[2]*=c,Nt.elements[4]*=l,Nt.elements[5]*=l,Nt.elements[6]*=l,Nt.elements[8]*=u,Nt.elements[9]*=u,Nt.elements[10]*=u,t.setFromRotationMatrix(Nt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ee,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ee,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};let Mt=/*@__PURE__*/ new A,Nt=/*@__PURE__*/ new jt,Pt=/*@__PURE__*/ new A(0,0,0),Ft=/*@__PURE__*/ new A(1,1,1),It=/*@__PURE__*/ new A,Lt=/*@__PURE__*/ new A,Rt=/*@__PURE__*/ new A,zt=/*@__PURE__*/ new jt,Bt=/*@__PURE__*/ new ut;var Vt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-He(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(He(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Ne(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bt.setFromEuler(this),this.setFromQuaternion(Bt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vt.DEFAULT_ORDER=`XYZ`;var Ht=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let Ut=0,Wt=/*@__PURE__*/ new A,Gt=/*@__PURE__*/ new ut,Kt=/*@__PURE__*/ new jt,qt=/*@__PURE__*/ new A,Jt=/*@__PURE__*/ new A,Yt=/*@__PURE__*/ new A,Xt=/*@__PURE__*/ new ut,Zt=/*@__PURE__*/ new A(1,0,0),Qt=/*@__PURE__*/ new A(0,1,0),$t=/*@__PURE__*/ new A(0,0,1),en={type:`added`},tn={type:`removed`},nn={type:`childadded`,child:null},rn={type:`childremoved`,child:null};var an=class e extends Ie{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=Ve(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new A,n=new Vt,r=new ut,i=new A(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new jt},normalMatrix:{value:new pt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ht,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gt.setFromAxisAngle(e,t),this.quaternion.multiply(Gt),this}rotateOnWorldAxis(e,t){return Gt.setFromAxisAngle(e,t),this.quaternion.premultiply(Gt),this}rotateX(e){return this.rotateOnAxis(Zt,e)}rotateY(e){return this.rotateOnAxis(Qt,e)}rotateZ(e){return this.rotateOnAxis($t,e)}translateOnAxis(e,t){return Wt.copy(e).applyQuaternion(this.quaternion),this.position.add(Wt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zt,e)}translateY(e){return this.translateOnAxis(Qt,e)}translateZ(e){return this.translateOnAxis($t,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qt.copy(e):qt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Jt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kt.lookAt(Jt,qt,this.up):Kt.lookAt(qt,Jt,this.up),this.quaternion.setFromRotationMatrix(Kt),r&&(Kt.extractRotation(r.matrixWorld),Gt.setFromRotationMatrix(Kt),this.quaternion.premultiply(Gt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Pe(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(en),nn.child=e,this.dispatchEvent(nn),nn.child=null):Pe(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tn),rn.child=e,this.dispatchEvent(rn),rn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(en),nn.child=e,this.dispatchEvent(nn),nn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jt,e,Yt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jt,Xt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};an.DEFAULT_UP=/*@__PURE__*/ new A(0,1,0),an.DEFAULT_MATRIX_AUTO_UPDATE=!0,an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var j=class extends an{constructor(){super(),this.isGroup=!0,this.type=`Group`}};let on={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sn={h:0,s:0,l:0},cn={h:0,s:0,l:0};function ln(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var M=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vt.workingColorSpace){if(e=Ue(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ln(i,r,e+1/3),this.g=ln(i,r,e),this.b=ln(i,r,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=xe){function n(t){t!==void 0&&parseFloat(t)<1&&Ne(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Ne(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Ne(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xe){let n=on[e.toLowerCase()];return n===void 0?Ne(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yt(e.r),this.g=yt(e.g),this.b=yt(e.b),this}copyLinearToSRGB(e){return this.r=bt(e.r),this.g=bt(e.g),this.b=bt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xe){return vt.workingToColorSpace(un.copy(this),e),Math.round(He(un.r*255,0,255))*65536+Math.round(He(un.g*255,0,255))*256+Math.round(He(un.b*255,0,255))}getHexString(e=xe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(un.copy(this),t);let n=un.r,r=un.g,i=un.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=xe){vt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,r=un.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(sn),this.setHSL(sn.h+e,sn.s+t,sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sn),e.getHSL(cn);let n=Ke(sn.h,cn.h,t),r=Ke(sn.s,cn.s,t),i=Ke(sn.l,cn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};let un=/*@__PURE__*/ new M;M.NAMES=on;let dn=/*@__PURE__*/ new A,fn=/*@__PURE__*/ new A,pn=/*@__PURE__*/ new A,mn=/*@__PURE__*/ new A,hn=/*@__PURE__*/ new A,gn=/*@__PURE__*/ new A,_n=/*@__PURE__*/ new A,vn=/*@__PURE__*/ new A,yn=/*@__PURE__*/ new A,bn=/*@__PURE__*/ new A,xn=/*@__PURE__*/ new kt,Sn=/*@__PURE__*/ new kt,Cn=/*@__PURE__*/ new kt;var wn=class e{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),dn.subVectors(e,t),r.cross(dn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){dn.subVectors(r,t),fn.subVectors(n,t),pn.subVectors(e,t);let a=dn.dot(dn),o=dn.dot(fn),s=dn.dot(pn),c=fn.dot(fn),l=fn.dot(pn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mn)!==null&&mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,mn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,mn.x),s.addScaledVector(a,mn.y),s.addScaledVector(o,mn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xn.setScalar(0),Sn.setScalar(0),Cn.setScalar(0),xn.fromBufferAttribute(e,t),Sn.fromBufferAttribute(e,n),Cn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xn,i.x),a.addScaledVector(Sn,i.y),a.addScaledVector(Cn,i.z),a}static isFrontFacing(e,t,n,r){return dn.subVectors(n,t),fn.subVectors(e,t),dn.cross(fn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),dn.cross(fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;hn.subVectors(r,n),gn.subVectors(i,n),vn.subVectors(e,n);let s=hn.dot(vn),c=gn.dot(vn);if(s<=0&&c<=0)return t.copy(n);yn.subVectors(e,r);let l=hn.dot(yn),u=gn.dot(yn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(hn,a);bn.subVectors(e,i);let f=hn.dot(bn),p=gn.dot(bn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _n.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_n,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(hn,a).addScaledVector(gn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Dn):Dn.fromBufferAttribute(r,t),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),On.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),On.copy(e.boundingBox)),On.applyMatrix4(e.matrixWorld),this.union(On)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fn),In.subVectors(this.max,Fn),kn.subVectors(e.a,Fn),An.subVectors(e.b,Fn),jn.subVectors(e.c,Fn),Mn.subVectors(An,kn),Nn.subVectors(jn,An),Pn.subVectors(kn,jn);let t=[0,-Mn.z,Mn.y,0,-Nn.z,Nn.y,0,-Pn.z,Pn.y,Mn.z,0,-Mn.x,Nn.z,0,-Nn.x,Pn.z,0,-Pn.x,-Mn.y,Mn.x,0,-Nn.y,Nn.x,0,-Pn.y,Pn.x,0];return!zn(t,kn,An,jn,In)||(t=[1,0,0,0,1,0,0,0,1],!zn(t,kn,An,jn,In))?!1:(Ln.crossVectors(Mn,Nn),t=[Ln.x,Ln.y,Ln.z],zn(t,kn,An,jn,In))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};let En=[/*@__PURE__*/ new A,/*@__PURE__*/ new A,/*@__PURE__*/ new A,/*@__PURE__*/ new A,/*@__PURE__*/ new A,/*@__PURE__*/ new A,/*@__PURE__*/ new A,/*@__PURE__*/ new A],Dn=/*@__PURE__*/ new A,On=/*@__PURE__*/ new Tn,kn=/*@__PURE__*/ new A,An=/*@__PURE__*/ new A,jn=/*@__PURE__*/ new A,Mn=/*@__PURE__*/ new A,Nn=/*@__PURE__*/ new A,Pn=/*@__PURE__*/ new A,Fn=/*@__PURE__*/ new A,In=/*@__PURE__*/ new A,Ln=/*@__PURE__*/ new A,Rn=/*@__PURE__*/ new A;function zn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Rn.fromArray(e,a);let o=i.x*Math.abs(Rn.x)+i.y*Math.abs(Rn.y)+i.z*Math.abs(Rn.z),s=t.dot(Rn),c=n.dot(Rn),l=r.dot(Rn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}let Bn=/*@__PURE__*/ new A,Vn=/*@__PURE__*/ new k,Hn=0;var Un=class extends Ie{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Te,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix3(e),this.setXY(t,Vn.x,Vn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix3(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=st(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=st(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=st(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=st(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=st(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},Wn=class extends Un{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Gn=class extends Un{constructor(e,t,n){super(new Uint32Array(e),t,n)}},N=class extends Un{constructor(e,t,n){super(new Float32Array(e),t,n)}};let Kn=/*@__PURE__*/ new Tn,qn=/*@__PURE__*/ new A,Jn=/*@__PURE__*/ new A;var Yn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Kn.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qn.subVectors(e,this.center);let t=qn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(qn,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qn.copy(e.center).add(Jn)),this.expandByPoint(qn.copy(e.center).sub(Jn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let Xn=0,Zn=/*@__PURE__*/ new jt,Qn=/*@__PURE__*/ new an,$n=/*@__PURE__*/ new A,er=/*@__PURE__*/ new Tn,tr=/*@__PURE__*/ new Tn,nr=/*@__PURE__*/ new A;var P=class e extends Ie{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xn++}),this.uuid=Ve(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(De(e)?Gn:Wn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new pt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Qn.lookAt(e),Qn.updateMatrix(),this.applyMatrix4(Qn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($n).negate(),this.translate($n.x,$n.y,$n.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new N(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Ne(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Pe(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];er.setFromBufferAttribute(n),this.morphTargetsRelative?(nr.addVectors(this.boundingBox.min,er.min),this.boundingBox.expandByPoint(nr),nr.addVectors(this.boundingBox.max,er.max),this.boundingBox.expandByPoint(nr)):(this.boundingBox.expandByPoint(er.min),this.boundingBox.expandByPoint(er.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Pe(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new A,1/0);else if(e){let n=this.boundingSphere.center;if(er.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tr.setFromBufferAttribute(n),this.morphTargetsRelative?(nr.addVectors(er.min,tr.min),er.expandByPoint(nr),nr.addVectors(er.max,tr.max),er.expandByPoint(nr)):(er.expandByPoint(tr.min),er.expandByPoint(tr.max))}er.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)nr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(nr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)nr.fromBufferAttribute(a,t),o&&($n.fromBufferAttribute(e,t),nr.add($n)),r=Math.max(r,n.distanceToSquared(nr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Pe(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Un(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new A,s[e]=new A;let c=new A,l=new A,u=new A,d=new k,f=new k,p=new k,m=new A,h=new A;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new A,y=new A,b=new A,x=new A;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Un(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new A,i=new A,a=new A,o=new A,s=new A,c=new A,l=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nr.fromBufferAttribute(e,t),nr.normalize(),e.setXYZ(t,nr.x,nr.y,nr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Un(a,r,i)}if(this.index===null)return Ne(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},rr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Te,this.updateRanges=[],this.version=0,this.uuid=Ve()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ve()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ve()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}};let ir=/*@__PURE__*/ new A;var ar=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix4(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyNormalMatrix(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.transformDirection(e),this.setXYZ(t,ir.x,ir.y,ir.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=st(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=st(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=st(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=st(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=st(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){je(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){je(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};let or=/*@__PURE__*/ new A,sr=/*@__PURE__*/ new A,cr=/*@__PURE__*/ new pt;var lr=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=or.subVectors(n,t).cross(sr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(or),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cr.getNormalMatrix(e),r=this.coplanarPoint(or).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};let ur=0;var dr=class extends Ie{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ur++}),this.uuid=Ve(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new M(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=we,this.stencilZFail=we,this.stencilZPass=we,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Ne(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new M().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new lr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new k().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new k().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},fr=class extends dr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new M(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};let pr,mr=/*@__PURE__*/ new A,hr=/*@__PURE__*/ new A,gr=/*@__PURE__*/ new A,_r=/*@__PURE__*/ new k,vr=/*@__PURE__*/ new k,yr=/*@__PURE__*/ new jt,br=/*@__PURE__*/ new A,xr=/*@__PURE__*/ new A,Sr=/*@__PURE__*/ new A,Cr=/*@__PURE__*/ new k,wr=/*@__PURE__*/ new k,Tr=/*@__PURE__*/ new k;var Er=class extends an{constructor(e=new fr){if(super(),this.isSprite=!0,this.type=`Sprite`,pr===void 0){pr=new P;let e=new rr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute(`position`,new ar(e,3,0,!1)),pr.setAttribute(`uv`,new ar(e,2,3,!1))}this.geometry=pr,this.material=e,this.center=new k(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Pe(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),hr.setFromMatrixScale(this.matrixWorld),yr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-gr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Dr(br.set(-.5,-.5,0),gr,a,hr,r,i),Dr(xr.set(.5,-.5,0),gr,a,hr,r,i),Dr(Sr.set(.5,.5,0),gr,a,hr,r,i),Cr.set(0,0),wr.set(1,0),Tr.set(1,1);let o=e.ray.intersectTriangle(br,xr,Sr,!1,mr);if(o===null&&(Dr(xr.set(-.5,.5,0),gr,a,hr,r,i),wr.set(0,1),o=e.ray.intersectTriangle(br,Sr,xr,!1,mr),o===null))return;let s=e.ray.origin.distanceTo(mr);s<e.near||s>e.far||t.push({distance:s,point:mr.clone(),uv:wn.getInterpolation(mr,br,xr,Sr,Cr,wr,Tr,new k),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Dr(e,t,n,r,i,a){_r.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?vr.copy(_r):(vr.x=a*_r.x-i*_r.y,vr.y=i*_r.x+a*_r.y),e.copy(t),e.x+=vr.x,e.y+=vr.y,e.applyMatrix4(yr)}let Or=/*@__PURE__*/ new A,kr=/*@__PURE__*/ new A,Ar=/*@__PURE__*/ new A,jr=/*@__PURE__*/ new A;var Mr=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Or.copy(this.origin).addScaledVector(this.direction,t),Or.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){kr.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),jr.copy(this.origin).sub(kr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ar),o=jr.dot(this.direction),s=-jr.dot(Ar),c=jr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(kr).addScaledVector(Ar,d),f}intersectSphere(e,t){if(e.radius<0)return null;Or.subVectors(e.center,this.origin);let n=Or.dot(this.direction),r=Or.dot(Or)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Or)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,te,ne,re,ie;if(y>=b&&y>=x?(w=s,D=u,te=p,ie=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,ne=_,re=v):(S=l,C=c,T=f,E=d,O=h,ee=m,ne=v,re=_)):b>=x?(w=c,D=d,te=m,ie=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,ne=v,re=g):(S=s,C=l,T=u,E=f,O=p,ee=h,ne=g,re=v)):(w=l,D=f,te=h,ie=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,ne=g,re=_):(S=c,C=s,T=d,E=u,O=m,ee=p,ne=_,re=g)),w===0)return null;let ae=S/w,oe=C/w,se=1/w,ce=T-ae*D,le=E-oe*D,ue=O-ae*te,de=ee-oe*te,fe=ne-ae*ie,pe=re-oe*ie,me=fe*de-pe*ue,he=ce*pe-le*fe,ge=ue*le-de*ce;if(r){if(me<0||he<0||ge<0)return null}else if((me<0||he<0||ge<0)&&(me>0||he>0||ge>0))return null;let _e=me+he+ge;if(_e===0)return null;let ve=se*(me*D+he*te+ge*ie);return(_e>0?ve<0:ve>0)?null:this.at(ve/_e,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nr=class extends dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new M(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};let Pr=/*@__PURE__*/ new jt,Fr=/*@__PURE__*/ new Mr,Ir=/*@__PURE__*/ new Yn,Lr=/*@__PURE__*/ new A,Rr=/*@__PURE__*/ new A,zr=/*@__PURE__*/ new A,Br=/*@__PURE__*/ new A,Vr=/*@__PURE__*/ new A,Hr=/*@__PURE__*/ new A,Ur=/*@__PURE__*/ new A,Wr=/*@__PURE__*/ new A;var F=class extends an{constructor(e=new P,t=new Nr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Hr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Vr.fromBufferAttribute(s,e),a?Hr.addScaledVector(Vr,r):Hr.addScaledVector(Vr.sub(t),r))}t.add(Hr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(i),Fr.copy(e.ray).recast(e.near),!(Ir.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(Ir,Lr)===null||Fr.origin.distanceToSquared(Lr)>(e.far-e.near)**2))&&(Pr.copy(i).invert(),Fr.copy(e.ray).applyMatrix4(Pr),(n.boundingBox===null||Fr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Kr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Kr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Kr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Kr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Gr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Wr.copy(s),Wr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Wr);return l<n.near||l>n.far?null:{distance:l,point:Wr.clone(),object:e}}function Kr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Rr),e.getVertexPosition(c,zr),e.getVertexPosition(l,Br);let u=Gr(e,t,n,r,Rr,zr,Br,Ur);if(u){let e=new A;wn.getBarycoord(Ur,Rr,zr,Br,e),i&&(u.uv=wn.getInterpolatedAttribute(i,s,c,l,e,new k)),a&&(u.uv1=wn.getInterpolatedAttribute(a,s,c,l,e,new k)),o&&(u.normal=wn.getInterpolatedAttribute(o,s,c,l,e,new A),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new A,materialIndex:0};wn.getNormal(Rr,zr,Br,t.normal),u.face=t,u.barycoord=e}return u}var qr=class extends Ot{constructor(e=null,t=1,n=1,r,i,a,o,s,c=le,l=le,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jr=class extends Ot{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},I=class e extends P{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new N(c,3)),this.setAttribute(`normal`,new N(l,3)),this.setAttribute(`uv`,new N(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new A;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Yr=class e extends P{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new A,g=new A;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new N(o,3)),this.setAttribute(`normal`,new N(s,3)),this.setAttribute(`uv`,new N(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Xr=class e extends P{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new A,l=new k;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new N(a,3)),this.setAttribute(`normal`,new N(o,3)),this.setAttribute(`uv`,new N(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},L=class e extends P{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new N(u,3)),this.setAttribute(`normal`,new N(d,3)),this.setAttribute(`uv`,new N(f,2));function _(){let a=new A,_=new A,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new k,m=new A,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},R=class e extends L{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zr=class e extends P{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new N(i,3)),this.setAttribute(`normal`,new N(i.slice(),3)),this.setAttribute(`uv`,new N(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new A,r=new A,i=new A;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new A;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new A;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new A,t=new A,n=new A,r=new A,o=new k,s=new k,c=new k;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Qr=class e extends Zr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},$r=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ne(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new k:new A);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,r=[],i=[],a=[],o=new A,s=new jt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new A)}i[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(He(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(He(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ei=class extends $r{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new k){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ti=class extends ei{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ni(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}let ri=/*@__PURE__*/ new A,ii=/*@__PURE__*/ new A,ai=/*@__PURE__*/ new ni,oi=/*@__PURE__*/ new ni,si=/*@__PURE__*/ new ni;var ci=class extends $r{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new A){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ii.subVectors(r[0],r[1]).add(r[0]),c=ii);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ri.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ri),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ai.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),oi.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),si.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ai.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),oi.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),si.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ai.calc(s),oi.calc(s),si.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new A().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function li(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ui(e,t){let n=1-e;return n*n*t}function di(e,t){return 2*(1-e)*e*t}function fi(e,t){return e*e*t}function pi(e,t,n,r){return ui(e,t)+di(e,n)+fi(e,r)}function mi(e,t){let n=1-e;return n*n*n*t}function hi(e,t){let n=1-e;return 3*n*n*e*t}function gi(e,t){return 3*(1-e)*e*e*t}function _i(e,t){return e*e*e*t}function vi(e,t,n,r,i){return mi(e,t)+hi(e,n)+gi(e,r)+_i(e,i)}var yi=class extends $r{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(vi(e,r.x,i.x,a.x,o.x),vi(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bi=class extends $r{constructor(e=new A,t=new A,n=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new A){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(vi(e,r.x,i.x,a.x,o.x),vi(e,r.y,i.y,a.y,o.y),vi(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xi=class extends $r{constructor(e=new k,t=new k){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Si=class extends $r{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ci=class extends $r{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pi(e,r.x,i.x,a.x),pi(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wi=class extends $r{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pi(e,r.x,i.x,a.x),pi(e,r.y,i.y,a.y),pi(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ti=class extends $r{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new k){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(li(o,s.x,c.x,l.x,u.x),li(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new k().fromArray(n))}return this}},Ei=/*#__PURE__*/ Object.freeze({__proto__:null,ArcCurve:ti,CatmullRomCurve3:ci,CubicBezierCurve:yi,CubicBezierCurve3:bi,EllipseCurve:ei,LineCurve:xi,LineCurve3:Si,QuadraticBezierCurve:Ci,QuadraticBezierCurve3:wi,SplineCurve:Ti}),Di=class extends $r{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ei[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ei[n.type]().fromJSON(n))}return this}},Oi=class extends Di{constructor(e){super(),this.type=`Path`,this.currentPoint=new k,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xi(this.currentPoint.clone(),new k(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ci(this.currentPoint.clone(),new k(e,t),new k(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new yi(this.currentPoint.clone(),new k(e,t),new k(n,r),new k(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ti([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ei(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},z=class extends Oi{constructor(e){super(e),this.uuid=Ve(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Oi().fromJSON(n))}return this}};function ki(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ai(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Li(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Mi(a,o,n,s,c,l,0),o}function Ai(e,t,n,r,i){let a;if(i===sa(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ia(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ia(i/r|0,e[i],e[i+1],a);return a&&Xi(a,a.next)&&(aa(a),a=a.next),a}function ji(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Xi(n,n.next)||Yi(n.prev,n,n.next)===0)){if(aa(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Mi(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Hi(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Pi(e,r,i,a):Ni(e))t.push(c.i,e.i,l.i),aa(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Fi(ji(e),t),Mi(e,t,n,r,i,a,2)):o===2&&Ii(e,t,n,r,i,a):Mi(ji(e),t,n,r,i,a,1);break}}}function Ni(e){let t=e.prev,n=e,r=e.next;if(Yi(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&qi(i,s,a,c,o,l,m.x,m.y)&&Yi(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pi(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Yi(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Wi(p,m,t,n,r),v=Wi(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&qi(s,u,c,d,l,f,y.x,y.y)&&Yi(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&qi(s,u,c,d,l,f,b.x,b.y)&&Yi(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&qi(s,u,c,d,l,f,y.x,y.y)&&Yi(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&qi(s,u,c,d,l,f,b.x,b.y)&&Yi(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Fi(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Xi(r,i)&&Zi(r,n,n.next,i)&&ta(r,i)&&ta(i,r)&&(t.push(r.i,n.i,i.i),aa(n),aa(n.next),n=e=i),n=n.next}while(n!==e);return ji(n)}function Ii(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ji(o,e)){let s=ra(o,e);o=ji(o,o.next),s=ji(s,s.next),Mi(o,t,n,r,i,a,0),Mi(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Li(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ai(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Gi(o))}i.sort(Ri);for(let e=0;e<i.length;e++)n=zi(i[e],n);return n}function Ri(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function zi(e,t){let n=Bi(e,t);if(!n)return t;let r=ra(n,e);return ji(r,r.next),ji(n,n.next)}function Bi(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Xi(e,n))return n;do{if(Xi(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ki(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ta(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Vi(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Vi(e,t){return Yi(e.prev,e,t.prev)<0&&Yi(t.next,e,e.next)<0}function Hi(e,t,n,r){let i=e;do i.z===0&&(i.z=Wi(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ui(i)}function Ui(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Wi(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Gi(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ki(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function qi(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ki(e,t,n,r,i,a,o,s)}function Ji(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ea(e,t)&&(ta(e,t)&&ta(t,e)&&na(e,t)&&(Yi(e.prev,e,t.prev)||Yi(e,t.prev,t))||Xi(e,t)&&Yi(e.prev,e,e.next)>0&&Yi(t.prev,t,t.next)>0)}function Yi(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Xi(e,t){return e.x===t.x&&e.y===t.y}function Zi(e,t,n,r){let i=$i(Yi(e,t,n)),a=$i(Yi(e,t,r)),o=$i(Yi(n,r,e)),s=$i(Yi(n,r,t));return!!(i!==a&&o!==s||i===0&&Qi(e,n,t)||a===0&&Qi(e,r,t)||o===0&&Qi(n,e,r)||s===0&&Qi(n,t,r))}function Qi(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function $i(e){return e>0?1:e<0?-1:0}function ea(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Zi(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ta(e,t){return Yi(e.prev,e,e.next)<0?Yi(e,t,e.next)>=0&&Yi(e,e.prev,t)>=0:Yi(e,t,e.prev)<0||Yi(e,e.next,t)<0}function na(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ra(e,t){let n=oa(e.i,e.x,e.y),r=oa(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ia(e,t,n,r){let i=oa(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function aa(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function oa(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sa(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var ca=class{static triangulate(e,t,n=2){return ki(e,t,n)}},la=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ua(e),da(n,e);let a=e.length;t.forEach(ua);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,da(n,t[e]);let o=ca.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ua(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function da(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var fa=class e extends P{constructor(e=new z([new k(.5,.5),new k(-.5,.5),new k(-.5,-.5),new k(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new N(r,3)),this.setAttribute(`uv`,new N(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?pa:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new A,b=new A,x=new A}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!la.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];la.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||Pe(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function te(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new k(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new k(r/a,i/a)}let ne=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ne[e]=te(D[e],D[n],D[r]);let re=[],ie,ae=ne.concat();for(let e=0,t=E;e<t;e++){let t=w[e];ie=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ie[e]=te(t[e],t[r],t[i]);re.push(ie),ae=ae.concat(ie)}let oe;if(p===0)oe=la.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ne[t],a);fe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];ie=re[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],ie[e],a);fe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}oe=la.triangulateShape(e,t)}let se=oe.length,ce=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],ae[e],ce):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),fe(x.x,x.y,x.z)):fe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],ae[t],ce):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),fe(x.x,x.y,x.z)):fe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ne[e],r);fe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ie=re[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],ie[e],r);_?fe(i.x,i.y+g[s-1].y,g[s-1].x+n):fe(i.x,i.y,c+n)}}}le(),ue();function le(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<se;e++){let n=oe[e];pe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<se;e++){let n=oe[e];pe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<se;e++){let t=oe[e];pe(t[2],t[1],t[0])}for(let e=0;e<se;e++){let t=oe[e];pe(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)}function ue(){let e=r.length/3,t=0;de(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];de(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function de(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);me(t+r+n,t+i+n,t+i+a,t+r+a)}}}function fe(e,t,n){a.push(e),a.push(t),a.push(n)}function pe(e,t,i){he(e),he(t),he(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ge(o[0]),ge(o[1]),ge(o[2])}function me(e,t,i,a){he(e),he(t),he(a),he(t),he(i),he(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ge(s[0]),ge(s[1]),ge(s[3]),ge(s[1]),ge(s[2]),ge(s[3])}function he(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ge(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ma(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ei[i.type]().fromJSON(i)),new e(r,t.options)}};let pa={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new k(a,o),new k(s,c),new k(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new k(o,1-c),new k(l,1-d),new k(f,1-m),new k(h,1-_)]:[new k(s,1-c),new k(u,1-d),new k(p,1-m),new k(g,1-_)]}};function ma(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ha=class e extends Zr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},B=class e extends P{constructor(e=[new k(0,-.5),new k(.5,0),new k(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=He(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new A,d=new k,f=new A,p=new A,m=new A,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new N(a,3)),this.setAttribute(`uv`,new N(o,2)),this.setAttribute(`normal`,new N(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ga=class e extends Zr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},V=class e extends P{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new N(p,3)),this.setAttribute(`normal`,new N(m,3)),this.setAttribute(`uv`,new N(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_a=class e extends P{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new A,p=new k;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new N(s,3)),this.setAttribute(`normal`,new N(c,3)),this.setAttribute(`uv`,new N(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},va=class e extends P{constructor(e=new z([new k(0,.5),new k(-.5,-.5),new k(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new N(r,3)),this.setAttribute(`normal`,new N(i,3)),this.setAttribute(`uv`,new N(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;la.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];la.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=la.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ya(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function ya(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var H=class e extends P{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new A,d=new A,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new N(p,3)),this.setAttribute(`normal`,new N(m,3)),this.setAttribute(`uv`,new N(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},U=class e extends P{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new A,f=new A,p=new A;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new N(c,3)),this.setAttribute(`normal`,new N(l,3)),this.setAttribute(`uv`,new N(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ba=class e extends P{constructor(e=new wi(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,s=new A,c=new k,l=new A,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new N(u,3)),this.setAttribute(`normal`,new N(d,3)),this.setAttribute(`uv`,new N(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Ei[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xa(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ca(i))i.isRenderTargetTexture?(Ne(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ca(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Sa(e){let t={};for(let n=0;n<e.length;n++){let r=xa(e[n]);for(let e in r)t[e]=r[e]}return t}function Ca(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}let Ta={clone:xa,merge:Sa};var Ea=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Da=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oa=class extends dr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ea,this.fragmentShader=Da,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xa(e.uniforms),this.uniformsGroups=wa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new M().setHex(r.value);break;case`v2`:this.uniforms[n].value=new k().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new A().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new kt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new pt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new jt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ka=class extends dr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new M(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new M(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new k(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Aa=class extends dr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new M(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new M(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new k(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ja(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ma(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Na=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Pa=class extends Na{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ve,endingEnd:ve}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ye:i=e,o=2*t-n;break;case be:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ye:a=e,s=2*n-t;break;case be:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Fa=class extends Na{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ia=class extends Na{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},La=class extends Na{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ba(n,t,g,y,r);i[p]=Ra(x,o,_,b,m)}return i}};function Ra(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function za(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ba(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ra(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=za(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Va=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ja(t,this.TimeBufferType),this.values=ja(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ja(e.times,Array),values:ja(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ma(e.settings)&&(n.settings={inTangents:ja(e.settings.inTangents,Array),outTangents:ja(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new La(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case me:t=this.InterpolantFactoryMethodDiscrete;break;case he:t=this.InterpolantFactoryMethodLinear;break;case ge:t=this.InterpolantFactoryMethodSmooth;break;case _e:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Ne(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return me;case this.InterpolantFactoryMethodLinear:return he;case this.InterpolantFactoryMethodSmooth:return ge;case this.InterpolantFactoryMethodBezier:return _e}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ma(this.settings)&&(Ha(this.settings.inTangents,e),Ha(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Pe(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Pe(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Pe(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Oe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Pe(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ge,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ma(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ha(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Va.prototype.ValueTypeName=``,Va.prototype.TimeBufferType=Float32Array,Va.prototype.ValueBufferType=Float32Array,Va.prototype.DefaultInterpolation=he;var Ua=class extends Va{constructor(e,t,n){super(e,t,n)}};Ua.prototype.ValueTypeName=`bool`,Ua.prototype.ValueBufferType=Array,Ua.prototype.DefaultInterpolation=me,Ua.prototype.InterpolantFactoryMethodLinear=void 0,Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}};Wa.prototype.ValueTypeName=`color`;var Ga=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}};Ga.prototype.ValueTypeName=`number`;var Ka=class extends Na{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ut.slerpFlat(i,0,a,c-o,a,c,s);return i}},qa=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};qa.prototype.ValueTypeName=`quaternion`,qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Va{constructor(e,t,n){super(e,t,n)}};Ja.prototype.ValueTypeName=`string`,Ja.prototype.ValueBufferType=Array,Ja.prototype.DefaultInterpolation=me,Ja.prototype.InterpolantFactoryMethodLinear=void 0,Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}};Ya.prototype.ValueTypeName=`vector`;let Xa={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Za(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Za(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Za(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}let Qa=/*@__PURE__*/ new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}};var $a=class{constructor(e){this.manager=e===void 0?Qa:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME=`__DEFAULT`;let eo=/* @__PURE__ */ new WeakMap;var to=class extends $a{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Xa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=eo.get(a);e===void 0&&(e=[],eo.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ke(`img`);function s(){l(),t&&t(this);let n=eo.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}eo.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Xa.remove(`image:${e}`);let n=eo.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}eo.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xa.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},no=class extends $a{constructor(e){super(e)}load(e,t,n,r){let i=new Ot,a=new to(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}};let ro=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),io=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),ao=[`material`,`materials`,`bones`,`map`];var oo=class{constructor(e,t,n){let r=n||so.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},so=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ro,``)}static parseTrackName(e){let t=io.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ao.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ne(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Pe(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Pe(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Pe(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Pe(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Pe(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Pe(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Pe(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;Pe(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Pe(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Pe(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};so.Composite=oo,so.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},so.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},so.prototype.GetterByBindingType=[so.prototype._getValue_direct,so.prototype._getValue_array,so.prototype._getValue_arrayElement,so.prototype._getValue_toArray],so.prototype.SetterByBindingTypeAndVersioning=[[so.prototype._setValue_direct,so.prototype._setValue_direct_setNeedsUpdate,so.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[so.prototype._setValue_array,so.prototype._setValue_array_setNeedsUpdate,so.prototype._setValue_array_setMatrixWorldNeedsUpdate],[so.prototype._setValue_arrayElement,so.prototype._setValue_arrayElement_setNeedsUpdate,so.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[so.prototype._setValue_fromArray,so.prototype._setValue_fromArray_setNeedsUpdate,so.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?Ne(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let co={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},W={common:{diffuse:{value:/*@__PURE__*/ new M(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new pt},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new pt}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new pt},normalScale:{value:/*@__PURE__*/ new k(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new M(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:/*@__PURE__*/ new A},probesMax:{value:/*@__PURE__*/ new A},probesResolution:{value:/*@__PURE__*/ new A}},points:{diffuse:{value:/*@__PURE__*/ new M(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new pt},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new pt}},sprite:{diffuse:{value:/*@__PURE__*/ new M(16777215)},opacity:{value:1},center:{value:/*@__PURE__*/ new k(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new pt},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new pt},alphaTest:{value:0}}},lo={basic:{uniforms:/*@__PURE__*/ Sa([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:co.meshbasic_vert,fragmentShader:co.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ Sa([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:/*@__PURE__*/ new M(0)},envMapIntensity:{value:1}}]),vertexShader:co.meshlambert_vert,fragmentShader:co.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ Sa([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:/*@__PURE__*/ new M(0)},specular:{value:/*@__PURE__*/ new M(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:co.meshphong_vert,fragmentShader:co.meshphong_frag},standard:{uniforms:/*@__PURE__*/ Sa([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:/*@__PURE__*/ new M(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:co.meshphysical_vert,fragmentShader:co.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ Sa([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:/*@__PURE__*/ new M(0)}}]),vertexShader:co.meshtoon_vert,fragmentShader:co.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ Sa([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:co.meshmatcap_vert,fragmentShader:co.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ Sa([W.points,W.fog]),vertexShader:co.points_vert,fragmentShader:co.points_frag},dashed:{uniforms:/*@__PURE__*/ Sa([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:co.linedashed_vert,fragmentShader:co.linedashed_frag},depth:{uniforms:/*@__PURE__*/ Sa([W.common,W.displacementmap]),vertexShader:co.depth_vert,fragmentShader:co.depth_frag},normal:{uniforms:/*@__PURE__*/ Sa([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:co.meshnormal_vert,fragmentShader:co.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ Sa([W.sprite,W.fog]),vertexShader:co.sprite_vert,fragmentShader:co.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:co.background_vert,fragmentShader:co.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new pt}},vertexShader:co.backgroundCube_vert,fragmentShader:co.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:co.cube_vert,fragmentShader:co.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:co.equirect_vert,fragmentShader:co.equirect_frag},distance:{uniforms:/*@__PURE__*/ Sa([W.common,W.displacementmap,{referencePosition:{value:/*@__PURE__*/ new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:co.distance_vert,fragmentShader:co.distance_frag},shadow:{uniforms:/*@__PURE__*/ Sa([W.lights,W.fog,{color:{value:/*@__PURE__*/ new M(0)},opacity:{value:1}}]),vertexShader:co.shadow_vert,fragmentShader:co.shadow_frag}};lo.physical={uniforms:/*@__PURE__*/ Sa([lo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new pt},clearcoatNormalScale:{value:/*@__PURE__*/ new k(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new pt},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new M(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new pt},transmissionSamplerSize:{value:/*@__PURE__*/ new k},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new pt},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new M(0)},specularColor:{value:/*@__PURE__*/ new M(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new pt},anisotropyVector:{value:/*@__PURE__*/ new k},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new pt}}]),vertexShader:co.meshphysical_vert,fragmentShader:co.meshphysical_frag},(/* @__PURE__ */ new pt()).set(-1,0,0,0,1,0,0,0,1),(/* @__PURE__ */ new pt()).set(-1,0,0,0,1,0,0,0,1),new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function uo(e){let t=/* @__PURE__ */ new Uint8Array(512),n=e>>>0,r=()=>(n=n*1664525+1013904223>>>0)/4294967296,i=Array.from({length:256},(e,t)=>t);for(let e=255;e>0;e--){let t=Math.floor(r()*(e+1));[i[e],i[t]]=[i[t],i[e]]}for(let e=0;e<512;e++)t[e]=i[e&255];let a=e=>e*e*e*(e*(e*6-15)+10),o=(e,t,n)=>{switch(e&7){case 0:return t+n;case 1:return-t+n;case 2:return t-n;case 3:return-t-n;case 4:return t;case 5:return-t;case 6:return n;default:return-n}};return(e,n)=>{let r=Math.floor(e)&255,i=Math.floor(n)&255,s=e-Math.floor(e),c=n-Math.floor(n),l=a(s),u=a(c),d=t[t[r]+i],f=t[t[r]+i+1],p=t[t[r+1]+i],m=t[t[r+1]+i+1],h=o(d,s,c)+l*(o(p,s-1,c)-o(d,s,c));return(h+u*(o(f,s,c-1)+l*(o(m,s-1,c-1)-o(f,s,c-1))-h))*.7+.5}}function fo(e,t,n,r,i=4,a=.5){let o=0,s=1,c=0,l=r;for(let r=0;r<i;r++){let r=t*Math.PI*2,i=n*Math.PI*2,u=(Math.cos(r)+1)*l,d=(Math.sin(r)+1)*l,f=(Math.cos(i)+1)*l,p=(Math.sin(i)+1)*l;o+=(e(u+f*.37,d+p*.61)+e(f+17.3+u*.21,p+5.7+d*.43))*.5*s,c+=s,s*=a,l*=2}return o/c}let po=(e,t=0,n=255)=>Math.max(t,Math.min(n,e)),mo=e=>Math.max(0,Math.min(1,e));function ho(e){if(typeof document>`u`){let t=new OffscreenCanvas(e,e);return[t,t.getContext(`2d`)]}let t=document.createElement(`canvas`);return t.width=e,t.height=e,[t,t.getContext(`2d`)]}function go(e){let t=/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return[Number(t[1]),Number(t[2]),Number(t[3])];let n=parseInt(e.replace(`#`,``),16);return Number.isNaN(n)?[128,128,128]:[n>>16&255,n>>8&255,n&255]}let _o=(e,t,n)=>`rgb(${po(e)|0},${po(t)|0},${po(n)|0})`,G=(e,t,n=0)=>{let[r,i,a]=go(e);return _o(r+t+n,i+t,a+t-n)};var vo=class{s;constructor(e){this.s=e>>>0}next(){return(this.s=this.s*1664525+1013904223>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}},yo=class{size;color;height;cc;hc;constructor(e){this.size=e,[this.cc,this.color]=ho(e),[this.hc,this.height]=ho(e)}noiseFill(e,t,n,r,i=0,a=.5,o=.5,s=4){let c=uo(t),l=this.color.createImageData(this.size,this.size),u=this.height.createImageData(this.size,this.size),[d,f,p]=go(e);for(let e=0;e<this.size;e++)for(let t=0;t<this.size;t++){let m=fo(c,t/this.size,e/this.size,n,s),h=(m-.5)*r,g=(e*this.size+t)*4;l.data[g]=po(d+h+i*(m-.5)),l.data[g+1]=po(f+h),l.data[g+2]=po(p+h-i*(m-.5)),l.data[g+3]=255;let _=mo(o+(m-.5)*a)*255;u.data[g]=u.data[g+1]=u.data[g+2]=_,u.data[g+3]=255}this.color.putImageData(l,0,0),this.height.putImageData(u,0,0)}strokes(e,t,n,r,i,a,o,s,c=null,l=.5){new vo(t);let u=(n,r,c)=>{n.save(),n.strokeStyle=r,n.lineCap=`round`;let l=new vo(t);for(let t=0;t<e;t++){let e=l.next()*this.size,t=l.next()*this.size,r=i[0]+l.next()*(i[1]-i[0]),u=o+(l.next()-.5)*s;n.globalAlpha=c*(.5+l.next()*.5);let d=a[0]+l.next()*(a[1]-a[0]);n.lineWidth=d;let f=e+Math.cos(u)*r,p=t+Math.sin(u)*r,m=d+1,h=Math.min(e,f)-m,g=Math.max(e,f)+m,_=Math.min(t,p)-m,v=Math.max(t,p)+m,y=[[0,0]];h<0&&y.push([this.size,0]),g>this.size&&y.push([-this.size,0]),_<0&&y.push([0,this.size]),v>this.size&&y.push([0,-this.size]);for(let[r,i]of y)n.beginPath(),n.moveTo(e+r,t+i),n.lineTo(f+r,p+i),n.stroke()}n.restore()};u(this.color,n,r),c!==null&&u(this.height,`rgb(${c*255},${c*255},${c*255})`,l)}shape(e,t,n,r=1,i,a){let o=[[0,0],[-this.size,0],[this.size,0],[0,-this.size],[0,this.size],[-this.size,-this.size],[this.size,this.size],[-this.size,this.size],[this.size,-this.size]];if(a){let e=[0],t=[0];a.x-a.r<0&&e.push(this.size),a.x+a.r>this.size&&e.push(-this.size),a.y-a.r<0&&t.push(this.size),a.y+a.r>this.size&&t.push(-this.size);let n=[];for(let r of e)for(let e of t)n.push([r,e]);o=n}let s=(t,n,r,i)=>{t.save(),t.globalAlpha=r;for(let[r,a]of o)t.save(),t.translate(r,a),t.beginPath(),e(t),t.fillStyle=n,t.fill(),i&&(t.strokeStyle=i.color,t.lineWidth=i.width,t.stroke()),t.restore();t.restore()};s(this.color,t,1,i),n!==null&&s(this.height,`rgb(${n*255},${n*255},${n*255})`,r)}finish(e=2){let t=this.color.getImageData(0,0,this.size,this.size),n=bo(this.height.getImageData(0,0,this.size,this.size),e);return{size:this.size,color:t,normal:n}}};function bo(e,t){let n=e.width,r=e.data,i=new ImageData(n,n),a=(e,t)=>r[((t+n)%n*n+(e+n)%n)*4]/255;for(let e=0;e<n;e++)for(let r=0;r<n;r++){let o=a(r-1,e-1),s=a(r,e-1),c=a(r+1,e-1),l=a(r-1,e),u=a(r+1,e),d=a(r-1,e+1),f=a(r,e+1),p=a(r+1,e+1),m=(c+2*u+p-(o+2*l+d))*t,h=(d+2*f+p-(o+2*s+c))*t,g=Math.hypot(m,h,1),_=(e*n+r)*4;i.data[_]=(-m/g*.5+.5)*255,i.data[_+1]=(h/g*.5+.5)*255,i.data[_+2]=1/g*.5*255+127,i.data[_+3]=255}return i}function xo(e,t,n,r,i,a,o){let s=[];for(let e=0;e<14;e++){let c=e/14,l,u;c<.25?(l=t+c/.25*r,u=n):c<.5?(l=t+r,u=n+(c-.25)/.25*i):c<.75?(l=t+r-(c-.5)/.25*r,u=n+i):(l=t,u=n+i-(c-.75)/.25*i);let d=Math.abs(c*4%1-.5)<.1?2:1;l+=(a.next()-.5)*o*d,u+=(a.next()-.5)*o*d,s.push([l,u])}e.moveTo(s[0][0],s[0][1]);for(let t=1;t<s.length;t++)e.lineTo(s[t][0],s[t][1]);e.closePath()}function So(e=`#6f9240`,t=1,n=0){let r=new yo(512),i=new vo(t);r.noiseFill(e,t,3,46,14,.25,.4,5);for(let t=0;t<18;t++){let t=i.next()*512,a=i.next()*512,o=20+i.next()*50;r.shape(e=>e.ellipse(t,a,o,o*.6,i.next()*Math.PI,0,Math.PI*2),i.next()<.5+n?G(e,-22,8):G(e,16,-6),.42,.5)}r.strokes(2600,t+1,G(e,-38,-4),.5,[8,20],[1,2.2],-Math.PI/2,.7,.62,.35),r.strokes(2200,t+2,G(e,34,10),.4,[6,14],[1,1.8],-Math.PI/2,.7,.72,.35),r.strokes(600,t+3,G(e,60,22),.3,[3,8],[1,1.5],-Math.PI/2,.9,.8,.3);let a=n>.5?[`#b8a0d8`,`#8a78b0`]:[`#f2f0e0`,`#f0d060`,`#e88aa0`,`#c9d8f0`];for(let e=0;e<(n>.5?20:70);e++){let e=i.next()*512,t=i.next()*512,n=a[Math.floor(i.next()*a.length)];r.shape(n=>n.arc(e,t,1.5+i.next()*1.5,0,Math.PI*2),n,.75,.6,void 0,{x:e,y:t,r:4})}return r.finish(1.6)}function Co(e=`#8f7b5a`,t=7){let n=new yo(512),r=new vo(t);n.noiseFill(e,t,4,52,6,.5,.45,5);for(let t=0;t<14;t++){let t=r.next()*512,i=r.next()*512,a=r.next()*Math.PI*2,o=10+Math.floor(r.next()*20),s=[[t,i]];for(let e=0;e<o;e++)a+=(r.next()-.5)*1.2,t+=Math.cos(a)*9,i+=Math.sin(a)*9,s.push([t,i]);let c=e=>{e.moveTo(s[0][0],s[0][1]);for(let[t,n]of s)e.lineTo(t,n)};n.shape(c,`rgba(0,0,0,0)`,null,0,{color:G(e,-70),width:1.2}),n.shape(c,`rgba(0,0,0,0)`,.2,.8,{color:`rgb(50,50,50)`,width:1.2})}for(let t=0;t<160;t++){let t=r.next()*512,i=r.next()*512,a=2+r.next()*6,o=a*(.55+r.next()*.4),s=r.next()*Math.PI,c=r.next(),l=c>.6?G(e,30,-4):c>.3?G(e,-25):G(`#7a7268`,0),u={x:t,y:i,r:a+3};n.shape(e=>e.ellipse(t+1,i+1.5,a,o,s,0,Math.PI*2),`rgba(30,20,10,0.45)`,null,1,void 0,u),n.shape(e=>e.ellipse(t,i,a,o,s,0,Math.PI*2),l,.75,.9,void 0,u),n.shape(e=>e.ellipse(t-a*.25,i-o*.3,a*.4,o*.3,s,0,Math.PI*2),`rgba(255,245,225,0.28)`,null,1,void 0,u)}return n.strokes(300,t+2,G(e,24,4),.2,[8,26],[3,7],0,Math.PI,null),n.finish(1.8)}function wo(e=`#8f887c`,t=8){let n=new vo(t),r=[],[i,a,o]=go(e),s=[[i,a,o],[i*1.12,a*1.08,o*.98],[i*.86,a*.86,o*.88],[i*1.05,a*.98,o*.86],[i*.92,a*.96,o*1.02]];for(let e=0;e<9;e++)for(let t=0;t<9;t++){let i=s[Math.floor(n.next()*s.length)],a=.85+n.next()*.3;r.push({x:(t+.15+n.next()*.7)/9*512,y:(e+.15+n.next()*.7)/9*512,col:[i[0]*a,i[1]*a,i[2]*a],h:.75+n.next()*.25})}let c=uo(t+3),[,l]=ho(512),u=l.createImageData(512,512),d=l.createImageData(512,512),f=[.42*i,.4*a,.34*o],p=[88,112,58];for(let e=0;e<512;e++)for(let t=0;t<512;t++){let n=1e9,i=1e9,a=0,o=Math.floor(t/512*9),s=Math.floor(e/512*9);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let u=o+l,d=s+c,f=0,p=0;u<0&&(u+=9,f=-512),u>=9&&(u-=9,f=512),d<0&&(d+=9,p=-512),d>=9&&(d-=9,p=512);let m=r[d*9+u],h=m.x+f-t,g=m.y+p-e,_=h*h+g*g;_<n?(i=n,n=_,a=d*9+u):_<i&&(i=_)}let l=(Math.sqrt(i)-Math.sqrt(n))/2,m=fo(c,t/512,e/512,8,4),h=3.2+(m-.5)*3,g=Math.max(0,Math.min(1,(l-h)/5)),_=r[a],v=(e*512+t)*4,y=Math.min(1,l/22),b=.82+y*.22+(m-.5)*.18,x=_.col[0]*b,S=_.col[1]*b,C=_.col[2]*b,w=Math.max(0,Math.min(1,(m-.55)*3)),T=f[0]+(p[0]-f[0])*w,E=f[1]+(p[1]-f[1])*w,D=f[2]+(p[2]-f[2])*w;u.data[v]=T+(x-T)*g,u.data[v+1]=E+(S-E)*g,u.data[v+2]=D+(C-D)*g,u.data[v+3]=255;let O=(.15+g*(.45+y*.4*_.h))*255;d.data[v]=d.data[v+1]=d.data[v+2]=O,d.data[v+3]=255}return{size:512,color:u,normal:bo(d,2.6)}}function To(e=`#8d8778`,t=3,n=.5){let r=new yo(512),i=new vo(t);r.noiseFill(G(e,-55,-3),t,6,26,0,.15,.12,3);let a=512/6;for(let t=0;t<6;t++){let n=t%2==0?0:-512/7;for(;n<512;){let o=512/5+i.next()*(512/6),s=(i.next()-.5)*46,c=(i.next()-.5)*14,l=G(e,s,c),u=3+i.next()*3,d=n+u,f=t*a+u,p=o-u*2,m=a-u*2,h=2+i.next()*4,g=new vo(Math.floor(i.next()*1e9)).next(),_=e=>xo(e,d,f,p,m,new vo(Math.floor(g*1e9)),h),v=.72+i.next()*.2;r.shape(_,l,v,1);let y=new vo(Math.floor(i.next()*1e9));r.color.save(),r.color.beginPath(),_(r.color),r.color.clip();for(let e=0;e<40;e++)r.color.globalAlpha=.1+y.next()*.12,r.color.fillStyle=y.next()>.5?`#ffffff`:`#000000`,r.color.beginPath(),r.color.ellipse(d+y.next()*p,f+y.next()*m,3+y.next()*14,2+y.next()*5,y.next()*Math.PI,0,Math.PI*2),r.color.fill();if(r.color.restore(),r.shape(e=>{e.rect(d+1,f+1,p-2,4)},`rgba(255,250,235,0.16)`,null),r.shape(e=>{e.rect(d+1,f+1,4,m-2)},`rgba(255,250,235,0.1)`,null),r.shape(e=>{e.rect(d+1,f+m-6,p-2,5)},`rgba(10,8,6,0.3)`,null),r.shape(e=>{e.rect(d+p-5,f+1,4,m-2)},`rgba(10,8,6,0.22)`,null),r.height.save(),r.height.globalAlpha=.5,r.height.strokeStyle=`rgb(60,60,60)`,r.height.lineWidth=3,r.height.beginPath(),_(r.height),r.height.stroke(),r.height.restore(),i.next()<.3){let e=[[d+i.next()*p,f+i.next()*m]],t=i.next()*Math.PI*2;for(let n=0;n<5;n++)t+=(i.next()-.5)*1.4,e.push([e[n][0]+Math.cos(t)*7,e[n][1]+Math.sin(t)*7]);let n=t=>{t.moveTo(e[0][0],e[0][1]);for(let[n,r]of e)t.lineTo(n,r)};r.shape(n,`rgba(0,0,0,0)`,null,0,{color:`rgba(20,15,10,0.6)`,width:1}),r.shape(n,`rgba(0,0,0,0)`,.3,.7,{color:`rgb(70,70,70)`,width:1})}i.next()<.35&&r.shape(e=>e.ellipse(d+p*i.next(),f+m-4,p*.3,8,0,0,Math.PI*2),`rgba(30,25,20,0.2)`,null),n+=o}}return n>0&&r.strokes(Math.round(500*n),t+4,`#5a7a38`,.35,[3,10],[1.5,3],0,.5,null),r.strokes(400,t+5,`#3f3a33`,.14,[4,14],[1,2],0,Math.PI,null),r.finish(2.6)}function Eo(e=`#8c877c`,t=5){let n=new yo(512),r=new vo(t);n.noiseFill(e,t,3,64,6,.9,.5,6);for(let e=0;e<9;e++){let t=r.next()*512;n.shape(n=>{n.moveTo(0,t);for(let r=0;r<=512;r+=16)n.lineTo(r,t+Math.sin(r*.03+e)*10+Math.sin(r*.11)*3)},`rgba(0,0,0,0)`,null,0,{color:r.next()>.5?`rgba(255,250,240,0.18)`:`rgba(20,15,10,0.35)`,width:2+r.next()*4})}n.strokes(500,t+1,`#5a564e`,.3,[8,30],[2,6],Math.PI/5,Math.PI,.35,.4),n.strokes(300,t+2,`#b8b2a4`,.25,[6,20],[1,3],Math.PI/5,Math.PI,.7,.3),n.strokes(60,t+3,`#3a3732`,.5,[20,70],[1,1.5],Math.PI/3,Math.PI,.15,.8);for(let e=0;e<25;e++){let e=r.next()*512,t=r.next()*512;n.shape(n=>n.arc(e,t,4+r.next()*10,0,Math.PI*2),r.next()>.5?`rgba(150,160,90,0.35)`:`rgba(200,180,120,0.3)`,null)}return n.finish(2.2)}function Do(e=`#8a5d34`,t=11){let n=new yo(512),r=new vo(t);n.noiseFill(e,t,2,36,12,.3,.55,4);let i=512/5;for(let t=0;t<5;t++){let a=t*i,o=(r.next()-.5)*30;n.shape(e=>e.rect(a+5,0,94.4,512),G(e,o,(r.next()-.5)*10),.6,.6);let s=7+Math.floor(r.next()*6);for(let t=0;t<s;t++){let i=a+8+t/s*86.4+r.next()*4,o=2+r.next()*5,c=.01+r.next()*.02,l=r.next()*10,u=e=>{e.moveTo(i,0);for(let t=0;t<=512;t+=8)e.lineTo(i+Math.sin(t*c+l)*o+Math.sin(t*.09+l)*1.2,t)};n.shape(u,`rgba(0,0,0,0)`,null,0,{color:G(e,-45,-6),width:.8+r.next()*1.4}),n.shape(u,`rgba(0,0,0,0)`,.45,.5,{color:`rgb(110,110,110)`,width:1.5})}if(r.next()<.7){let t=a+i*(.3+r.next()*.4),o=r.next()*512;for(let r=5;r>0;r--)n.shape(e=>e.ellipse(t,o,r*3,r*4.5,.2,0,Math.PI*2),r%2==0?G(e,-40,-8):G(e,-15),.5-r*.03,.8)}n.shape(e=>e.rect(a,0,5,512),G(e,-70,-10),.2,1),n.shape(e=>e.rect(a+5,0,2,512),`rgba(255,230,200,0.12)`,null);for(let e of[61.44,450.56])n.shape(t=>t.arc(a+i/2,e,3,0,Math.PI*2),`#4a4a50`,.9,1),n.shape(t=>t.arc(a+i/2-1,e-1,1.2,0,Math.PI*2),`rgba(255,255,255,0.5)`,null)}return n.finish(1.8)}function Oo(e=`#8a4532`,t=13){let n=new yo(512),r=new vo(t);n.noiseFill(G(e,-50),t,4,20,0,.2,.2,3);let i=512/10;for(let t=10;t>=-1;t--){let a=t%2==0?0:32;for(let o=-64;o<576;o+=64){let s=(r.next()-.5)*56,c=(r.next()-.5)*20,l=G(e,s,c),u=t*i;if(n.shape(e=>{e.moveTo(o+a,u+3),e.lineTo(o+a+64,u+3),e.lineTo(o+a+64,u+i*1.05+3),e.arc(o+a+32,u+i*1.05+3,32,0,Math.PI),e.closePath()},`rgba(20,10,8,0.5)`,null),n.shape(e=>{e.moveTo(o+a+1,u),e.lineTo(o+a+64-1,u),e.lineTo(o+a+64-1,u+i*1.05),e.arc(o+a+32,u+i*1.05,31,0,Math.PI),e.closePath()},l,.55+r.next()*.3,1),n.shape(e=>{e.rect(o+a+3,u+2,58,5)},`rgba(255,230,210,0.14)`,null),n.shape(e=>{e.rect(o+a+2,u+i*.5,3,i*.5)},`rgba(255,230,210,0.1)`,null),n.shape(e=>{e.rect(o+a+64-5,u+i*.4,3,i*.6)},`rgba(20,10,8,0.25)`,null),r.next()<.22&&n.shape(e=>e.ellipse(o+a+64*r.next(),u+i*r.next(),4+r.next()*6,3+r.next()*3,0,0,Math.PI*2),r.next()>.5?`rgba(140,150,80,0.5)`:`rgba(200,190,140,0.4)`,null),r.next()<.08){let e=o+a+32;n.shape(t=>{t.moveTo(e,u+4),t.lineTo(e+3,u+i*.5),t.lineTo(e-2,u+i*.9)},`rgba(0,0,0,0)`,null,0,{color:`rgba(20,10,8,0.6)`,width:1})}}}return n.finish(2.2)}function ko(e=`#5a3e26`,t=17){let n=new yo(512),r=new vo(t);n.noiseFill(e,t,2,40,10,.5,.5,5);for(let t=0;t<40;t++){let t=r.next()*512,i=3+r.next()*8,a=.01+r.next()*.015,o=r.next()*10,s=2+r.next()*5,c=e=>{e.moveTo(t,0);for(let n=0;n<=512;n+=10)e.lineTo(t+Math.sin(n*a+o)*i,n)};n.shape(c,`rgba(0,0,0,0)`,null,0,{color:G(e,-60,-8),width:s}),n.shape(c,`rgba(0,0,0,0)`,.15,.9,{color:`rgb(38,38,38)`,width:s}),n.shape(c,`rgba(0,0,0,0)`,null,0,{color:G(e,30,6),width:1.2})}n.strokes(500,t+2,G(e,45,10),.3,[10,50],[1,2],-Math.PI/2,.15,.8,.4),n.strokes(300,t+3,G(e,-30),.3,[4,12],[1,3],0,Math.PI,null);for(let e=0;e<30;e++){let e=r.next()*512,t=r.next()*512;n.shape(n=>n.ellipse(e,t,3+r.next()*8,6+r.next()*14,0,0,Math.PI*2),r.next()>.4?`rgba(90,130,60,0.45)`:`rgba(190,190,150,0.35)`,null)}return n.finish(2.6)}function Ao(e=`#e3d2b0`,t=19){let n=new yo(512),r=new vo(t);n.noiseFill(e,t,4,26,6,.2,.5,5),n.strokes(700,t+1,G(e,-30,-4),.14,[10,40],[3,9],0,Math.PI,null);for(let e=0;e<10;e++){let e=r.next()*512;n.shape(t=>t.ellipse(e,409.6+r.next()*40,20+r.next()*50,25+r.next()*35,0,0,Math.PI*2),`rgba(90,70,40,0.14)`,null)}for(let e=0;e<9;e++){let e=r.next()*512,t=r.next()*512,i=r.next()*Math.PI*2,a=[[e,t]];for(let n=0;n<14;n++)i+=(r.next()-.5)*1.1,e+=Math.cos(i)*8,t+=Math.sin(i)*8,a.push([e,t]);let o=e=>{e.moveTo(a[0][0],a[0][1]);for(let[t,n]of a)e.lineTo(t,n)};n.shape(o,`rgba(0,0,0,0)`,null,0,{color:`rgba(80,60,40,0.6)`,width:1}),n.shape(o,`rgba(0,0,0,0)`,.25,.9,{color:`rgb(64,64,64)`,width:1.2})}let i=(e,t,r,i,a=0)=>{n.shape(n=>{n.save(),n.translate(e,t),n.rotate(a),n.rect(-r/2,-i/2,r,i),n.restore()},`#55381f`,.95,1);let o=new vo(Math.floor(e*7+t*13));for(let s=0;s<6;s++){let c=(s/6-.5)*i*.8;n.shape(n=>{n.save(),n.translate(e,t),n.rotate(a),n.rect(-r/2+2,c-.6,r-4,1.2),n.restore()},o.next()>.5?`rgba(30,18,8,0.5)`:`rgba(140,100,60,0.35)`,null)}n.shape(n=>{n.save(),n.translate(e,t),n.rotate(a),n.rect(-r/2,-i/2,r,2),n.restore()},`rgba(255,220,180,0.18)`,null)};return i(256,12,512,24),i(256,500,512,24),i(12,256,24,512,0),i(500,256,24,512,0),i(256,256,24,512,0),i(128,256,337.92,24,Math.PI/4),i(384,256,337.92,24,-Math.PI/4),n.finish(2)}function jo(e=`#3f7a3a`,t=23,n=!1){let r=new yo(512),i=new vo(t);r.noiseFill(G(e,-28),t,4,30,10,.3,.3,4);let a=1700;for(let t=0;t<a;t++){let o=i.next()*512,s=i.next()*512,c=10+i.next()*16,l=c*(.35+i.next()*.25),u=i.next()*Math.PI*2,d=t/a,f=-22+d*64+(i.next()-.5)*20,p=G(e,f,n?(i.next()-.5)*30:(i.next()-.5)*24),m=(e,t,n)=>{e.save(),e.translate(o+t,s+n),e.rotate(u),e.moveTo(0,-c/2),e.quadraticCurveTo(l,0,0,c/2),e.quadraticCurveTo(-l,0,0,-c/2),e.restore()},h={x:o,y:s,r:c};r.shape(e=>m(e,1.5,2.5),`rgba(5,15,5,0.4)`,null,1,void 0,h),r.shape(e=>m(e,0,0),p,.4+d*.5,1,void 0,h),i.next()<.5&&r.shape(e=>{e.save(),e.translate(o,s),e.rotate(u),e.rect(-.5,-c/2+1,1,c-2),e.restore()},`rgba(0,0,0,0.25)`,null,1,void 0,h)}return r.finish(1.6)}function Mo(e=`#b4bac2`,t=29){let n=new yo(512),r=new vo(t);n.noiseFill(e,t,3,28,0,.1,.5,4),n.strokes(1400,t+1,G(e,-40),.2,[10,60],[1,1.5],-Math.PI/2,.08,.42,.3),n.strokes(700,t+2,G(e,60),.2,[10,40],[1,1.2],-Math.PI/2,.08,.58,.3),n.strokes(80,t+3,`#e8ecf0`,.35,[10,40],[1,1],0,Math.PI,.65,.5),n.strokes(80,t+4,`#3a3f46`,.4,[10,40],[1,1.2],0,Math.PI,.3,.6);for(let t=0;t<4;t++)for(let r=0;r<4;r++){let i=(r+.5)*128,a=(t+.5)*128;n.shape(e=>e.arc(i+1,a+2,7,0,Math.PI*2),`rgba(0,0,0,0.4)`,null),n.shape(e=>e.arc(i,a,6.5,0,Math.PI*2),G(e,-20),.9,1),n.shape(e=>e.arc(i-2,a-2,2.5,0,Math.PI*2),`rgba(255,255,255,0.55)`,null)}for(let e=0;e<12;e++){let e=r.next()*512,t=r.next()*512;n.shape(n=>n.ellipse(e,t,6+r.next()*14,10+r.next()*24,0,0,Math.PI*2),`rgba(120,60,30,0.22)`,null)}return n.finish(1.4)}function No(e,t=31){let n=new yo(256);n.noiseFill(e,t,3,22,6,.1,.5,3);for(let e=0;e<256;e+=4)n.shape(t=>t.rect(0,e,256,1),`rgba(0,0,0,0.12)`,.4,.5);for(let e=0;e<256;e+=4)n.shape(t=>t.rect(e,0,1,256),`rgba(255,255,255,0.08)`,.6,.5);return n.strokes(300,t+1,G(e,-30),.12,[10,40],[2,5],-Math.PI/2,.3,null),n.finish(1.2)}function Po(e=`#5a3d26`,t=33){let n=new yo(256),r=new vo(t);n.noiseFill(e,t,5,30,8,.4,.5,5);for(let e=0;e<400;e++){let e=r.next()*256,t=r.next()*256;n.shape(n=>n.arc(e,t,1+r.next()*2,0,Math.PI*2),r.next()>.5?`rgba(0,0,0,0.25)`:`rgba(255,220,180,0.12)`,.35,.5)}return n.strokes(80,t+1,G(e,-50),.3,[10,40],[1,1.5],0,Math.PI,.3,.6),n.finish(1.3)}function Fo(e=41){let t=new yo(256),n=`#c9c4be`;t.noiseFill(n,e,4,16,4,.25,.5,4),t.strokes(1400,e+1,G(n,-22),.1,[6,14],[.8,1.2],Math.PI/4,.08,.45,.25),t.strokes(500,e+2,G(n,18),.08,[6,12],[.8,1.2],Math.PI/4,.08,.55,.2),t.strokes(40,e+3,G(n,-14),.1,[60,140],[6,14],Math.PI/2,.15,.35,.25);for(let[e,n,r,i]of[[0,0,256,16],[0,240,256,16],[0,0,12,256],[244,0,12,256]])t.shape(t=>t.rect(e,n,r,i),`#f2eee8`,.62,1,void 0,{x:e+r/2,y:n+i/2,r:0});for(let e of[8,248]){for(let r=8;r<256;r+=16)t.shape(t=>{t.moveTo(r,e-5),t.lineTo(r+5,e),t.lineTo(r,e+5),t.lineTo(r-5,e),t.closePath()},G(n,-60),.7,1,void 0,{x:r,y:e,r:0}),t.shape(t=>t.arc(r+8,e,1.4,0,Math.PI*2),G(n,-50),.68,1,void 0,{x:r+8,y:e,r:0});for(let r of[e-7.5,e+6.5])t.shape(e=>e.rect(0,r,256,1),G(n,-45),.6,1,void 0,{x:128,y:r,r:0})}return t.finish(1.6)}function Io(e){let t=e.color.data,n=0,r=0,i=0,a=0;for(let e=0;e<t.length;e+=4)t[e+3]>200&&(n+=t[e],r+=t[e+1],i+=t[e+2],a++);if(a===0)return e;n/=a,r/=a,i/=a;for(let e=0;e<t.length;e+=4){let a=t[e+3]/255;a>=.99||(t[e]=t[e]*a+n*(1-a),t[e+1]=t[e+1]*a+r*(1-a),t[e+2]=t[e+2]*a+i*(1-a))}return e}function Lo(e,t,n,r,i,a){e.save(),e.translate(t,n),e.rotate(a),e.moveTo(0,-r/2),e.quadraticCurveTo(i,-r*.1,0,r/2),e.quadraticCurveTo(-i,-r*.1,0,-r/2),e.restore()}function Ro(e=[`#465a2a`,`#5f7436`,`#8b9a4e`],t=61,n=!1){let r=new yo(512),i=new vo(t),[a,o,s]=e,c=(e,t,n)=>{let r=go(e),i=go(t);return _o(r[0]+(i[0]-r[0])*n,r[1]+(i[1]-r[1])*n,r[2]+(i[2]-r[2])*n)},l={x:256,y:256,r:1},u=n?`#2c2436`:`#54422f`,d=e=>[512*(.5+Math.sin(e*2.6)*.035),512*(.985-e*.9)],f=[],p=[],m=(e,t,n,r,a,o)=>{let s=(Math.sin(n)>0?-1:1)*.35,c=e,l=t,u=n;for(let e=1;e<=a;e++){let t=r/a;u+=s/a;let n=c+Math.sin(u)*t,d=l-Math.cos(u)*t;p.push([c,l,n,d,3.2*(1-e/(a+1))+.8]),c=n,l=d;let m=e/a,h=(30+i.next()*15)*(1-m*.16);for(let t of e===a?[0,-.8,.8]:i.next()<.8?[-1,1]:[e%2?1:-1]){let e=u+t*(.85+i.next()*.45)+(i.next()-.5)*.3;f.push({x:c+Math.sin(e)*h*.52,y:l-Math.cos(e)*h*.52,rot:e,len:h,age:Math.min(1,.12+m*.4+o*.38+(i.next()-.5)*.5),z:i.next()+m*.6})}}};for(let e=0;e<15;e++){let t=.1+e/15*.82,[n,r]=d(t),a=e%2?1:-1,o=512*(.36*Math.sin(Math.PI*Math.min(1,.28+t*.78))+.05)*(.82+i.next()*.3);m(n,r,a*(1.12-t*.5+(i.next()-.5)*.25),o,Math.max(3,Math.round(o/17)),t)}{let[e,t]=d(.86);m(e,t,.05,51.2,3,1)}for(let e=0;e<24;e++){let[t,n]=d(e/24),[r,i]=d((e+1)/24);p.push([t,n,r,i,7-e*.22])}for(let[e,t,n,a,o]of p)r.shape(r=>(r.moveTo(e,t),r.lineTo(n,a)),`rgba(0,0,0,0)`,.4,.8,{color:G(u,(i.next()-.5)*16),width:o},l);return f.sort((e,t)=>e.z-t.z),f.forEach((e,t)=>{let u=t/f.length,d=e.len*.62,p=Math.min(512-d,Math.max(d,e.x)),m=Math.min(512-d,Math.max(d,e.y)),h=e.age<.5?c(a,o,e.age*2):c(o,s,e.age*2-1);i.next()<.035&&(h=n?`#8a6ab0`:c(h,`#a8803e`,.75)),h=G(h,-20+u*30+(i.next()-.5)*12,(i.next()-.5)*9);let g=e.len*(.36+i.next()*.12);r.shape(t=>Lo(t,p+1.6,m+2.2,e.len,g,e.rot),`rgba(14,20,8,0.34)`,null,1,void 0,l),r.shape(t=>Lo(t,p,m,e.len,g,e.rot),h,.35+u*.55,1,void 0,l),r.shape(t=>{t.save(),t.translate(p,m),t.rotate(e.rot),t.moveTo(0,-e.len/2),t.quadraticCurveTo(g,-e.len*.1,0,e.len/2),t.closePath(),t.restore()},i.next()<.5?`rgba(255,250,205,0.13)`:`rgba(8,16,4,0.17)`,null,1,void 0,l),r.shape(t=>{t.save(),t.translate(p,m),t.rotate(e.rot),t.rect(-.7,-e.len*.44,1.4,e.len*.88),t.restore()},`rgba(226,226,160,0.2)`,null,1,void 0,l)}),Io(r.finish(1.4))}function zo(e=`#3b4f35`,t=71){let n=new yo(512),r=new vo(t),i=e=>[256+Math.sin(e*3.1)*7,512*(.995-e*.965)],a=(e,t,r,i,a,o,s)=>n.shape(n=>{n.moveTo(e,t),n.lineTo(r,i)},`rgba(0,0,0,0)`,s,.8,{color:a,width:o}),o=(t,n,i,o,s,c)=>{let l=Math.hypot(i-t,o-n),u=Math.atan2(o-n,i-t),d=Math.max(5,Math.round(l/3.4));for(let l=0;l<=d;l++){let f=l/d,p=t+(i-t)*f,m=n+(o-n)*f,h=s*(1-f*.35)*(.8+r.next()*.4);for(let t of[-1,1]){let n=u+t*(.55+r.next()*.35),i=Math.max(0,f-.55)*46*c,o=-26+f*22+c*12+i+(r.next()-.5)*20;a(p,m,p+Math.cos(n)*h,m+Math.sin(n)*h,G(e,o,(r.next()-.5)*12+i*.12),2.3,.45+f*.35)}}},s=G(`#5b4a38`,-8);for(let e=0;e<30;e++){let t=.05+(e/30)**.95*.88,[n,c]=i(t),l=e%2?1:-1,u=235.52*(1-t)**.72*Math.min(1,.45+t*4)*(.74+r.next()*.34),d=-Math.PI/2+l*(.86+r.next()*.22),f=n+Math.cos(d)*u,p=Math.max(6,c+Math.sin(d)*u*.9);if(a(n,c,f,p,s,3,.3),u>61.44){let e=Math.round(u/26);for(let t=1;t<e;t++){let i=t/e,a=n+(f-n)*i,s=c+(p-c)*i,l=u*.3*(1-i*.6)*(.7+r.next()*.5),d=Math.atan2(p-c,f-n)+(t%2?1:-1)*(.7+r.next()*.2);o(a,s,a+Math.cos(d)*l,s+Math.sin(d)*l,12,.6+i*.4)}}o(n,c,f,p,14,.75)}let[c,l]=i(1);return o(i(.7)[0],i(.7)[1],c,l,13,1),n.shape(e=>{e.moveTo(251,512),e.quadraticCurveTo(259,256,c,l),e.quadraticCurveTo(265,256,261,512),e.closePath()},s,.5),Io(n.finish(1.2))}function Bo(e=`#4f8f35`,t=81){let n=new yo(512),r=new vo(t),i=e=>256+Math.sin(e*Math.PI*.9)*512*.03;for(let t=0;t<27;t++){let a=.07+t/27*.86,o=512*(1-a),s=i(a),c=Math.sin(Math.PI*Math.min(1,a*.9+.1))**.9*512*.45*(.88+r.next()*.16)+6;for(let t of[-1,1]){let i=t*(1.2-a*.42+(r.next()-.5)*.08),l=Math.sin(i),u=-Math.cos(i),d=Math.max(4,Math.round(c/9)),f=r.next()<.08?26:0;for(let p=0;p<d;p++){let m=(p+.4)/d,h=s+l*c*m+u*-1*m*m*6*t,g=o+u*c*m+m*m*c*.06,_=17.988266666666668*(1-m**1.6*.8)+3;for(let t of[-1,1]){let o=i+t*(1.15-m*.3),s=-22+a*14+m*16+(r.next()-.5)*14;n.shape(e=>Lo(e,h+Math.sin(o)*_*.5,g-Math.cos(o)*_*.5,_,_*.4+1.6,o),G(e,s+f*.6,(r.next()-.5)*10+f),.35+a*.3)}}n.shape(e=>{e.moveTo(s,o),e.lineTo(s+l*c*.95,o+u*c*.95+c*.05)},`rgba(0,0,0,0)`,.6,.6,{color:G(e,8),width:1.5})}}return n.shape(e=>{e.moveTo(252,512);for(let t=0;t<=20;t++)e.lineTo(i(t/20)-4+t/20*3,512*(1-t/20*.98));for(let t=20;t>=0;t--)e.lineTo(i(t/20)+4-t/20*3,512*(1-t/20*.98));e.closePath()},G(`#6a7a3a`,-6),.7),Io(n.finish(1.3))}function Vo(e,t){let[,n]=ho(e),r=n.createImageData(e,e),i=n.createImageData(e,e);for(let n=0;n<e;n++)for(let a=0;a<e;a++){let[o,s,c,l]=t(a/e,n/e),u=(n*e+a)*4;r.data[u]=po(o),r.data[u+1]=po(s),r.data[u+2]=po(c),r.data[u+3]=255,i.data[u]=i.data[u+1]=i.data[u+2]=po(l*255),i.data[u+3]=255}return{size:e,color:r,normal:bo(i,3)}}function Ho(e=`#d9c28e`,t=51){let n=uo(t),r=uo(t+7),[i,a,o]=go(e);return Vo(512,(e,t)=>{let s=fo(n,e,t,3,3),c=(Math.sin((t*14+s*2.2+e*1)*Math.PI*2)*.5+.5)**3,l=fo(n,e+.37,t+.11,2,3),u=fo(r,e,t,64,2),d=.9+c*.12+(l-.5)*.16+(u-.5)*.12;return[i*d,a*d,o*d*.98,.35+c*.35+(u-.5)*.08]})}function Uo(e=`#eef2f7`,t=52){let n=uo(t),r=uo(t+13),[i,a,o]=go(e);return Vo(512,(e,t)=>{let s=fo(n,e,t,3,4),c=Math.sin((e*6+s*1.6)*Math.PI*2)*.5+.5,l=fo(r,e,t,96,1),u=l>.82?(l-.82)*4:0,d=.9+s*.12+c*.03,f=(1-s)*10;return[i*d-f+u*40,a*d-f*.6+u*40,o*d+u*40,.3+s*.5+c*.05]})}let Wo={grass:()=>So(`#6f9240`,1),grassDark:()=>So(`#4d6a38`,2,.4),grassDead:()=>So(`#5a5a4e`,3,.9),dirt:()=>Co(),cobble:()=>wo(),stone:()=>To(`#8d8778`,3,.5),stoneDark:()=>To(`#5d5868`,4,.1),rock:()=>Eo(),wood:()=>Do(),woodDark:()=>Do(`#4a3220`,12),roof:()=>Oo(),roofSlate:()=>Oo(`#59636f`,14),bark:()=>ko(),plaster:()=>Ao(),leaf:()=>jo(`#46582c`,23),leafCorrupt:()=>jo(`#5a4a7a`,24,!0),metal:()=>Mo(),metalDark:()=>Mo(`#3a3a44`,30),leather:()=>Po(),cloth:()=>No(`#8a7a6a`),clothLight:()=>No(`#e6e0d8`,32),cape:()=>Fo(),sand:()=>Ho(),snow:()=>Uo(),swamp:()=>So(`#4e5a30`,53,.6),leafCard:()=>Ro(),frondCard:()=>Bo(`#566f34`,81),leafCardCorrupt:()=>Ro([`#3a304e`,`#54466c`,`#77659a`],62,!0),pineCard:()=>zo(`#48552f`,71)},Go=/* @__PURE__ */ new Set([`leafCard`,`leafCardCorrupt`,`pineCard`,`frondCard`]);function Ko(e,t,n){return new Promise((r,i)=>{let a=setTimeout(()=>r(n),t);e.then(r,i).finally(()=>clearTimeout(a))})}function qo(e,t){return Ko(new Promise(n=>{try{if(typeof indexedDB>`u`)return n(null);let r=indexedDB.open(e,1);r.onupgradeneeded=()=>r.result.createObjectStore(t),r.onsuccess=()=>n(r.result),r.onerror=()=>n(null),r.onblocked=()=>n(null)}catch{n(null)}}),4e3,null)}let Jo=`painted`,Yo=()=>qo(`eoc-textures`,Jo),Xo=e=>`${e}@11`;async function Zo(e){let t=await Yo();return t?Ko(new Promise(n=>{try{let r=t.transaction(Jo,`readonly`).objectStore(Jo).get(Xo(e));r.onsuccess=()=>{let e=r.result;if(!e||!e.color||!e.normal)return n(null);n({size:e.size,color:new ImageData(new Uint8ClampedArray(e.color),e.size,e.size),normal:new ImageData(new Uint8ClampedArray(e.normal),e.size,e.size)})},r.onerror=()=>n(null)}catch{n(null)}}),8e3,null):null}async function Qo(e,t){let n=await Yo();n&&await new Promise(r=>{try{let i=n.transaction(Jo,`readwrite`),a={size:t.size,color:t.color.data.buffer.slice(0),normal:t.normal.data.buffer.slice(0)};i.objectStore(Jo).put(a,Xo(e)),i.oncomplete=()=>r(),i.onerror=()=>r(),i.onabort=()=>r()}catch{r()}})}function $o(){let[e,t]=ho(64),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,0.65)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new Jr(e)}function es(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function ts(){let[e,t]=es(128,16),n=t.createImageData(128,16);for(let e=0;e<128;e++){let t=e/127,r=t<.8?(t/.8)**1.6:1-((t-.8)/.2)**2,i=.5+6.5*r;for(let t=0;t<16;t++){let a=Math.abs(t-15/2)/i,o=Math.max(0,1-a*a)*r,s=(t*128+e)*4;n.data[s]=n.data[s+1]=n.data[s+2]=255,n.data[s+3]=Math.round(255*Math.min(1,o*1.25))}}return t.putImageData(n,0,0),new Jr(e)}function ns(){let[e,t]=es(256,64),n=t.createImageData(256,64);for(let e=0;e<256;e++){let t=e/255,r=Math.sin(Math.PI*t)**1.4,i=39.68-(1-(2*t-1)**2)*14,a=1+15*r;for(let t=0;t<64;t++){let o=(t-i)/a,s=o<0?Math.max(0,1-(-o)**6):Math.max(0,1-o*o*.9)*(1-o*.4),c=Math.max(0,1-Math.abs(o+.55)*3)*r,l=(t*256+e)*4,u=Math.min(255,200+55*c);n.data[l]=n.data[l+1]=n.data[l+2]=u,n.data[l+3]=Math.round(255*Math.min(1,Math.max(0,s)*r*1.1+c*.4))}}return t.putImageData(n,0,0),new Jr(e)}function rs(){let[e,t]=ho(128),n=uo(77),r=t.createImageData(128,128);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let i=(t/128-.5)*2,a=1-e/128,o=.75*(1-a*a)+.1,s=fo(n,t/128,e/128,3,3),c=Math.abs(i)/o,l=mo((1-c)*1.5-(s-.5)*.6)*mo(1-a*.25)*mo(a*6),u=(e*128+t)*4,d=mo(1-c*1.6)*(1-a*.5);r.data[u]=255,r.data[u+1]=110+d*140,r.data[u+2]=20+d*190,r.data[u+3]=l*255}t.putImageData(r,0,0);let i=new Jr(e);return i.colorSpace=xe,i}function is(){let[e,t]=ho(256);t.translate(128,128),t.strokeStyle=`#fff`,t.lineWidth=5,t.beginPath(),t.arc(0,0,117.76,0,Math.PI*2),t.stroke(),t.lineWidth=2,t.beginPath(),t.arc(0,0,92.16,0,Math.PI*2),t.stroke();let n=new vo(5);for(let e=0;e<16;e++){let r=e/16*Math.PI*2;t.save(),t.rotate(r),t.translate(104.96,0),t.lineWidth=2.5,t.beginPath();let i=2+Math.floor(n.next()*3);for(let e=0;e<i;e++)t.moveTo((n.next()-.5)*8,(n.next()-.5)*10),t.lineTo((n.next()-.5)*8,(n.next()-.5)*10);t.stroke(),t.restore()}for(let e=0;e<6;e++){let n=e/6*Math.PI*2;t.beginPath(),t.moveTo(Math.cos(n)*256*.36,Math.sin(n)*256*.36),t.lineTo(Math.cos(n+Math.PI*2/3)*256*.36,Math.sin(n+Math.PI*2/3)*256*.36),t.lineWidth=1.5,t.stroke()}return new Jr(e)}function as(){let[e,t]=ho(128),n=new vo(97);for(let e=0;e<16;e++){let e=n.next()*Math.PI*2,r=n.next()**.8*128*.22,i=64+Math.cos(e)*r,a=64+Math.sin(e)*r,o=128*(.14+n.next()*.14),s=t.createRadialGradient(i-o*.2,a-o*.25,o*.1,i,a,o),c=225+Math.round(n.next()*25);s.addColorStop(0,`rgba(${c},${c},${c},0.55)`),s.addColorStop(.6,`rgba(${c-40},${c-40},${c-40},0.28)`),s.addColorStop(1,`rgba(120,120,120,0)`),t.fillStyle=s,t.beginPath(),t.arc(i,a,o,0,Math.PI*2),t.fill()}let r=t.getImageData(0,0,128,128);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let n=Math.hypot(t-64,e-64)/64,i=(e*128+t)*4+3;r.data[i]=r.data[i]*Math.max(0,Math.min(1,(1-n)*2.2))}return t.putImageData(r,0,0),new Jr(e)}function os(e){return`./${e}?v=${{"models/LICENSE.txt":`377de794`,"models/anims.glb":`035b20f6`,"models/kit_f.glb":`f6e23068`,"models/kit_m.glb":`fa40f657`,"models/animals/Deer.glb":`edc6abd0`,"models/animals/Fox.glb":`207909f0`,"models/animals/Horse.glb":`516295f0`,"models/animals/Horse_White.glb":`eb8dacdb`,"models/animals/Parasaurolophus.glb":`9359ff91`,"models/animals/Stag.glb":`62551823`,"models/animals/Stegosaurus.glb":`d626f0f0`,"models/animals/TRex.glb":`f792ed4a`,"models/animals/Triceratops.glb":`2418ddc3`,"models/animals/Velociraptor.glb":`b7bc6702`,"models/animals/Wolf.glb":`ba0699c0`,"models/cast/b-arreos-negro.cast":`87de7e9f`,"models/cast/b-arreos.cast":`32c7ae1c`,"models/cast/b-caballo.cast":`2a3c041d`,"models/cast/b-cierva.cast":`72334d2b`,"models/cast/b-ciervo.cast":`a4c1e254`,"models/cast/b-estego.cast":`50e24600`,"models/cast/b-leon.cast":`fb1c585a`,"models/cast/b-lobo.cast":`1ebd912c`,"models/cast/b-parasaurio.cast":`6ad89097`,"models/cast/b-raptor.cast":`ea1045b0`,"models/cast/b-reina.cast":`2be416b7`,"models/cast/b-rex.cast":`96e7f961`,"models/cast/b-roble.cast":`5e8842e4`,"models/cast/b-trice.cast":`73d0d20e`,"models/cast/b-zorro.cast":`deb95b82`,"models/cast/bram.cast":`76dd8025`,"models/cast/ciel.cast":`f2911fdb`,"models/cast/e-caballero.cast":`9cafba59`,"models/cast/ev-hueco.cast":`ceae6de2`,"models/cast/ev-mascara.cast":`9eaf660e`,"models/cast/ev-rey.cast":`d0ab8671`,"models/cast/ev-yelmo.cast":`3b7d7845`,"models/cast/g-antiguo.cast":`49cec91e`,"models/cast/g-centinela.cast":`80e4bb2b`,"models/cast/g-coloso.cast":`9fdaa292`,"models/cast/g-eco.cast":`91343466`,"models/cast/g-estelar.cast":`ad103428`,"models/cast/g-hielo.cast":`28c0162b`,"models/cast/g-juncos.cast":`814cbfde`,"models/cast/g-magma.cast":`3ed651d8`,"models/cast/h-abrigo.cast":`50afe935`,"models/cast/h-caftan.cast":`692ef40d`,"models/cast/h-chaleco.cast":`4b80c203`,"models/cast/h-guardia.cast":`cd412e96`,"models/cast/h-habito.cast":`8d023cec`,"models/cast/h-harapos.cast":`649205a3`,"models/cast/h-labriego.cast":`f8f27129`,"models/cast/h-mandil.cast":`a910b685`,"models/cast/hv-boina.cast":`9feedec9`,"models/cast/hv-casco.cast":`6a29fd37`,"models/cast/hv-casco2.cast":`31289889`,"models/cast/hv-casio.cast":`6ef34445`,"models/cast/hv-ermitano.cast":`baec21b6`,"models/cast/hv-fraile.cast":`6f79cc44`,"models/cast/hv-gorra.cast":`a5fa44bc`,"models/cast/hv-haldor.cast":`86e77f9b`,"models/cast/hv-marino.cast":`347c9f49`,"models/cast/hv-orm.cast":`748a9cc1`,"models/cast/hv-paja.cast":`c0998e4d`,"models/cast/hv-pieles.cast":`20895d00`,"models/cast/hv-rizos.cast":`01df699c`,"models/cast/hv-sabio.cast":`c1c4df9f`,"models/cast/hv-sombra.cast":`b856c34f`,"models/cast/hv-torvald.cast":`29433210`,"models/cast/hv-turbante.cast":`eebd4612`,"models/cast/hv-ulf.cast":`d585627c`,"models/cast/isolde.cast":`4aa59ead`,"models/cast/kael.cast":`4ffba7bf`,"models/cast/m-caza.cast":`bf5eb097`,"models/cast/m-corpino.cast":`460fdbbc`,"models/cast/m-delantal.cast":`3c97bcd4`,"models/cast/m-habito.cast":`0b9225ce`,"models/cast/m-monta.cast":`1d38d4db`,"models/cast/mv-cola.cast":`1a09b1d5`,"models/cast/mv-larga.cast":`94e8b9ba`,"models/cast/mv-mono.cast":`377b13ff`,"models/cast/mv-paja.cast":`c06c26fc`,"models/cast/mv-panuelo.cast":`a175a9fc`,"models/cast/mv-plata.cast":`783fc165`,"models/cast/mv-recogido.cast":`8a7aca2c`,"models/cast/mv-toca.cast":`608488ab`,"models/cast/mv-trenzas.cast":`fa376bca`,"models/cast/n-bluson.cast":`c9d41092`,"models/cast/n-vestido.cast":`1a6149e0`,"models/cast/nv-corto.cast":`88d400fa`,"models/cast/nv-liane.cast":`c8648029`,"models/cast/p-h-abrigo.cast":`d7380d96`,"models/cast/p-h-caftan.cast":`c2aa70e6`,"models/cast/p-h-chaleco.cast":`c1af1abe`,"models/cast/p-h-habito.cast":`a40ebe6c`,"models/cast/p-h-harapos.cast":`0f8f0f83`,"models/cast/p-h-labriego.cast":`85ec29eb`,"models/cast/p-h-mandil.cast":`1871da02`,"models/cast/p-m-caza.cast":`a0d2341e`,"models/cast/p-m-corpino.cast":`27668e1d`,"models/cast/p-m-delantal.cast":`a9d4852c`,"models/cast/p-m-habito.cast":`d4b6c8c1`,"models/cast/p-m-monta.cast":`90168be6`,"models/cast/p-n-bluson.cast":`69bebea0`,"models/cast/p-n-vestido.cast":`b7119317`,"models/cast/rv-cervato.cast":`e54dad5d`,"models/cast/rv-cierva.cast":`43d44670`,"models/cast/rv-ciervo.cast":`97f9a318`,"models/cast/rv-graja.cast":`15c143f5`,"models/cast/rv-grajo.cast":`380b079b`,"models/cast/rv-topa.cast":`f32299fe`,"models/cast/rv-topo.cast":`860cee77`,"models/cast/rv-triton.cast":`18a38701`,"models/cast/rv-tritona.cast":`170e2ef8`,"models/cast/rv-tritoncita.cast":`9b70cdec`,"models/cast/t-capacete.cast":`ae1204d5`,"models/cast/t-echada.cast":`09057764`,"models/cast/t-panuelo.cast":`7dd7838e`,"models/cast/t-toca.cast":`b8de7f2b`,"models/cast/x-bronce.cast":`319fa774`,"models/cast/x-cara-cristal.cast":`06b32457`,"models/cast/x-cara-estrella.cast":`106a8d2e`,"models/cast/x-careta.cast":`57734100`,"models/cast/x-cristal.cast":`0b0ef092`,"models/cast/x-estrella.cast":`8d093dda`,"models/cast/x-rey-sal.cast":`208ae83f`,"models/cast/x-sal.cast":`ddd830d2`,"models/people/bram.eop":`d8971173`,"models/people/ciel.eop":`bbaed073`,"models/people/comun.eop":`fe69fd93`,"models/people/coro-ada.eop":`bdd2c77e`,"models/people/coro-ivo.eop":`2c8e6c1f`,"models/people/coro-leo.eop":`a7dc79a0`,"models/people/coro-mila.eop":`7ab4d553`,"models/people/coro-nils.eop":`a96a12d2`,"models/people/coro-otto.eop":`1de928b9`,"models/people/coro-runa.eop":`2c35bfcf`,"models/people/coro-sol.eop":`3ef47a45`,"models/people/coro-teo.eop":`4f51857d`,"models/people/coro-vera.eop":`6509798e`,"models/people/edric.eop":`b1653503`,"models/people/haldor.eop":`dcd9a667`,"models/people/hebras.webp":`38cdc1f2`,"models/people/ilse.eop":`a6f1c55b`,"models/people/isolde.eop":`3b534b0a`,"models/people/kael.eop":`72b7c747`,"models/people/lia.eop":`db4fbd93`,"models/people/mara.eop":`2082d3f4`,"models/people/nela.eop":`0b99c707`,"models/people/nina-mayor.eop":`06917038`,"models/people/nina-menor.eop":`ec817a3a`,"models/people/ojo.webp":`0866fb6a`,"models/people/orm.eop":`82855140`,"models/people/poros.webp":`8f9977a3`,"models/tex/face_f.webp":`50e43eca`,"models/tex/face_f_natural.webp":`c5b4b58f`,"models/tex/face_f_pecas.webp":`15a3a801`,"models/tex/face_m.webp":`e4ef25ad`,"models/tex/face_m_curtido.webp":`00a7b332`,"models/tex/face_m_pecas.webp":`2dab9442`,"models/tex/face_nina.webp":`aeeb61e3`,"models/tex/face_nino.webp":`fbe38de5`,"models/tex/face_vieja.webp":`d8604b24`,"models/tex/face_viejo.webp":`23cedf61`,"models/tex/peasant_2.webp":`c18d064a`,"models/tex/ranger_3.webp":`cda2d927`,"models/people/pieles/bram.webp":`1a3d762e`,"models/people/pieles/ciel.webp":`26275982`,"models/people/pieles/isolde.webp":`7b1ebcfe`,"models/people/pieles/kael.webp":`91396f12`,"models/people/pieles/v-curtido.webp":`d0e33c47`,"models/people/pieles/v-hombre.webp":`b7102f00`,"models/people/pieles/v-mujer.webp":`7f80106e`,"models/people/pieles/v-nino.webp":`8582e009`,"models/people/pieles/v-pecas.webp":`d279b6c9`,"models/people/pieles/v-vieja.webp":`964af54f`,"models/people/pieles/v-viejo.webp":`d2ab41a9`,"audio/LICENSE.txt":`cd5e98a7`,"audio/amb.mp3":`09777e97`,"audio/anvil.mp3":`b3dff75a`,"audio/banks.json":`90d689db`,"audio/bassDrum.mp3":`6f15a548`,"audio/bassoon.mp3":`61a4f074`,"audio/cellos.mp3":`2d04cf77`,"audio/cellosPizz.mp3":`16cabd74`,"audio/cellosSpic.mp3":`0871e89c`,"audio/cellosTrem.mp3":`8fe2ff60`,"audio/choirAh.mp3":`91417bb8`,"audio/choirOo.mp3":`547468df`,"audio/clash.mp3":`28b58b62`,"audio/contrabass.mp3":`99b2303e`,"audio/contrabassPizz.mp3":`e94806c7`,"audio/contrabassSpic.mp3":`f769b3c3`,"audio/danTranh.mp3":`990bd39e`,"audio/darbuka.mp3":`3c8c1e67`,"audio/flute.mp3":`85c95eb6`,"audio/folkHarp.mp3":`169761cd`,"audio/frameDrum.mp3":`9ceee66f`,"audio/fx.mp3":`7dc85164`,"audio/giant.mp3":`c9e666cb`,"audio/glock.mp3":`e07451b2`,"audio/gong.mp3":`18e225e1`,"audio/handChimes.mp3":`5c30b9b5`,"audio/harp.mp3":`fd01cb99`,"audio/horns.mp3":`b10847f5`,"audio/hornsStac.mp3":`d34cc010`,"audio/lute.mp3":`d1106751`,"audio/markTree.mp3":`e1c05d5d`,"audio/oboe.mp3":`7c82f099`,"audio/ocarina.mp3":`d3181c03`,"audio/recorderAlto.mp3":`b93e031b`,"audio/recorderTenor.mp3":`2f17c911`,"audio/scene.mp3":`19585710`,"audio/shaker.mp3":`13fc2bbd`,"audio/snare.mp3":`7c8bbbea`,"audio/susCymbal.mp3":`b5353e79`,"audio/tambourine.mp3":`58c8d5ea`,"audio/timpani.mp3":`5bf686fc`,"audio/toms.mp3":`c2908d1b`,"audio/trombones.mp3":`dffa8902`,"audio/trombonesStac.mp3":`e7c0d38e`,"audio/trumpets.mp3":`34f07b86`,"audio/trumpetsStac.mp3":`91a63663`,"audio/tuba.mp3":`e856a657`,"audio/tubular.mp3":`03aad7f6`,"audio/vibesBowed.mp3":`f42494c4`,"audio/violas.mp3":`d347c00a`,"audio/violasSpic.mp3":`6c2f59df`,"audio/violins.mp3":`fb60127b`,"audio/violinsPizz.mp3":`d0f7ec67`,"audio/violinsSpic.mp3":`f589b904`,"audio/violinsTrem.mp3":`2410aee3`,"audio/esfuerzos/bram-dolor-1.mp3":`571fd60b`,"audio/esfuerzos/bram-dolor-2.mp3":`9ab09c35`,"audio/esfuerzos/bram-fuerte-1.mp3":`8ca10746`,"audio/esfuerzos/bram-golpe-1.mp3":`3fd6d8c0`,"audio/esfuerzos/bram-golpe-2.mp3":`06c1096a`,"audio/esfuerzos/bram-golpe-3.mp3":`b055d86e`,"audio/esfuerzos/ciel-dolor-1.mp3":`3f5b84fd`,"audio/esfuerzos/ciel-dolor-2.mp3":`7e4d436b`,"audio/esfuerzos/ciel-fuerte-1.mp3":`34f747d9`,"audio/esfuerzos/ciel-golpe-1.mp3":`16a2b939`,"audio/esfuerzos/ciel-golpe-2.mp3":`fa92a4e9`,"audio/esfuerzos/ciel-golpe-3.mp3":`069916d6`,"audio/esfuerzos/index.json":`2b5e5b5c`,"audio/esfuerzos/isolde-dolor-2.mp3":`6f0634f3`,"audio/esfuerzos/isolde-fuerte-1.mp3":`e4491ab2`,"audio/esfuerzos/isolde-golpe-1.mp3":`f7c48430`,"audio/esfuerzos/isolde-golpe-2.mp3":`b4cce353`,"audio/esfuerzos/isolde-golpe-3.mp3":`45dfc23f`,"audio/esfuerzos/kael-dolor-1.mp3":`76cc5886`,"audio/esfuerzos/kael-dolor-2.mp3":`b8fbb06c`,"audio/esfuerzos/kael-fuerte-1.mp3":`09f85db3`,"audio/esfuerzos/kael-golpe-1.mp3":`e9f25734`,"audio/esfuerzos/kael-golpe-2.mp3":`446a7867`,"audio/esfuerzos/kael-golpe-3.mp3":`45826e3a`,"audio/voz/index.json":`9f7e7ab6`,"textures/LICENSE.txt":`0a75a7bf`,"textures/bark_arm.webp":`373914cc`,"textures/bark_color.webp":`1011fe60`,"textures/bark_normal.webp":`4f493f91`,"textures/cobble_arm.webp":`ca1e0026`,"textures/cobble_color.webp":`5e92f3cc`,"textures/cobble_normal.webp":`e6066265`,"textures/dirt_arm.webp":`3f854455`,"textures/dirt_color.webp":`31f7cd5f`,"textures/dirt_normal.webp":`a666a9d3`,"textures/grass_arm.webp":`3dc6ab43`,"textures/grass_color.webp":`8de41552`,"textures/grass_normal.webp":`ade2b741`,"textures/manifest.json":`dce9f967`,"textures/plaster_arm.webp":`bac4d72c`,"textures/plaster_color.webp":`78bd1e7e`,"textures/plaster_normal.webp":`7605d1af`,"textures/rock_arm.webp":`9e60b6ef`,"textures/rock_color.webp":`2ff36996`,"textures/rock_normal.webp":`8ddf0f6a`,"textures/roofSlate_arm.webp":`3c607b56`,"textures/roofSlate_color.webp":`c29fc743`,"textures/roofSlate_normal.webp":`23b6d0cc`,"textures/roof_arm.webp":`5072068b`,"textures/roof_color.webp":`4735c983`,"textures/roof_normal.webp":`fffa6d0b`,"textures/sand_arm.webp":`8f0f2fad`,"textures/sand_color.webp":`07ae0aa3`,"textures/sand_normal.webp":`d195cecc`,"textures/scans_color.jpg":`42e4673e`,"textures/scans_detail.jpg":`d22b3b21`,"textures/snow_arm.webp":`8b56edc9`,"textures/snow_color.webp":`c6d13f26`,"textures/snow_normal.webp":`7fce9458`,"textures/stoneDark_arm.webp":`a58397d7`,"textures/stoneDark_color.webp":`476902a0`,"textures/stoneDark_normal.webp":`74f2d2e4`,"textures/stoneTrim_arm.webp":`fc895fa5`,"textures/stoneTrim_color.webp":`88aa6ef9`,"textures/stoneTrim_normal.webp":`9b32f43c`,"textures/stone_arm.webp":`433d9cca`,"textures/stone_color.webp":`a05db96b`,"textures/stone_normal.webp":`2085bc72`,"textures/woodDark_arm.webp":`1b7e0ed8`,"textures/woodDark_color.webp":`1f47e7ad`,"textures/woodDark_normal.webp":`df5f4eca`,"textures/woodDoor_arm.webp":`c7e8704d`,"textures/woodDoor_color.webp":`88723c8c`,"textures/woodDoor_normal.webp":`2f13be0d`,"textures/wood_arm.webp":`911c8b3e`,"textures/wood_color.webp":`b1c6c1cd`,"textures/wood_normal.webp":`8a914896`,"retratos/bram.webp":`69c9c683`,"retratos/cartel-fondo.jpg":`16136204`,"retratos/cartel-heroes.webp":`da18a588`,"retratos/ciel.webp":`d4a0a0e2`,"retratos/isolde.webp":`affcf952`,"retratos/kael.webp":`139dfa54`,"retratos/objetos/ambar.webp":`ce925088`,"retratos/objetos/arco-corto.webp":`8e8e50f3`,"retratos/objetos/arco-escarcha.webp":`0b2e9eaa`,"retratos/objetos/arco-largo.webp":`b23bd160`,"retratos/objetos/arco.webp":`7436898a`,"retratos/objetos/baculo-tormenta.webp":`65816409`,"retratos/objetos/baston.webp":`a62cb9da`,"retratos/objetos/bomba.webp":`de7481e0`,"retratos/objetos/brazal.webp":`566859df`,"retratos/objetos/bronce.webp":`c395c8d3`,"retratos/objetos/brujula.webp":`54a012c6`,"retratos/objetos/campana.webp":`7f0c74ae`,"retratos/objetos/campanilla.webp":`ef1a6b7c`,"retratos/objetos/cartas-abuelo.webp":`a0053409`,"retratos/objetos/cetro-campanas.webp":`f40c6c78`,"retratos/objetos/cofre-abierto.webp":`6bda6cc9`,"retratos/objetos/cofre-grande.webp":`93cdade1`,"retratos/objetos/cofre.webp":`f6895d18`,"retratos/objetos/colmillo.webp":`d54fec51`,"retratos/objetos/contenedor-corazon.webp":`13a006c2`,"retratos/objetos/corona.webp":`9ccfbe43`,"retratos/objetos/cristal.webp":`1175c8ed`,"retratos/objetos/cuerda.webp":`049235e7`,"retratos/objetos/cuerno.webp":`5cd5f0d5`,"retratos/objetos/daga.webp":`ba67a5cc`,"retratos/objetos/dagas-gemelas.webp":`018f3f2e`,"retratos/objetos/diapason.webp":`b9fa9524`,"retratos/objetos/espada-larga.webp":`7864489c`,"retratos/objetos/espada.webp":`5dfc7022`,"retratos/objetos/espejo.webp":`f18fbb09`,"retratos/objetos/filo-alba.webp":`88ba60b7`,"retratos/objetos/fragmento-corazon.webp":`f7f360bf`,"retratos/objetos/gancho.webp":`cb465bd0`,"retratos/objetos/hacha.webp":`cac0ae54`,"retratos/objetos/hogaza.webp":`283993c8`,"retratos/objetos/lampara.webp":`e78a4495`,"retratos/objetos/lanza.webp":`556a6c4e`,"retratos/objetos/llave-jefe.webp":`764a6df6`,"retratos/objetos/llave-pequena.webp":`af5304cf`,"retratos/objetos/manivela.webp":`bd3c3b90`,"retratos/objetos/manzana.webp":`5676651b`,"retratos/objetos/mapa-mazmorra.webp":`31d9d9bb`,"retratos/objetos/martillo.webp":`b36340ce`,"retratos/objetos/maza-rey.webp":`dcb4b5ea`,"retratos/objetos/pan.webp":`44d82fb9`,"retratos/objetos/perla.webp":`cda72657`,"retratos/objetos/pez.webp":`d5e26959`,"retratos/objetos/piedra-eco.webp":`1ddf6e9f`,"retratos/objetos/pluma.webp":`379007f2`,"retratos/objetos/pocion-mana.webp":`83437fc9`,"retratos/objetos/pocion-vida.webp":`0918ce08`,"retratos/objetos/saco-sal.webp":`01d94a55`,"retratos/objetos/seta.webp":`e5d33532`,"retratos/objetos/trampa-brann.webp":`18887827`,"retratos/objetos/varita-cristal.webp":`f8b925e9`}[e]??`24.1.1`}`}let ss=[`stone`,`stoneDark`,`stoneTrim`,`plaster`,`roof`,`roofSlate`,`wood`,`woodDark`,`woodDoor`,`bark`,`rock`,`grass`,`sand`,`snow`,`dirt`,`cobble`];var cs=class{sets=/* @__PURE__ */ new Map;loading=null;maxSize=0;preload(e){return this.loading||=(async()=>{let t=new no,n=0,r=ss.length*3,i=async(i,a)=>{let o=os(`textures/${i}_${a}.webp`),s=this.maxSize>0?await this.loadScaled(o,a===`color`?1024:512):await t.loadAsync(o);return s.wrapS=s.wrapT=oe,s.anisotropy=4,a===`color`&&(s.colorSpace=xe),e?.(++n/r),s};try{return await Promise.all(ss.map(async e=>{let[t,n,r]=await Promise.all([i(e,`color`),i(e,`normal`),i(e,`arm`)]);this.sets.set(e,{map:t,normal:n,arm:r})})),!0}catch(e){return console.warn(`Texturas escaneadas no disponibles; se usan las pintadas.`,e),!1}})(),this.loading}async loadScaled(e,t){let n=await(await fetch(e)).blob(),r=Math.min(this.maxSize,t),i={imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`},a=new Ot(await createImageBitmap(n,r<t?{...i,resizeWidth:r,resizeHeight:r,resizeQuality:`high`}:i));return a.flipY=!1,a.needsUpdate=!0,a}all(){return[...this.sets.values()].flatMap(e=>[e.map,e.normal,e.arm])}get(e){return this.sets.get(e)??null}};function ls(e,t,n){e.addEventListener(`contextrestored`,()=>{t(),n&&(n.needsUpdate=!0)})}let us={stoneTrim:`stone`,woodDoor:`wood`},ds=new Set(ss),fs={glow:()=>$o(),flame:()=>rs(),rune:()=>is(),smoke:()=>as(),streak:()=>ts(),slash:()=>ns()};function ps(e,t=8,n=!1){let r=(n,r)=>{let i=n.data,a=new qr(r?new Uint8Array(i):new Uint8Array(i.buffer,i.byteOffset,i.byteLength),e.size,e.size);return a.flipY=!0,a.generateMipmaps=!0,a.minFilter=de,a.magFilter=ue,a.wrapS=a.wrapT=oe,a.anisotropy=t,a.needsUpdate=!0,a},i=r(e.color,n);return i.colorSpace=xe,{map:i,normal:r(e.normal,!1)}}let ms=[`leafCard`,`leafCardCorrupt`,`pineCard`,`frondCard`,`leather`,`bark`,`wood`,`woodDark`,`metal`,`metalDark`,`clothLight`];var hs=class{painted=/* @__PURE__ */ new Map;sprites=/* @__PURE__ */ new Map;preloading=null;sources=/* @__PURE__ */ new Map;scanned=new cs;scannedWanted=(()=>{try{return typeof localStorage<`u`&&localStorage.getItem(`eoc.debug.scanned`)===`1`}catch{return!1}})();get(e){let t=this.handles.get(e);if(t)return t;let n=this.scanned.get(e),r=us[e],i=()=>this.painted_(r??e),a=n?{...n,id:e}:{id:e,get map(){return i().map},get normal(){return i().normal}};return(n||!ds.has(e))&&this.handles.set(e,a),a}handles=/* @__PURE__ */ new Map;paintedOnly(e){return this.painted_(e)}painted_(e){let t=this.painted.get(e);return t||(t=ps(Wo[e](),8,Go.has(e)),this.painted.set(e,t),this.sources.set(e,`main`)),t}sprite(e){let t=this.sprites.get(e);if(!t){let n=fs[e](),r=n.image;ls(r,()=>{let t=r.getContext(`2d`);t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,r.width,r.height),t.drawImage(fs[e]().image,0,0)},n),t=n,this.sprites.set(e,t)}return t}preload(e){return this.preloading||=Promise.all([this.doPreload(e),this.scannedWanted?this.scanned.preload():Promise.resolve(!1)]).then(()=>void 0).finally(()=>this.preloading=null),this.preloading}async doPreload(e){let t=ms.filter(e=>!this.painted.has(e)),n=Object.keys(fs),r=t.length+n.length,i=0,a=(t,n,a)=>{this.painted.has(t)||(this.painted.set(t,ps(n,8,Go.has(t))),this.sources.set(t,a)),i++,e?.(i,r,t)},o=await Promise.all(t.map(async e=>[e,await Zo(e)])),s=[];for(let[e,t]of o)t?a(e,t,`cache`):s.push(e),await gs();if(s.length>0){let e=await this.paintInWorkers(s,(e,t)=>{a(e,t,`worker`),Qo(e,t)});for(let t of e){let e=Wo[t]();a(t,e,`main`),Qo(t,e),await gs()}}for(let t of n)this.sprite(t),i++,e?.(i,r,t)}paintInWorkers(e,t){return new Promise(n=>{if(typeof Worker>`u`||typeof OffscreenCanvas>`u`)return n(e);let r=[...e],i=[],a=/* @__PURE__ */ new Map,o=[],s=0,c=Math.max(1,Math.min(4,(navigator.hardwareConcurrency||2)-1,r.length)),l=()=>{if(!(r.length>0||a.size>0)){for(let e of o)e.terminate();n(i)}},u=e=>{let t=r.shift();if(t===void 0)return l();let n=++s;a.set(n,t),e.postMessage({id:t,job:n})};for(let e=0;e<c;e++){let e;try{e=new Worker(new URL(
/* @vite-ignore */
new URL(`TextureWorker-BJ-d_Xqq.js`,self.location.href).href,``+self.location.href),{type:`module`})}catch{continue}o.push(e),e.onmessage=n=>{let r=n.data,o=a.get(r.job);a.delete(r.job),o!==void 0&&(r.error===void 0?t(o,{size:r.size,color:new ImageData(new Uint8ClampedArray(r.color),r.size,r.size),normal:new ImageData(new Uint8ClampedArray(r.normal),r.size,r.size)}):i.push(o)),u(e)},e.onerror=()=>{for(let e of a.values())i.push(e);a.clear(),i.push(...r.splice(0)),e.terminate(),l()},u(e)}o.length===0&&n(e)})}get ready(){return this.painted.size>=Object.keys(Wo).length}dispose(){for(let e of this.painted.values())e.map.dispose(),e.normal.dispose();for(let e of this.sprites.values())e.dispose();this.painted.clear(),this.sprites.clear()}};let gs=()=>new Promise(e=>setTimeout(e,0)),_s=new hs,vs=new A(.45,.6,-.35).normalize().clone();vs.x,vs.y,vs.z,[0,1,2,3].map(()=>({x:0,y:0,z:0,w:0}));function ys(e){e.fragmentShader.startsWith(`#define EOC_BURNS`)||(e.fragmentShader=`#define EOC_BURNS\n${e.fragmentShader}`)}function bs(e,t,n,r,i,a,o,s,c=0){let l=e=>new M(e);return{zenith:l(e),horizon:l(t),sun:l(n),skyLight:l(r),groundLight:l(i),cloud:l(a),cloudShade:l(o),cover:s,stars:c}}bs(`#2f72d6`,`#bcd9f2`,`#ffe9c4`,`#c4d6ee`,`#a39a6e`,`#ffffff`,`#9fb0c8`,.46),bs(`#2d70d2`,`#c2dcee`,`#ffe8c0`,`#c4d6ec`,`#a69c6c`,`#ffffff`,`#a4b2c6`,.42),bs(`#4a5068`,`#aaa29e`,`#ffd2a0`,`#9c948e`,`#3e3430`,`#d8d0ca`,`#7e7470`,.66),bs(`#3a3a5a`,`#a89a98`,`#ffd8b0`,`#9a94a8`,`#4a4048`,`#d8d0d8`,`#7a7284`,.45),bs(`#02020a`,`#0a0a14`,`#ffffff`,`#a4a6ba`,`#c0c0c8`,`#101018`,`#08080c`,0,1),bs(`#141220`,`#2a2834`,`#8a84a8`,`#3a3848`,`#1e1c24`,`#3a3844`,`#14121c`,.85,.5),bs(`#5a8ad0`,`#d8e4ee`,`#fff4e4`,`#c4d8f0`,`#a8b8c8`,`#ffffff`,`#aab8cc`,.4,.15),bs(`#1c2748`,`#5a6690`,`#c8d0ec`,`#8294c4`,`#3e5248`,`#7a84a4`,`#343c58`,.9),bs(`#4a8cc0`,`#bfdcc4`,`#ffecc0`,`#a4ccbc`,`#55703f`,`#f0f6e8`,`#8ea89a`,.58),bs(`#3478cc`,`#b8d6e6`,`#ffeccc`,`#bccfe2`,`#8a8a5c`,`#f8fbff`,`#94a8bc`,.5),bs(`#5d84a8`,`#b9c8b0`,`#f4ecc8`,`#a8bcb0`,`#5f6640`,`#e8eee4`,`#8a9a98`,.62),bs(`#2c7ade`,`#bfe0f4`,`#ffeed0`,`#c6daee`,`#c0ae80`,`#ffffff`,`#a8b8cc`,.3),bs(`#3f86dc`,`#ecd9b4`,`#ffeac0`,`#cfdcf0`,`#b09a6a`,`#fffaf0`,`#c4b8a8`,.18),bs(`#3f7ed4`,`#cfe2f4`,`#fff2e0`,`#bcd6f6`,`#a8b4c4`,`#ffffff`,`#aab8cc`,.5),bs(`#6a7894`,`#c8beb0`,`#ffd8b0`,`#b0b0b8`,`#5a5040`,`#e4ddd6`,`#8a8590`,.6),bs(`#5a7aa8`,`#c8ccc8`,`#fff0d8`,`#b4c0cc`,`#6a6a58`,`#f0f0f0`,`#98a0ac`,.5),bs(`#34364a`,`#7c7a80`,`#e0d4f0`,`#8a8a98`,`#46423e`,`#9e9aa6`,`#54505c`,.7,.6),bs(`#343b4c`,`#868a96`,`#ece2e6`,`#9298a6`,`#4d4840`,`#aaa8b0`,`#555665`,.72,.82);let xs={value:new kt(0,0,0,0)},Ss=`
uniform vec4 uHero;
float eocHeroTube(vec3 p, float r0, float r1) {
  if (uHero.w < 0.5) return 1.0;
  vec3 ab = uHero.xyz - cameraPosition;
  float t = dot(p - cameraPosition, ab) / dot(ab, ab);
  return t > 0.0 && t < 0.92 ? smoothstep(r0, r1, distance(p, cameraPosition + ab * t)) * 0.92 + 0.08 : 1.0;
}
bool eocDither(float k) {
  return k < 1.0 && fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))) > k;
}
bool eocHeroHides(vec3 p) { return eocDither(min(smoothstep(1.4, 3.2, distance(p, cameraPosition)), eocHeroTube(p, 0.4, 0.95))); }
bool eocHeroLine(vec3 p) { return eocDither(eocHeroTube(p, 0.26, 0.6)); }
`;function Cs(e){let t=e?.buffer;if(!(!e||!t||t.byteLength<4096||e.byteLength!==t.byteLength))try{t.transfer?.(0)}catch{}}let ws={rubble:0,blocks:1,flags:2,cobble:3,plaster:4,planks:5,grain:6,clay:7,slate:8,bark:9,rock:10,grass:11,dirt:12,sand:13,snow:14,weave:15};function Ts(e,t,n,r){let i=/* @__PURE__ */ new Uint8Array(64);for(let r=0;r<16;r++)i.set([e,t,n,255],r*4);return Es(new At(i,1,1,16),r)}function Es(e,t){return e.format=pe,e.type=fe,e.colorSpace=t?xe:``,e.wrapS=e.wrapT=oe,e.minFilter=de,e.magFilter=ue,e.generateMipmaps=!0,e.needsUpdate=!0,e}let Ds=new class{color={value:Ts(137,137,137,!0)};detail={value:Ts(128,128,230,!1)};loading=null;load(e=512,t=4){return this.loading||(this.wanted=[e,t]),this.loading??=(async()=>{try{let[n,r]=await Promise.all([this.sheet(`scans_color.jpg`,e,!0,t),this.sheet(`scans_detail.jpg`,e,!1,t)]);return this.color.value.dispose(),this.detail.value.dispose(),this.color.value=n,this.detail.value=r,!0}catch(e){return console.warn(`Las texturas escaneadas no se han podido cargar: la obra sale lisa.`,e),!1}})(),this.loading}async sheet(e,t,n,r){let i=await fetch(os(`textures/${e}`));if(!i.ok)throw Error(`${e}: ${i.status}`);let a={premultiplyAlpha:`none`,colorSpaceConversion:`none`};t!==512&&Object.assign(a,{resizeWidth:t,resizeHeight:t*16,resizeQuality:`high`});let o=await createImageBitmap(await i.blob(),a),s=document.createElement(`canvas`);s.width=s.height=t;let c=s.getContext(`2d`,{willReadFrequently:!0}),l=new Uint8Array(t*t*4*16);for(let e=0;e<16;e++)c.drawImage(o,0,e*t,t,t,0,0,t,t),l.set(c.getImageData(0,0,t,t).data,e*t*t*4);o.close();let u=Es(new At(l,t,t,16),n);return u.anisotropy=r,u.onUpdate=()=>{Cs(l),u.image.data=null},u}restore(){return this.loading?(this.color.value.dispose(),this.detail.value.dispose(),this.color.value=Ts(137,137,137,!0),this.detail.value=Ts(128,128,230,!1),this.loading=null,this.load(...this.wanted)):Promise.resolve(!1)}wanted=[512,4];all(){return[this.color.value,this.detail.value]}},Os=`
uniform highp sampler2DArray tScanC;
uniform highp sampler2DArray tScanD;
// Rugosidad del punto (0 = pulido): la usa el brillo del sol.
float eocRough = 0.92;
// Hacia dónde sube la superficie (en el espacio de la pieza, metros por metro): inclina la normal.
vec3 eocG3 = vec3(0.0);
// Color relativo (media 1) de una capa y, en g, la pendiente de su relieve a lo largo de uv (x a la derecha, y hacia arriba).
vec3 eocScan(float layer, vec2 uv, vec2 dx, vec2 dy, out vec2 g) {
  // La imagen tiene su primera fila arriba.
  vec3 at = vec3(uv.x, -uv.y, layer);
  vec2 ddx = vec2(dx.x, -dx.y);
  vec2 ddy = vec2(dy.x, -dy.y);
  vec3 d = textureGrad(tScanD, at, ddx, ddy).rgb;
  vec2 n = d.xy * 2.0 - 1.0;
  g = -n / sqrt(max(0.08, 1.0 - dot(n, n)));
  eocRough = d.b;
  return textureGrad(tScanC, at, ddx, ddy).rgb * 4.0;
}
// Solo el color, a otra escala (la misma capa, enorme y borrosa, rompe la repetición de la de cerca).
vec3 eocScanFar(float layer, vec2 uv, vec2 dx, vec2 dy) {
  return textureGrad(tScanC, vec3(uv, layer), dx, dy).rgb * 4.0;
}
// Una superficie irregular (roca): la capa por los tres lados, cada uno según lo que mira la cara.
vec3 eocScanTri(float layer, vec3 p, vec3 n, float size, float bump) {
  vec3 w = abs(n);
  w = w * w * w * w;
  w = max(w / (w.x + w.y + w.z) - 0.12, 0.0);
  w /= w.x + w.y + w.z;
  vec3 dx = dFdx(p) / size;
  vec3 dy = dFdy(p) / size;
  vec3 q = p / size;
  vec3 c = vec3(0.0);
  vec2 g;
  float r = 0.0;
  if (w.x > 0.0) { c += w.x * eocScan(layer, q.zy, dx.zy, dy.zy, g); eocG3 += vec3(0.0, g.y, g.x) * w.x * bump; r += eocRough * w.x; }
  if (w.y > 0.0) { c += w.y * eocScan(layer, q.xz + 0.37, dx.xz, dy.xz, g); eocG3 += vec3(g.x, 0.0, g.y) * w.y * bump; r += eocRough * w.y; }
  if (w.z > 0.0) { c += w.z * eocScan(layer, q.xy + 0.71, dx.xy, dy.xy, g); eocG3 += vec3(g.x, g.y, 0.0) * w.z * bump; r += eocRough * w.z; }
  eocRough = r;
  return c;
}
`,ks=`
// (24.1.0: con números pequeños. Eran 123.34 y 456.21, que para una celda entera dan lo mismo; pero a medio kilómetro del centro del mapa el producto ya no
// cabía en los decimales, todas las celdas salían iguales y el ruido se volvía una rejilla: el hielo del Lago parecía un panal.)
float eocHash(vec2 p) {
  p = fract(p * vec2(0.34, 0.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float eocNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(eocHash(i), eocHash(i + vec2(1.0, 0.0)), u.x), mix(eocHash(i + vec2(0.0, 1.0)), eocHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,As=`

vec2 eocG = vec2(0.0);
// Tono propio de cada pieza: -1 frío ... 1 cálido.
float eocHue = 0.0;
// La normal (en la vista) inclinada por eocG. Las direcciones del plano salen de las derivadas de la posición en pantalla: vale para
// cualquier pieza, girada o repetida.
vec3 eocRelief(vec3 N, vec3 viewPos, vec3 p) {
  vec3 dpdx = dFdx(viewPos);
  vec3 dpdy = dFdy(viewPos);
  vec3 r1 = cross(dpdy, N);
  vec3 r2 = cross(N, dpdx);
  float det = dot(dpdx, r1);
  vec3 grad = sign(det) * (dot(eocG3, dFdx(p)) * r1 + dot(eocG3, dFdy(p)) * r2);
  vec3 n = abs(det) * N - grad;
  float l = length(n);
  return l > 1e-9 ? n / l : N;
}

// Aparejo de piezas a soga (sillares, losas): junta hundida, el canto matado y, en cada pieza, su tono y su asiento (ninguna queda a
// escuadra con la de al lado).
float eocBond(vec2 uv, vec2 size, float joint, float jitter, float tone, float aa) {
  float row = floor(uv.y / size.y);
  float x = uv.x / size.x + 0.5 * mod(row, 2.0) + (eocHash(vec2(row, 3.7)) - 0.5) * jitter;
  vec2 f = vec2(fract(x) * size.x, uv.y - row * size.y);
  float cell = eocHash(vec2(floor(x), row));
  float cell2 = fract(cell * 41.7 + 0.13);
  vec2 far = size - f;
  vec2 d = min(f, far);
  // El borde de la pieza no es una regla: se come un poco aquí y allá.
  float chip = (eocNoise(uv * 7.0 + cell * 9.0) - 0.5) * joint * 0.9;
  float edge = min(d.x, d.y) + chip;
  float j = smoothstep(joint - aa, joint + aa, edge);
  float cover = clamp(joint * 2.5 / max(aa, 1e-4), 0.0, 1.0);
  float big = clamp(size.y / max(aa * 3.0, 1e-4), 0.0, 1.0);
  // Canto matado: en una banda junto a cada borde la superficie baja hacia la junta.
  float band = min(0.07, size.y * 0.2);
  vec2 k = clamp(1.0 - (d - joint) / band, 0.0, 1.0);
  vec2 toward = vec2(f.x < far.x ? 1.0 : -1.0, f.y < far.y ? 1.0 : -1.0);
  float near = clamp(band / max(aa * 1.5, 1e-4), 0.0, 1.0);
  eocG = (toward * k * k * 1.15 * j + (vec2(cell, cell2) - 0.5) * 0.16) * near;
  eocHue = (cell2 - 0.5) * 2.0 * big;
  float grime = 1.0 - (1.0 - smoothstep(0.0, band * 1.6, d.y + chip)) * 0.12 * cover;
  return (1.0 + (cell - 0.5) * tone * big) * mix(1.0, 0.5, (1.0 - j) * cover) * grime;
}

// Adoquín: cantos bombeados de tamaños distintos, asentados en tierra (distancia a los dos centros más cercanos de una rejilla
// revuelta). Deja en eocJoint cuánto es junta (para la tierra y el musgo que crece en ella).
float eocJoint = 0.0;
float eocCobble(vec2 uv, float s, float aa) {
  vec2 p = uv / s;
  vec2 i = floor(p);
  vec2 f = fract(p);
  float d1 = 9.0;
  float d2 = 9.0;
  float id = 0.0;
  vec2 r1 = vec2(1.0, 0.0);
  vec2 r2 = vec2(0.0, 1.0);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      float h = eocHash(i + g);
      vec2 r = g + vec2(h, fract(h * 37.13 + 0.17)) * 0.62 + 0.19 - f;
      float d = dot(r, r);
      if (d < d1) { d2 = d1; r2 = r1; d1 = d; r1 = r; id = fract(h * 11.7 + 0.3); }
      else if (d < d2) { d2 = d; r2 = r; }
    }
  }
  d1 = sqrt(d1);
  d2 = sqrt(d2);
  float edge = d2 - d1;
  float w = aa / s;
  float big = clamp(s / max(aa * 4.0, 1e-4), 0.0, 1.0);
  float e = smoothstep(0.05 - w, 0.15 + w, edge);
  // El bombeo: la piedra sube desde la junta y se aplana hacia el centro.
  float k = clamp(1.0 - (edge - 0.06) / 0.34, 0.0, 1.0);
  float near = clamp(s * 0.16 / max(aa * 1.5, 1e-4), 0.0, 1.0);
  eocG = ((r1 / max(d1, 1e-3) - r2 / max(d2, 1e-3)) * k * k * 0.62 * e + (vec2(id, fract(id * 7.3)) - 0.5) * 0.18) * near;
  eocHue = (fract(id * 5.7) - 0.5) * 2.0 * big;
  eocJoint = (1.0 - e) * big;
  return mix(0.94, mix(0.5, 1.0, e) * (0.9 + id * 0.24), big);
}

// Tejas: hiladas por altura; cada teja sale por abajo por encima de la siguiente, con su canto redondeado y su sombra debajo.
float eocShingles(vec2 uv, float aa) {
  vec2 size = vec2(0.34, 0.22);
  float row = floor(uv.y / size.y);
  float x = uv.x / size.x + 0.5 * mod(row, 2.0) + (eocHash(vec2(row, 9.1)) - 0.5) * 0.3;
  vec2 f = vec2(fract(x), uv.y / size.y - row);
  float cell = eocHash(vec2(floor(x), row));
  float cell2 = fract(cell * 41.7 + 0.13);
  // El borde de abajo de cada teja, en arco y a su altura.
  float arc = (f.x - 0.5) * (f.x - 0.5) * 0.5 + (cell2 - 0.5) * 0.1;
  float y = f.y - arc;
  float big = clamp(size.y / max(aa * 3.0, 1e-4), 0.0, 1.0);
  float near = clamp(size.y * 0.2 / max(aa, 1e-4), 0.0, 1.0);
  float under = smoothstep(0.86, 1.02, y) + smoothstep(0.06, -0.02, y) * 0.8;
  float gap = min(f.x, 1.0 - f.x) * size.x;
  float side = clamp(1.0 - gap / 0.05, 0.0, 1.0);
  eocG = (vec2((f.x < 0.5 ? 1.0 : -1.0) * side * side * 1.1 + (cell - 0.5) * 0.2, -0.32 + smoothstep(0.2, 0.02, y) * 1.3)) * near;
  eocHue = (cell2 - 0.5) * 2.0 * big;
  float shade = mix(1.0, 0.5, clamp(under, 0.0, 1.0)) * mix(0.6, 1.0, smoothstep(0.0, 0.012 + aa, gap)) * (0.88 + cell * 0.26);
  return mix(0.92, shade, big);
}

// 23.2.0 (mazmorras): celdas irregulares (Voronoi): distancia al borde de la celda en unidades de celda y un número por celda.
float eocCrackle(vec2 uv, float s, out float id) {
  vec2 p = uv / s;
  vec2 i = floor(p);
  vec2 f = fract(p);
  float d1 = 9.0;
  float d2 = 9.0;
  id = 0.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      // 23.2.3: un solo hash por celda (de él salen el punto y el número; con tres, la Fragua iba 7 fps por debajo de dev).
      float h = eocHash(i + g);
      vec2 r = g + vec2(h, fract(h * 37.13 + 0.17)) * 0.8 + 0.1 - f;
      float d = dot(r, r);
      if (d < d1) { d2 = d1; d1 = d; id = fract(h * 11.7 + 0.3); }
      else if (d < d2) d2 = d;
    }
  }
  return sqrt(d2) - sqrt(d1);
}

// 23.2.0 (mazmorras): los dibujos de las mazmorras, tipos 20 a 29 (cada uno con su carácter: ladrillo, basalto, sal, hielo...).
float eocDungeonPattern(float kind, vec2 uv, bool up, float aa) {
  // 20 · Ladrillo (el hipogeo del coliseo): piezas pequeñas a soga con llaga marcada; en el suelo, a espiga sencilla.
  if (kind < 20.5) return up ? eocBond(uv, vec2(0.5, 0.25), 0.022, 0.0, 0.22, aa) : eocBond(uv, vec2(0.46, 0.17), 0.024, 0.0, 0.28, aa);
  float id;
  // 21 · Basalto (la Fragua): bloques grandes e irregulares con juntas hondas y un tono muy distinto por pieza.
  if (kind < 21.5) {
    // En las paredes, columnas de basalto (las celdas se estiran en vertical: la disyunción columnar de las coladas enfriadas).
    vec2 q = up ? uv : vec2(uv.x, uv.y * 0.32);
    float s = up ? 1.15 : 0.7;
    float big = clamp(s / max(aa * 4.0, 1e-4), 0.0, 1.0);
    if (big < 0.3) return mix(1.0, 0.95, big); // las celdas, de menos de un píxel: el tono medio
    float e = eocCrackle(q, s, id);
    float w = aa / s;
    float j = smoothstep(0.02 - w, 0.08 + w, e);
    return mix(1.0, mix(0.6, 1.0, j) * (0.84 + id * 0.3), big);
  }
  // 22 · Costra de sal (las Salinas): placas blancas con crestas finas entre ellas y algún brillo de cristal.
  if (kind < 22.5) {
    float s = up ? 0.95 : 0.5;
    float big = clamp(s / max(aa * 4.0, 1e-4), 0.0, 1.0);
    if (big < 0.3) return mix(1.0, 0.95, big); // las celdas, de menos de un píxel: el tono medio
    float e = eocCrackle(uv, s, id);
    float ridge = 1.0 - smoothstep(0.0, 0.06 + aa / s, e);
    float spark = step(0.992, eocHash(floor(uv * 34.0))) * clamp(0.03 / aa - 0.5, 0.0, 1.0);
    float wet = up ? smoothstep(0.55, 0.8, eocNoise(uv * 0.18)) * 0.12 : 0.0;
    return mix(1.0, (0.93 + id * 0.08 - wet) * (1.0 - ridge * 0.2) + spark * 0.18, big);
  }
  // 23 · Hielo (el Lago): liso, con grietas blancas que lo cruzan y la profundidad que cambia despacio.
  if (kind < 23.5) {
    float big = clamp(1.6 / max(aa * 6.0, 1e-4), 0.0, 1.0);
    if (big < 0.3) return mix(1.0, 0.95, big); // las celdas, de menos de un píxel: el tono medio
    // 24.0.0: grietas de verdad: torcidas, que se abren y se cierran (antes, celdas enteras de borde parejo: un caparazón).
    vec2 w = uv + (vec2(eocNoise(uv * 0.7 + 3.1), eocNoise(uv * 0.7 + 17.9)) - 0.5) * 1.6 + (vec2(eocNoise(uv * 3.1), eocNoise(uv * 3.1 + 9.0)) - 0.5) * 0.22;
    float e = eocCrackle(w, 2.3, id);
    float open = smoothstep(0.42, 0.72, eocNoise(uv * 0.45 + 5.0));
    float crack = (1.0 - smoothstep(0.0, 0.006 + 0.03 * open + aa / 2.3, e)) * open;
    return mix(1.0, 0.94 + eocNoise(uv * 0.4) * 0.1 + crack * 0.3, big);
  }
  // 24 · Losas con taracea (templos, el salón del castillo): losas cuadradas, en ajedrez de dos tonos, con su junta.
  if (kind < 24.5) {
    if (!up) return eocBond(uv, vec2(0.9, 0.45), 0.02, 0.3, 0.12, aa);
    vec2 c = floor(uv / 1.0);
    float chk = mod(c.x + c.y, 2.0);
    float big = clamp(1.0 / max(aa * 4.0, 1e-4), 0.0, 1.0);
    return eocBond(uv, vec2(1.0, 1.0), 0.02, 0.0, 0.06, aa) * mix(1.0, mix(0.8, 1.08, chk), big);
  }
  // 25 · Lajas (suelos de cueva): piedras planas irregulares con juntas de tierra.
  if (kind < 25.5) {
    if (!up) return 0.86 + eocNoise(uv * 0.5) * 0.18 + eocNoise(uv * 2.6 + 3.0) * 0.08;
    float big = clamp(0.9 / max(aa * 4.0, 1e-4), 0.0, 1.0);
    if (big < 0.3) return mix(1.0, 0.95, big); // las celdas, de menos de un píxel: el tono medio
    float e = eocCrackle(uv, 0.9, id);
    float w = aa / 0.9;
    float j = smoothstep(0.04 - w, 0.12 + w, e);
    return mix(1.0, mix(0.72, 1.0, j) * (0.9 + id * 0.18), big);
  }
  // 26 · Sillería ciclópea (el fuerte, el castillo): sillares grandes a soga.
  if (kind < 26.5) return up ? eocBond(uv, vec2(1.4, 1.0), 0.025, 0.4, 0.14, aa) : eocBond(uv, vec2(1.5, 0.62), 0.026, 0.35, 0.2, aa);
  return 1.0;
}

// 23.3.0: la roca (crítica de 2026, §4.7.1: «los acantilados y las rocas grandes son superficies lisas de color arena: parecen
// arcilla»). 23.3.1-23.3.2: como en los juegos ilustrados, la forma la dan las caras (la normal plana de cada triángulo) y el valor por
// orientación (arriba claro, los lados oscuros); sobra casi todo lo demás: una mancha grande y musgo arriba. (En la 23.3.0, celdas de
// Voronoi con grieta y bisel: «un caparazón de tortuga o barro cuarteado»; en la 23.3.1, grietas finas que salían a trazos.)
// base es el color del material (lineal); p, la posición en metros; n, la normal en el mundo; aa, metros por píxel.
vec3 eocRock(vec3 base, vec3 p, vec3 n, float aa, float facets) {
  // 23.3.2: caras y aristas. Una roca estilizada es un poliedro: cada cara plana con su valor y el cambio entre caras a la vista. La
  // normal plana de cada triángulo sale de las derivadas de la posición y se mezcla con la suave (facets: cuánto); con la suave sola,
  // de cerca era una masa lisa que volvía a leerse como arcilla.
  vec3 fN = normalize(cross(dFdx(p), dFdy(p)));
  if (dot(fN, n) < 0.0) fN = -fN;
  vec3 m = normalize(mix(n, fN, facets));
  float up = smoothstep(0.25, 0.8, m.y);
  // El valor por orientación: arriba claro, los lados oscuros y fríos (gris frío, no oliva).
  vec3 c = base * mix(vec3(0.82, 0.84, 0.88), vec3(1.08, 1.08, 1.06), up);
  // Cada cara, un tono algo distinto (sale de su orientación: estable mientras se mira).
  c *= 1.0 + (eocHash(floor(fN.xz * 5.0 + 11.0)) - 0.5) * 0.1 * facets;
  // Una mancha grande y suave (también de lejos). Sin grietas: a la distancia de juego salían a trazos.
  vec3 an = abs(m);
  float vert = 1.0 - smoothstep(0.62, 0.92, an.y);
  float h = an.x > an.z ? p.z : p.x;
  c *= 0.92 + eocNoise(mix(p.xz, vec2(h, p.y), vert) * 0.05 + 1.3) * 0.14;
  // Musgo: en lo que mira arriba, a manchas; nunca en las paredes a plomo.
  if (m.y > 0.6) {
    float mossN = eocNoise(p.xz * 0.3);
    float moss = smoothstep(0.66, 0.92, m.y) * smoothstep(0.5, 0.66, mossN);
    c = mix(c, vec3(0.05, 0.075, 0.035) * (0.85 + mossN * 0.35), moss * 0.65);
  }
  return c;
}
`,js=`
float eocFace(vec3 an) { return an.y > 0.62 ? 1.0 : (an.x > an.z ? 2.0 : 0.0); }
vec3 eocLift(vec2 g, float face) { return face > 1.5 ? vec3(0.0, g.y, g.x) : face > 0.5 ? vec3(g.x, 0.0, g.y) : vec3(g.x, g.y, 0.0); }
vec2 eocPlane(vec3 p, float face) { return face > 1.5 ? p.zy : face > 0.5 ? p.xz : p.xy; }
// El detalle de una superficie: su escaneo, o el dibujo por procedimiento con el grano de la piedra encima.
vec3 eocDetail(float kind, vec3 p, vec3 n) {
  vec3 an = abs(n);
  float face = eocFace(an);
  bool up = face == 1.0;
  float layer = -1.0;
  float size = 2.0;
  float bump = 1.0;
  float amount = 1.0;
  float turn = 0.0;    // 1: girada un cuarto
  float shift = 0.0;   // 1: cada franja, corrida (que no se repita a lo largo de una muralla)
  float stretch = 1.0;
  if (kind < 0.5) return vec3(1.0);
  if (abs(kind - 1.0) < 0.5) { layer = up ? ${ws.flags}.0 : ${ws.blocks}.0; size = up ? 1.9 : 1.65; shift = 1.0; }
  // 24.1.0: sillares grandes de verdad (castillos, murallas de ciudad, abadía): hiladas de unos 40 cm.
  else if (abs(kind - 26.0) < 0.5) { layer = up ? ${ws.flags}.0 : ${ws.blocks}.0; size = up ? 2.7 : 2.9; shift = 1.0; bump = 1.15; }
  else if (abs(kind - 14.0) < 0.5) { layer = up ? ${ws.flags}.0 : ${ws.rubble}.0; size = up ? 1.9 : 2.6; shift = 1.0; bump = 1.2; }
  else if (abs(kind - 2.0) < 0.5 || (kind > 15.5 && kind < 18.5)) {
    bool boards = kind > 17.5 || (up && kind < 2.5);
    layer = boards ? ${ws.planks}.0 : ${ws.grain}.0;
    size = boards ? 1.9 : 0.95;
    if (up) turn = kind > 16.5 && kind < 17.5 ? 0.0 : 1.0;
    else if (kind > 15.5 && kind < 17.5) turn = 1.0;
    amount = 0.85;
  }
  else if (abs(kind - 3.0) < 0.5 || abs(kind - 15.0) < 0.5) {
    if (up) face = an.x > an.z ? 2.0 : 0.0;
    layer = kind < 4.0 ? ${ws.clay}.0 : ${ws.slate}.0;
    size = kind < 4.0 ? 2.3 : 2.6;
    // La altura, por lo que mide la ladera del tejado: las tejas no se estiran.
    stretch = 1.0 / max(0.35, sqrt(max(0.0, 1.0 - an.y * an.y)));
    bump = 1.25;
  }
  else if (abs(kind - 4.0) < 0.5) { layer = up ? ${ws.cobble}.0 : ${ws.blocks}.0; size = 1.5; }
  else if (abs(kind - 5.0) < 0.5) { layer = ${ws.plaster}.0; size = 1.7; bump = 0.7; }
  else if (abs(kind - 6.0) < 0.5) { layer = ${ws.bark}.0; size = 1.1; turn = 2.0; bump = 1.4; }
  else if (abs(kind - 7.0) < 0.5) return eocScanTri(${ws.rock}.0, p, n, 2.7, 1.1);
  else if (abs(kind - 19.0) < 0.5) {
    vec3 c = mix(vec3(1.0), eocScanTri(${ws.rock}.0, p, n, 1.5, 0.42), 0.5);
    return c * (0.93 + 0.1 * eocNoise(p.xz * 0.9 + p.y * 0.7));
  }
  else if (abs(kind - 9.0) < 0.5) { layer = ${ws.dirt}.0; size = 2.0; amount = 0.7; }
  else if (abs(kind - 10.0) < 0.5) { layer = ${ws.weave}.0; size = 0.42; bump = 0.5; amount = 0.8; }
  vec2 g;
  if (layer < -0.5) {
    // Sin escaneo propio: el dibujo por procedimiento y, si es de piedra, su grano.
    vec3 c = vec3(eocPattern(kind, p, n));
    eocG3 = eocLift(eocG, face);
    if (abs(kind - 12.0) < 0.5 || (kind > 19.5 && abs(kind - 23.0) > 0.5)) {
      vec2 uv = eocPlane(p, face) / 1.8;
      bool pale = abs(kind - 22.0) < 0.5;
      vec3 s = eocScan(pale ? ${ws.snow}.0 : ${ws.rock}.0, uv, dFdx(uv), dFdy(uv), g);
      c *= mix(vec3(1.0), s, 0.55);
      eocG3 += eocLift(g, face) * 0.7;
    }
    return c;
  }
  vec2 uv = eocPlane(p, face);
  uv.y *= stretch;
  uv /= size;
  vec2 dx = dFdx(uv);
  vec2 dy = dFdy(uv);
  if (shift > 0.5) uv.x += eocHash(vec2(floor(uv.y), 2.3 + face)) * 7.0;
  vec3 c;
  if (turn > 1.5) {
    // La corteza está fotografiada en diagonal: se endereza.
    const mat2 R = mat2(0.809, -0.588, 0.588, 0.809);
    c = eocScan(layer, R * uv, R * dx, R * dy, g);
    g = transpose(R) * g;
  } else if (turn > 0.5) {
    c = eocScan(layer, uv.yx, dx.yx, dy.yx, g);
    g = g.yx;
  } else if (abs(kind - 5.0) < 0.5) {
    // 24.1.0: en un paño grande de revoco se veía la cuadrícula de la lámina: a manchas de un par de metros manda la misma, girada y a otra escala.
    const mat2 R = mat2(0.545, -0.839, 0.839, 0.545);
    float k = smoothstep(0.36, 0.64, eocNoise(uv * 0.71 + 3.7));
    vec2 g2 = vec2(0.0);
    vec3 c2 = vec3(0.0);
    c = vec3(0.0);
    g = vec2(0.0);
    if (k < 0.99) c = eocScan(layer, uv, dx, dy, g);
    float r = eocRough;
    if (k > 0.01) c2 = eocScan(layer, R * uv * 0.79 + 0.31, R * dx * 0.79, R * dy * 0.79, g2);
    eocRough = k > 0.99 ? eocRough : k < 0.01 ? r : mix(r, eocRough, k);
    c = mix(c, c2, k);
    g = mix(g, transpose(R) * g2, k);
  } else c = eocScan(layer, uv, dx, dy, g);
  eocG3 = eocLift(g * vec2(1.0, stretch), face) * bump;
  return mix(vec3(1.0), c, amount);
}
`,Ms=`
#define EOC_ROUGH
uniform vec4 uSurf;
uniform vec3 uRim;
uniform float uRimStrength;
varying vec3 vSurfPos;
varying vec3 vSurfNrm;
varying vec3 vSurfWNrm;
#ifdef EOC_BAKED
  varying vec3 vTint;
  varying vec4 vSurfV;
#endif
// x = tipo, y = brillo, z = brillo propio (solo fundido)
vec3 eocSurf;
${ks}
${Os}
${As}
float eocPattern(float kind, vec3 p, vec3 n) {
  vec3 an = abs(n);
  bool up = an.y > 0.62;
  // Plano de la cara: en horizontales, la planta; en verticales, el eje horizontal dominante y la altura.
  vec2 uv = up ? p.xz : vec2(an.x > an.z ? p.z : p.x, p.y);
  float aa = max(fwidth(uv.x), fwidth(uv.y)) * 1.2 + 1e-4;
  if (kind < 0.5) return 1.0;
  if (kind < 1.5) return up ? eocBond(uv, vec2(1.1, 0.8), 0.02, 0.5, 0.14, aa) : eocBond(uv, vec2(0.86, 0.4), 0.02, 0.4, 0.16, aa);
  if (kind < 2.5) {
    // Madera: en el suelo, tablas a lo largo de X; en vertical, veta suave.
    if (up) {
      float w = 0.24;
      float b = floor(uv.y / w);
      float f = uv.y / w - b;
      // Cada tabla acaba a su largo (las juntas de testa no se alinean).
      float along = uv.x / 2.6 + eocHash(vec2(b, 5.9));
      float tone = eocHash(vec2(b, 1.3 + floor(along)));
      float butt = min(fract(along), 1.0 - fract(along)) * 2.6;
      float gap = smoothstep(0.0, 0.05 + aa / w, min(f, 1.0 - f)) * smoothstep(0.0, 0.012 + aa, butt);
      float big = clamp(w / max(aa * 3.0, 1e-4), 0.0, 1.0);
      float grain = eocNoise(vec2(uv.x * 0.9 + tone * 19.0, uv.y * 26.0));
      float knot = eocNoise(vec2(uv.x * 1.7 + tone * 7.0, uv.y * 5.0));
      float k = clamp(1.0 - min(f, 1.0 - f) / 0.16, 0.0, 1.0);
      eocG = vec2((tone - 0.5) * 0.06, (f < 0.5 ? 1.0 : -1.0) * k * k * 0.9 + (grain - 0.5) * 0.25) * clamp(w * 0.2 / max(aa, 1e-4), 0.0, 1.0);
      eocHue = (fract(tone * 13.7) - 0.5) * 2.0 * big;
      return mix(1.0, (0.86 + tone * 0.26) * mix(0.42, 1.0, gap) * (0.9 + grain * 0.16) * (0.94 + knot * 0.1), big);
    }
    float grain = eocNoise(vec2(uv.x * 22.0, uv.y * 1.1));
    float wide = eocNoise(vec2(uv.x * 5.0 + 3.0, uv.y * 0.5));
    eocG = vec2((grain - 0.5) * 0.7, 0.0) * clamp(0.02 / max(aa, 1e-4), 0.0, 1.0);
    return 0.86 + grain * 0.16 + wide * 0.12;
  }
  if (kind < 3.5) return eocShingles(vec2(an.x > an.z ? p.z : p.x, p.y * 1.7), aa);
  if (kind < 4.5) return up ? eocCobble(uv, 0.42, aa) : eocBond(uv, vec2(0.5, 0.3), 0.02, 0.6, 0.2, aa);
  if (kind < 5.5) {
    // Revoco a mano: manchas grandes de humedad, la llana que deja ondas y el pie del muro más sucio.
    float a = eocNoise(uv * 2.6);
    float b = eocNoise(uv * 2.6 + vec2(0.3, 0.0));
    float c = eocNoise(uv * 2.6 + vec2(0.0, 0.3));
    eocG = vec2(b - a, c - a) * 0.4 * clamp(0.12 / max(aa, 1e-4), 0.0, 1.0);
    return 0.9 + eocNoise(uv * vec2(0.9, 0.45)) * 0.12 + a * 0.05;
  }
  if (kind < 6.5) {
    float s = eocNoise(vec2(uv.x * 7.0, uv.y * 0.7));
    vec2 q = vec2(uv.x * 11.0 + s * 1.6, uv.y * 0.9);
    float a = eocNoise(q);
    // Surcos: la corteza baja hacia ellos (la pendiente, de una segunda lectura al lado).
    float b = eocNoise(q + vec2(0.35, 0.0));
    float g = smoothstep(0.22, 0.52, a);
    eocG = vec2((b - a) * 3.4, 0.0) * clamp(0.05 / max(aa, 1e-4), 0.0, 1.0);
    return (0.78 + s * 0.3) * mix(0.55, 1.05, g);
  }
  // 23.3.0: la roca la pinta eocRock (cambia el color, no solo lo multiplica: el musgo), en el trozo del color.
  if (kind < 7.5) return 1.0;
  if (kind < 8.5) return 1.0;
  if (kind < 9.5) return 0.92 + eocNoise(uv * 0.45) * 0.12 + eocNoise(uv * 2.1) * 0.05;
  if (kind < 10.5) return 1.0;
  if (kind < 11.5) {
    float r = uv.y / 0.5;
    float fr = fract(r);
    float straw = eocNoise(vec2(uv.x * 26.0, uv.y * 1.8));
    eocG = vec2((straw - 0.5) * 1.1, -0.25 + smoothstep(0.24, 0.02, fr) * 1.2) * clamp(0.03 / max(aa, 1e-4), 0.0, 1.0);
    return (0.78 + straw * 0.34) * mix(0.55, 1.0, smoothstep(0.0, 0.2, fr));
  }
  if (kind < 12.5) return eocBond(uv, vec2(0.9, 0.9), 0.015, 0.0, 0.1, aa);
  if (kind > 19.5) return eocDungeonPattern(kind, uv, up, aa);
  return 1.0;
}
${js}`,Ns=co.lights_lambert_pars_fragment.replace(`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );`,`float eocNL = dot( geometryNormal, directLight.direction );
	float dotNL = mix( saturate( eocNL ), smoothstep( -0.15, 0.7, eocNL ), 0.16 );`).replace(`reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );`,`reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	#ifdef EOC_ROUGH
		vec3 eocHV = normalize( directLight.direction + geometryViewDir );
		float eocR2 = max( 0.04, eocRough * eocRough );
		float eocPw = 2.0 / ( eocR2 * eocR2 ) - 1.6;
		float eocFr = 0.04 + 0.5 * pow( 1.0 - saturate( dot( geometryViewDir, eocHV ) ), 5.0 );
		reflectedLight.directDiffuse += irradiance * pow( saturate( dot( geometryNormal, eocHV ) ), eocPw ) * ( eocPw + 2.0 ) * eocFr * 0.0398;
	#endif`),Ps={vertexPars:`
varying vec3 vSurfPos;
varying vec3 vSurfNrm;
varying vec3 vSurfWNrm;
#ifdef EOC_BAKED
  attribute vec3 aTint;
  attribute vec4 aSurf;
  varying vec3 vTint;
  varying vec4 vSurfV;
#endif`,vertex:`
{
  vec3 eocScale = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
  vSurfPos = position * eocScale;
  #ifdef EOC_BAKED
    // 24.1.0: la obra del mundo viene en 16 bits, con el centro y el tamaño de su lote en la matriz (más de cuatro metros: nada más la
    // lleva). Su dibujo se mide en el mundo, para que siga de una pieza a la de al lado aunque sean de lotes distintos.
    if (eocScale.x > 4.0) vSurfPos += modelMatrix[3].xyz;
  #endif
  vSurfNrm = normal;
  vSurfWNrm = normalize(mat3(modelMatrix) * normal);
  #ifdef EOC_BAKED
    vTint = aTint;
    vSurfV = aSurf;
  #endif
}`,fragmentPars:Ms,lambert:Ns,crystal:`
float eocNoise3(vec3 p) {
  float z = floor(p.z);
  float f = p.z - z;
  z = mod(z, 97.0);
  f = f * f * (3.0 - 2.0 * f);
  return mix(eocNoise(p.xy + z * 17.3), eocNoise(p.xy + (z + 1.0) * 17.3), f);
}
#if NUM_HEMI_LIGHTS > 0 && NUM_DIR_LIGHTS > 0
vec3 eocCrystal(vec3 tint, vec3 N, vec3 V, float dist, vec3 sunIn, float ice, vec3 glow) {
  #define EOC_W(v) (vec4(v, 0.0) * viewMatrix).xyz
  vec3 Vw = EOC_W(V);
  vec3 Nw = EOC_W(N);
  vec3 P = cameraPosition - Vw * dist;
  float nv = saturate(dot(N, V));
  float fres = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
  vec3 L = directionalLights[0].direction;
  // Lo de dentro, visto a dos profundidades a través de la cara.
  vec3 rd = refract(-Vw, Nw, 0.76);
  vec3 q = P + rd * 0.16;
  float veil = eocNoise3(q * vec3(2.6, 1.3, 2.6)) * 0.65 + eocNoise3(q * 7.0) * 0.35;
  vec3 q2 = P + rd * 0.42;
  float plane = abs(fract(dot(q2, vec3(0.83, 0.31, 0.46)) * 1.15 + veil * 0.35) - 0.5);
  float plane2 = abs(fract(dot(q2, vec3(-0.42, 0.52, 0.74)) * 0.9 + veil * 0.3) - 0.5);
  float crack = smoothstep(0.05, 0.0, plane) * smoothstep(0.35, 0.75, veil) + smoothstep(0.035, 0.0, plane2) * 0.6 * smoothstep(0.4, 0.7, veil);
  // La luz del otro lado, por donde la dobla el cristal, y lo que pierde por el camino.
  vec3 back = getHemisphereLightIrradiance(hemisphereLights[0], refract(-V, N, 0.76)) * RECIPROCAL_PI;
  float thick = mix(0.35, 1.9, nv) * mix(1.0, 0.55, ice);
  vec3 through = back * pow(max(tint, vec3(0.02)), vec3(thick)) * (0.62 + veil * 0.5);
  // El sol que entra se reparte por dentro: más a contraluz.
  float spread = 0.16 + 0.5 * pow(saturate(-dot(V, L)), 3.0) + 0.14 * saturate(dot(N, L));
  vec3 inside = sunIn * pow(max(tint, vec3(0.02)), vec3(0.6 + thick * 0.4)) * spread * (0.5 + veil * 0.75);
  float clear = smoothstep(0.015, 0.12, dot(tint, vec3(0.3333)));
  vec3 veilCol = (back * 0.8 + sunIn * 0.22) * mix(tint, vec3(1.0), 0.5 * clear);
  vec3 body = mix(through + inside, veilCol, clamp(crack * 0.75 + ice * smoothstep(0.42, 0.85, veil) * 0.5, 0.0, 1.0));
  // Si tiene luz propia, le sale de dentro: de los velos y las grietas, no de la cara.
  float facet = 0.55 + 0.45 * dot(N, normalize(vec3(0.35, 0.8, -0.45)));
  body += mix(glow, vec3(dot(glow, vec3(0.3333))), 0.28) * (0.05 + 0.62 * veil * veil + crack * 0.7) * mix(0.25, 1.0, nv * nv) * facet;
  // Lo que refleja.
  vec3 R = reflect(-V, N);
  vec3 sky = getHemisphereLightIrradiance(hemisphereLights[0], R) * RECIPROCAL_PI * 1.25;
  #ifdef USE_FOG
    sky = mix(min(sky, fogColor * 1.4 + 0.012), sky, clear);
  #endif
  vec3 H = normalize(L + V);
  float nh = saturate(dot(N, H));
  vec3 spec = sunIn * (pow(nh, 420.0) * 5.0 + pow(nh, 60.0) * 0.16);
  return mix(body, sky, clamp(fres, 0.0, 1.0)) + spec;
}
#endif
`,color:`
{
  eocSurf = uSurf.xyz;
  #ifdef EOC_BAKED
    eocSurf = vec3(floor(vSurfV.x * 255.0 + 0.5), vSurfV.y, vSurfV.z * 4.0);
    // El color del vértice va en sRGB (8 bits): a lineal.
    // 24.1.0: acotado. En los bordes de un triángulo diminuto el suavizado lo lee fuera del triángulo y se pasa de 0-1; con la potencia de abajo eran
    // destellos azules y turquesas sobre la fruta, las gallinas y todo lo pequeño con colores en los vértices.
    vec3 eocT = clamp(vTint, 0.0, 1.0);
    diffuseColor.rgb *= mix(eocT / 12.92, pow((eocT + 0.055) / 1.055, vec3(2.4)), step(0.04045, eocT));
  #else
    eocSurf.z = 0.0;
  #endif
  diffuseColor.rgb *= eocDetail(eocSurf.x, vSurfPos, normalize(vSurfNrm));
  diffuseColor.rgb *= vec3(1.0 + eocHue * 0.045, 1.0, 1.0 - eocHue * 0.06);
${(()=>{try{return!!localStorage.getItem(`eoc.debug.flatRock`)}catch{return!1}})()?``:`
  if (abs(eocSurf.x - 7.0) < 0.5) {
    float eocAA = max(length(fwidth(vSurfPos)), 1e-4);
    diffuseColor.rgb = eocRock(diffuseColor.rgb, vSurfPos, normalize(vSurfWNrm), eocAA, 0.3);
  }
`}  // Desgaste a gran escala: el tono deriva despacio (ni un muro de 100 m ni una hilera de casas son un color uniforme).
  float eocW = eocNoise(vSurfPos.xz * 0.11 + vSurfPos.y * 0.07) - 0.5;
  diffuseColor.rgb *= 1.0 + eocW * 0.2;
  diffuseColor.rgb *= mix(vec3(0.97, 0.99, 1.03), vec3(1.03, 1.0, 0.95), eocW + 0.5);
  #ifdef EOC_BAKED
    totalEmissiveRadiance += diffuseColor.rgb * eocSurf.z;
  #endif
}`,normal:`
normal = eocRelief(normal, -vViewPosition, vSurfPos);`,finish:`
{
  vec3 eocV = normalize(vViewPosition);
  float eocF = 1.0 - saturate(dot(eocV, normal));
  float eocGloss = eocSurf.y;
  // Luz de borde, suave en todo.
  outgoingLight += uRim * smoothstep(0.62, 1.0, eocF) * uRimStrength * 0.3;
  #if NUM_HEMI_LIGHTS > 0 && NUM_DIR_LIGHTS > 0
    // Cristal (13) y hielo (23): la luz los atraviesa. El sol que les llega, con su sombra, sale de lo que ya recibió la cara.
    if (abs(eocSurf.x - 13.0) < 0.5 || abs(eocSurf.x - 23.0) < 0.5) {
      float eocLit = saturate(dot(directLight.color, vec3(0.34)) / max(1e-3, dot(directionalLights[0].color, vec3(0.34))));
      outgoingLight = eocCrystal(min(diffuseColor.rgb, 1.0), normal, eocV, length(vViewPosition), directionalLights[0].color * (0.15 + 0.85 * eocLit), eocSurf.x > 20.0 ? 1.0 : 0.0, totalEmissiveRadiance);
      eocGloss = 0.0;
    }
  #endif
  #if NUM_DIR_LIGHTS > 0
    if (eocGloss > 0.01) {
      // Brillo estilizado hacia el sol: un toque ancho y otro fino.
      vec3 eocH = normalize(directionalLights[0].direction + eocV);
      float eocNH = saturate(dot(normal, eocH));
      outgoingLight += directionalLights[0].color * (pow(eocNH, 18.0) * 0.18 + pow(eocNH, 90.0) * 0.5) * eocGloss;
      outgoingLight += diffuseColor.rgb * eocF * eocF * 0.5 * eocGloss;
    }
  #endif
}`,noise:ks,patterns:`${Os}\n${As}`,scanned:js};function Fs(e){e.fragmentShader=e.fragmentShader.replace(`#include <lights_lambert_pars_fragment>`,Ns)}let K={flat:0,masonry:1,planks:2,shingles:3,cobble:4,plaster:5,bark:6,rock:7,metal:8,soil:9,cloth:10,thatch:11,tiles:12,crystal:13,rubble:14,slates:15,beamX:16,beamZ:17,boards:18,carved:19,brick:20,basalt:21,salt:22,ice:23,inlay:24,flagstone:25,ashlar:26};var Is=class e extends Aa{isSurfaceMaterial=!0;surf=new kt(0,0,0,1);rim=new M(16773590);rimStrength=.1;baked;see;burns;live=!1;roughness=.85;metalness=0;constructor(e={}){super({color:e.color??16777215,side:e.side??0,flatShading:!!e.flat,vertexColors:!!e.vertexColors}),this.baked=!!e.baked,this.surf.x=e.kind??K.flat,this.surf.y=e.gloss??0,e.emissive!==void 0&&(this.emissive=new M(e.emissive),this.emissiveIntensity=e.emissiveIntensity??1),e.rim===void 0?e.rimStrength!==void 0&&(this.rimStrength=e.rimStrength):(this.rim.set(e.rim),this.rimStrength=e.rimStrength??.3),this.baked&&(this.defines={...this.defines??{},EOC_BAKED:``}),this.see=!!e.see,this.burns=e.burns!==!1}get kind(){return this.surf.x}set kind(e){this.surf.x=e}get gloss(){return this.surf.y}set gloss(e){this.surf.y=e}onBeforeCompile=e=>{e.uniforms.uSurf={value:this.surf},e.uniforms.uRim={value:this.rim},e.uniforms.uRimStrength={value:this.rimStrength},e.uniforms.tScanC=Ds.color,e.uniforms.tScanD=Ds.detail,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Ps.vertexPars}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${Ps.vertex}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${Ps.fragmentPars}`).replace(`#include <lights_lambert_pars_fragment>`,`${Ps.lambert}\n${Ps.crystal}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${Ps.color}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${Ps.normal}`).replace(`#include <opaque_fragment>`,`${Ps.finish}\n#include <opaque_fragment>`),this.burns&&ys(e),this.see&&(e.uniforms.uHero=xs,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSeeW;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vSeeW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vSeeW;\n${Ss}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
`+zs))};customProgramCacheKey=()=>`eoc-surface-${this.baked?`baked-`:``}${this.see?`see3-`:``}${this.burns?``:`cold-`}24h`;copy(e){return super.copy(e),e.surf&&this.surf.copy(e.surf),e.rim&&this.rim.copy(e.rim),this.rimStrength=e.rimStrength??this.rimStrength,this.roughness=e.roughness??this.roughness,this.metalness=e.metalness??this.metalness,this}clone(){let t=new e({baked:this.baked,see:this.see,burns:this.burns});return t.copy(this),t}};function Ls(e){return!!e&&e.isSurfaceMaterial===!0}function Rs(e,t,n){let[r,i,a]=[e,t,n].sort((e,t)=>e-t);return i>.85&&r<i*.5?K.boards:a===t||a<i*1.25?K.planks:a===e?K.beamX:K.beamZ}let zs=`
#ifdef EOC_BAKED
  bool eocCloth = abs(vSurfV.x * 255.0 - ${K.cloth}.0) < 0.5;
#else
  bool eocCloth = false;
#endif
  if (eocCloth ? eocHeroHides(vSeeW) : eocHeroLine(vSeeW)) discard;
`,Bs=/* @__PURE__ */ new Map;function Vs(e,t){let n=`${e}|${+!!t}`,r=Bs.get(n);return r||(r=new Is({baked:!0,side:e,flat:t}),r.name=`surface-baked-${n}`,Bs.set(n,r)),r}function Hs(e,t,n){let r=e.emissive,i=Math.max(r.r,r.g,r.b);i*e.emissiveIntensity>.02?(t.setRGB(r.r/i,r.g/i,r.b/i),n[2]=Math.round(Math.min(1,i*e.emissiveIntensity/4)*255)):(t.copy(e.color),n[2]=0),n[0]=e.surf.x,n[1]=Math.round(Math.min(1,Math.max(0,e.surf.y))*255),n[3]=255}function Us(e){let t=e<=0?0:e>=1?1:e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055;return Math.round(t*255)}let Ws={stone:{kind:K.rubble,color:`#9b958a`},stoneDark:{kind:K.masonry,color:`#6b6862`},stoneTrim:{kind:K.carved,color:`#aba08c`},cobble:{kind:K.cobble,color:`#9d9484`},rock:{kind:K.rock,color:`#8d9095`},wood:{kind:K.planks,color:`#8f6a48`},woodDark:{kind:K.planks,color:`#55402f`},woodDoor:{kind:K.planks,color:`#84603f`},roof:{kind:K.shingles,color:`#a35a3a`},roofSlate:{kind:K.slates,color:`#69717c`},bark:{kind:K.bark,color:`#5f5143`},plaster:{kind:K.plaster,color:`#dcd1b9`},metal:{kind:K.metal,color:`#b2b8bf`,gloss:.6},metalDark:{kind:K.metal,color:`#3f3e49`,gloss:.5},leather:{kind:K.cloth,color:`#5f4129`},cloth:{kind:K.cloth,color:`#877869`},clothLight:{kind:K.cloth,color:`#dfd9d2`},cape:{kind:K.cloth,color:`#cdc9c3`},grass:{kind:K.soil,color:`#709341`},grassDark:{kind:K.soil,color:`#4c6736`},grassDead:{kind:K.soil,color:`#575548`},swamp:{kind:K.soil,color:`#4b552b`},dirt:{kind:K.soil,color:`#8f7b5a`},sand:{kind:K.soil,color:`#d9c38f`},snow:{kind:K.soil,color:`#eef2f6`},leaf:{kind:K.flat,color:`#3b7037`},leafCorrupt:{kind:K.flat,color:`#53446f`}},Gs=/* @__PURE__ */ new Map;function Ks(e){let t=e??``,n=Gs.get(t);if(!n){let e=Ws[t];n={kind:e?.kind??K.flat,color:new M(e?.color??`#ffffff`),gloss:e?.gloss??0},Gs.set(t,n)}return n}let qs=new M,Js=/* @__PURE__ */ new Set([`window`,`lampGlass`]);var Ys=class e{textures;cache=/* @__PURE__ */ new Map;constructor(e=_s){this.textures=e}get T(){return this.textures}mat=(e,t={})=>{let n=Ks(t.tex?.id),r=t.metalness??0,i=t.roughness??.85,a=t.gloss??Math.max(n.gloss*(r>.3||t.metalness===void 0?1:.5),Math.min(1,r*.75+Math.max(0,.5-i)*.9));qs.set(e).multiply(n.color);let o=new Is({color:qs,kind:t.kind??n.kind,gloss:a,emissive:t.emissive,emissiveIntensity:t.emissiveIntensity,side:t.side,flat:t.flat,rim:t.rim,burns:t.burns});return o.roughness=i,o.metalness=r,o};glow(e,t,n,r={}){let i=this.mat(e,{kind:K.flat,...r,emissive:t,emissiveIntensity:n});return r.opacity!==void 0&&(i.transparent=!0,i.opacity=r.opacity),i}standard=(t,n={})=>{let r=new ka({color:t,roughness:n.roughness??.85,metalness:n.metalness??0,side:n.side??0,flatShading:!!n.flat});if(n.tex){let t=n.normalScale??1;n.repeat?(r.map=n.tex.map.clone(),r.map.repeat.set(n.repeat,n.repeat),r.map.needsUpdate=!0,r.normalMap=n.tex.normal.clone(),r.normalMap.repeat.set(n.repeat,n.repeat),r.normalMap.needsUpdate=!0):(r.map=n.tex.map,r.normalMap=n.tex.normal),r.normalScale.set(t,t),n.tex.arm&&e.applyArm(r,n.tex.arm,r.map.repeat)}return n.emissive!==void 0&&(r.emissive=new M(n.emissive),r.emissiveIntensity=n.emissiveIntensity??1),e.injectRim(r,n.rim,n.weather??+!!n.tex?.arm),r};static applyArm(e,t,n){let r=n.x===1&&n.y===1?t:t.clone();r!==t&&(r.repeat.copy(n),r.needsUpdate=!0),e.roughnessMap=r,e.aoMap=r,e.aoMapIntensity=.9,e.roughness=Math.min(1,e.roughness+.1)}static injectRim(e,t,n=0){let r=new M(t??16773590),i=t===void 0?.12:.35;e.userData.rim={color:r.getHex(),strength:n?`${i}w${n}`:i},e.onBeforeCompile=e=>{e.uniforms.uRim={value:r},e.uniforms.uRimStrength={value:i},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uRim;
uniform float uRimStrength;`).replace(`#include <opaque_fragment>`,`float rimF = 1.0 - saturate(dot(normalize(vViewPosition), normal));
           rimF = smoothstep(0.62, 1.0, rimF);
           outgoingLight += uRim * rimF * uRimStrength;
           #include <opaque_fragment>`),n&&(e.uniforms.uWeather={value:n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vEocWorld;`).replace(`#include <project_vertex>`,`#include <project_vertex>
           vec4 eocW = vec4(transformed, 1.0);
           #ifdef USE_BATCHING
             eocW = batchingMatrix * eocW;
           #endif
           #ifdef USE_INSTANCING
             eocW = instanceMatrix * eocW;
           #endif
           vEocWorld = (modelMatrix * eocW).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uWeather;
varying vec3 vEocWorld;
float eocWHash(vec2 p) {
  p = fract(p * vec2(0.34, 0.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float eocWNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(eocWHash(i), eocWHash(i + vec2(1.0, 0.0)), u.x), mix(eocWHash(i + vec2(0.0, 1.0)), eocWHash(i + vec2(1.0, 1.0)), u.x), u.y);
}`).replace(`#include <color_fragment>`,`#include <color_fragment>
           {
             // Dos planos (paredes y suelos) para que el ruido no se estire en ninguna cara.
             vec2 wa = vec2(vEocWorld.x + vEocWorld.z * 0.73, vEocWorld.y * 1.3 + vEocWorld.z * 0.31);
             float w1 = eocWNoise(wa * 0.36);
             float w2 = eocWNoise(wa * 0.085 + 7.7);
             float w3 = eocWNoise(wa * 1.9 + 3.1);
             float wl = (w1 - 0.5) * 0.42 + (w2 - 0.5) * 0.4 + (w3 - 0.5) * 0.12;
             vec3 wt = mix(vec3(0.95, 0.985, 1.05), vec3(1.06, 1.0, 0.9), w2 * 0.6 + w1 * 0.4);
             diffuseColor.rgb *= mix(vec3(1.0), wt * (1.0 + wl), uWeather);
           }`))},e.customProgramCacheKey=()=>n?`eoc-rim-w`:`eoc-rim`}sized(e,t,n,r,i=3,a={}){return this.mat(t,{tex:e,rim:a.rim,roughness:a.roughness??.9})}peek(e){return this.cache.get(e)}cached(e,t){let n=this.cache.get(e);return n||(n=t(),Js.has(e)&&Ls(n)&&(n.live=!0),this.cache.set(e,n),this.keys.set(n,e)),n}keyOf(e){return this.keys.get(e)}keys=/* @__PURE__ */ new WeakMap;basic(e){return new Nr(e)}glowSprite(e,t=1){return new fr({map:this.T.sprite(`glow`),color:e,transparent:!0,opacity:t,blending:2,depthWrite:!1})}};let Xs={value:0},Zs=`
float eocHash(vec2 p) {
  p = fract(p * vec2(0.34, 0.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float eocNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(eocHash(i), eocHash(i + vec2(1.0, 0.0)), u.x), mix(eocHash(i + vec2(0.0, 1.0)), eocHash(i + vec2(1.0, 1.0)), u.x), u.y);
}`,Qs=`
vec4 eocFlame(vec2 uv, float t, float phase, vec3 tint) {
  float y = uv.y;
  float x = (uv.x - 0.5) * 2.0;
  float ph = phase * 37.0;
  float n1 = eocNoise(vec2(x * 1.1 + ph, y * 1.6 - t * 1.7));
  float n2 = eocNoise(vec2(x * 2.7 - ph, y * 3.1 - t * 3.3));
  float n3 = eocNoise(vec2(x * 6.1 + ph * 2.0, y * 6.0 - t * 5.4));
  // El tallo se cimbrea más cuanto más arriba.
  x += (n1 - 0.5) * 1.25 * y + (n2 - 0.5) * 0.4 * y;
  float w = 0.78 * pow(max(0.0, 1.0 - y), 0.72) * smoothstep(-0.08, 0.17, y) + 0.015;
  float d = 1.0 - abs(x) / w;
  // Arriba el ruido manda: la llama se deshilacha y suelta lenguas.
  float body = d + (n2 * 0.55 + n3 * 0.45 - 0.5) * (0.45 + 1.9 * y) - y * 0.28;
  float a = smoothstep(0.0, 0.34, body) * smoothstep(0.0, 0.07, y) * smoothstep(1.0, 0.86, y);
  float heat = smoothstep(0.12, 1.25, body) * (1.0 - y * 0.5);
  vec3 col = pow(max(tint, vec3(0.004)), vec3(mix(1.75, 0.5, heat))) * mix(0.62, 2.5, heat * heat);
  return vec4(col * a, a * (0.3 + 0.35 * heat));
}`,$s={transparent:!0,depthWrite:!1,fog:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100};function ec(e,t,n=1){let r=new fr({map:e,color:t,opacity:n,...$s});return r.onBeforeCompile=e=>{e.uniforms.uFlameTime=Xs,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vFlame;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vFlame = fract(dot(modelMatrix[3].xyz, vec3(0.37, 0.21, 0.53)) + length(modelMatrix[1].xyz) * 0.31);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nuniform float uFlameTime;\nvarying float vFlame;\n${Zs}\n${Qs}`).replace(`#include <map_fragment>`,`diffuseColor = eocFlame(vMapUv, uFlameTime, vFlame, diffuse) * opacity;`)},r.customProgramCacheKey=()=>`eoc-flame-1`,r.userData.recipe=[`flame`],r}var tc=class{group=new j;time={value:0};lists=/* @__PURE__ */ new Map;constructor(){this.group.name=`brillos`}absorb(e){let t=null;if(e.traverse(e=>{e.userData.glow&&(t??=[]).push(e)}),t){e.updateWorldMatrix(!0,!0);for(let e of t){let t=e,n=e,r=t.isSprite?t.material:n.material;r?.map&&!Array.isArray(r)&&(this.add(``,r.map,{billboard:!!t.isSprite,matrix:e.matrixWorld.toArray(),color:r.color.toArray(),opacity:r.opacity,flame:e.userData.glow===`flame`,center:t.isSprite?t.center.toArray():[.5,.5]}),e.removeFromParent())}}}add(e,t,n){let r=`${t.uuid}|${+!!n.billboard}`,i=this.lists.get(r);i||this.lists.set(r,i={map:t,billboard:n.billboard,owners:/* @__PURE__ */ new Map,mesh:null,dirty:!1});let a=i.owners.get(e);a?a.push(n):i.owners.set(e,[n]),i.dirty=!0}take(){let e=[];for(let{map:t,owners:n}of this.lists.values()){let r=t.userData.ref?.[1]??`glow`;for(let t of n.values())for(let n of t)e.push({...n,tex:r})}return this.lists.clear(),e}give(e,t,n){for(let{tex:r,...i}of t)this.add(e,n(r),i)}drop(e){for(let t of this.lists.values())t.owners.delete(e)&&(t.dirty=!0)}build(){for(let e of this.lists.values()){if(!e.dirty)continue;e.dirty=!1,e.mesh?.geometry.dispose();let t=nc([...e.owners.values()].flat(),e.billboard);t?(e.mesh?e.mesh.geometry=t:(e.mesh=new F(t,rc(e.map,e.billboard,this.time)),e.mesh.userData.dynamic=!0,e.mesh.userData.noAO=!0,e.mesh.renderOrder=4,e.mesh.matrixAutoUpdate=!1),e.mesh.parent||this.group.add(e.mesh)):e.mesh?.removeFromParent()}}update(e){this.time.value=e%1e3}dispose(){for(let{mesh:e}of this.lists.values())e?.geometry.dispose(),(e?.material)?.dispose();this.lists.clear(),this.group.clear()}};function nc(e,t){let n=e.length;if(n===0)return null;let r=new jt,i=new A,a=new ut,o=new A,s=new A,c=new Float32Array(n*4*3),l=new Float32Array(n*4*2),u=new Float32Array(n*4*2),d=new Float32Array(n*4*4),f=new Float32Array(n*4*2),p=n*4>65535?new Uint32Array(n*6):new Uint16Array(n*6),m=new Tn;e.forEach((e,n)=>{r.fromArray(e.matrix).decompose(i,a,o);let h=(i.x*3.7+i.z*5.1+i.y*1.3)%6.283;for(let a=0;a<4;a++){let p=+(a===1||a===2),m=+(a>=2),g=(n*4+a)*4,_=(n*4+a)*3,v=(n*4+a)*2;t?(c[_]=i.x,c[_+1]=i.y,c[_+2]=i.z,l[v]=(p-e.center[0])*o.x,l[v+1]=(m-e.center[1])*o.y):(s.set(p-.5,m-.5,0).applyMatrix4(r),c[_]=s.x,c[_+1]=s.y,c[_+2]=s.z),u[v]=p,u[v+1]=m,d[g]=e.color[0],d[g+1]=e.color[1],d[g+2]=e.color[2],d[g+3]=e.opacity,f[v]=h,f[v+1]=+!!e.flame}m.expandByPoint(i);let g=n*4;p.set([g,g+1,g+2,g,g+2,g+3],n*6)});let h=new P;return h.setAttribute(`position`,new Un(c,3)),h.setAttribute(`aOff`,new Un(l,2)),h.setAttribute(`uv`,new Un(u,2)),h.setAttribute(`aCol`,new Un(d,4)),h.setAttribute(`aFx`,new Un(f,2)),h.setIndex(new Un(p,1)),m.expandByScalar(4),h.boundingBox=m,h.boundingSphere=m.getBoundingSphere(new Yn),h}function rc(e,t,n){let r=new Oa({uniforms:Ta.merge([W.fog,{map:{value:null},uTime:{value:0}}]),defines:t?{BILLBOARD:``}:{},vertexShader:`
      attribute vec2 aOff;
      attribute vec4 aCol;
      attribute vec2 aFx;
      uniform float uTime;
      varying vec2 vUv;
      varying vec4 vCol;
      varying vec2 vFx;
      #include <fog_pars_vertex>
      void main() {
        vUv = uv;
        vCol = aCol;
        vFx = aFx;
        // Las llamas respiran (lo demás lo hace el fuego de Flame.ts); los halos laten despacio.
        float t = uTime;
        float tall = 1.0 + aFx.y * (0.05 * sin(t * 5.0 + aFx.x) + 0.04 * sin(t * 11.0 + aFx.x * 2.3));
        float wide = 1.0;
        vCol.a *= 0.92 + 0.08 * sin(t * (2.0 + aFx.y * 9.0) + aFx.x);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        #ifdef BILLBOARD
          mvPosition.xy += aOff * vec2(wide, tall);
        #endif
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform sampler2D map;
      uniform float uTime;
      varying vec2 vUv;
      varying vec4 vCol;
      varying vec2 vFx;
      #include <common>
      #include <fog_pars_fragment>
      ${Zs}
      ${Qs}
      void main() {
        vec4 t = texture2D(map, vUv);
        // El color ya multiplicado; un halo solo suma (opacidad 0) y una llama, además, tapa un poco lo de detrás.
        gl_FragColor = vFx.y > 0.5 ? eocFlame(vUv, uTime, fract(vFx.x), vCol.rgb) * vCol.a : vec4(t.rgb * vCol.rgb * (t.a * vCol.a), 0.0);
        // Un brillo aditivo se apaga con la niebla en vez de teñirse de ella.
        #ifdef USE_FOG
          float fogDist = length(vFogRay);
          float fogT = max(0.0, fogDist - fogNear) / max(1.0, fogFar - fogNear);
          gl_FragColor *= exp(-fogT * fogT * 3.2 - fogT * 0.35);
        #endif
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,...$s,side:2,fog:!0,toneMapped:!1});return r.uniforms.map={value:e},r.uniforms.uTime=n,r}var ic=class extends an{intensity;distance;decay;isVirtualLight=!0;color;enabled=!0;lamp=!1;weight=1;constructor(e=16777215,t=1,n=10,r=2){super(),this.intensity=t,this.distance=n,this.decay=r,this.color=new M(e),this.name=`virtual-light`}};function ac(e){return e.isVirtualLight===!0}an.prototype.updateMatrixWorld;function oc(e){let t=e;if(t.isMesh||t.isSprite||t.isPoints||t.isLine||t.isLight||t.isBone||t.isCamera||ac(e)||e.userData.keep===!0)return!0;for(let t of e.children)if(oc(t))return!0;return!1}function sc(){Object.getOwnPropertyDescriptor(dr.prototype,`forceSinglePass`)||Object.defineProperty(dr.prototype,"forceSinglePass",{configurable:!0,get:()=>!0,set:()=>{}})}sc();let cc=[],lc=null;function uc(){return new Promise(e=>{cc.push(e),lc||(lc=new MessageChannel,lc.port1.onmessage=()=>cc.shift()?.()),lc.port2.postMessage(0)})}var dc=class e{ms;label;gate;static slow=[];t0=performance.now();constructor(e=16,t=`?`,n=null){this.ms=e,this.label=t,this.gate=n}get over(){return performance.now()-this.t0>this.ms}reset(){this.t0=performance.now()}async spend(){let t=performance.now()-this.t0;if(t<=this.ms)return;t>100&&e.slow.length<200&&e.slow.push({label:this.label,ms:Math.round(t)}),await uc();let n=this.gate?.();n&&await n,this.t0=performance.now()}};globalThis.__eocSlow=dc.slow;function fc(e){for(;;){let t=e.next();if(t.done)return t.value}}function pc(e){return Ls(e)&&!e.baked&&!e.live}let mc=new M,hc=/* @__PURE__ */ new Uint8Array(4);var gc=class{nv=0;ni=0;pos=/* @__PURE__ */ new Float32Array;nrm=/* @__PURE__ */ new Int8Array;uv;col;tint;surf;idx=/* @__PURE__ */ new Uint16Array;constructor(e,t=!1){this.col=e&&!t?/* @__PURE__ */ new Uint8Array:null,this.uv=t?null:/* @__PURE__ */ new Float32Array,this.tint=t?/* @__PURE__ */ new Uint8Array:null,this.surf=t?/* @__PURE__ */ new Uint8Array:null}reserve(e,t){let n=this.nv+e;this.pos=vc(this.pos,this.nv*3,n*3),this.nrm=vc(this.nrm,this.nv*4,n*4),this.uv&&=vc(this.uv,this.nv*2,n*2),this.col&&=vc(this.col,this.nv*3,n*3),this.tint&&=vc(this.tint,this.nv*4,n*4),this.surf&&=vc(this.surf,this.nv*4,n*4),n>xc&&this.idx instanceof Uint16Array&&(this.idx=Uint32Array.from(this.idx.subarray(0,this.ni))),this.idx=vc(this.idx,this.ni,this.ni+t)}};let _c=new class{free=/* @__PURE__ */ new Map;take(e,t,n){let r=this.free.get(e.constructor),i=-1;if(r)for(let e=0;e<r.length;e++)r[e].length>=t&&r[e].length<=t*n&&(i<0||r[e].length<r[i].length)&&(i=e);return i>=0?r.splice(i,1)[0]:new e.constructor(t)}give(e){if(e.length<256)return;let t=this.free.get(e.constructor)??[];t.length||this.free.set(e.constructor,t),t.push(e),t.length>48&&t.splice(t.reduce((e,n,r)=>n.length<t[e].length?r:e,0),1)}clear(){this.free.clear()}trim(e){let t=[...this.free.values()].flat().sort((e,t)=>t.byteLength-e.byteLength);this.clear();for(let n of t)n.byteLength>e||(e-=n.byteLength,this.give(n))}};function vc(e,t,n){if(n<=e.length)return e;let r=_c.take(e,Math.max(n,Math.ceil(e.length*1.5),768),2.5);return r.set(e.subarray(0,t)),_c.give(e),r}function yc(e,t){if(e.length-t<=t>>3)return e.subarray(0,t);let n=_c.take(e,t,1.125);return n.set(e.subarray(0,t)),_c.give(e),n.subarray(0,t)}let bc=/* @__PURE__ */ new Float32Array(12288),xc=65535,Sc=new pt;var Cc=class e{cellSize;buckets=/* @__PURE__ */ new Map;parts=/* @__PURE__ */ new Map;canon=/* @__PURE__ */ new Map;cells=[];constructor(e=48){this.cellSize=e}absorb(e,t={}){fc(this.absorbing(e,t))}*absorbing(e,t={}){e.updateWorldMatrix(!0,!0);let n=[],r=i=>{if(i!==e&&t.stop?.has(i))return;let a=i;if(a.isMesh&&!a.isInstancedMesh&&!a.isSkinnedMesh&&a.children.length===0&&(t.dynamic||!a.userData.dynamic)&&a.userData.keep!==!0&&!Array.isArray(a.material)){let e=a.material;!e.transparent&&a.visible&&(!t.dynamic||pc(e))&&n.push(a)}for(let e of i.children)r(e)};r(e);for(let e of n){let n=e.material,r=pc(n)?n:null,i=r?null:this.uvTransform(n),a=r?Vs(r.side,r.flatShading):i?this.canonical(n):n,o=!r&&!!n.vertexColors,s=this.place(e,t.frame);if(s===0)continue;let c=`${Math.floor(this.cx/this.cellSize)},${Math.floor(this.cz/this.cellSize)}`,l=`${c}|${a.uuid}|${+!!e.castShadow}${+!!e.receiveShadow}|${+!!o}`,u=this.parts.get(l)??0,d=this.buckets.get(`${l}#${u}`);d&&d.acc.nv>0&&d.acc.nv+s>xc&&(this.parts.set(l,++u),d=void 0),d||(d={cell:c,material:a,cast:e.castShadow,receive:e.receiveShadow,colors:o,acc:new gc(o,!!r),box:[1/0,1/0,1/0,-1/0,-1/0,-1/0]},this.buckets.set(`${l}#${u}`,d));let f=d.box,p=this.pbox;for(let e=0;e<3;e++)p[e]<f[e]&&(f[e]=p[e]),p[e+3]>f[e+3]&&(f[e+3]=p[e+3]);this.bake(e,s,d.acc,i,r),e.removeFromParent(),e.geometry.userData.shared||e.geometry.dispose(),yield}}build(){let e=this.startBuild();for(;e.step(););return e.finish()}async buildAsync(e=16){let t=this.startBuild(),n=new dc(e,`lotes`);for(;t.step();)await n.spend();return t.finish()}seal(){let e=[];for(let{material:t,cast:n,receive:r,acc:i,box:a}of this.buckets.values()){let o=i.nv;if(o){let[s,c,l,u,d,f]=a,p=(s+u)/2,m=(c+d)/2,h=(l+f)/2,g=[],_=null,v=i.pos,y=0;for(let e=0;e<o*3;e+=3){let t=v[e]-p,n=v[e+1]-m,r=v[e+2]-h,i=t*t+n*n+r*r;i>y&&(y=i)}if(i.tint){let e=Math.max(8,p-s,m-c,h-l);_=[p,m,h,e];let t=new Int16Array(o*4),n=32767/e;for(let e=0;e<o;e++)t[e*4]=Math.round((v[e*3]-p)*n),t[e*4+1]=Math.round((v[e*3+1]-m)*n),t[e*4+2]=Math.round((v[e*3+2]-h)*n);g.push([`position`,t,4,!0])}else g.push([`position`,v.slice(0,o*3),3,!1]);g.push([`normal`,i.nrm.slice(0,o*4),4,!0]),i.uv&&g.push([`uv`,i.uv.slice(0,o*2),2,!1]),i.col&&g.push([`color`,i.col.slice(0,o*3),3,!0]),i.tint&&g.push([`aTint`,i.tint.slice(0,o*4),4,!0]),i.surf&&g.push([`aSurf`,i.surf.slice(0,o*4),4,!0]),e.push({material:t,cast:n,receive:r,attrs:g,index:i.idx.slice(0,i.ni),frame:_,box:[...a],sphere:[p,m,h,Math.sqrt(y)]})}for(let e of[i.pos,i.nrm,i.uv,i.col,i.tint,i.surf,i.idx])e&&_c.give(e)}return this.buckets.clear(),this.parts.clear(),_c.trim(12e6),e}startBuild(){let t=new j;t.name=`static-batches`;let n=/* @__PURE__ */ new Map,r=[...this.buckets.values()];this.buckets.clear(),this.parts.clear();let i=0;return{step:()=>{let a=r[i];if(!a)return!1;r[i++]=void 0;let o=e.finish(a.acc);if(a.acc=new gc(!1),!o)return!0;let[s,c,l,u,d,f]=a.box;o.boundingBox=new Tn(new A(s,c,l),new A(u,d,f));let p=(s+u)/2,m=(c+d)/2,h=(l+f)/2,g=o.getAttribute(`position`).array,_=0;for(let e=0;e<g.length;e+=3){let t=g[e]-p,n=g[e+1]-m,r=g[e+2]-h,i=t*t+n*n+r*r;i>_&&(_=i)}o.boundingSphere=new Yn(new A(p,m,h),Math.sqrt(_));let v=new F(o,a.material);v.castShadow=a.cast,v.receiveShadow=a.receive,v.matrixAutoUpdate=!1;let y=n.get(a.cell);if(!y){let e=new j;e.name=`cell ${a.cell}`,y={group:e,box:[1/0,1/0,1/0,-1/0,-1/0,-1/0],meshes:[]},n.set(a.cell,y),t.add(e)}y.group.add(v),y.meshes.push(v);for(let e=0;e<3;e++)y.box[e]=Math.min(y.box[e],a.box[e]),y.box[e+3]=Math.max(y.box[e+3],a.box[e+3]);return!0},finish:()=>{_c.clear();for(let e of n.values()){let t=new Tn(new A(e.box[0],e.box[1],e.box[2]),new A(e.box[3],e.box[4],e.box[5])).getBoundingSphere(new Yn);this.cells.push({group:e.group,center:t.center,radius:t.radius,meshes:e.meshes})}return t}}}cull(e,t){for(let n of this.cells){let r=n.center.x-e.x,i=n.center.z-e.z,a=r*r+i*i,o=t+n.radius;n.group.visible=a<o*o}}uvTransform(e){let t=e.map;if(!t||(t.updateMatrix(),t.matrix.equals(Sc)))return null;for(let n of[e.normalMap,e.roughnessMap,e.aoMap])if(n&&(n.updateMatrix(),!n.matrix.equals(t.matrix)))return null;return t.matrix.clone()}canonical(e){let t=e.userData.rim,n=[e.type,e.color.getHex(),e.map?.source.uuid,e.normalMap?.source.uuid,e.roughnessMap?.source.uuid,e.aoMap?.source.uuid,e.roughness,e.metalness,e.emissive.getHex(),e.emissiveIntensity,e.normalScale.x,e.side,e.flatShading,t?`${t.color}/${t.strength}`:e.uuid].join(`|`),r=this.canon.get(n);if(!r){let t=e.clone();t.onBeforeCompile=e.onBeforeCompile,t.customProgramCacheKey=e.customProgramCacheKey,t.userData={...e.userData};let i=/* @__PURE__ */ new Map;for(let n of[`map`,`normalMap`,`roughnessMap`,`aoMap`]){let r=e[n];if(!r)continue;let a=i.get(r);if(a){t[n]=a;continue}let o=r.clone();o.repeat.set(1,1),o.offset.set(0,0),o.needsUpdate=!0,t[n]=o,i.set(r,o)}r=t,this.canon.set(n,r)}return r}baked=new jt;cx=0;cz=0;pbox=[0,0,0,0,0,0];place(e,t){let n=e.geometry.getAttribute(`position`);if(!n)return 0;let r=n.count;bc.length<r*3&&(bc=new Float32Array(Math.max(r*3,bc.length*2)));let i=bc,a=(t?this.baked.multiplyMatrices(t,e.matrixWorld):this.baked.copy(e.matrixWorld)).elements,o=1/0,s=-1/0,c=1/0,l=-1/0,u=1/0,d=-1/0,f=wc(n)?n.array:null;for(let e=0;e<r;e++){let t=f?f[e*3]:n.getX(e),r=f?f[e*3+1]:n.getY(e),p=f?f[e*3+2]:n.getZ(e),m=a[0]*t+a[4]*r+a[8]*p+a[12],h=a[1]*t+a[5]*r+a[9]*p+a[13],g=a[2]*t+a[6]*r+a[10]*p+a[14];i[e*3]=m,i[e*3+1]=h,i[e*3+2]=g;let _=i[e*3],v=i[e*3+1],y=i[e*3+2];_<o&&(o=_),_>s&&(s=_),v<c&&(c=v),v>l&&(l=v),y<u&&(u=y),y>d&&(d=y)}this.cx=(o+s)/2,this.cz=(u+d)/2;let p=this.pbox;return p[0]=o,p[1]=c,p[2]=u,p[3]=s,p[4]=l,p[5]=d,r}bake(e,t,n,r,i=null){let a=e.geometry,o=a.index,s=o?o.count:t;n.reserve(t,s);let c=n.nv,l=n.ni;n.pos.set(bc.subarray(0,t*3),c*3);let u=n.idx;if(o){let e=o.array;for(let t=0;t<s;t++)u[l+t]=e[t]+c}else for(let e=0;e<s;e++)u[l+e]=e+c;if(this.baked.determinant()<0)for(let e=l;e<l+s;e+=3){let t=u[e+1];u[e+1]=u[e+2],u[e+2]=t}let d=n.nrm,f=c*3,p=c*4,m=a.getAttribute(`normal`),h=null,g=null;if(m)g=new pt().getNormalMatrix(this.baked).elements,h=wc(m)?m.array:null;else{let e=new P;e.setAttribute(`position`,new Un(bc.slice(0,t*3),3)),e.setIndex(new Un(Uint32Array.from(u.subarray(l,l+s),e=>e-c),1)),e.computeVertexNormals(),h=e.getAttribute(`normal`).array}for(let e=0;e<t;e++){let t,n,r;if(g){let i=h?h[e*3]:m.getX(e),a=h?h[e*3+1]:m.getY(e),o=h?h[e*3+2]:m.getZ(e);t=g[0]*i+g[3]*a+g[6]*o,n=g[1]*i+g[4]*a+g[7]*o,r=g[2]*i+g[5]*a+g[8]*o}else t=h[e*3],n=h[e*3+1],r=h[e*3+2];let i=Math.hypot(t,n,r)||1;d[p+e*4]=Math.round(Math.max(-1,Math.min(1,t/i))*127),d[p+e*4+1]=Math.round(Math.max(-1,Math.min(1,n/i))*127),d[p+e*4+2]=Math.round(Math.max(-1,Math.min(1,r/i))*127)}if(i&&n.tint&&n.surf){Hs(i,mc,hc);let e=this.pbox;i.kind===K.planks&&(hc[0]=Rs(e[3]-e[0],e[4]-e[1],e[5]-e[2]));let r=i.vertexColors?a.getAttribute(`color`):void 0,o=n.tint,c=n.surf,l=mc.r,u=mc.g,d=mc.b,f=Us(l),m=Us(u),h=Us(d);for(let e=0;e<t;e++)r?(o[p+e*4]=Us(l*r.getX(e)),o[p+e*4+1]=Us(u*r.getY(e)),o[p+e*4+2]=Us(d*r.getZ(e))):(o[p+e*4]=f,o[p+e*4+1]=m,o[p+e*4+2]=h),c[p+e*4]=hc[0],c[p+e*4+1]=hc[1],c[p+e*4+2]=hc[2],c[p+e*4+3]=hc[3];n.nv+=t,n.ni+=s;return}let _=n.uv,v=c*2,y=a.getAttribute(`uv`);if(y){let e=!y.isInterleavedBufferAttribute&&y.itemSize===2&&!y.normalized?y.array:null,n=r?.elements;for(let r=0;r<t;r++){let t=e?e[r*2]:y.getX(r),i=e?e[r*2+1]:y.getY(r);n?(_[v+r*2]=n[0]*t+n[3]*i+n[6],_[v+r*2+1]=n[1]*t+n[4]*i+n[7]):(_[v+r*2]=t,_[v+r*2+1]=i)}}else _.fill(0,v,v+t*2);let b=n.col;if(b){let e=a.getAttribute(`color`);if(e)for(let n=0;n<t;n++)b[f+n*3]=Math.round(Math.max(0,Math.min(1,e.getX(n)))*255),b[f+n*3+1]=Math.round(Math.max(0,Math.min(1,e.getY(n)))*255),b[f+n*3+2]=Math.round(Math.max(0,Math.min(1,e.getZ(n)))*255);else b.fill(255,f,f+t*3)}n.nv+=t,n.ni+=s}static finish(e){if(e.nv===0)return null;let t=new P;return t.setAttribute(`position`,new Un(yc(e.pos,e.nv*3),3)),t.setAttribute(`normal`,new Un(yc(e.nrm,e.nv*4),4,!0)),e.uv&&t.setAttribute(`uv`,new Un(yc(e.uv,e.nv*2),2)),e.col&&t.setAttribute(`color`,new Un(yc(e.col,e.nv*3),3,!0)),e.tint&&t.setAttribute(`aTint`,new Un(yc(e.tint,e.nv*4),4,!0)),e.surf&&t.setAttribute(`aSurf`,new Un(yc(e.surf,e.nv*4),4,!0)),t.setIndex(new Un(yc(e.idx,e.ni),1)),t}};function wc(e){return!e.isInterleavedBufferAttribute&&e.itemSize>=3&&!e.normalized}let Tc=/* @__PURE__ */ new Map;function Ec(e){if(!e.terrain)return null;let t=Tc.get(e.id);if(t&&t.def===e.terrain)return t.terrain;let n=new y(e.terrain);return Tc.set(e.id,{def:e.terrain,terrain:n}),n}let Dc=e=>e,q=(e,t,n,r,i,a={})=>({look:e,w:t,d:n,h:r,at:i,...a}),Oc={"d-bosque":Dc({id:`abadia`,floor:{tex:`cobble`,tint:`#a89684`,upperTex:`wood`,upperTint:`#8a745e`,lowerTex:`stone`,lowerTint:`#8a8078`},wall:{tex:`stone`,tint:`#b3a392`,trimTint:`#c9b8a2`,top:`broken`},torch:{color:16747066,kind:`flame`,every:9},arena:{glow:16742954,stone:`#8c7a68`,piece:`roots`,points:0},kit:{wall:{kind:K.plaster,color:`#c4b59c`,trim:`#8f8070`,trimKind:K.masonry,wainscot:{kind:K.masonry,color:`#7a6e62`,h:1.4},age:{high:{color:`#2b231e`,h:2.5},low:{color:`#6b5b49`,h:.8},streaks:.75,blotch:.6,chips:{kind:K.masonry,color:`#85735f`}}},floor:{kind:K.tiles,color:`#94664c`,upper:[K.planks,`#6e523c`],lower:[K.flagstone,`#6e665e`]},roof:{style:`charred`,color:`#3a2e28`,beam:`#2a211c`,open:[`claustro`,`atrio`]},dress:[q(`pew`,2.4,.7,.9,`wall`,{rooms:[`capilla`,`abside`],weight:3}),q(`altar`,1.8,.9,1.1,`wall`,{rooms:[`abside`,`capilla`]}),q(`dr-candles`,.8,.8,1.1,`corner`,{weight:2}),q(`dr-beams`,3.2,1.4,.9,`wall`,{weight:2,not:[`capilla`]}),q(`table`,2.6,1,.8,`wall`,{rooms:[`refectorio`],weight:2}),q(`bench`,2.2,.5,.5,`wall`,{rooms:[`refectorio`],weight:2}),q(`bed`,1,2.1,.7,`wall`,{rooms:[`dormitorio`],weight:3}),q(`barrels`,1.4,1.4,1,`corner`,{rooms:[`despensa`,`sotano`],weight:3}),q(`crates`,1.4,1.2,1.1,`wall`,{rooms:[`despensa`,`sotano`],weight:2}),q(`shelf`,1.8,.5,2.2,`wall`,{rooms:[`scriptorium`,`galeria`],weight:3}),q(`dr-lectern`,.7,.7,1.3,`wall`,{rooms:[`scriptorium`],weight:2}),q(`dr-banner`,1.3,.1,3,`hang`,{rooms:[`capilla`,`abside`,`antesala`,`refectorio`],variant:8006178}),q(`statuehead`,1.4,1.4,1.4,`corner`,{not:[`despensa`,`dormitorio`]}),q(`rubble`,2.2,1.8,.8,`corner`)],pit:`abyss`,light:{sky:`#f0d6b4`,ground:`#7a5638`,sun:.85,hemi:1.12},particles:`ash`,arena:{floor:`leaves`,dress:[q(`dr-rootmass`,6,4.5,5.6,`wall`,{weight:4}),q(`dr-roots`,2.4,.4,3.4,`hang`,{weight:2}),q(`dr-candles`,.8,.8,1.1,`corner`)]}}}),"d-pantano":Dc({id:`esclusa`,floor:{tex:`cobble`,tint:`#8f9a80`,upperTex:`wood`,upperTint:`#7c7458`,lowerTex:`stoneDark`,lowerTint:`#7f8a7c`},wall:{tex:`stone`,tint:`#a3ad92`,trimTint:`#b7bfa4`,top:`coping`,ivy:!0},torch:{color:15126422,kind:`lantern`,every:10},arena:{glow:10471588,stone:`#7c8a78`,piece:`lamps`,points:0},kit:{wall:{kind:K.masonry,color:`#8d8c7a`,trim:`#75664f`,trimKind:K.planks,wainscot:{kind:K.rock,color:`#5d6e4c`,h:.9},age:{high:{color:`#46483a`,h:1.4},low:{color:`#4a5a36`,h:1.5},streaks:.7,blotch:.45}},floor:{kind:K.cobble,color:`#8f9a80`,upper:[K.planks,`#7c6a4c`],lower:[K.flagstone,`#6f7a68`]},roof:{style:`beams`,color:`#5a4a38`,beam:`#3e3226`,open:[`orilla`,`embarcadero`,`rio`,`juncal-o`,`juncal-e`,`estanque`,`canaveral`,`noria`,`campana`,`antesala`]},dress:[q(`dr-sacks`,1.4,1,.8,`wall`,{weight:2}),q(`barrels`,1.4,1.4,1,`corner`,{weight:2}),q(`crates`,1.4,1.2,1.1,`wall`),q(`dr-net`,2.4,.1,2,`hang`,{weight:2}),q(`dr-gear`,2,.5,2.1,`wall`,{rooms:[`molino`,`noria`,`galeria-noria`],weight:3}),q(`dr-rope`,.9,.9,.4,`corner`)],density:.16,pit:`water`,light:{sky:`#d8e6d0`,ground:`#5a6440`,sun:.95,hemi:1.05},particles:`spores`,arena:{floor:`none`,dress:[q(`dr-net`,2.4,.1,2,`hang`),q(`dr-sacks`,1.4,1,.8,`wall`),q(`dr-rope`,.9,.9,.4,`corner`)]}}}),"d-llanuras":Dc({id:`archivo`,floor:{tex:`cobble`,tint:`#c2c4c0`,upperTex:`stoneTrim`,upperTint:`#d4d0c4`,lowerTex:`stoneDark`,lowerTint:`#a8acb4`},wall:{tex:`stone`,tint:`#d0d0c8`,trimTint:`#e4e0d2`,top:`broken`,ivy:!0},torch:{color:10470655,kind:`crystal`,every:9},arena:{glow:9419007,stone:`#b4b8bc`,banner:`#3c5a8c`,piece:`pillars`,points:8},kit:{wall:{kind:K.masonry,color:`#9a907e`,trim:`#bcb098`,wainscot:{kind:K.ashlar,color:`#6e675a`,h:1.1},age:{high:{color:`#5a5346`,h:1.4},low:{color:`#6a5e46`,h:.9},streaks:.4,blotch:.4}},floor:{kind:K.inlay,color:`#8a8274`,upper:[K.inlay,`#968c7c`],lower:[K.flagstone,`#706c64`]},roof:{style:`vault`,color:`#8e8676`,open:[`atrio`,`pozo`,`almenara`,`adarve`,`terraza`,`torre`,`escalera`]},dress:[q(`shelf`,1.8,.5,2.4,`wall`,{weight:4,rooms:[`archivo`,`lectura`,`cartografia`,`galeria`,`cripta`]}),q(`dr-scrolls`,1.2,.9,.6,`wall`,{weight:2}),q(`table`,2.2,1.1,.8,`wall`,{rooms:[`cartografia`,`lectura`],weight:2}),q(`dr-lectern`,.7,.7,1.3,`wall`,{rooms:[`lectura`,`archivo`]}),q(`statue`,1,1,2.6,`corner`,{weight:1}),q(`rubble`,2.2,1.8,.8,`corner`,{weight:2}),q(`dr-banner`,1.3,.1,3,`hang`,{variant:3955340})],pit:`abyss`,light:{sky:`#d8e4f4`,ground:`#8a8a80`,sun:.9,hemi:1.08},particles:`dust`,arena:{floor:`compass`,dress:[q(`shelf`,1.8,.5,2.4,`wall`,{weight:3}),q(`dr-banner`,1.4,.1,3.2,`hang`,{variant:3955340}),q(`dr-scrolls`,1.2,.9,.6,`wall`)]}}}),"d-cumbres":Dc({id:`torre`,floor:{tex:`cobble`,tint:`#d2b896`,upperTex:`wood`,upperTint:`#a8845c`,lowerTex:`stone`,lowerTint:`#b89e84`},wall:{tex:`stone`,tint:`#e0c4a0`,trimTint:`#f0dcbc`,top:`battlement`,band:`#8c2f2a`},torch:{color:16753226,kind:`flame`,every:8},arena:{glow:16761418,stone:`#c4a47c`,banner:`#8c2f2a`,piece:`braziers`,points:7},kit:{wall:{kind:K.ashlar,color:`#ddbd8f`,trim:`#efd6ad`,wainscot:{kind:K.masonry,color:`#b8986e`,h:.9},age:{high:{color:`#83664a`,h:1.4},low:{color:`#957450`,h:.8},streaks:.4,blotch:.35}},floor:{kind:K.cobble,color:`#b8a084`,upper:[K.planks,`#9a7450`],lower:[K.flagstone,`#9c8670`]},roof:{style:`beams`,color:`#6a4e36`,beam:`#4a3424`,open:[`patio`,`adarve`,`campana`,`mirador`,`rellano`]},dress:[q(`dr-rack`,1.8,.5,1.9,`wall`,{rooms:[`armeria`,`garita`,`adarve`],weight:3}),q(`barrels`,1.4,1.4,1,`corner`,{weight:2}),q(`crates`,1.4,1.2,1.1,`wall`,{weight:2}),q(`hearth`,2.2,1,2,`wall`,{rooms:[`cocinas`]}),q(`table`,2.2,1,.8,`wall`,{rooms:[`cocinas`,`garita`]}),q(`dr-gear`,2,.5,2.1,`wall`,{rooms:[`reloj`],weight:4}),q(`dr-rope`,.9,.9,.4,`corner`,{rooms:[`cuerdas`,`base`,`torre`],weight:3}),q(`dr-banner`,1.3,.1,3,`hang`,{variant:9187114})],pit:`abyss`,light:{sky:`#f4d4a4`,ground:`#8a6440`,sun:.9,hemi:1.08},particles:`dust`,arena:{floor:`planks`,dress:[q(`dr-gear`,2.4,.5,2.5,`wall`,{weight:3}),q(`dr-rope`,.9,.9,.4,`corner`),q(`dr-banner`,1.4,.1,3.2,`hang`,{variant:9187114})]}}}),"d-lago":Dc({id:`hielo`,floor:{tex:`snow`,tint:`#dfeaf6`,upperTex:`stoneTrim`,upperTint:`#c4d6e8`,lowerTex:`stoneDark`,lowerTint:`#9fb6d0`},wall:{tex:`stone`,tint:`#b7cde0`,trimTint:`#d6e6f4`,top:`snow`},torch:{color:9430271,kind:`crystal`,every:9},arena:{glow:8379647,stone:`#a8c0d8`,piece:`ice`,points:6},kit:{wall:{kind:K.masonry,color:`#8c98a4`,trim:`#b4bfc8`,wainscot:{kind:K.ice,color:`#c2d2d8`,h:2.1},age:{high:{color:`#566370`,h:1.5},low:{color:`#c6d6de`,h:1.1},streaks:.45,blotch:.4}},floor:{kind:K.ice,color:`#c4d2d8`,upper:[K.flagstone,`#a3b0ba`],lower:[K.flagstone,`#8c9aa6`]},roof:{style:`ice`,color:`#a8d4f0`,open:[`orilla`,`embarcadero`,`lago`]},dress:[q(`icespire`,1.4,1.4,3.4,`corner`,{weight:2}),q(`dr-drift`,2.6,1.4,.7,`wall`,{weight:2,variant:0}),q(`dr-icicles`,1.2,.6,3.2,`wall`,{weight:2}),q(`statue`,1,1,2.6,`corner`,{rooms:[`templo`,`capilla`,`relicario`,`cripta`,`antesala`]}),q(`barrels`,1.4,1.4,1,`corner`,{rooms:[`cabana`,`embarcadero`],weight:3}),q(`crates`,1.4,1.2,1.1,`wall`,{rooms:[`cabana`,`embarcadero`],weight:2})],pit:`ice`,light:{sky:`#d2e0ea`,ground:`#8ea0ae`,sun:.85,hemi:1.15},particles:`dust`,arena:{floor:`ice`,dress:[q(`dr-icicles`,2.4,1,5.4,`wall`,{weight:3}),q(`dr-drift`,3,1.6,.8,`wall`),q(`icespire`,1.6,1.6,4,`corner`)]}}}),"d-desierto":Dc({id:`sal`,floor:{tex:`sand`,tint:`#e6d2a4`,upperTex:`stoneTrim`,upperTint:`#e0c690`,lowerTex:`stone`,lowerTint:`#bfa678`},wall:{tex:`stoneTrim`,tint:`#e8cf9c`,trimTint:`#f4e2b8`,top:`coping`,band:`#c9962e`},torch:{color:16756800,kind:`flame`,every:7,power:1.4},arena:{glow:16762960,stone:`#d4b47c`,banner:`#b8862a`,piece:`obelisks`,points:12},kit:{wall:{kind:K.masonry,color:`#e4c690`,trim:`#f2dcae`,wainscot:{kind:K.ashlar,color:`#c8a46c`,h:1.1},age:{high:{color:`#9c7a48`,h:1.5},low:{color:`#dabc82`,h:1},streaks:.3,blotch:.35}},floor:{kind:K.inlay,color:`#ddc18c`,upper:[K.inlay,`#e2c896`],lower:[K.flagstone,`#b39a70`]},roof:{style:`vault`,color:`#c9a978`,open:[`portico`,`arenas`,`claustro`,`mirador`]},dress:[q(`dr-urns`,1.2,1,1,`wall`,{weight:3}),q(`dr-drift`,2.6,1.4,.6,`wall`,{weight:2,variant:1}),q(`dr-brazier`,.9,.9,1.6,`corner`,{weight:2}),q(`obelisk`,1,1,3.4,`corner`,{rooms:[`nave`,`crucero`,`capilla`,`tesoro`,`antesala`]}),q(`dr-sarcophagus`,2.2,1,1,`wall`,{rooms:[`cripta`,`osario`,`capilla`],weight:3}),q(`statue`,1,1,2.6,`corner`,{weight:1}),q(`dr-banner`,1.3,.1,3,`hang`,{variant:12092970})],pit:`abyss`,light:{sky:`#f8dca8`,ground:`#b88c50`,sun:.85,hemi:1.1},particles:`dust`,arena:{floor:`sand`,dress:[q(`dr-urns`,1.2,1,1,`wall`,{weight:2}),q(`dr-drift`,3,1.6,.7,`wall`,{variant:1,weight:2}),q(`dr-sarcophagus`,2.2,1,1,`wall`),q(`dr-banner`,1.4,.1,3.2,`hang`,{variant:12092970})]}}}),"d-castillo":Dc({id:`homenaje`,floor:{tex:`cobble`,tint:`#c9bfdc`,upperTex:`cobble`,upperTint:`#d4cae4`,lowerTex:`cobble`,lowerTint:`#c0b8d0`},wall:{tex:`stone`,tint:`#dcd2ee`,trimTint:`#e8e0f4`,top:`battlement`,band:`#7a44b0`},torch:{color:12880639,kind:`flame`,every:6,power:1.9,not:[`alcoba`]},arena:{glow:11034879,stone:`#7e7490`,banner:`#5a2a7a`,piece:`braziers`,points:7},kit:{wall:{kind:K.ashlar,color:`#a9a29c`,trim:`#c8c0b6`,wainscot:{kind:K.planks,color:`#5e4232`,h:1.3},age:{high:{color:`#57504a`,h:1.7},low:{color:`#6b6259`,h:.8},streaks:.4,blotch:.35}},floor:{kind:K.inlay,color:`#b29a86`,upper:[K.planks,`#7a5a46`],lower:[K.flagstone,`#7e7670`]},roof:{style:`beams`,color:`#5a4a48`,beam:`#3a2a24`},dress:[q(`dr-banner`,1.4,.1,3.2,`hang`,{weight:3,variant:5909114,not:[`alcoba`]}),q(`dr-armor`,.8,.6,1.9,`wall`,{weight:2,not:[`alcoba`,`aposentos`]}),q(`rug`,3,2,.05,`wall`,{rooms:[`salon`,`aposentos`,`biblioteca`,`antecamara`]}),q(`shelf`,1.8,.5,2.4,`wall`,{rooms:[`biblioteca`],weight:4}),q(`table`,2.2,1,.8,`wall`,{rooms:[`salon`,`guardia-o`,`guardia-e`,`biblioteca`]}),q(`dr-rack`,1.8,.5,1.9,`wall`,{rooms:[`armeria`,`guardia-o`,`guardia-e`],weight:3}),q(`pew`,2.4,.7,.9,`wall`,{rooms:[`capilla`],weight:3}),q(`dr-chandelier`,1.6,1.6,1.6,`ceiling`,{weight:1}),q(`dr-candles`,.8,.8,1.1,`corner`)],pit:`abyss`,light:{sky:`#ddd4e6`,ground:`#6a4a50`,sun:.75,hemi:1.15},particles:`embers`,arena:{floor:`rug`,dress:[q(`dr-banner`,1.8,.1,4,`hang`,{weight:3,variant:5909114}),q(`dr-armor`,.8,.6,1.9,`wall`,{weight:2}),q(`dr-chandelier`,2,2,2,`ceiling`)]}}}),"d-cripta":Dc({id:`catacumbas`,floor:{tex:`cobble`,tint:`#c0bacc`,upperTex:`cobble`,upperTint:`#cac4d6`,lowerTex:`cobble`,lowerTint:`#b6b0c2`},wall:{tex:`stone`,tint:`#cfc8da`,trimTint:`#dcd6e6`,top:`coping`},torch:{color:10158016,kind:`flame`,every:6,power:1.8},arena:{glow:8060840,stone:`#6c6878`,piece:`candles`,points:5},kit:{wall:{kind:K.masonry,color:`#8b8596`,trim:`#a39cad`,wainscot:{kind:K.ashlar,color:`#6e6878`,h:.8},age:{high:{color:`#423e4a`,h:1.6},low:{color:`#505a4a`,h:1.3},streaks:.65,blotch:.5}},floor:{kind:K.flagstone,color:`#7d7786`,upper:[K.flagstone,`#86808e`],lower:[K.flagstone,`#726c7c`]},roof:{style:`vault`,color:`#6c6676`},dress:[q(`dr-niches`,2.6,.5,2.6,`hang`,{weight:4}),q(`dr-sarcophagus`,2.2,1,1,`wall`,{weight:3}),q(`dr-candles`,.8,.8,1.1,`corner`,{weight:3}),q(`dr-bones`,1.4,1.2,.5,`wall`,{weight:2}),q(`tombstones`,2.4,1,1,`wall`),q(`dr-urns`,1.2,1,1,`wall`)],pit:`abyss`,light:{sky:`#b0dcc0`,ground:`#4a4a58`,sun:.55,hemi:1.22},particles:`spores`,arena:{floor:`seal`,dress:[q(`dr-niches`,2.6,.5,2.6,`hang`,{weight:3}),q(`dr-candles`,.8,.8,1.1,`corner`,{weight:2}),q(`dr-sarcophagus`,2.2,1,1,`wall`)]}}}),"d-coliseo":Dc({id:`hipogeo`,floor:{tex:`sand`,tint:`#d8be94`,upperTex:`cobble`,upperTint:`#c8a882`,lowerTex:`stone`,lowerTint:`#a88c6c`},wall:{tex:`stoneTrim`,tint:`#cc9e78`,trimTint:`#e0c098`,top:`coping`,band:`#8a2420`},torch:{color:16749632,kind:`flame`,every:8},arena:{glow:16756816,stone:`#b8946c`,banner:`#8a2420`,piece:`pillars`,points:0},kit:{wall:{kind:K.brick,color:`#b9765c`,trim:`#dccbaa`,trimKind:K.masonry,wainscot:{kind:K.ashlar,color:`#cdbb98`,h:.9},age:{high:{color:`#684032`,h:1.6},low:{color:`#a38465`,h:.8},streaks:.45,blotch:.45}},floor:{kind:K.soil,color:`#cfb184`,upper:[K.brick,`#b47a60`],lower:[K.brick,`#a87058`]},roof:{style:`beams`,color:`#6e5440`,beam:`#4a3626`,open:[`patio`,`arena`]},dress:[q(`dr-rack`,1.8,.5,1.9,`wall`,{weight:3,rooms:[`armeria`,`vestibulo`,`corredor`,`antesala`]}),q(`dr-cage`,1.6,1.6,2,`wall`,{weight:3,rooms:[`fieras`,`jaulas-o`,`jaulas-e`,`carceles`,`celdas`]}),q(`dr-chains`,1,.2,2.6,`hang`,{weight:2}),q(`crates`,1.4,1.2,1.1,`wall`,{weight:2}),q(`barrels`,1.4,1.4,1,`corner`),q(`dr-urns`,1.2,1,1,`wall`),q(`bed`,1,2.1,.7,`wall`,{rooms:[`enfermeria`],weight:3}),q(`dr-banner`,1.3,.1,3,`hang`,{variant:9053216})],pit:`abyss`,light:{sky:`#f6d8a8`,ground:`#9a6a48`,sun:.85,hemi:1.1},particles:`dust`,arena:{floor:`sand`,dress:[q(`dr-rack`,1.8,.5,1.9,`wall`,{weight:2}),q(`dr-cage`,1.6,1.6,2,`wall`),q(`dr-banner`,1.6,.1,3.6,`hang`,{variant:9053216})]}}}),"d-jurasico":Dc({id:`nido`,floor:{tex:`dirt`,tint:`#8c7a54`,upperTex:`dirt`,upperTint:`#96845c`,lowerTex:`rock`,lowerTint:`#7a745c`},wall:{tex:`rock`,tint:`#8f9274`,trimTint:`#a4a684`,top:`spikes`,ivy:!0},torch:{color:16760928,kind:`flame`,every:10},arena:{glow:16747056,stone:`#7c7458`,piece:`bones`,points:0},kit:{wall:{kind:K.rock,color:`#7d7558`,trim:`#8f8a6c`,trimKind:K.rock,wainscot:{kind:K.soil,color:`#56603a`,h:.8},age:{high:{color:`#474531`,h:1.7},low:{color:`#48582e`,h:1.5},streaks:.5,blotch:.5}},floor:{kind:K.flagstone,color:`#7a6a4a`,upper:[K.flagstone,`#857452`],lower:[K.soil,`#5e5038`]},roof:{style:`rock`,color:`#5e5644`,open:[`patio`,`cubil`,`huevos`]},dress:[q(`dr-roots`,2.4,.4,3.4,`hang`,{weight:3}),q(`dr-bones`,1.6,1.2,.6,`wall`,{weight:2,variant:1}),q(`nest`,2.2,2.2,.8,`corner`,{weight:2}),q(`dr-stalagmite`,1.4,1.4,2.2,`corner`,{weight:2}),q(`dr-ferns`,1.6,1.2,1,`wall`,{weight:2})],pit:`abyss`,light:{sky:`#d0e6a8`,ground:`#6a5a30`,sun:.7,hemi:1.15},particles:`spores`,arena:{floor:`nest`,dress:[q(`dr-bones`,1.8,1.4,.7,`wall`,{weight:2,variant:1}),q(`dr-roots`,2.4,.4,3.4,`hang`,{weight:2}),q(`dr-ferns`,1.8,1.4,1.2,`wall`)]}}}),"d-fragua":Dc({id:`fragua`,floor:{tex:`rock`,tint:`#9a8070`,upperTex:`cobble`,upperTint:`#a88a74`,lowerTex:`rock`,lowerTint:`#8a6e5c`},wall:{tex:`rock`,tint:`#a08a7c`,trimTint:`#d0a070`,top:`coping`,band:`#b0702a`},torch:{color:16747056,kind:`flame`,every:7,power:2},arena:{glow:16738848,stone:`#6a5048`,banner:`#8a4a1a`,piece:`braziers`,points:6},kit:{wall:{kind:K.basalt,color:`#5c4c46`,trim:`#a06c3c`,trimKind:K.metal,wainscot:{kind:K.flagstone,color:`#463a36`,h:.8},age:{high:{color:`#211917`,h:2.4},low:{color:`#352621`,h:1},streaks:.5,blotch:.45}},floor:{kind:K.flagstone,color:`#74625a`,upper:[K.flagstone,`#6e5c54`],lower:[K.flagstone,`#625048`]},roof:{style:`rock`,color:`#5a4a44`},dress:[q(`dr-lavaflow`,3.2,.9,.5,`wall`,{weight:3}),q(`dr-crucible`,1.6,1.6,1.5,`corner`,{weight:3}),q(`anvil`,1.2,.6,.8,`wall`,{weight:2}),q(`dr-ingots`,1.2,.8,.6,`wall`,{weight:2}),q(`dr-coal`,1.8,1.4,.9,`corner`,{weight:2,rooms:[`carbonera`,`fuelles`,`colada`,`foso`,`vestibulo`]}),q(`dr-bellows`,1.6,1,1.2,`wall`,{rooms:[`fuelles`,`hornos`,`gran`],weight:3}),q(`dr-chains`,1,.2,2.6,`hang`,{weight:2}),q(`dr-lavavein`,2.2,.2,3.4,`hang`,{weight:2})],density:.26,pit:`lava`,light:{sky:`#f0d0b8`,ground:`#ff8a4a`,sun:.45,hemi:1.1,fog:`#2e160e`,fogNear:22,fogFar:110},particles:`embers`,arena:{floor:`grate`,dress:[q(`dr-furnace`,5.2,1.6,5.6,`wall`,{weight:6}),q(`dr-lavaflow`,3.2,.9,.5,`wall`,{weight:2}),q(`dr-lavavein`,2.2,.2,3.4,`hang`,{weight:2}),q(`dr-crucible`,1.6,1.6,1.5,`corner`),q(`dr-chains`,1,.2,2.6,`hang`)]}}}),"d-estrella":Dc({id:`estrella`,floor:{tex:`rock`,tint:`#a4a2b8`,upperTex:`cobble`,upperTint:`#b0aec4`,lowerTex:`rock`,lowerTint:`#9694ac`},wall:{tex:`rock`,tint:`#b2b0c6`,trimTint:`#c8c6dc`,top:`spikes`,band:`#4a4a6a`},torch:{color:13162751,kind:`lantern`,every:7,power:2},arena:{glow:13689087,stone:`#4a4860`,banner:`#2a2a4a`,piece:`lamps`,points:7},kit:{wall:{kind:K.rock,color:`#5c5b66`,trim:`#878590`,trimKind:K.rock,wainscot:{kind:K.basalt,color:`#444350`,h:1},age:{high:{color:`#31313c`,h:1.7},low:{color:`#3a384c`,h:1},streaks:.3,blotch:.4}},floor:{kind:K.flagstone,color:`#6a6872`,upper:[K.inlay,`#787680`],lower:[K.flagstone,`#565460`]},roof:{style:`rock`,color:`#484652`,open:[`pozo`,`estrella`]},dress:[q(`dr-crystals`,1.4,1.2,1.8,`corner`,{weight:3,variant:14214399}),q(`dr-starvein`,2.2,.2,3.2,`hang`,{weight:3}),q(`dr-stalagmite`,1.4,1.4,2.2,`corner`,{weight:2}),q(`dr-lens`,1.2,1.2,1.6,`wall`,{rooms:[`observatorio`,`constelacion`,`reflejos`],weight:3,variant:1}),q(`dr-scrolls`,1.2,.9,.6,`wall`,{rooms:[`observatorio`,`constelacion`]})],pit:`glow`,light:{sky:`#c2c8e6`,ground:`#4c4a5e`,sun:.5,hemi:1.22},particles:`dust`,arena:{floor:`crater`,dress:[q(`dr-crystals`,1.8,1.6,2.6,`corner`,{weight:2,variant:14214399}),q(`dr-starvein`,2.2,.2,3.2,`hang`,{weight:2}),q(`dr-crystals`,1.4,1.2,1.8,`wall`,{variant:12110079})]}}}),"d-salinas":Dc({id:`salinas`,floor:{tex:`sand`,tint:`#e8e2d2`,upperTex:`cobble`,upperTint:`#dcd6c6`,lowerTex:`stone`,lowerTint:`#c8c2b2`},wall:{tex:`stone`,tint:`#e4ded0`,trimTint:`#f0ece0`,top:`coping`,band:`#7a6a4a`},torch:{color:16767136,kind:`lantern`,every:7},arena:{glow:13693183,stone:`#b8b2a2`,piece:`lamps`,points:5},kit:{wall:{kind:K.masonry,color:`#8d8577`,trim:`#7a5c40`,trimKind:K.planks,wainscot:{kind:K.salt,color:`#f1ede4`,h:1.6},age:{high:{color:`#575146`,h:1.5},low:{color:`#efe9de`,h:1.9},streaks:.55,blotch:.45}},floor:{kind:K.salt,color:`#cfc7b6`,upper:[K.planks,`#8a6c4c`],lower:[K.flagstone,`#9a9282`]},roof:{style:`beams`,color:`#6a523c`,beam:`#4a3828`,open:[`balsas`,`evaporadores`,`canal`,`senor`]},dress:[q(`dr-saltcone`,1.8,1.8,1.4,`corner`,{weight:3}),q(`dr-brine`,2.6,1.6,.1,`wall`,{weight:2}),q(`dr-rake`,1.2,.4,2.2,`wall`,{weight:2}),q(`dr-sacks`,1.4,1,.8,`wall`,{weight:2}),q(`barrels`,1.4,1.4,1,`corner`,{weight:2}),q(`crates`,1.4,1.2,1.1,`wall`),q(`dr-net`,2.4,.1,2,`hang`)],pit:`brine`,light:{sky:`#eef4f2`,ground:`#d6ccb8`,sun:.85,hemi:1.12},particles:`dust`,arena:{floor:`salt`,dress:[q(`dr-saltcone`,2.2,2.2,1.8,`corner`,{weight:3}),q(`dr-rake`,1.2,.4,2.2,`wall`),q(`dr-saltcone`,1.6,1.6,1.2,`wall`,{weight:2})]}}}),"d-cristal":Dc({id:`gruta-cristal`,floor:{tex:`rock`,tint:`#c0d0e4`,upperTex:`rock`,upperTint:`#c8d8ea`,lowerTex:`rock`,lowerTint:`#b0c0d4`},wall:{tex:`rock`,tint:`#c8d8ec`,trimTint:`#dceaf8`,top:`spikes`,band:`#6a8ab8`},torch:{color:11065599,kind:`lantern`,every:7,power:2},arena:{glow:12116223,stone:`#8a9ab0`,piece:`lamps`,points:6},kit:{wall:{kind:K.rock,color:`#6b7b98`,trim:`#8a9cb8`,trimKind:K.rock,wainscot:{kind:K.basalt,color:`#525e78`,h:.9},age:{high:{color:`#3a465e`,h:1.9},low:{color:`#7183a4`,h:1},streaks:.3,blotch:.45}},floor:{kind:K.rock,color:`#8492aa`,upper:[K.rock,`#8e9cb2`],lower:[K.rock,`#73819a`]},roof:{style:`crystal`,color:`#66748e`},dress:[q(`dr-crystals`,1.6,1.4,2.2,`corner`,{weight:4,variant:11065599}),q(`dr-crystals`,1.2,1,1.4,`wall`,{weight:3,variant:13150463}),q(`dr-stalagmite`,1.4,1.4,2.2,`corner`,{weight:2}),q(`dr-geode`,1.6,1,1.2,`wall`,{weight:2})],density:.26,pit:`glow`,light:{sky:`#bcd4ff`,ground:`#7a6cb8`,sun:.4,hemi:1.25},particles:`dust`,arena:{floor:`geode`,dress:[q(`dr-crystals`,2.2,2,3.2,`corner`,{weight:3,variant:11065599}),q(`dr-crystals`,1.6,1.4,2.2,`wall`,{weight:2,variant:13150463}),q(`dr-geode`,1.8,1.2,1.4,`wall`)]}}}),"d-fuerte":Dc({id:`fuerte`,floor:{tex:`cobble`,tint:`#c8c4bc`,upperTex:`cobble`,upperTint:`#d0ccc4`,lowerTex:`stone`,lowerTint:`#b8b4ac`},wall:{tex:`stone`,tint:`#d0ccc4`,trimTint:`#e0dcd4`,top:`battlement`,band:`#2a4a7a`},torch:{color:16756832,kind:`flame`,every:7},arena:{glow:16760944,stone:`#8a8478`,banner:`#2a4a7a`,piece:`braziers`,points:6},kit:{wall:{kind:K.ashlar,color:`#9e9a90`,trim:`#bcb8ae`,wainscot:{kind:K.masonry,color:`#7e7a70`,h:1},age:{high:{color:`#5e5b53`,h:1.5},low:{color:`#586049`,h:1.1},streaks:.65,blotch:.4}},floor:{kind:K.flagstone,color:`#8c867a`,upper:[K.planks,`#7a6048`],lower:[K.flagstone,`#7a7468`]},roof:{style:`vault`,color:`#7c786e`,open:[`patio`,`brecha`,`faro`]},dress:[q(`dr-cannon`,2,1.2,1.1,`wall`,{weight:3,rooms:[`vestibulo`,`armeria`,`torre`,`polvorin`,`brecha`,`antesala`]}),q(`dr-cannonballs`,1,1,.6,`corner`,{weight:2}),q(`barrels`,1.4,1.4,1,`corner`,{weight:2}),q(`crates`,1.4,1.2,1.1,`wall`,{weight:2}),q(`dr-rack`,1.8,.5,1.9,`wall`,{rooms:[`armeria`,`cuartel`],weight:3}),q(`bed`,1,2.1,.7,`wall`,{rooms:[`cuartel`],weight:3}),q(`dr-banner`,1.3,.1,3,`hang`,{variant:2771578}),q(`dr-rope`,.9,.9,.4,`corner`)],pit:`abyss`,light:{sky:`#d6e0ec`,ground:`#6a6a64`,sun:.8,hemi:1.12},particles:`dust`,arena:{floor:`planks`,dress:[q(`dr-cannon`,2,1.2,1.1,`wall`,{weight:3}),q(`dr-cannonballs`,1,1,.6,`corner`,{weight:2}),q(`barrels`,1.4,1.4,1,`corner`),q(`dr-banner`,1.6,.1,3.6,`hang`,{variant:2771578})]}}}),"d-tinieblas":Dc({id:`faro`,floor:{tex:`cobble`,tint:`#aaa4ba`,upperTex:`cobble`,upperTint:`#b4aec4`,lowerTex:`cobble`,lowerTint:`#a09ab0`},wall:{tex:`stone`,tint:`#bab4c8`,trimTint:`#ccc6da`,top:`spikes`},torch:{color:14214399,kind:`lantern`,every:6,power:2},arena:{glow:15266047,stone:`#5c5868`,piece:`lamps`,points:8},kit:{wall:{kind:K.ashlar,color:`#585466`,trim:`#7a7688`,wainscot:{kind:K.planks,color:`#3e3430`,h:1},age:{high:{color:`#2a2834`,h:1.9},low:{color:`#28332d`,h:1.5},streaks:.7,blotch:.45}},floor:{kind:K.flagstone,color:`#5c5866`,upper:[K.planks,`#4a3e38`],lower:[K.flagstone,`#4c4856`]},roof:{style:`beams`,color:`#3a3438`,beam:`#2a2420`,open:[`mirador`,`linterna`]},dress:[q(`dr-rope`,.9,.9,.4,`corner`,{weight:2}),q(`crates`,1.4,1.2,1.1,`wall`,{weight:2}),q(`barrels`,1.4,1.4,1,`corner`,{weight:2}),q(`dr-net`,2.4,.1,2,`hang`,{weight:2}),q(`dr-lens`,1.2,1.2,1.6,`wall`,{rooms:[`espejos`,`farero`,`almacen`],weight:3}),q(`dr-chains`,1,.2,2.6,`hang`),q(`bed`,1,2.1,.7,`wall`,{rooms:[`dormitorio`],weight:3})],pit:`abyss`,light:{sky:`#c8d0f4`,ground:`#3a3a4a`,sun:.5,hemi:1.25},particles:`spores`,arena:{floor:`lens`,dress:[q(`dr-lens`,1.4,1.4,2,`wall`,{weight:2}),q(`dr-chains`,1,.2,2.6,`hang`),q(`dr-rope`,.9,.9,.4,`corner`)]}}})},kc={"d-castillo-puente":`d-castillo`,"d-castillo-brecha":`d-castillo`};function Ac(e,t=.5,n=.8){let r=parseInt(e.slice(1),16),i=(r>>16&255)/255,a=(r>>8&255)/255,o=(r&255)/255,s=.299*i+.587*a+.114*o;i=s+(i-s)*n,a=s+(a-s)*n,o=s+(o-s)*n;let c=e=>Math.round(Math.min(1,e+(1-e)*t)*255);return`#${(c(i)<<16|c(a)<<8|c(o)).toString(16).padStart(6,`0`)}`}let jc=/* @__PURE__ */ new Map;function Mc(e){if(!e.rooms?.length&&!kc[e.id])return null;let t=kc[e.id]??e.id,n=Oc[t];if(!n)return null;let r=jc.get(t);return r||(r={...n,floor:{...n.floor,tint:Ac(n.floor.tint),upperTint:Ac(n.floor.upperTint,.35),lowerTint:Ac(n.floor.lowerTint)},wall:{...n.wall,tint:Ac(n.wall.tint),trimTint:Ac(n.wall.trimTint,.6)},arena:{...n.arena,stone:Ac(n.arena.stone,.35)}},jc.set(t,r)),r}function Nc(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new P,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Pc(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Pc(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Pc(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Un(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Fc(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c={},l={},u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=[`setX`,`setY`,`setZ`,`setW`];for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.attributes[n];c[n]=new r.constructor(new r.array.constructor(r.count*r.itemSize),r.itemSize,r.normalized);let i=e.morphAttributes[n];i&&(l[n]||(l[n]=[]),i.forEach((e,t)=>{let r=new e.array.constructor(e.count*e.itemSize);l[n][t]=new e.constructor(r,e.itemSize,e.normalized)}))}let p=t*.5,m=10**Math.log10(1/t),h=p*m;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*m+h)},`}if(a in n)u.push(n[a]);else{for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),a=e.morphAttributes[n],u=r.itemSize,p=c[n],m=l[n];for(let e=0;e<u;e++){let t=d[e],n=f[e];if(p[n](o,r[t](i)),a)for(let e=0,r=a.length;e<r;e++)m[e][n](o,a[e][t](i))}}n[a]=o,u.push(o),o++}}let g=e.clone();for(let t in e.attributes){let e=c[t];if(g.setAttribute(t,new e.constructor(e.array.slice(0,o*e.itemSize),e.itemSize,e.normalized)),t in l)for(let e=0;e<l[t].length;e++){let n=l[t][e];g.morphAttributes[t][e]=new n.constructor(n.array.slice(0,o*n.itemSize),n.itemSize,n.normalized)}}return g.setIndex(u),g}var Ic=class{s;constructor(e){this.s=e*2654435761>>>0||1}next(){return(this.s=this.s*1664525+1013904223>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}pick(e){return e[Math.floor(this.next()*e.length)]}};function Lc(e,t,n,r=1){let i=Fc(e);i.computeVertexNormals();let a=i.attributes.position,o=i.attributes.normal,s=new Ic(n);for(let e=0;e<a.count;e++){let n=(s.next()-.5)*t;a.setXYZ(e,a.getX(e)+o.getX(e)*n,(a.getY(e)+o.getY(e)*n)*r,a.getZ(e)+o.getZ(e)*n)}return i.computeVertexNormals(),i}function J(e,t,n=!0,r=!0){let i=new F(e,t);return i.castShadow=n,i.receiveShadow=r,i}let Rc=/* @__PURE__ */ new Map;function zc(e,t){let n=Rc.get(e);return n||(n=t(),n.userData.shared=!0,Rc.set(e,n)),n}let Bc={1:[1],2:[.414,1],3:[.268,.577,1]};function Vc(e,t,n,r){let i=e/2,a=Math.max(0,i-t),o=t>0?Bc[r].map(e=>e*t):[],s=/* @__PURE__ */ new Set;s.add(-a),s.add(a);for(let e of o)s.add(-a-e),s.add(a+e);let c=Math.max(1,Math.ceil(2*a/n));for(let e=1;e<c;e++)s.add(-a+2*a*e/c);return[...s].sort((e,t)=>e-t)}function Hc(e){let t=(t,n,r)=>{let i=t*374761393+n*668265263+r*2147483647+e*144269504|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967295},n=e=>e*e*(3-2*e);return(e,r,i)=>{let a=Math.floor(e),o=Math.floor(r),s=Math.floor(i),c=n(e-a),l=n(r-o),u=n(i-s),d=0;for(let e=0;e<8;e++){let n=e&1,r=e>>1&1,i=e>>2&1;d+=t(a+n,o+r,s+i)*(n?c:1-c)*(r?l:1-l)*(i?u:1-u)}return d-.5}}let Uc=new class{pos=/* @__PURE__ */ new Float64Array;idx=/* @__PURE__ */ new Uint32Array;out=/* @__PURE__ */ new Float32Array;remap=/* @__PURE__ */ new Uint32Array;q=/* @__PURE__ */ new Int32Array;slot=/* @__PURE__ */ new Int32Array;stamp=/* @__PURE__ */ new Uint32Array;turn=0;size(e,t){if(this.remap.length<e){let t=Math.ceil(e*1.5);this.pos=new Float64Array(t*3),this.out=new Float32Array(t*3),this.q=new Int32Array(t*3),this.remap=new Uint32Array(t);let n=1<<Math.ceil(Math.log2(t*2));this.slot=new Int32Array(n),this.stamp=new Uint32Array(n),this.turn=0}this.idx.length<t&&(this.idx=new Uint32Array(Math.ceil(t*1.5)))}};function Wc(e,t){let{pos:n,out:r,q:i,remap:a,slot:o,stamp:s,idx:c}=Uc,l=o.length-1,u=++Uc.turn,d=0;for(let t=0;t<e;t++){let e=Math.round(n[t*3]*1e4),c=Math.round(n[t*3+1]*1e4),f=Math.round(n[t*3+2]*1e4),p=Math.imul(e,73856093)^Math.imul(c,19349663)^Math.imul(f,83492791);p=(p^p>>>15)&l;let m=-1;for(;s[p]===u;){let t=o[p];if(i[t*3]===e&&i[t*3+1]===c&&i[t*3+2]===f){m=t;break}p=p+1&l}m<0&&(m=d++,r[m*3]=n[t*3],r[m*3+1]=n[t*3+1],r[m*3+2]=n[t*3+2],i[m*3]=e,i[m*3+1]=c,i[m*3+2]=f,s[p]=u,o[p]=m),a[t]=m}for(let e=0;e<t;e++)c[e]=a[c[e]];return d}function Gc(e,t,n){n.fill(0);for(let r=0;r<t.length;r+=3){let i=t[r]*3,a=t[r+1]*3,o=t[r+2]*3,s=e[a]-e[i],c=e[a+1]-e[i+1],l=e[a+2]-e[i+2],u=e[o]-e[a],d=e[o+1]-e[a+1],f=e[o+2]-e[a+2],p=d*-l-f*-c,m=f*-s-u*-l,h=u*-c-d*-s;n[i]=n[i]+p,n[i+1]=n[i+1]+m,n[i+2]=n[i+2]+h,n[a]=n[a]+p,n[a+1]=n[a+1]+m,n[a+2]=n[a+2]+h,n[o]=n[o]+p,n[o+1]=n[o+1]+m,n[o+2]=n[o+2]+h}for(let e=0;e<n.length;e+=3){let t=Math.hypot(n[e],n[e+1],n[e+2])||1;n[e]=n[e]/t,n[e+1]=n[e+1]/t,n[e+2]=n[e+2]/t}}let Kc=/* @__PURE__ */ new Map;function qc(){Kc.clear()}function Y(e,t,n,r={}){let i=`${e.toFixed(4)}|${t.toFixed(4)}|${n.toFixed(4)}|${r.radius}|${r.step}|${r.jitter}|${r.jitterScale}|${r.seed}|${r.tile}|${r.uvOffset?.join(`,`)}|${r.bevel}|${r.fine}`,a=Kc.get(i);if(a)return a.clone();let o=Jc(e,t,n,r);return o.getAttribute(`position`).count>800?o:(Kc.size>=2e3&&Kc.delete(Kc.keys().next().value),Kc.set(i,o),o.clone())}function Jc(e,t,n,r){let i=Math.min(r.radius??.1,e/2-.001,t/2-.001,n/2-.001),a=r.fine??Math.max((r.step??1.4)*2.5,1.5),o=Math.min(2,r.bevel??(i>=.15?3:i>=.06?2:1)),s=Vc(e,i,a,o),c=Vc(t,i,a,o),l=Vc(n,i,a,o),u=2+o*2;if(i<Yc&&s.length<=u&&c.length<=u&&l.length<=u)return Xc(e,t,n,i,r);let d=2*(s.length*c.length+l.length*c.length+s.length*l.length),f=2*((s.length-1)*(c.length-1)+(l.length-1)*(c.length-1)+(s.length-1)*(l.length-1))*6;Uc.size(d,f);let{pos:p,idx:m}=Uc,h=0,g=0,_=e/2,v=t/2,y=n/2,b=(e,t,n,r,i)=>{let a=h;for(let i of t)for(let t of e){let e=h*3;n===2?(p[e]=t,p[e+1]=i,p[e+2]=r):n===0?(p[e]=r,p[e+1]=i,p[e+2]=t):(p[e]=t,p[e+1]=r,p[e+2]=i),h++}let o=e.length;for(let e=0;e<t.length-1;e++)for(let t=0;t<o-1;t++){let n=a+e*o+t;i?(m[g++]=n,m[g++]=n+o,m[g++]=n+1,m[g++]=n+1,m[g++]=n+o,m[g++]=n+o+1):(m[g++]=n,m[g++]=n+1,m[g++]=n+o,m[g++]=n+1,m[g++]=n+o+1,m[g++]=n+o)}};b(s,c,2,y,!1),b(s,c,2,-y,!0),b(l,c,0,_,!0),b(l,c,0,-_,!1),b(s,l,1,v,!0),b(s,l,1,-v,!1);let x=Wc(h,g),S=Uc.out.slice(0,x*3),C=x<=65535?new Uint16Array(m.subarray(0,g)):m.slice(0,g),w=_-i,T=v-i,E=y-i;for(let e=0;e<x;e++){let t=S[e*3],n=S[e*3+1],r=S[e*3+2],a=t<-w?-w:t>w?w:t,o=n<-T?-T:n>T?T:n,s=r<-E?-E:r>E?E:r,c=t-a,l=n-o,u=r-s,d=c*c+l*l+u*u;if(i>0&&d>1e-12){let e=i/Math.sqrt(d);c*=e,l*=e,u*=e}S[e*3]=a+c,S[e*3+1]=o+l,S[e*3+2]=s+u}let D=new Float32Array(S.length);Gc(S,C,D);let O=r.jitter??0;if(O>0){let e=Hc(r.seed??1),t=1/(r.jitterScale??1.4);for(let n=0;n<x;n++){let r=S[n*3],i=S[n*3+1],a=S[n*3+2],o=(e(r*t,i*t,a*t)+e(r*t*2.3+7,i*t*2.3,a*t*2.3)*.45)*2*O;S[n*3]=r+D[n*3]*o,S[n*3+1]=i+D[n*3+1]*o,S[n*3+2]=a+D[n*3+2]*o}Gc(S,C,D)}let ee=r.tile??2.5,[te,ne]=r.uvOffset??[0,0],re=new Float32Array(x*2);for(let e=0;e<x;e++){let t=Math.abs(D[e*3]),n=Math.abs(D[e*3+1]),r=Math.abs(D[e*3+2]),i=S[e*3]+_,a=S[e*3+1]+v,o=S[e*3+2]+y,s,c;n>=t&&n>=r?(s=i,c=o):t>=r?(s=o,c=a):(s=i,c=a),re[e*2]=s/ee+te,re[e*2+1]=c/ee+ne}let ie=new P;return ie.setAttribute(`position`,new Un(S,3)),ie.setAttribute(`normal`,new Un(D,3)),ie.setAttribute(`uv`,new Un(re,2)),ie.setIndex(new Un(C,1)),ie}let Yc=.13;function Xc(e,t,n,r,i){let a=[e/2,t/2,n/2],o=r*.72,s=i.jitter??0,c=s>0?Hc(i.seed??1):null,l=1/(i.jitterScale??1.4),u=/* @__PURE__ */ new Float32Array(72),d=/* @__PURE__ */ new Float32Array(72),f=/* @__PURE__ */ new Float32Array(48),p=i.tile??2.5,[m,h]=i.uvOffset??[0,0],g=(e,t)=>e*3+t;for(let e=0;e<8;e++){let t=[e&1?1:-1,e&2?1:-1,e&4?1:-1],n=c?c(t[0]*a[0]*l,t[1]*a[1]*l,t[2]*a[2]*l)*2*s:0;for(let r=0;r<3;r++){let i=g(e,r)*3;for(let e=0;e<3;e++)u[i+e]=t[e]*(a[e]-(e===r?0:o)+n);d[i+r]=t[r];let s=u[i]+a[0],c=u[i+1]+a[1],l=u[i+2]+a[2],_=g(e,r)*2;f[_]=(r===0?l:s)/p+m,f[_+1]=(r===1?l:c)/p+h}}let _=/* @__PURE__ */ new Uint16Array(132),v=0,y=(e,t,n,r)=>{let i=u[e*3],a=u[e*3+1],o=u[e*3+2],s=u[t*3]-i,c=u[t*3+1]-a,l=u[t*3+2]-o,d=u[n*3]-i,f=u[n*3+1]-a,p=u[n*3+2]-o,m=(c*p-l*f)*r[0]+(l*d-s*p)*r[1]+(s*f-c*d)*r[2];_[v++]=e,_[v++]=m>=0?t:n,_[v++]=m>=0?n:t};for(let e=0;e<3;e++){let t=(e+1)%3,n=(e+2)%3;for(let r of[0,1]){let i=[0,0,0];i[e]=r?1:-1;let a=(i,a)=>g(r<<e|i<<t|a<<n,e);y(a(0,0),a(1,0),a(1,1),i),y(a(0,0),a(1,1),a(0,1),i)}for(let r of[0,1])for(let i of[0,1]){let a=r<<t|i<<n,o=a|1<<e,s=[0,0,0];s[t]=r?1:-1,s[n]=i?1:-1,y(g(a,t),g(o,t),g(o,n),s),y(g(a,t),g(o,n),g(a,n),s)}}for(let e=0;e<8;e++)y(g(e,0),g(e,1),g(e,2),[e&1?1:-1,e&2?1:-1,e&4?1:-1]);let b=new P;return b.setAttribute(`position`,new Un(u,3)),b.setAttribute(`normal`,new Un(d,3)),b.setAttribute(`uv`,new Un(f,2)),b.setIndex(new Un(_,1)),b}function Zc(e,t,n,r){e.computeBoundingBox();let i=e.boundingBox,a=e.attributes.position,o=t===`x`?i.min.x:i.min.z,s=t===`x`?i.max.x:i.max.z,c=(i.min.y+i.max.y)/2;for(let e=0;e<a.count;e++){let l=a.getY(e);if(l<=c)continue;let u=t===`x`?a.getX(e):a.getZ(e),d=(n>0?u-o:s-u)/(s-o);a.setY(e,l-r*d*((l-c)/(i.max.y-c)))}return e.computeVertexNormals(),e}function Qc(e,t,n=[0,0]){e.attributes.normal||e.computeVertexNormals();let r=e.attributes.position,i=e.attributes.normal,a=new Float32Array(r.count*2);for(let e=0;e<r.count;e++){let o=Math.abs(i.getX(e)),s=Math.abs(i.getY(e)),c=Math.abs(i.getZ(e)),[l,u]=s>=o&&s>=c?[r.getX(e),r.getZ(e)]:o>=c?[r.getZ(e),r.getY(e)]:[r.getX(e),r.getY(e)];a[e*2]=l/t+n[0],a[e*2+1]=u/t+n[1]}return e.setAttribute(`uv`,new Un(a,2)),e}function X(e,t){let n=e.attributes.position,r=e.attributes.uv,i=new Float32Array(n.count*2);for(let e=0;e<n.count;e++){let a=n.getX(e),o=n.getZ(e),s=Math.hypot(a,o),c=r?r.getX(e)*Math.PI*2:Math.atan2(o,a)+Math.PI;i[e*2]=c*Math.max(s,.3)/t,i[e*2+1]=n.getY(e)/t}return e.setAttribute(`uv`,new Un(i,2)),e}var $c=class{def;root=new j;lights=[];flicker=0;constructor(e,t){this.def=e;let n=t.T,{x:r,y:i,z:a}=e.center,o=e.size.x,s=e.size.z,c=e.size.y,l=new Ic(Math.round(r*7+3));this.root.position.set(r,i,a);let u=e.style,d=t.cached(`int-plank`,()=>t.mat(`#ffffff`,{tex:n.get(`wood`),roughness:.75})),f=t.cached(`houseBeam`,()=>t.mat(`#ffffff`,{tex:n.get(`woodDark`),roughness:.9})),p=t.cached(`int-stone`,()=>t.mat(`#aba190`,{kind:K.masonry,roughness:.92})),m=t.cached(u===`white`?`int-white`:`int-plaster`,()=>t.mat(u===`white`?`#ffffff`:`#f4e8d4`,{tex:n.get(`plaster`),roughness:.95,normalScale:.8})),h=t.cached(`int-log`,()=>t.mat(`#c9a27a`,{tex:n.get(`woodDark`),roughness:.85})),g=u===`stone`||u===`ruin`?p:d,_=u===`stone`||u===`ruin`?p:u===`log`?h:m,v=0,y=(e,t,n,i={})=>Y(e,t,n,{seed:Math.round(r)+v++,uvOffset:[l.next(),l.next()],...i}),b=(e,t,n,r,i,a=!0)=>{let o=J(e,t,a);return o.position.set(n,r,i),this.root.add(o),o};b(y(o+.6,.3,s+.6,{radius:.04,bevel:1,step:3,tile:u===`stone`||u===`ruin`?1.5:2}),g,0,-.15,0,!1);let x=.4,S=e=>y(e,c,x,{radius:.06,bevel:2,step:2,jitter:u===`log`?0:.02,tile:u===`plaster`||u===`white`?1.8:1.5}),C=[[0,-s/2-x/2,o+x*2,0],[0,s/2+x/2,o+x*2,0],[-o/2-x/2,0,s,Math.PI/2],[o/2+x/2,0,s,Math.PI/2]];for(let[e,t,n,r]of C){let i=b(S(n),_,e,c/2,t);i.rotation.y=r}if(u===`log`){let e=e=>new L(.17,.17,e,10).rotateZ(Math.PI/2);for(let t=.18;t<c;t+=.34)for(let[n,r,i,a]of C){let o=b(e(i),h,n*.985,t,r*.985,!1);o.rotation.y=a}}if(u===`plaster`||u===`white`){for(let[e,t,n,r]of C){let i=b(y(n,.5,.12,{radius:.03,bevel:1,step:3,tile:1.5}),u===`white`?d:p,e*.97,.25,t*.97,!1);if(i.rotation.y=r,u===`plaster`){let i=b(y(n,.22,.16,{radius:.04,bevel:1,step:3,tile:1.2}),f,e*.97,c-.11,t*.97,!1);i.rotation.y=r}}if(u===`plaster`)for(let e of[-1,1])for(let t of[-1,1])b(y(.24,c,.24,{radius:.04,bevel:1,step:3,tile:1.2}),f,e*(o/2-.12),c/2,t*(s/2-.12),!1)}if(u===`ruin`)for(let e=0;e<8;e++)b(y(.3+l.next()*.4,.2+l.next()*.25,.3+l.next()*.3,{radius:.05,jitter:.02,step:1,tile:1.5}),p,(l.next()-.5)*(o-1),.1,(l.next()-.5)*(s-1),!1).rotation.set(l.next()-.5,l.next()*3,l.next()-.5);let w=t.cached(`int-ceil-${u}`,()=>{let e=u===`stone`||u===`ruin`?t.mat(`#978d7e`,{kind:K.masonry,roughness:.95}):t.mat(`#ffffff`,{tex:n.get(`woodDark`),roughness:.9});return e.side=0,e}),T=new F(new V(o+.8,s+.8),w);if(T.rotation.x=Math.PI/2,T.position.y=c,T.receiveShadow=!0,T.castShadow=!0,this.root.add(T),u!==`stone`&&u!==`ruin`)for(let e=-s/2+.8;e<s/2;e+=1.6)b(y(o+.2,.26,.22,{radius:.04,bevel:1,step:3,tile:1.2}),f,0,c-.13,e,!1);let E=new z,D=1.1,O=2.1;E.moveTo(-1.1/2,0),E.lineTo(D/2,0),E.lineTo(D/2,O-D/2),E.absarc(0,O-D/2,D/2,0,Math.PI,!1),E.closePath();let ee=new fa(E,{depth:.08,bevelEnabled:!1,curveSegments:10}),te=ee.attributes.uv;for(let e=0;e<te.count;e++)te.setXY(e,te.getX(e)/2,te.getY(e)/2);b(ee,t.cached(`housePlanks`,()=>t.mat(`#ffffff`,{tex:n.get(`woodDoor`),roughness:.85})),0,0,-s/2+.02,!1);for(let e of[-1,1])b(y(.16,2.2,.14,{radius:.03,bevel:1,step:3,tile:1.2}),f,e*.63,2.2/2,-s/2+.07,!1);let ne=new F(new V(D*.9,.05),t.cached(`int-daylight`,()=>t.mat(16773840,{emissive:16773320,emissiveIntensity:2.5,roughness:1})));if(ne.position.set(0,.03,-s/2+.11),this.root.add(ne),u!==`ruin`){let e=t.cached(`int-window`,()=>t.mat(15266559,{emissive:13624575,emissiveIntensity:1.6,roughness:.2}));for(let t of[-1,1]){let n=new j;n.position.set(t*(o/2-.02),c*.55,s*.1),n.rotation.y=-t*(Math.PI/2),n.add(new F(new V(.8,.9),e));let r=J(y(.95,.1,.12,{radius:.03,bevel:1,step:3,tile:1.2}),f,!1);r.position.y=-.5,n.add(r);let i=J(new I(.06,.9,.06),f,!1);i.position.z=.02,n.add(i),this.root.add(n)}}let re=u===`ruin`?10119935:16757866,ie=s>9?[[0,-s*.18],[0,s*.25]]:[[0,0]];for(let[e,r]of ie){let i=new ic(re,u===`ruin`?3:5.5,Math.max(o,s)*.9);if(i.position.set(e,c-.8,r),this.root.add(i),this.lights.push(i),u!==`ruin`){let i=new F(new L(.12,.15,.3,6),t.cached(`lanternGlass`,()=>t.mat(16761448,{emissive:16751146,emissiveIntensity:1.4,roughness:.2})));i.position.set(e,c-.75,r),i.userData.dynamic=!0,this.root.add(i);let a=new F(new L(.01,.01,.6,4),t.cached(`iron`,()=>t.mat(`#b8b8c0`,{tex:n.get(`metalDark`),roughness:.5,metalness:.7})));a.position.set(e,c-.3,r),this.root.add(a)}}}update(e){this.flicker=e,this.lights.forEach((t,n)=>t.intensity=(this.def.style===`ruin`?3:5.5)*(1+Math.sin(e*7.3+n*2)*.04+Math.sin(e*17+n)*.03))}},Z=class{collider;ctx;root=new j;always=!1;rnd;constructor(e,t){this.collider=e,this.ctx=t,this.root.position.set(e.center.x,0,e.center.z),this.rnd=new Ic(t.seed)}update(e,t){}get footprint(){let e=this.collider;return Math.max(e.size.x,e.size.z)*.6}avoidZones(){let e=this.collider,t=Math.max(e.size.x,e.size.z),n=Math.min(e.size.x,e.size.z);if(e.shape===`circle`||t<n*2)return[{x:e.center.x,z:e.center.z,r:this.footprint}];let r=n*.5+.6,i=Math.max(2,Math.ceil(t/r)),a=[];for(let n=0;n<=i;n++){let o=-t/2+t*n/i;a.push(e.size.x>=e.size.z?{x:e.center.x+o,z:e.center.z,r}:{x:e.center.x,z:e.center.z+o,r})}return a}};let el=new A(0,1,0);function tl(e,t,n,r,i,a=0,o=0){let s=new ci(e),c=[],l=[],u=[],d=[],f=new A,p=new A(1,0,0),m=new A,h=new A,g=new A,_=s.getLength();for(let e=0;e<=r;e++){let d=e/r;s.getPoint(d,h),s.getTangent(d,f),p.addScaledVector(f,-p.dot(f)),p.lengthSq()<1e-4&&p.set(0,0,1).addScaledVector(f,-f.z),p.normalize(),m.crossVectors(f,p).normalize();let v=a>0?1+a*Math.exp(-d*_*2.6):1,y=(t+(n-t)*d**.85)*v;for(let e=0;e<=i;e++){let n=e/i*Math.PI*2,r=1+.08*Math.sin(n*3+d*_*1.3+o)+(a>0?Math.max(0,v-1)*.42*Math.sin(n*5+o*1.7):0);g.copy(p).multiplyScalar(Math.cos(n)).addScaledVector(m,Math.sin(n)),c.push(h.x+g.x*y*r,h.y+g.y*y*r,h.z+g.z*y*r),l.push(g.x,g.y,g.z),u.push(e/i*Math.max(1,Math.round(t*5)),d*_*.8)}}let v=i+1;for(let e=0;e<r;e++)for(let t=0;t<i;t++)d.push(e*v+t,e*v+t+1,(e+1)*v+t,e*v+t+1,(e+1)*v+t+1,(e+1)*v+t);let y=new P;return y.setAttribute(`position`,new N(c,3)),y.setAttribute(`normal`,new N(l,3)),y.setAttribute(`uv`,new N(u,2)),y.setIndex(d),y}var nl=class{center;radii;pos=[];nrm=[];uv=[];col=[];idx=[];side=new A;flat=new A;d=new A;p=new A;q=new A;n=new A;puff=new A;constructor(e,t){this.center=e,this.radii=t}light(e){let t=(e.x-this.center.x)/this.radii.x,n=(e.y-this.center.y)/this.radii.y,r=(e.z-this.center.z)/this.radii.z,i=Math.min(1.15,Math.sqrt(t*t+n*n+r*r));return Math.min(1.06,Math.max(.3,.3+i*i*.55+n*.2))}spray(e,t,n,r,i,a,o,s,c=1){let{side:l,flat:u,d,p:f,q:p,n:m,puff:h}=this;d.copy(t).normalize(),l.crossVectors(Math.abs(d.y)>.94?u.set(1,0,0):el,d).normalize(),l.applyAxisAngle(d,i),u.crossVectors(d,l).normalize();let g=this.pos.length/3;for(let t=0;t<=o;t++){let i=t/o;f.copy(e).addScaledVector(d,n*i),f.y-=a*n*i*i;for(let t of[-1,1]){p.copy(f).addScaledVector(l,r/2*t),m.set((p.x-this.center.x)/(this.radii.x*this.radii.x),(p.y-this.center.y)/(this.radii.y*this.radii.y),(p.z-this.center.z)/(this.radii.z*this.radii.z)).normalize(),h.copy(p).sub(e).normalize();let n=u.dot(m)<0?-1:1;m.multiplyScalar(.62).addScaledVector(h,.3).addScaledVector(u,.34*n),m.y+=.18,m.normalize();let a=this.light(p)*c*(.82+.18*i);this.pos.push(p.x,p.y,p.z),this.nrm.push(m.x,m.y,m.z),this.uv.push(t<0?0:1,i),this.col.push(s.r*a,s.g*a,s.b*a)}if(t<o){let e=g+t*2;this.idx.push(e,e+1,e+3,e,e+3,e+2)}}}solid(e,t){let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),i=this.pos.length/3;for(let e=0;e<n.count;e++)this.pos.push(n.getX(e),n.getY(e),n.getZ(e)),this.nrm.push(r.getX(e),r.getY(e),r.getZ(e)),this.uv.push(2,2),this.col.push(t.r,t.g,t.b);let a=e.index;if(a)for(let e=0;e<a.count;e++)this.idx.push(i+a.getX(e));else for(let e=0;e<n.count;e++)this.idx.push(i+e)}build(){let e=new P;return e.setAttribute(`position`,new N(this.pos,3)),e.setAttribute(`normal`,new N(this.nrm,3)),e.setAttribute(`uv`,new N(this.uv,2)),e.setAttribute(`color`,new N(this.col,3)),e.setIndex(this.idx),e.computeBoundingSphere(),e}};let rl=(e,t)=>t.set(e()*2-1,e()*2-1,e()*2-1);function il(e,t){let n=t.height,r=t.radius,i=new A((e()-.5)*n*.09,0,(e()-.5)*n*.09),a=[],o=[new A(0,-.15,0),new A(i.x*.15+(e()-.5)*.16,n*.24,i.z*.15+(e()-.5)*.16),new A(i.x*.7,n*.56,i.z*.7),new A(i.x,n*.86,i.z)],s=new ci(o),c=e()*6;a.push(tl(o,r,r*.2,8,7,.6,c));let l=new A(t.spread*(.92+e()*.16),n*(1-t.from)*.53,t.spread*(.92+e()*.16)),u=new A(i.x*.8,n*t.from+l.y*.95,i.z*.8),d=new nl(u,l),f=[],p=new A,m=e()*Math.PI*2,h=t.limbs;for(let n=0;n<h;n++){let i=h>1?n/(h-1):.5,o=t.from*.82+(.8-t.from*.82)*i,c=s.getPoint(Math.min(.97,o/.87)),d=m+n*2.39996+(e()-.5)*.7,g=-.18+i*1.15+(e()-.5)*.3,_=.66+e()*.24,v=new A(u.x+Math.cos(d)*Math.cos(g)*l.x*_,u.y+Math.sin(g)*l.y*_,u.z+Math.sin(d)*Math.cos(g)*l.z*_),y=c.distanceTo(v),b=c.clone().lerp(v,.5);b.y+=y*(.06-.16*(1-i))+(e()-.5)*.25,b.x+=(e()-.5)*y*.18,b.z+=(e()-.5)*y*.18;let x=[c,b,v],S=r*(.42-.2*i);a.push(tl(x,S,S*.28,4,4));let C=new ci(x);f.push({at:v,dir:C.getTangent(1),w:1});for(let n=0;n<t.twigs;n++){let r=.42+(n+.5)/t.twigs*.52,i=C.getPoint(r),o=i.clone().sub(u).normalize(),s=C.getTangent(r).multiplyScalar(.55).addScaledVector(o,.5).addScaledVector(rl(e,p),.75);s.y+=.15,s.normalize();let c=y*(.24+e()*.24),d=i.clone().addScaledVector(s,c),m=Math.hypot((d.x-u.x)/l.x,(d.y-u.y)/l.y,(d.z-u.z)/l.z);m>.96&&d.sub(u).multiplyScalar(.96/m).add(u),a.push(tl([i,i.clone().lerp(d,.55).add(rl(e,p).multiplyScalar(c*.1)),d],S*.34,S*.12,1,3)),f.push({at:d,dir:s,w:.95},{at:i.clone().lerp(d,.5),dir:s.clone().addScaledVector(rl(e,p),.8).normalize(),w:.85})}}for(let t=0;t<4;t++)f.push({at:s.getPoint(.86+t*.045),dir:new A(e()-.5,.9,e()-.5).normalize(),w:1});for(let n=0;n<t.fill;n++){let r=.98-(n+.5)/t.fill*1.55,i=m*1.7+n*2.39996+(e()-.5)*.6,a=Math.sqrt(Math.max(0,1-r*r)),o=.58+e()*.3,s=1+.17*Math.sin(i*3+c)*a+.12*Math.sin(i*5-r*6+c*2),d=new A(Math.cos(i)*a,r,Math.sin(i)*a);f.push({at:new A(u.x+d.x*l.x*o*s,u.y+d.y*l.y*o*s,u.z+d.z*l.z*o*s),dir:d,w:1.05})}let g=new M,_=new A,v=new A;for(let n of f){let r=e();g.copy(t.tint).multiplyScalar(.86+e()*.26),g.r*=.94+r*.16,g.b*=1.02-r*.16;for(let r=0;r<t.sprays;r++){let i=t.card*n.w*(.8+e()*.45);v.copy(n.dir).addScaledVector(rl(e,p),r===0?.45:.95),v.addScaledVector(p.copy(n.at).sub(u).normalize(),.45),t.droop>1.5&&(v.y-=.5),v.normalize(),_.copy(n.at).addScaledVector(v,-i*.24);let a=e()*Math.PI,o=t.droop*(.12+e()*.16);d.spray(_,v,i,i*.86,a,o,2,g),d.spray(_,v,i*.94,i*.8,a+1.2+e()*.6,o,1,g,.93)}}let y=new nl(u,l),b=new L(r*.45,r*1.15,n*(t.from+.2),5,1,!0);b.translate(i.x*.3,n*(t.from+.2)/2,i.z*.3),y.solid(b,new M(`#5b4836`));for(let n=0;n<24;n++){let r=1-(n+.5)*(1.66/24),i=m+n*2.39996,a=Math.sqrt(Math.max(0,1-r*r));v.set(Math.cos(i)*a,r*.9+.1,Math.sin(i)*a).normalize();let o=n%2?.42:.1;_.set(u.x+v.x*l.x*o,u.y+v.y*l.y*o,u.z+v.z*l.z*o);let s=Math.hypot(v.x*l.x,v.y*l.y,v.z*l.z)*(1.02-o*.85);g.copy(t.tint).multiplyScalar(.94+e()*.14),y.spray(_,v,s,Math.max(s*.95,t.spread*.85),e()*Math.PI,t.droop*.14,1,g)}return{wood:a,leaves:d.build(),far:y.build()}}var al=class{pos=[];nrm=[];uv=[];col=[];idx=[];quad(e,t,n,r,i,a,o=0){let s=this.pos.length/3,c=[[-1,-1,0,o],[1,-1,1,o],[1,1,1,1],[-1,1,0,1]],l=new A;for(let[o,s,u,d]of c){l.copy(e).addScaledVector(t,o).addScaledVector(n,s);let c=r(l),f=i(l);this.pos.push(l.x,l.y,l.z),this.nrm.push(c.x,c.y,c.z),this.uv.push(u,d),this.col.push(a.r*f,a.g*f,a.b*f)}this.idx.push(s,s+1,s+2,s,s+2,s+3)}strip(e,t,n,r,i,a,o){let s=this.pos.length/3,c=new A,l=o===2?10:o?8:0;e.forEach((o,u)=>{for(let s of[-1,1]){c.copy(o).addScaledVector(t,s*n);let d=r(c),f=i(c);this.pos.push(c.x,c.y,c.z),this.nrm.push(d.x,d.y,d.z),this.uv.push(l+(s+1)/2,u/(e.length-1)),this.col.push(a.r*f,a.g*f,a.b*f)}if(u>0){let e=s+(u-1)*2;this.idx.push(e,e+1,e+3,e,e+3,e+2)}})}build(){let e=new P;return e.setAttribute(`position`,new N(this.pos,3)),e.setAttribute(`normal`,new N(this.nrm,3)),e.setAttribute(`uv`,new N(this.uv,2)),e.setAttribute(`color`,new N(this.col,3)),e.setIndex(this.idx),e.computeBoundingSphere(),e}};let ol=(e,t)=>{let n=e()*2-1,r=e()*Math.PI*2,i=Math.sqrt(1-n*n);return t.set(Math.cos(r)*i,n,Math.sin(r)*i)};function sl(e,t,n){let r=Math.abs(e.y)>.9?new A(1,0,0):new A(0,1,0),i=new A().crossVectors(r,e).normalize(),a=new A().crossVectors(e,i).normalize(),o=Math.cos(t),s=Math.sin(t);return[i.clone().multiplyScalar(o).addScaledVector(a,s).multiplyScalar(n),a.clone().multiplyScalar(o).addScaledVector(i,-s).multiplyScalar(n)]}function cl(e,t){let n=new al,{center:r,radii:i}=t,a=t.shell?.center??r,o=t.shell?.radii??i,s=new A,c=new A,l=e=>(s.set((e.x-r.x)/(i.x*i.x),(e.y-r.y)/(i.y*i.y),(e.z-r.z)/(i.z*i.z)).normalize(),t.shell?(c.set((e.x-a.x)/(o.x*o.x),(e.y-a.y)/(o.y*o.y),(e.z-a.z)/(o.z*o.z)).normalize(),s.multiplyScalar(.55).addScaledVector(c,.45).normalize()):s),u=e=>{let t=(e.x-a.x)/o.x,n=(e.y-a.y)/o.y,r=(e.z-a.z)/o.z,i=Math.sqrt(t*t+n*n+r*r);return Math.min(1.08,.5+i*.42+n*.14)},d=new A,f=new A,p=new A,m=new A,h=new A;for(let a=0;a<t.clusters;a++){ol(e,d),d.y=d.y*.8+.2,d.normalize();let a=.45+e()*.4;f.set(r.x+d.x*i.x*a,r.y+d.y*i.y*a,r.z+d.z*i.z*a);for(let a=0;a<t.cards;a++){ol(e,h).multiplyScalar(.25+e()*.45),p.copy(f).add(h.multiply(i).multiplyScalar(.55)),m.copy(p).sub(r).normalize().add(ol(e,h).multiplyScalar(.7)).normalize();let[a,o]=sl(m,e()*Math.PI*2,t.cardSize*(.4+e()*.2));n.quad(p,a,o,l,u,t.tint)}}return n.build()}function ll(e,t){let n=new al,r=new A,i=Math.max(.1,t.top-t.base),a=t.radius/i,o=e=>r.set(e.x,Math.hypot(e.x,e.z)*a*.9+.35,e.z).normalize(),s=e=>{let n=(e.y-t.base)/i,r=Math.hypot(e.x,e.z)/Math.max(.2,t.radius*(1-n*.85));return Math.min(1.08,.36+r*.56+n*.2)},c=+((t.frost??0)>0),l=t.tiers*t.branches,u=new A,d=new A,f=new A;for(let r=0;r<l;r++){let a=((r+e()*.8)/l)**.82,p=t.base+i*a*.97,m=r*2.39996+(e()-.5)*.5,h=t.radius*(1-a)**.78*(.72+e()*.42)+.34,g=(.42+e()*.22)*(1-a)-a*.62;u.set(Math.cos(m),0,Math.sin(m)),d.set(-Math.sin(m),(e()-.5)*.35,Math.cos(m)).normalize();let _=.16+e()*.12,v=e=>new A(u.x*h*e,p-Math.sin(g)*h*e+_*h*e*e,u.z*h*e),y=t.branches<7?[v(0),v(1)]:[v(0),v(.55),v(1)],b=Math.min(h*.4,.3+h*.22);n.strip(y,d,b,o,s,t.tint,c),f.set(0,1,0).addScaledVector(d,(e()-.5)*.9).normalize(),(t.branches>=7||r%2==0)&&n.strip([y[0],y[y.length-1]],f,b*.62,o,s,t.tint,c?2:0)}let p=Math.max(.7,i*.13);for(let e of[0,Math.PI/2]){let r=new A(Math.cos(e),0,Math.sin(e));n.strip([new A(0,t.top-p*.35,0),new A(0,t.top+p*.65,0)],r,p*.24,o,s,t.tint,c?2:0)}return n.build()}function ul(e,t){e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal = normalize(vNormal);
nonPerturbedNormal = normal;`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>
       #if NUM_DIR_LIGHTS > 0
         {
           vec3 eocL = directionalLights[0].direction;
           vec3 eocSun = directLight.color * 0.8 + directionalLights[0].color * 0.2;
           float eocThrough = saturate(0.22 - dot(normal, eocL)) * 0.42 + pow(saturate(-dot(geometryViewDir, eocL)), 4.0) * 0.95;
           reflectedLight.directDiffuse += eocSun * diffuseColor.rgb * vec3(1.18, 1.1, 0.5) * RECIPROCAL_PI * eocThrough * ${t.toFixed(2)};
         }
       #endif`)}function dl(e,t){return e.cached(`foliage-${t}`,()=>{let n=new Aa({color:16777215,map:e.T.get(t).map,vertexColors:!0,alphaTest:.5,side:2});return n.onBeforeCompile=e=>{ys(e),Fs(e),ul(e,1),e.uniforms.uTime=Xs,e.uniforms.uHero=xs,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
varying vec3 vFolW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
           #ifdef USE_INSTANCING
             vec3 fw = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz;
           #else
             vec3 fw = (modelMatrix * vec4(position, 1.0)).xyz;
           #endif
           float ph = dot(fw, vec3(0.37, 0.21, 0.29));
           float gust = 0.6 + 0.4 * sin(uTime * 0.55 + fw.x * 0.03 + fw.z * 0.02);
           transformed += vec3(sin(uTime * 1.9 + ph), sin(uTime * 2.3 + ph * 1.3) * 0.5, cos(uTime * 1.7 + ph * 0.8)) * 0.05 * gust;
           vFolW = fw;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
         varying vec3 vFolW;
         ${Ss}
         float folNoise(vec3 p) {
           return sin(p.x * 3.1 + sin(p.z * 2.3)) * sin(p.z * 3.7 + p.y * 1.3) * 0.3 + sin(p.x * 11.0 - p.y * 5.0) * sin(p.z * 9.0 + p.y * 7.0) * 0.2 + 0.5;
         }`).replace(`#include <map_fragment>`,`// La madera de un árbol lejano va en la misma malla que sus hojas, sin dibujo (UV fuera de la tarjeta).
         // Una rama nevada (SNOW_UV) va con la U corrida.
         vec2 fUv = vMapUv;
         bool fSnow = fUv.x > 7.5;
         bool fEdge = fUv.x > 9.5;
         if (fSnow) fUv.x -= fEdge ? 10.0 : 8.0;
         diffuseColor *= fUv.x > 1.5 ? vec4(1.0) : texture2D(map, fUv);`).replace(`#include <alphatest_fragment>`,`// 23.2.3: lo que roza la cámara (un helecho o una mata entre ella y el héroe) se deshace en un tramado en vez de taparlo todo.
         if (eocHeroHides(vFolW)) discard;
         // Cobertura de los mipmaps compensada y borde afilado (sin franjas ni copas transparentes de lejos).
         vec2 fdx = dFdx(vMapUv * 512.0);
         vec2 fdy = dFdy(vMapUv * 512.0);
         float fLod = max(0.0, 0.5 * log2(max(dot(fdx, fdx), dot(fdy, fdy))));
         diffuseColor.a *= 1.0 + fLod * 0.3;
         diffuseColor.a = (diffuseColor.a - 0.5) / max(fwidth(diffuseColor.a), 1e-4) + 0.5;
         if (diffuseColor.a < 0.5) discard;
         diffuseColor.a = 1.0;
         if (fSnow) {
           // Por la cara de arriba, más hacia la punta de la rama y rota en montones; por debajo solo asoma en los bordes. En las tarjetas
           // de canto, la nieve es lo que se apoya en su mitad de arriba.
           vec3 fUp = cross(dFdx(vFolW), dFdy(vFolW));
           float fN = folNoise(vFolW);
           float fLay = fEdge
             ? smoothstep(0.42, 0.6, fUv.x + (fN - 0.5) * 0.5)
             : fUp.y > 0.0 ? smoothstep(0.3, 0.5, fN * 0.62 + fUv.y * 0.42) : smoothstep(0.6, 0.85, fN * 0.5 + abs(fUv.x - 0.5) * 0.8 + fUv.y * 0.2) * 0.8;
           diffuseColor.rgb = mix(diffuseColor.rgb * 0.92, vec3(0.74, 0.79, 0.86), fLay * 0.94);
         }`)},n.customProgramCacheKey=()=>`eoc-foliage-24g`,n.userData.recipe=[`foliage`,t],n})}let fl=[`#ffffff`,`#f6f2d8`,`#e6ecd8`,`#f4e4b8`].map(e=>new M(e)),pl=[`#ffffff`,`#e8ecde`,`#dce2da`].map(e=>new M(e)),ml=new M(`#e0cc8a`),hl=new M(`#c4cc9a`);function gl(e,t){let n=e.attributes.position;for(let e=0;e<n.count;e++){let r=n.getX(e),i=n.getZ(e),a=n.getY(e),o=Math.atan2(i,r),s=1+.09*Math.sin(o*3+a*1.3+t)+.05*Math.sin(o*7-a*2.1+t*.7);n.setXYZ(e,r*s,a,i*s)}return e.computeVertexNormals(),X(e,1.2)}var _l=class extends Z{build(){let{lib:e,corruption:t,seed:n}=this.ctx,r=e.T,i=this.rnd,a=()=>i.next(),o=this.root,s=this.collider.variant===1?!0:this.ctx.burntTrees===!0?i.next()<.75:this.ctx.burntTrees!==!1&&i.next()<Math.max(0,Math.min(1,(t-.12)*1.6)),c=this.ctx.biome,l=c===`snow`||n%3!=0,u=t>.5,d=e.cached(s?`barkBurnt`:`bark`,()=>e.mat(s?`#2a2420`:`#ffffff`,{tex:r.get(`bark`),roughness:.95,repeat:1,normalScale:1.2}));if(!s&&!l){this.broadleaf(d,u);return}let f=l&&!s?7.6+i.next()*4:3.2+i.next()*1.4,p=l?.36:.46,m=new F(gl(new B([new k(p*1.5,0),new k(p*1.12,.25),new k(p*.95,.7),new k(p*.85,1.4),new k(p*.7,f*.55),new k(p*.58,f*.8),new k(p*.3,f)],18),n),d);m.castShadow=!0,m.receiveShadow=!0,o.add(m);for(let e=0;e<5;e++){let t=e/5*Math.PI*2+i.next()*.6,n=new F(new R(p*.4,1,6),d);n.position.set(Math.cos(t)*p*1.1,.12,Math.sin(t)*p*1.1),n.rotation.set(Math.sin(t)*1.25,0,-Math.cos(t)*1.25),n.castShadow=!0,o.add(n)}if(s){for(let e=0;e<5;e++){let t=e/5*Math.PI*2+i.next()*.8,n=f*(.5+i.next()*.35),r=1+i.next()*.9,a=.5+i.next()*.5,s=[new A(0,n,0),new A(Math.cos(t)*r*.5,n+a*.5,Math.sin(t)*r*.5),new A(Math.cos(t)*r,n+a,Math.sin(t)*r)],c=new F(new ba(new ci(s),6,.08,6,!1),d);if(c.castShadow=!0,o.add(c),i.next()<.5){let e=new F(new R(.04,.7,5),d);e.position.copy(s[2]),e.rotation.set(i.next()-.5,0,i.next()-.5),o.add(e)}}let e=new ic(16738858,1.5,4);e.position.y=.6,o.add(e)}else if(l){let t=pl[Math.floor(i.next()*pl.length)],n=2.2+i.next()*.9,r=new F(ll(a,{base:f*.16,top:f,radius:n,tiers:12,branches:9,tint:t,frost:+(c===`snow`)}),dl(e,u?`leafCardCorrupt`:`pineCard`));r.castShadow=!0,r.receiveShadow=!0,o.add(r)}o.rotation.y=i.next()*Math.PI*2}broadleaf(e,t){let{lib:n,biome:r}=this.ctx,i=this.rnd,a=r===`desert`||r===`coast`?ml:r===`swamp`?hl:fl[Math.floor(i.next()*fl.length)],o=i.next(),s=il(()=>i.next(),{height:7.6+o*3.4,radius:.28+o*.08,spread:3+o*1.1,from:.32,limbs:7,twigs:3,card:1.9,sprays:1,droop:.8,fill:54,tint:a}),c=(e,t)=>{let n=new F(e,t);n.castShadow=!0,n.receiveShadow=!0,this.root.add(n)};c(Nc(s.wood),e),c(s.leaves,dl(n,t?`leafCardCorrupt`:`leafCard`)),this.root.rotation.y=i.next()*Math.PI*2}get footprint(){return(this.collider.radius??.6)+.3}};function vl(e){let t=(t,n,r)=>{let i=t*374761393+n*668265263+r*2147483647+e*974711|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},n=e=>e*e*(3-2*e);return(e,r,i)=>{let a=Math.floor(e),o=Math.floor(r),s=Math.floor(i),c=n(e-a),l=n(r-o),u=n(i-s),d=(e,t,n)=>e+(t-e)*n,f=(e,n,r)=>t(a+e,o+n,s+r);return d(d(d(f(0,0,0),f(1,0,0),c),d(f(0,1,0),f(1,1,0),c),l),d(d(f(0,0,1),f(1,0,1),c),d(f(0,1,1),f(1,1,1),c),l),u)}}function yl(e,t=.78,n=9,r=`#6a8f42`){let i=Fc(new ha(1,4).deleteAttribute(`normal`).deleteAttribute(`uv`)),a=i.attributes.position,o=vl(e),s=e*9301+49297,c=()=>(s=s*1664525+1013904223>>>0)/4294967296,l=[];for(let e=0;e<n;e++){let e=c()*Math.PI*2,t=c()*1.4-.3;l.push({n:new A(Math.cos(e),t,Math.sin(e)).normalize(),d:.66+c()*.2})}let u=new A;for(let e=0;e<a.count;e++){u.fromBufferAttribute(a,e).normalize();let n=1-Math.abs(o(u.x*7+31,u.y*7,u.z*7)*2-1),r=1+(o(u.x*1.7+3,u.y*1.7,u.z*1.7)-.5)*.5+(o(u.x*4+9,u.y*4,u.z*4)-.5)*.12-n**6*.05;u.multiplyScalar(r);for(let e of l){let t=u.dot(e.n)-e.d;t>0&&u.addScaledVector(e.n,-t*.94)}u.y+=Math.sin(u.y*13+o(u.x*2,0,u.z*2)*4)*.012,u.y=Math.max(u.y,-.35)*t,a.setXYZ(e,u.x,u.y+.35*t,u.z)}i.computeVertexNormals();let d=i.attributes.normal,f=new Float32Array(a.count*3),p=new M(r),m=new M(`#ffffff`),h=new M;for(let e=0;e<a.count;e++){let t=d.getY(e),n=o(a.getX(e)*2.3+20,a.getY(e)*2.3,a.getZ(e)*2.3),r=Math.max(0,Math.min(1,(t-.72)*3.2+(n-.5)*.7));h.copy(m).multiplyScalar(.86+n*.22).lerp(p,r*.62),f.set([h.r,h.g,h.b],e*3)}return i.setAttribute(`color`,new Un(f,3)),i}function bl(e,t=`#a29b8e`){return e.cached(`rock3p-${t}`,()=>{let n=e.mat(t,{tex:e.T.get(`rock`),roughness:.92,rim:14209216});return n.vertexColors=!0,n})}var xl=class extends Z{build(){let{lib:e,seed:t}=this.ctx,n=this.collider,r=Math.max(n.size.x,n.size.z),i=t%6,a=this.ctx.biome,o=a===`snow`?`snow`:a===`desert`||a===`coast`?`sand`:`moss`,s={snow:`#f0f4fa`,sand:`#d6c08e`,moss:`#7c8a58`}[o],c=zc(`rock3-${o}-${i}`,()=>yl(3e3+i*13,.7+i%3*.08,9,s)),l=new Ic(t+1),u=bl(e),d=new F(c,u);d.scale.set(r*.62,r*.62,r*.62),d.position.y=-r*.05,d.rotation.y=l.next()*Math.PI*2,d.castShadow=!0,d.receiveShadow=!0,this.root.add(d);for(let e=0;e<3;e++){let n=r*(.1+l.next()*.12),i=new F(zc(`pebble3-${o}-${(t+e)%3}`,()=>yl(4e3+(t+e)%3*11,.6,5,s)),u);i.scale.setScalar(n);let a=l.next()*Math.PI*2;i.position.set(Math.cos(a)*r*.62,-n*.15,Math.sin(a)*r*.62),i.rotation.y=l.next()*Math.PI*2,i.castShadow=!0,i.receiveShadow=!0,this.root.add(i)}}get footprint(){return(this.collider.radius??Math.max(this.collider.size.x,this.collider.size.z)*.5)+.3}};let Sl={desert:`#f2dcb6`,snow:`#e6ecf2`,swamp:`#b9bca2`,crypt:`#c9c4cf`,castle:`#c8c0cc`,burnt:`#a49a90`,coast:`#e2ddd2`,ruins:`#ead9c2`};function Cl(e,t,n=t===`castle`,r){let i=e.T;if(r?.kit){let{wall:i}=r.kit,a=`st-kit-${r.id}`,o=wl(r.kit);return{...Cl(e,t,n),tone:o,stone:e.cached(`${a}-stone`,()=>e.mat(i.color,{kind:Tl.has(i.kind)?i.kind:K.rock,roughness:.92})),dressed:e.cached(`${a}-dressed`,()=>e.mat(o,{kind:K.carved,roughness:.88})),worn:e.cached(`${a}-worn`,()=>e.mat(`#${new M(o).multiplyScalar(.62).getHexString()}`,{kind:K.carved,roughness:.94})),dark:e.cached(`${a}-dark`,()=>e.mat(`#${new M(i.color).multiplyScalar(.45).getHexString()}`,{kind:K.masonry,roughness:.94}))}}let a=Sl[t??``]??`#ece6dc`,o=`#${new M(a).multiplyScalar(.62).getHexString()}`;return{tone:a,stone:e.cached(`st-${n?`ashlar`:`stone`}-${a}`,()=>e.mat(a,{tex:i.get(`stone`),kind:n?K.ashlar:void 0,roughness:.92,rim:13682872,normalScale:1.2})),dressed:e.cached(`st-dressed-${a}`,()=>e.mat(a,{tex:i.get(`stoneTrim`),roughness:.86,normalScale:.8})),worn:e.cached(`st-worn-${a}`,()=>e.mat(o,{tex:i.get(`stoneTrim`),roughness:.94,normalScale:1})),dark:e.cached(`st-dark-${a}`,()=>e.mat(a,{tex:i.get(`stoneDark`),roughness:.94,normalScale:1.1})),snow:e.cached(`roof-snow`,()=>e.mat(`#f4f7fb`,{tex:i.get(`snow`),roughness:.75})),wood:e.cached(`st-wood`,()=>e.mat(`#b89a78`,{tex:i.get(`woodDark`),roughness:.92})),reed:e.cached(`st-reed`,()=>e.mat(`#b8a46a`,{tex:i.get(`grassDead`),roughness:.95})),iron:e.cached(`iron`,()=>e.mat(`#b8b8c0`,{tex:i.get(`metalDark`),roughness:.5,metalness:.7})),shadow:e.cached(`slit-dark`,()=>e.mat(`#14100c`,{roughness:1}))}}function wl(e){let{trim:t,trimKind:n,color:r}=e.wall;return n===K.metal||n===K.planks?`#${new M(r).multiplyScalar(1.45).getHexString()}`:t}let Tl=/* @__PURE__ */ new Set([K.masonry,K.ashlar,K.brick,K.inlay]);function El(e,t,n=16,r=.88,i=.6){let a=new L(e*r,e,t,n*3,Math.max(2,Math.round(t/i))),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=o.getX(e),r=o.getZ(e),i=1-Math.max(0,Math.cos(Math.atan2(r,t)*n))*.06;o.setXYZ(e,t*i,o.getY(e),r*i)}return a.computeVertexNormals(),a}function Dl(e,t,n,r){let i=e.attributes.position;for(let e=0;e<i.count;e++){let a=i.getY(e);if(a<t/2-n*1.5)continue;let o=Math.atan2(i.getZ(e),i.getX(e)),s=n*(.5+.5*Math.sin(o*3+r)*Math.cos(o*5+r*1.7));i.setY(e,Math.min(a,t/2-s))}return e.computeVertexNormals(),e}var Ol=class extends Z{build(){let{lib:e,seed:t}=this.ctx,n=this.rnd,r=this.collider,i=this.ctx.theme?.kit,a=i?e.cached(`kitPillar:${this.ctx.theme.id}`,()=>i.wall.trimKind===K.planks?e.mat(i.wall.trim,{kind:K.planks,roughness:.88}):e.mat(wl(i),{kind:K.carved,roughness:.88})):e.cached(`pillar6`,()=>e.mat(`#f4efe6`,{tex:e.T.get(`stoneTrim`),roughness:.88,rim:14735560,normalScale:.9})),o=n.next()<.3,s=o?r.size.y*(.45+n.next()*.25):r.size.y,c=new F(Qc(new B([new k(.95,0),new k(.97,.05),new k(.97,.27),new k(.92,.32),new k(.8,.36),new k(.74,.5),new k(.72,.6),new k(.6,.7)],32),1.5),a),l=new L(.52,.6,s-1.2,56,Math.max(2,Math.round(s/.6))),u=l.attributes.position;for(let e=0;e<u.count;e++){let t=u.getX(e),n=u.getZ(e),r=1+Math.cos(Math.atan2(n,t)*14)*.05;u.setXYZ(e,t*r,u.getY(e),n*r)}l.computeVertexNormals(),X(l,1.5);let d=new F(o?Lc(l,.12,t+3):l,a);d.position.y=.6+(s-1.2)/2;let f=[c,d];if(o)for(let e=0;e<3;e++){let r=new F(Y(.5+n.next()*.5,.3+n.next()*.3,.5+n.next()*.4,{radius:.07,jitter:.02,step:.5,seed:t+20+e,tile:1.5}),a),i=n.next()*Math.PI*2;r.position.set(Math.cos(i)*1.3,.2,Math.sin(i)*1.3),r.rotation.y=n.next()*Math.PI,f.push(r)}else{let e=new F(Qc(new B([new k(.55,0),new k(.62,.06),new k(.7,.2),new k(.85,.33),new k(.97,.42),new k(.99,.5),new k(.97,.6),new k(0,.62)],32),1.5),a);e.position.y=s-.6,f.push(e)}for(let e of f)e.castShadow=!0,e.receiveShadow=!0;this.root.add(...f)}get footprint(){return(this.collider.radius??.7)+.3}};let kl=(e,t,n)=>{let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,1440662683);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296},Al=e=>e*e*(3-2*e);function jl(e,t,n){let[r,i,a]=[Math.floor(e),Math.floor(t),Math.floor(n)],[o,s,c]=[Al(e-r),Al(t-i),Al(n-a)],l=0;for(let e=0;e<8;e++){let[t,n,u]=[e&1,e>>1&1,e>>2];l+=kl(r+t,i+n,a+u)*(t?o:1-o)*(n?s:1-s)*(u?c:1-c)}return l-.5}let Ml=e=>Al(Math.min(1,Math.max(0,e)));function Nl(e,t,n,r,i,a){let o=e.getAttribute(`position`),s=new Float32Array(o.count*3),c=new M(t),l=e=>{let t=new M(e);return t.setRGB(t.r/Math.max(c.r,.004),t.g/Math.max(c.g,.004),t.b/Math.max(c.b,.004))},[u,d]=[l(n.high.color),l(n.low.color)],[f,p]=[n.streaks??.4,n.blotch??.4],m=new A,h=new M;for(let e=0;e<o.count;e++){a(m.fromBufferAttribute(o,e));let t=jl(m.x*.33,m.y*.33,m.z*.33),c=jl(m.x*.95+9,m.y*.8,m.z*.95),l=jl(m.x*1.7,m.y*.16+5,m.z*1.7);h.setScalar(1+t*p*.55+c*.16+l*f*.4);let g=Ml((m.y-(r-n.high.h)+(t*1.5+c*.7+l*2.2*f)*n.high.h)/(n.high.h*1.15));h.lerp(u,g*.94);let _=Ml((i+n.low.h-m.y+(t*1.5+c*.9)*n.low.h)/(n.low.h*1.2));h.lerp(d,_*.85),h.toArray(s,e*3)}return e.setAttribute(`color`,new Un(s,3)),e}function Pl(e,t){let n=e.next()*6;return new z(Array.from({length:15},(r,i)=>{let a=i/15*Math.PI*2,o=t*(1+.22*Math.sin(a*2+n)+.16*Math.sin(a*5+n*2)+(e.next()-.5)*.3);return new k(Math.cos(a)*o*1.3,Math.sin(a)*o*.86)}))}let Fl=[];function Il(e){let t=(e%8+8)%8,n=Fl[t];if(!n){n=new ha(1,2);let e=n.getAttribute(`position`),r=1.7+t*.37,i=2.3+t*.21;for(let n=0;n<e.count;n++){let a=e.getX(n),o=e.getY(n),s=e.getZ(n),c=1+.16*Math.sin(a*r+t)*Math.sin(o*i+2*t)+.1*Math.sin(s*3.1+a*1.3+t*.7);e.setXYZ(n,a*c,o<0?o*c*.1:o*c,s*c)}n.computeVertexNormals(),Fl[t]=n}return n}function Ll(e,t,n,r,i,a,o,s=1){let c=t.T,l=t.cached(`iron`,()=>t.mat(`#b8b8c0`,{tex:c.get(`metalDark`),roughness:.5,metalness:.7})),u=new j;u.position.set(r,i,a),e.add(u);let d=n.torch.color,f=new F(new I(.22,.42,.05),l);f.position.z=o*.03;let p=new F(new L(.03,.035,.42,6),l);p.rotation.x=o*1.05,p.position.set(0,.08,o*.2),u.add(f,p);let m=new A(0,.2,o*.38),h=null;if(n.torch.kind===`flame`){let e=new F(new L(.15,.07,.14,8),l);e.position.copy(m),u.add(e),h=new Er(t.cached(`sconceFlame:${d}`,()=>ec(c.sprite(`flame`),d))),h.center.set(.5,.1),h.scale.set(.5,.78,1),h.position.set(m.x,m.y+.05,m.z),h.userData.glow=`flame`,u.add(h)}else if(n.torch.kind===`crystal`){let e=new F(new R(.11,.16,5),l);e.rotation.x=Math.PI,e.position.copy(m);let n=new F(new ga(.17,0),t.cached(`sconceGem:${d}`,()=>t.glow(d,d,2.2,{kind:K.crystal})));n.scale.y=1.7,n.position.set(m.x,m.y+.26,m.z),n.userData.dynamic=!0,u.add(e,n),h=new Er(t.cached(`sconceHalo:${d}`,()=>new fr({map:c.sprite(`glow`),color:d,transparent:!0,opacity:.55,blending:2,depthWrite:!1}))),h.scale.setScalar(1.1),h.position.set(m.x,m.y+.26,m.z),h.userData.glow=!0,u.add(h)}else{let e=new F(new L(.012,.012,.3,4),l);e.position.set(m.x,m.y-.12,m.z);let n=new F(new L(.11,.09,.28,6),t.cached(`sconceLamp:${d}`,()=>t.glow(16774360,d,1.8)));n.position.set(m.x,m.y-.4,m.z),n.userData.dynamic=!0;let r=new F(new R(.15,.12,6),l);r.position.set(m.x,m.y-.2,m.z),u.add(e,n,r),h=new Er(t.cached(`sconceHalo:${d}`,()=>new fr({map:c.sprite(`glow`),color:d,transparent:!0,opacity:.55,blending:2,depthWrite:!1}))),h.scale.setScalar(.9),h.position.set(m.x,m.y-.4,m.z),h.userData.glow=!0,u.add(h)}let g=new F(Rl,t.cached(`sconcePool:${d}`,()=>new Nr({map:c.sprite(`glow`),color:d,transparent:!0,opacity:.2,blending:2,depthWrite:!1,side:2})));g.scale.set(3.8*(.85+s*.15),3.6*(.85+s*.15),1),g.position.set(0,.25,o*.07),g.userData.dynamic=!0,g.userData.glow=!0,u.add(g);let _=11*s,v=new ic(d,_,9+s*2);return v.position.set(m.x,m.y+.3,m.z+o*.25),u.add(v),{light:v,base:_,phase:(r*3.7+a*5.1)%6.28,flame:h}}let Rl=new V(1,1);Rl.userData.shared=!0;function zl(e,t,n){for(let r of e){let e=n?.86+.1*Math.sin(t*11+r.phase)+.05*Math.sin(t*23.7+r.phase*2.3):.95+.05*Math.sin(t*2+r.phase);r.light.intensity=r.base*e}}let Bl=new M(`#c8dcae`);function Vl(e,t,n,r,i={}){let a=new F(cl(()=>t.next(),{center:n,radii:r,clusters:i.clusters??4,cards:i.cards??6,cardSize:i.card??.65,tint:Bl}),dl(e,i.corrupt?`leafCardCorrupt`:`leafCard`));return a.receiveShadow=!0,a}function Hl(e,t,n,r,i,a,o={}){let s=Vl(e,t,new A(0,a*.42,0),new A(i,a*.6,.14),o);return s.position.set(Math.cos(r)*n,0,Math.sin(r)*n),s.rotation.y=Math.PI/2-r,s}var Ul=class extends Z{build(){let{lib:e,corruption:t,seed:n}=this.ctx,r=e.T,i=this.collider,a=this.rnd,o=t>.7,s=this.ctx.theme??null,c=s?.kit,l=c?.wall.trimKind===K.metal,u=c?e.cached(`kitWall:${s.id}`,()=>e.mat(c.wall.color,{kind:c.wall.kind,roughness:.92})):s?e.cached(`dungeonWall:${s.id}`,()=>e.mat(s.wall.tint,{tex:r.get(s.wall.tex),roughness:.92,rim:14735560,normalScale:1.2})):i.size.y>8&&!o?e.cached(`wallAshlar`,()=>e.mat(`#ffffff`,{tex:r.get(`stone`),kind:K.ashlar,roughness:.92,rim:14735560,normalScale:1.2})):e.cached(o?`wallStoneEcho`:`wallStone`,()=>e.mat(o?`#d4ccdc`:`#ffffff`,{tex:r.get(`stone`),roughness:.92,rim:14735560,normalScale:1.2})),d=c?e.cached(`kitTrim:${s.id}`,()=>e.mat(c.wall.trim,{kind:c.wall.trimKind??K.masonry,roughness:l?.4:.88,metalness:l?.6:0})):s?e.cached(`dungeonTrim:${s.id}`,()=>e.mat(s.wall.trimTint,{tex:r.get(`stoneTrim`),roughness:.88,normalScale:.8})):e.cached(o?`wallTrimEcho`:`wallTrim`,()=>e.mat(o?`#c8c0d0`:`#f2ece2`,{tex:r.get(`stoneTrim`),roughness:.88,normalScale:.8})),f=s?.wall.top??`battlement`,p=i.size.x>=i.size.z?`x`:`z`,m=p===`x`?i.size.x:i.size.z,h=p===`x`?i.size.z:i.size.x,g=i.size.y,_=Math.max(0,this.ctx.rise??0),v=g+_,y=c!==void 0&&(c.wall.kind===K.rock||c.wall.kind===K.basalt),b=new j;p===`z`&&(b.rotation.y=Math.PI/2),this.root.add(b);let x=(e,t,n,r,i,a=!0)=>{let o=J(e,t,a);return o.position.set(n,r,i),b.add(o),o},S=()=>[a.next(),a.next()],C=c?.wall.wainscot,w=c?.wall.age,T=C?C.h:.75,E=w?e.cached(`kitWallAged:${s.id}`,()=>{let t=e.mat(c.wall.color,{kind:c.wall.kind,roughness:.92});return t.vertexColors=!0,t}):u,D=(e,t,n,r)=>w?Nl(e,c.wall.color,w,v,T,e=>{let[a,o]=[e.x+t,e.z+r];return e.set(i.center.x+(p===`x`?a:o),e.y+n,i.center.z+(p===`x`?o:-a))}):e;if(x(D(Y(m,v,h,{radius:.12,jitter:w?.02:.03,seed:n,tile:2.5,uvOffset:S(),...w?{fine:.62}:{}}),0,v/2,0),E,0,v/2,0),w?.chips&&this.chips(w.chips,s.id,m,h,T,v,x),C){let t=e.cached(`kitWain:${s.id}`,()=>C.kind===K.ice?e.glow(C.color,12572388,.05,{kind:K.ice,gloss:.55}):e.mat(C.color,{kind:C.kind,roughness:.9}));x(Y(m+.06,C.h,h+.14,{radius:.06,jitter:y?.05:.015,seed:n+1,tile:1.5,uvOffset:S()}),t,0,C.h/2,0,!1)}else x(Y(m+.3,.75,h+.3,{radius:.12,jitter:.02,seed:n+1,tile:1.5,uvOffset:S()}),d,0,.375,0,!1);_<=0&&x(Y(m+.24,.26,h+.24,{radius:.08,seed:n+2,tile:1.5,uvOffset:S()}),d,0,g-.13,0);let O=f===`battlement`&&_<=0?Math.max(1,Math.floor(m/1.6)):0;if(f!==`battlement`&&_<=0&&this.finishTop(f,m,h,g,u,d,x,S),s?.wall.band){let t=e.cached(`dungeonBand:${s.wall.band}`,()=>e.mat(s.wall.band,{tex:r.get(`stoneTrim`),roughness:.5,metalness:.35,normalScale:.5}));x(Y(m+.05,.3,h+.07,{radius:.04,seed:n+5,tile:1.5,uvOffset:S()}),t,0,Math.min(g-.9,g*.66),0,!1)}if(s&&m>=4.5&&g>=3.4){let t=Math.max(1,Math.round(m/s.torch.every));for(let r=0;r<t;r++){let i=-m/2+m/t*(r+.5)+(a.next()-.5)*.8,o=(r+Math.round(n))%2==0?1:-1;if(s.torch.not){b.updateWorldMatrix(!0,!1);let e=b.localToWorld(new A(i,1,o*(h/2+.6)));if(this.ctx.roomAt&&s.torch.not.includes(this.ctx.roomAt(e.x,e.z)??``))continue}this.sconces.push(Ll(b,e,s,i,Math.min(2.7,g-1.3),o*(h/2+.02),o,s.torch.power??1))}}for(let e=0;e<O;e++){let t=.8*(.95+a.next()*.1),r=.62*(.94+a.next()*.12),i=-m/2+.8+e*1.6,o=x(Y(t,r,h+.04,{radius:.07,bevel:1,jitter:.015,seed:n+10+e,step:.5,tile:2.5,uvOffset:S()}),u,i,g+r/2,0);o.rotation.set(0,(a.next()-.5)*.05,(a.next()-.5)*.03),x(Y(t+.1,.1,h+.14,{radius:.04,step:.6,tile:1.5,uvOffset:S()}),d,i,g+r+.05,0,!1).rotation.copy(o.rotation)}if(c){if(y)this.rockFace(m,h,v,E,x,D);else if(m>5.5){let e=Math.floor(m/5);for(let t=1;t<=e;t++){let r=-m/2+m/(e+1)*t;for(let e of[-1,1])x(Y(.62,v-.2,.22,{radius:.05,bevel:1,seed:n+40+t*2+e,step:.6,tile:1.5,uvOffset:S()}),d,r,(v-.2)/2+.1,e*(h/2+.1),!1)}}}if(!c&&m>6&&g<=8){let e=Math.floor(m/6);for(let t=1;t<=e;t++){let r=-m/2+m/(e+1)*t;for(let e of[-1,1])x(Zc(Y(.7,g*.8,.55,{radius:.1,bevel:1,jitter:.02,seed:n+40+t*2+e,step:.6,tile:2.5,uvOffset:S()}),`z`,e,.5),u,r,g*.4,e*(h/2+.24))}}let ee=y?0:Math.floor((v-1)/.46);for(let e of[-1,1])for(let t=0;t<ee;t++){let r=t%2==0?.72:.42;x(Y(r,.42,h+.07,{radius:.05,jitter:.01,seed:n+80+t*2+e,step:.5,tile:1.5,uvOffset:S()}),d,e*(m/2-r/2+.035),.98+t*.46,0,!1)}if(s?s.wall.ivy&&a.next()<.75:t<.5&&a.next()<.6)for(let n=0;n<Math.max(1,Math.floor(m/4));n++){let n=a.next()<.5?-1:1,r=1.2+a.next()*1.4,i=new A(-m/2+.8+a.next()*Math.max(.1,m-1.6),g-.25-r*.55,n*(h/2+.14)),o=new A(.8+a.next()*.7,r*.62,.16);b.add(Vl(e,a,i,o,{clusters:5,cards:7,card:.75,corrupt:t>.5}))}}sconces=[];update(e){this.sconces.length&&zl(this.sconces,e,this.ctx.theme?.torch.kind===`flame`)}rockFace(e,t,n,r,i,a){let o=this.rnd;for(let s of[-1,1]){let c=-e/2+.6+o.next()*1.2;for(;c<e/2-.6;){let e=1.4+o.next()*(n-1.6),l=1+o.next()*1.6,u=s*(t/2-.12);i(a(Il(Math.floor(o.next()*8)).clone().rotateX(s*Math.PI/2).scale(l*.6,e*.55,.4),c,e*.5,u),r,c,e*.5,u,!1),c+=l*.9+o.next()*1.4}}}chips(e,t,n,r,i,a,o){let{lib:s}=this.ctx,c=this.rnd,l=s.cached(`kitChip:${t}`,()=>s.mat(e.color,{kind:e.kind,roughness:.95})),u=s.cached(`kitChipEdge:${t}`,()=>s.mat(`#7d6d58`,{roughness:1}));for(let e of[-1,1]){let t=n<2.6?0:Math.floor(n/4.6+c.next());for(let s=0;s<t;s++){let t=.28+c.next()*c.next()*.95,s=Pl(c,t),d=(c.next()-.5)*Math.max(0,n-1.4-t*2.6),f=i+t*.5+c.next()*Math.max(.2,a*.6-i);for(let[t,n,i]of[[u,1.09,.028],[l,1,.034]]){let a=new va(s).scale(n,n,1);e<0&&a.rotateY(Math.PI),o(a,t,d,f,e*(r/2+i),!1)}}}}finishTop(e,t,n,r,i,a,o,s){let{lib:c,seed:l}=this.ctx,u=this.rnd;if(e===`coping`||e===`snow`){if(o(Y(t+.34,.26,n+.36,{radius:.1,seed:l+3,tile:1.5,uvOffset:s()}),a,0,r+.13,0),o(Y(t+.1,.2,n*.62,{radius:.09,bevel:1,seed:l+4,tile:1.5,uvOffset:s()}),a,0,r+.36,0,!1),e===`snow`){let e=c.cached(`dungeonSnowCap`,()=>c.mat(`#f4f8fc`,{tex:c.T.get(`snow`),roughness:.85,normalScale:.6}));o(Y(t+.2,.34,n+.46,{radius:.16,jitter:.05,seed:l+6,tile:2,uvOffset:s()}),e,0,r+.56,0,!1);let i=c.cached(`dungeonIcicle`,()=>c.glow(14217215,7321832,.35,{kind:K.crystal,gloss:.6,opacity:.85})),a=Math.floor(t/1.4);for(let e=0;e<a;e++){let a=.25+u.next()*.6,s=new R(.05+u.next()*.04,a,5);s.rotateX(Math.PI),o(s,i,-t/2+.6+e*1.4+(u.next()-.5)*.6,r+.02-a/2,(e%2?1:-1)*(n/2+.12),!1)}}return}if(e===`broken`){let e=-t/2,a=0;for(;e<t/2-.3;){let c=Math.min(t/2-e,.9+u.next()*1.3),d=u.next()<.22?0:.25+u.next()*u.next()*1.9;if(d>0){let t=o(Y(c,d,n*(.82+u.next()*.16),{radius:.09,bevel:1,jitter:.04,seed:l+200+a,step:.5,tile:2.5,uvOffset:s()}),i,e+c/2,r+d/2-.02,0);t.rotation.z=(u.next()-.5)*.05}e+=c,a++}return}let d=Math.max(1,Math.floor(t/1.25));for(let e=0;e<d;e++){let a=.7+u.next()*.9,s=new R(Math.min(.5,n*.48),a,4);s.rotateY(Math.PI/4+(u.next()-.5)*.3);let c=o(s,i,-t/2+t/d*(e+.5),r+a/2-.04,0);c.rotation.z=(u.next()-.5)*.16}}},Wl=class extends Z{build(){let{lib:e,seed:t}=this.ctx,n=this.rnd,r=this.collider,i=e.cached(`ruinStone`,()=>e.mat(`#ece6dc`,{tex:e.T.get(`stone`),roughness:.92,rim:13682872,normalScale:1.2})),a=e.cached(`wallTrim`,()=>e.mat(`#f2ece2`,{tex:e.T.get(`stoneTrim`),roughness:.88,normalScale:.8})),o=r.size.x>=r.size.z?`x`:`z`,s=o===`x`?r.size.x:r.size.z,c=o===`x`?r.size.z:r.size.x,l=r.size.y,u=new j;o===`z`&&(u.rotation.y=Math.PI/2),this.root.add(u);let d=Y(s,l,c,{radius:.12,jitter:.035,step:.35,seed:t,tile:2.5,uvOffset:[n.next(),n.next()]}),f=[];for(let e=-s/2;e<s/2;)e+=1.2+n.next()*1.4,f.push({end:e,drop:n.next()<.35?0:(1+Math.floor(n.next()*3))*.18*l});let p=e=>(f.find(t=>e<t.end)??f[f.length-1]).drop,m=d.attributes.position;for(let e=0;e<m.count;e++){let t=m.getY(e);if(t<l*.05)continue;let n=m.getX(e),r=(p(n-.12)+p(n)*2+p(n+.12))/4;m.setY(e,t-r*((t+l/2)/l))}d.computeVertexNormals();let h=J(d,i);h.position.y=l/2,u.add(h);let g=-s/2;f.forEach((e,r)=>{let i=g;if(g=e.end,e.drop!==0||n.next()<.3||e.end>s/2)return;let o=.55+n.next()*.35,d=J(Y(o,.32,c*(.7+n.next()*.3),{radius:.06,jitter:.015,step:.5,seed:t+10+r,tile:1.5}),a);d.position.set(i+o/2+n.next()*Math.max(0,e.end-i-o),l+.15,(n.next()-.5)*.1),d.rotation.set(0,(n.next()-.5)*.2,(n.next()-.5)*.06),u.add(d)});let _=3+Math.floor(s/4);for(let e=0;e<_;e++){let r=J(Y(.5+n.next()*.5,.35+n.next()*.25,.4+n.next()*.35,{radius:.08,jitter:.03,step:.5,seed:t+40+e,tile:1.5}),n.next()<.5?a:i),o=n.next()<.5?-1:1;r.position.set((n.next()-.5)*(s+1.5),.12,o*(c/2+.4+n.next()*1.4)),r.rotation.set((n.next()-.5)*.5,n.next()*Math.PI,(n.next()-.5)*.5),u.add(r)}}},Q=class extends Z{constructor(e,t){super(e,t),this.root.rotation.y=(e.facing??0)*Math.PI/2}get w(){let e=this.collider;return(e.facing??0)%2==1?e.size.z:e.size.x}get d(){let e=this.collider;return(e.facing??0)%2==1?e.size.x:e.size.z}get h(){return this.collider.size.y}part=0;blk(e,t,n,r={}){return Y(e,t,n,{seed:this.ctx.seed+this.part++,uvOffset:[this.rnd.next(),this.rnd.next()],...r})}timber(e,t,n){return this.blk(e,t,n,{radius:Math.min(e,t,n)*.2,bevel:1,step:1.5,jitter:.006,jitterScale:.8,tile:1.2})}add(e,t,n,r,i,a=!0,o=this.root){let s=J(e,t,a);return s.position.set(n,r,i),o.add(s),s}};function Gl(e,t=!1){let n=e.T;return{stone:e.cached(t?`wallAshlar`:`wallStone`,()=>e.mat(`#ffffff`,{tex:n.get(`stone`),kind:t?K.ashlar:void 0,roughness:.92,rim:14735560,normalScale:1.2})),trim:e.cached(`wallTrim`,()=>e.mat(`#f2ece2`,{tex:n.get(`stoneTrim`),roughness:.88,normalScale:.8})),beam:e.cached(`houseBeam`,()=>e.mat(`#ffffff`,{tex:n.get(`woodDark`),roughness:.9})),boards:e.cached(`houseBoards`,()=>e.mat(`#ffffff`,{tex:n.get(`wood`),roughness:.85})),planks:e.cached(`housePlanks`,()=>e.mat(`#ffffff`,{tex:n.get(`woodDoor`),roughness:.85})),slate:e.cached(`houseRoof-roofSlate`,()=>e.mat(`#ffffff`,{tex:n.get(`roofSlate`),roughness:.9,normalScale:1.2})),tiles:e.cached(`houseRoof-roof`,()=>e.mat(`#ffffff`,{tex:n.get(`roof`),roughness:.9,normalScale:1.2})),iron:e.cached(`iron`,()=>e.mat(`#b8b8c0`,{tex:n.get(`metalDark`),roughness:.5,metalness:.7})),bronze:e.cached(`handbell-bronze`,()=>e.mat(`#c9973c`,{roughness:.3,metalness:.85})),window:e.cached(`window`,()=>e.mat(16761448,{emissive:16751146,emissiveIntensity:1.4,roughness:.2})),lampGlass:e.cached(`lampGlass`,()=>new Is({color:16761448,emissive:16751146,emissiveIntensity:1.4,see:!0})),ember:e.cached(`furn-ember`,()=>e.mat(3807754,{emissive:16738842,emissiveIntensity:2.2,roughness:.9})),snow:e.cached(`roof-snow`,()=>e.mat(`#f4f7fb`,{tex:n.get(`snow`),roughness:.75})),white:e.cached(`villa-white`,()=>e.mat(`#fbf8f0`,{tex:n.get(`plaster`),roughness:.92,normalScale:.7}))}}function Kl(e,t,n,r,i,a,o=.95,s=.45){let c=r/2,l=c*o,u=Math.atan2(l,c),d=(c+s)/Math.cos(u),f=i+s*2;for(let r of[1,-1]){let i=new j;i.position.set(0,a+l,0),i.rotation.set(0,r>0?0:Math.PI,-u),e.add(i);let o=new F(t(f,.15,d+.1,{radius:.05,bevel:2,step:1.2,jitter:.015,jitterScale:2,tile:2.5}),n);o.rotation.y=Math.PI/2,o.position.set((d-.1)/2,.075,0),o.castShadow=!0,o.receiveShadow=!0,i.add(o)}let p=new F(new L(.12,.12,f+.05,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),n);return p.position.set(0,a+l+.05,0),e.add(p),l}function ql(e,t=1){let n=new j;n.scale.setScalar(t);let r=(t,r)=>{let i=J(t,e.iron,!1);return i.position.y=r,n.add(i),i};n.add(J(new L(.125,.085,.3,6,1,!0),e.lampGlass,!1)),r(new L(.1,.075,.035,6),-.165),r(new L(.145,.135,.03,6),.16),r(new B([[0,0],[.175,0],[.12,.07],[.05,.13],[.045,.18],[0,.2]].map(([e,t])=>new k(e,t)),6),.172),r(new U(.035,.008,4,8),.4);for(let e=0;e<6;e++){let t=e/6*Math.PI*2,n=r(new I(.014,.31,.014),0);n.position.set(Math.sin(t)*.107,0,Math.cos(t)*.107),n.rotation.set(Math.cos(t)*.132,0,-Math.sin(t)*.132)}return n}var Jl=class extends Q{yard=!0;kit;puffs=[];chimneyTop=new A;lantern=null;build(){let{lib:e,seed:t}=this.ctx,n=e.T,r=this.rnd,i=this.root,a=this.w,o=this.d,s=this.h,c=Math.abs(Math.round(t*7+3))%5,l=e.cached(`housePlaster${c}`,()=>e.mat([`#fffdf6`,`#fbeed4`,`#f3d9a6`,`#f6d9cb`,`#e9e3d6`][c],{tex:n.get(`plaster`),roughness:.95,normalScale:.9})),u=e.cached(`houseBeam`,()=>e.mat(`#ffffff`,{tex:n.get(`woodDark`),roughness:.9})),d=e.cached(`houseStone`,()=>e.mat(`#ffffff`,{tex:n.get(`stoneTrim`),roughness:.95})),f=e.cached(`housePlinth`,()=>e.mat(`#a0988a`,{kind:K.rubble,roughness:.95})),p=e.cached(`houseAshlar`,()=>e.mat(`#b0a693`,{kind:K.masonry,roughness:.95})),m=e.cached(`housePlanks`,()=>e.mat(`#ffffff`,{tex:n.get(`woodDoor`),roughness:.85})),h=e.cached(`houseBoards`,()=>e.mat(`#ffffff`,{tex:n.get(`wood`),roughness:.85})),g=e.cached(`iron`,()=>e.mat(`#b8b8c0`,{tex:n.get(`metalDark`),roughness:.5,metalness:.7})),_=t%3==0?`roofSlate`:`roof`,v=e.cached(`houseRoof-${_}`,()=>e.mat(`#ffffff`,{tex:n.get(_),roughness:.9,normalScale:1.2})),y=e.cached(`window`,()=>e.mat(16761448,{emissive:16751146,emissiveIntensity:1.4,roughness:.2})),b=0,x=(e,n,i,a={})=>Y(e,n,i,{seed:t+b++,uvOffset:[r.next(),r.next()],...a}),S=(e,t,n)=>x(e,t,n,{radius:Math.min(e,t,n)*.2,bevel:1,step:1.5,jitter:.006,jitterScale:.8,tile:1.2}),C=(e,t,n,r,a,o=i)=>{let s=J(e,t);return s.position.set(n,r,a),o.add(s),s},w=(e,t,n,r,a,o=i)=>{let s=Math.hypot(n-e,r-t),c=C(S(.14,s,.12),u,(e+n)/2,(t+r)/2,a,o);c.rotation.z=-Math.atan2(n-e,r-t)};C(x(a+.24,.75,o+.24,{radius:.09,jitter:.02,tile:1.5}),f,0,.375,0);let T=s-.6;C(x(a,T,o,{radius:.1,jitter:.028,jitterScale:1.1,tile:1.8}),l,0,.6+T/2,0);let E=s>=9,D=E?Math.max(3,Math.round(T/3.1)):1,O=T/D,ee=E?.6+(D-1)*O:s*.5;E&&C(x(a+.12,O+.06,o+.12,{radius:.08,jitter:.02,tile:1.8}),p,0,.6+O/2,0);for(let e of[-1,1])for(let t of[-1,1])C(S(.26,T,.26),u,a/2*e,.6+T/2,o/2*t);let te=E?Array.from({length:D-1},(e,t)=>.6+(t+1)*O):[s*.5];for(let e of[s-.12,...te,.74]){let t=te.includes(e);for(let n of[-1,1])C(S(a+.22+(E&&t?.1:0),t?.16:.2,.16+(E&&t?.06:0)),u,0,e,n*(o/2+.04));for(let n of[-1,1])C(S(.16+(E&&t?.06:0),t?.16:.2,o+.22),u,n*(a/2+.04),e,0)}for(let e of[-1,1])w(e*(a/2-.15),ee+.08,e*(a/2-.9),s-.22,-(o/2+.06));for(let e of[-1,1]){let t=new j;t.position.x=e*(a/2+.06),t.rotation.y=Math.PI/2,i.add(t);for(let e of[-1,1])w(e*(o/2-.15),ee+.08,e*(o/2-.9),s-.22,0,t)}let ne=a*.5,re=a/2,ie=Math.atan2(ne,re),ae=(re+.55)/Math.cos(ie),oe=o+1,se=.16;for(let e of[1,-1]){let t=new j;t.position.set(0,s+ne,0),t.rotation.set(0,e>0?0:Math.PI,-ie),i.add(t);let n=C(x(oe,se,ae+.1,{radius:.05,bevel:2,step:1.2,jitter:.02,jitterScale:2,tile:2.5}),v,(ae-.1)/2,se/2,0,t);n.rotation.y=Math.PI/2;for(let e of[-1,1])C(S(ae,.24,.07),h,ae/2,se/2-.03,e*(oe/2+.035),t);let r=Math.max(3,Math.round(oe/.75));for(let e=0;e<=r;e++)C(S(.9,.12,.09),u,ae-.9/2-.04,-.07,-oe/2+.2+(oe-.4)*e/r,t).castShadow=!1}let ce=J(new L(.13,.13,oe+.06,12,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),v);ce.position.set(0,s+ne+.05,0),i.add(ce);let le=new z;le.moveTo(-re,0),le.lineTo(re,0),le.lineTo(0,ne),le.closePath();let ue=new fa(le,{depth:.2,bevelEnabled:!1}),de=ue.attributes.uv;for(let e=0;e<de.count;e++)de.setXY(e,de.getX(e)/1.8,de.getY(e)/1.8);for(let e of[-1,1]){let t=C(ue,l,0,s,e>0?o/2-.18:-o/2-.02);t.receiveShadow=!0,C(S(.16,ne-.25,.12),u,0,s+(ne-.25)/2,e*(o/2+.06)),C(S(a*.55,.15,.12),u,0,s+ne*.45,e*(o/2+.06))}let fe=a*.28,pe=-o*.2,me=s+ne-fe/re*ne,he=s-.3,ge=me+1.15;C(x(.78,ge-he,.78,{radius:.06,jitter:.015,tile:1.5}),d,fe,(he+ge)/2,pe),C(x(.98,.14,.98,{radius:.04,tile:1.5}),d,fe,ge+.07,pe);let _e=J(new L(.11,.13,.3,10),e.cached(`chimneyPot`,()=>e.mat(`#a8573a`,{roughness:.85})));_e.position.set(fe,ge+.29,pe),i.add(_e),this.chimneyTop.set(fe,ge+.5,pe);for(let e=0;e<5;e++){let e=new Er(new fr({map:n.sprite(`glow`),color:12433584,transparent:!0,opacity:.35,depthWrite:!1}));e.position.copy(this.chimneyTop),i.add(e),this.puffs.push(e)}let ve=1.1,ye=2.15,be=o/2+.12,xe=(e,t)=>{let n=new z;return n.moveTo(-e/2,0),n.lineTo(e/2,0),n.lineTo(e/2,t-e/2),n.absarc(0,t-e/2,e/2,0,Math.PI,!1),n.closePath(),n},Se=new fa(xe(ve,ye),{depth:.08,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:2,curveSegments:10}),Ce=Se.attributes.uv;for(let e=0;e<Ce.count;e++)Ce.setXY(e,Ce.getX(e)/2,Ce.getY(e)/2);C(Se,m,0,.3,be-.06);let we=xe(1.54,2.37);we.holes.push(xe(ve,ye));let Te=new fa(we,{depth:.18,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:2,curveSegments:10}),Ee=Te.attributes.uv;for(let e=0;e<Ee.count;e++)Ee.setXY(e,Ee.getX(e)/1.5,Ee.getY(e)/1.5);C(Te,d,0,.3,be-.12),C(Zc(x(1.8,.32,.6,{radius:.06,jitter:.01,tile:1.5}),`z`,1,.04),d,0,.16,be+.22);for(let e of[.75,1.75]){let t=J(new I(.55,.07,.03),g,!1);t.position.set(-.27,e,be+.05),i.add(t)}let De=J(new U(.07,.015,6,14),g,!1);De.position.set(ve*.28,1.3,be+.06),i.add(De);let Oe=(e,t,n,r=s*.62)=>{let a=new j;a.position.set(e,r,t),a.rotation.y=n,i.add(a),this.buildWindow(a,u,h,d,y,S,x)},ke=(e,t,n,r,a=.74)=>{let o=new j;o.position.set(e,t,n),o.rotation.y=r,i.add(o);let s=(e,t,n,r,i)=>{let a=J(e,t,!1);a.position.set(n,r,i),o.add(a)};s(new I(a,1,.04),y,0,0,0),s(new I(a+.2,.1,.12),u,0,.55,.04),s(new I(a+.26,.1,.2),d,0,-.55,.07);for(let e of[-1,1])s(new I(.1,1.1,.12),u,e*(a/2+.05),0,.04);s(new I(.05,1,.06),u,0,0,.04)};if(E){for(let e of[-1,1])Oe(e*a*.32,o/2+.09,0,.6+O*.55);for(let e=1;e<D;e++){let t=.6+e*O+O*.5,n=a>=10.5?[-.34,0,.34]:[-.27,.27];for(let e of n)ke(e*a,t,o/2+.02,0);for(let e of[-1,1])ke(e*(a/2+.02),t,-o*.1,Math.PI/2*e);ke(0,t,-(o/2+.02),Math.PI)}ke(0,s+ne*.34,o/2+.04,0,.6)}else{for(let e of[-1,1])Oe(e*a*.3,o/2+.02,0);for(let e of[-1,1])Oe(e*(a/2+.02),-o*.12,Math.PI/2*e)}let Ae=1.15,je=J(new I(.04,.04,.3),g);je.position.set(Ae,2.35,be+.08);let Me=ql(Gl(e),.85);if(Me.position.set(Ae,1.98,be+.22),this.lantern=new ic(16759928,4,8),this.lantern.lamp=!0,this.lantern.position.set(Ae,2,be+.6),i.add(je,Me,this.lantern),this.kit={plaster:l,beam:u,stone:d,planks:m,boards:h,iron:g,roofMat:v,winMat:y,front:be,roofH:ne,blk:x,timber:S,add:(e,t,n,r,i,a)=>C(e,t,n,r,i,a)},this.decorate(this.kit),!this.yard)return;let Ne=new B([[0,0],[.27,0],[.31,.12],[.34,.4],[.31,.68],[.27,.8],[0,.8]].map(([e,t])=>new k(e,t)),16);for(let e=0;e<2;e++){let t=-a/2-.55+(r.next()-.5)*.3,n=o/2-.6-e*.78,s=J(Ne,h);s.position.set(t,.3,n),s.rotation.y=r.next()*Math.PI,i.add(s);for(let[e,r]of[[.12,.315],[.68,.315]]){let a=J(new U(r,.022,6,18),g,!1);a.position.set(t,.3+e,n),a.rotation.x=Math.PI/2,i.add(a)}}let Pe=-1.1/2-1.3;C(x(1.5,.09,.42,{radius:.03,bevel:1,step:2,tile:1.2}),h,Pe,.78,be+.35);for(let e of[-.58,.58])C(S(.12,.48,.36),u,Pe+e,.54,be+.35)}decorate(e){}buildWindow(e,t,n,r,i,a,o){let s=this.rnd,c=(t,n,r,i,a)=>{let o=J(t,n,!1);return o.position.set(r,i,a),e.add(o),o};c(new I(.72,.82,.04),i,0,0,0),c(a(.06,.84,.07),t,0,0,.05),c(a(.74,.06,.07),t,0,.05,.05);for(let e of[-1,1])c(a(.11,.98,.13),t,e*.42,0,.05);c(a(.95,.11,.13),t,0,.47,.05),c(Zc(o(1.02,.12,.26,{radius:.03,bevel:2,step:2,tile:1.5}),`z`,1,.04),r,0,-.5,.1);for(let e of[-1,1]){let r=c(o(.36,.9,.045,{radius:.015,bevel:1,step:2,tile:1.2}),n,e*.66,0,.12);r.rotation.y=e*.35,c(a(.3,.05,.03),t,e*.66,.3,.16).rotation.y=e*.35,c(a(.3,.05,.03),t,e*.66,-.3,.16).rotation.y=e*.35}c(o(.86,.2,.22,{radius:.03,bevel:1,step:2,tile:1.2}),n,0,-.66,.24);let l=this.ctx.lib.cached(`flowerLeaf`,()=>this.ctx.lib.mat(`#4f7a34`,{roughness:.8})),u=[`#d8434f`,`#f2c94c`,`#f4f1ea`,`#b05ad6`,`#ef8a3a`];for(let e=0;e<7;e++){let t=-.36+e/6*.72+(s.next()-.5)*.05;c(new ha(.075+s.next()*.03,0),l,t,-.52+s.next()*.03,.24+(s.next()-.5)*.06);let n=u[Math.floor(s.next()*u.length)];c(new ha(.04,0),this.ctx.lib.cached(`flower-${n}`,()=>this.ctx.lib.mat(n,{roughness:.7})),t+(s.next()-.5)*.04,-.45+s.next()*.04,.26)}}update(e){let{x:t,y:n,z:r}=this.chimneyTop;this.puffs.forEach((i,a)=>{let o=(e*.35+a/5)%1;i.position.set(t+Math.sin(e+a)*.3*o+o*.6,n+o*3.2,r+Math.cos(e*.8+a)*.3*o),i.scale.setScalar(.6+o*2.2),i.material.opacity=.35*(1-o)}),this.lantern&&(this.lantern.intensity=4+Math.sin(e*13+this.ctx.seed)*.5+Math.sin(e*29)*.3)}},Yl=class extends Z{build(){}get footprint(){return 0}avoidZones(){return[]}};let Xl=[{height:15,top:1.5,flare:3.6,roots:9,rootFrom:[2.2,2.4],rootReach:[9,4],rootRadius:.75,limbs:6,limbReach:9,limbRise:6,limbRadius:.9,crownLift:7,crown:[14,7.5,14],boughs:7,fill:230,card:2.9,glow:26,brambles:!1},{height:13.5,top:1.05,flare:1.5,roots:7,rootFrom:[1.3,1.5],rootReach:[3.4,1.4],rootRadius:.36,limbs:6,limbReach:6.5,limbRise:4.5,limbRadius:.5,crownLift:6,crown:[10.5,5.2,10.5],boughs:7,fill:190,card:2.2,glow:0,brambles:!0}];function Zl(e,t,n,r,i){let a=new ba(e,t,1,n,!1),o=a.getAttribute(`position`),s=new A,c=new A;for(let a=0;a<=t;a++){e.getPointAt(a/t,s);let l=r+(i-r)*(a/t)**.8;for(let e=0;e<=n;e++){let t=a*(n+1)+e;c.fromBufferAttribute(o,t).sub(s).multiplyScalar(l).add(s),o.setXYZ(t,c.x,c.y,c.z)}}return a}var Ql=class extends Z{get shape(){return Xl[this.collider.variant??0]??Xl[0]}build(){let{lib:e}=this.ctx,t=this.rnd,n=()=>t.next(),r=this.root,i=this.shape,a=(this.collider.variant??0)===1?e.cached(`bark-cloister`,()=>e.mat(`#6b5844`,{kind:K.bark,roughness:.95})):e.cached(`bark-big`,()=>e.mat(`#66574a`,{kind:K.bark,roughness:.95})),o=i.height,s=[];for(let e=0;e<=18;e++){let t=e/18;s.push(new k(i.flare*(1-t)**1.6+i.top+Math.sin(t*9)*.08*i.top,t*o))}let c=new B(s,46),l=c.attributes.position;for(let e=0;e<l.count;e++){let t=l.getY(e),n=t*.045,r=l.getX(e),i=l.getZ(e),a=Math.atan2(i,r),o=Math.abs(Math.sin(a*11.5+Math.sin(t*.55)*1.4+Math.sin(a*3)*2)),s=1+Math.sin(a*5+t*.4)*.09-(1-o)*(1-o)*.1;l.setXYZ(e,(r*Math.cos(n)-i*Math.sin(n))*s,t,(r*Math.sin(n)+i*Math.cos(n))*s)}c.computeVertexNormals(),r.add(new F(c,a));let[u,d]=i.rootFrom,f=[];for(let e=0;e<i.roots;e++){let n=e/i.roots*Math.PI*2+t.next()*.3,o=i.rootReach[0]+t.next()*i.rootReach[1],s=Math.cos(n),c=Math.sin(n),l=u+o*.42,p=[new A(s*u,d,c*u),new A(s*l,d*.36,c*l),new A(s*o,-i.rootRadius*.6,c*o)];r.add(new F(new ba(new ci(p),10,i.rootRadius*(1-e*.025),8,!1),a)),f.push(new A(s,0,c))}let p=new A(0,o+i.crownLift,0),m=new A(...i.crown),h=new nl(p,m),g=new M(`#f4f4dc`),_=new A,v=new A;for(let e=0;e<i.limbs;e++){let s=e/i.limbs*Math.PI*2+t.next()*.5,c=new ci([new A(0,o*.75,0),new A(Math.cos(s)*i.limbReach*.44,o+i.limbRise*.25,Math.sin(s)*i.limbReach*.44),new A(Math.cos(s)*i.limbReach,o+i.limbRise*(.8+t.next()*.35),Math.sin(s)*i.limbReach)]);r.add(new F(Zl(c,10,8,i.limbRadius*1.15,i.limbRadius*.4),a));for(let e=0;e<i.boughs;e++){let t=.42+e/i.boughs*.58,o=c.getPoint(t),l=s+(e%2?1:-1)*(.25+n()*.85),u=-.25+n()*1.35,d=.66+n()*.24,f=new A(p.x+Math.cos(l)*Math.cos(u)*m.x*d,p.y+Math.sin(u)*m.y*d,p.z+Math.sin(l)*Math.cos(u)*m.z*d),y=o.clone().lerp(f,.5);y.y+=(n()-.35)*.9;let b=i.limbRadius*(.42-t*.12);r.add(new F(Zl(new ci([o,y,f]),5,5,b,b*.25),a));let x=f.clone().sub(y).normalize();for(let e=0;e<9;e++)v.set(n()*2-1,n()*1.3-.5,n()*2-1).multiplyScalar(1.15).add(x),_.copy(f).lerp(y,n()*.35),h.spray(_,v,i.card*(.75+n()*.45),i.card*.86,n()*6.28,.12+n()*.2,2,g)}}for(let e=0;e<i.fill;e++){let t=1-2*(e+.5)/i.fill,r=e*2.39996,a=Math.sqrt(1-t*t);v.set(Math.cos(r)*a,t*.85+.18,Math.sin(r)*a);let o=.5+n()*.42;_.set(p.x+v.x*m.x*o,p.y+v.y*m.y*o,p.z+v.z*m.z*o),v.x+=(n()-.5)*.9,v.y+=(n()-.5)*.7,v.z+=(n()-.5)*.9,h.spray(_,v,i.card*(.8+n()*.5),i.card*.9,n()*6.28,.1+n()*.22,2,g)}r.add(new F(h.build(),dl(e,`leafCard`))),i.brambles&&this.brambles(r,i,f);for(let e of r.children)e.castShadow=!0,e.receiveShadow=!0;if(i.glow>0){let e=new ic(10289072,6,i.glow);e.position.set(0,o+1,0),r.add(e)}}brambles(e,t,n){let{lib:r}=this.ctx,i=this.rnd,a=r.cached(`thorn-bark`,()=>r.mat(`#30263c`,{kind:K.bark,roughness:.85,rim:9392086})),o=r.cached(`thorn-spike`,()=>r.mat(`#1c1622`,{roughness:.6})),s=r.cached(`thorn-bud`,()=>r.mat(`#b87aff`,{emissive:10444799,emissiveIntensity:1.6,roughness:.4})),c=new R(.035,.26,4),l=new ha(.09,0),u=new A(0,1,0),d=e=>t.flare*(1-Math.min(1,e/t.height))**1.6+t.top,f=(t,n,r)=>{e.add(new F(new ba(t,28,n,5,!1),a));let d=Math.max(3,Math.round(t.getLength()/r));for(let r=1;r<d;r++){let a=t.getPoint(r/d),f=t.getTangent(r/d),p=new A().crossVectors(f,u).normalize().applyAxisAngle(f,i.next()*Math.PI*2),m=new F(c,o);if(m.position.copy(a).addScaledVector(p,n+.08),m.quaternion.setFromUnitVectors(u,p),e.add(m),r%4==2){let t=new F(l,s);t.position.copy(a).addScaledVector(p,n+.05),e.add(t)}}};n.forEach((e,n)=>{let r=new A(-e.z,0,e.x),a=t.rootReach[0]+t.rootReach[1]+.8+i.next()*1.6,o=[];for(let i=0;i<=6;i++){let s=i/6,c=t.rootFrom[0]*.8+a*s,l=Math.sin(s*5+n*1.7)*.55*s+.35;o.push(new A(e.x*c+r.x*l,Math.max(.08,(1-s)**2*1.1),e.z*c+r.z*l))}f(new ci(o),.1+i.next()*.04,.55)});for(let e=0;e<3;e++){let n=[],r=e/3*Math.PI*2+i.next(),a=t.height*(.34+i.next()*.2);for(let e=0;e<=9;e++){let t=e/9,i=.3+t*a,o=r+t*4.2,s=d(i)*1.07+.1;n.push(new A(Math.cos(o)*s,i,Math.sin(o)*s))}f(new ci(n),.11,.6)}}get footprint(){return this.shape.rootReach[0]+this.shape.rootReach[1]*.5}},$l=class extends Z{sails=new j;build(){let{lib:e}=this.ctx,t=e.T,n=this.root,r=e.cached(`mill-stone6`,()=>e.mat(`#efe6d6`,{tex:t.get(`stone`),roughness:.9,rim:15260868})),i=e.cached(`mill-wood`,()=>e.mat(`#ffffff`,{tex:t.get(`woodDark`),roughness:.85,repeat:1})),a=e.cached(`houseRoof-roof`,()=>e.mat(`#ffffff`,{tex:t.get(`roof`),roughness:.9,normalScale:1.2})),o=e.cached(`mill-cloth`,()=>e.mat(`#e8dcc4`,{tex:t.get(`clothLight`),roughness:.95,side:2})),s=new F(X(new B([new k(3.4,0),new k(3.3,.8),new k(3,.9),new k(2.4,9)],32),2.5),r),c=new F(X(new R(2.9,2.6,32,4),2.5),a);c.position.y=10.2;let l=new F(new U(2.5,.16,6,24),i);l.rotation.x=Math.PI/2,l.position.y=9;let u=new F(new I(1.3,2.2,.3),i);u.position.set(0,1.1,3.1),n.add(s,c,l,u);for(let[e,t]of[[4.2,.9],[6.4,-.6],[3.2,-2.2]]){let r=new F(new I(.6,.8,.2),i),a=3.4-e/9*.95;r.position.set(Math.sin(t)*a,e,Math.cos(t)*a),r.rotation.y=t,n.add(r)}let d=new F(new L(.35,.45,1.2,10),i);d.rotation.x=Math.PI/2,this.sails.add(d);for(let e=0;e<4;e++){let t=new j;t.rotation.z=e/4*Math.PI*2;let n=new F(new I(.22,7.4,.18),i);n.position.y=3.8,t.add(n);let r=new F(new V(1.6,5.6),o);r.position.set(.95,4.4,.05),t.add(r);for(let e=0;e<6;e++){let n=new F(new I(1.8,.08,.08),i);n.position.set(.9,1.7+e*1.05,.1),t.add(n)}this.sails.add(t)}this.sails.position.set(0,8.4,3.2),n.add(this.sails),n.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),this.sails.traverse(e=>e.userData.dynamic=!0)}update(e){this.sails.rotation.z=-e*.35}get footprint(){return 5}},eu=class extends Z{wheel=new j;build(){let{lib:e}=this.ctx,t=this.collider,n=t.size.x<=t.size.z,r=Math.min(t.size.x,t.size.z),i=t.size.y/2,a=Math.min(.6,i*.12),o=e.cached(`wheel-wood`,()=>e.mat(`#b58c5e`,{kind:K.planks,roughness:.85})),s=e.cached(`wheel-wood-dark`,()=>e.mat(`#7a5c42`,{kind:K.planks,roughness:.85})),c=e.cached(`wheel-iron`,()=>e.mat(`#5c5d66`,{kind:K.metal,gloss:.5})),l=new j;n||(l.rotation.y=Math.PI/2),l.position.y=i-a,this.root.add(l),l.add(this.wheel);let u=[],d=[],f=[],p=(e,t,n,r=0)=>(e.translate(0,n,0),e.rotateX(t),e.translate(r,0,0),e),m=Math.max(12,Math.round(i*4.2));for(let e=0;e<8;e++){let t=e/8*Math.PI*2;for(let e of[-1,1])d.push(p(new I(.16,i-.35,.2),t,(i-.35)/2+.3,e*(r/2-.12)))}for(let e of[-1,1]){let t=new U(i-.25,.14,6,36).rotateY(Math.PI/2);t.translate(e*(r/2-.12),0,0),u.push(t);let n=new U(i-.1,.05,5,36).rotateY(Math.PI/2);n.translate(e*(r/2-.02),0,0),f.push(n)}for(let e=0;e<m;e++){let t=e/m*Math.PI*2;u.push(p(new I(r-.1,.62,.08),t,i-.15))}d.push(new L(.42,.42,r*.9,12).rotateZ(Math.PI/2)),f.push(new L(.13,.13,r+1,8).rotateZ(Math.PI/2));for(let[e,t]of[[u,o],[d,s],[f,c]]){let n=new F(Nc(e.map(e=>e.index?e.toNonIndexed():e)),t);n.castShadow=!0,n.receiveShadow=!0,this.wheel.add(n)}for(let e of[-1,1]){let t=new F(new I(.34,i-a+.25,.34),s);t.position.set(e*(r/2+.35),-(i-a)/2+.12,0);let n=new F(new I(.5,.22,.7),s);n.position.set(e*(r/2+.35),.18,0);for(let e of[t,n])e.castShadow=!0,e.receiveShadow=!0,l.add(e)}this.wheel.traverse(e=>e.userData.dynamic=!0)}update(e){this.wheel.rotation.x=-e*.32}get footprint(){return this.collider.size.y*.35}},tu=class extends Z{build(){let{lib:e}=this.ctx,t=e.T,n=this.rnd,r=this.root,i=e.cached(`tent-canvas`,()=>e.mat(`#b8a888`,{tex:t.get(`clothLight`),roughness:.95,side:2,repeat:2})),a=e.cached(`mill-wood`,()=>e.mat(`#ffffff`,{tex:t.get(`woodDark`),roughness:.85,repeat:1})),o=e.cached(`tent-rope`,()=>e.mat(`#8a7a5a`,{roughness:.9})),s=3.4,c=2.4;for(let e of[-1,1]){let t=new F(new V(4,Math.hypot(s/2,c),6,4),i),a=t.geometry.attributes.position;for(let e=0;e<a.count;e++)a.setZ(e,Math.sin((a.getX(e)/4+.5)*Math.PI)*.06*(n.next()+.5));t.geometry.computeVertexNormals(),t.rotation.set(0,Math.PI/2,0),t.rotateX(-e*Math.atan2(s/2,c)),t.position.set(e*s/4,c/2,0),r.add(t)}let l=new z;l.moveTo(-3.4/2,0),l.lineTo(s/2,0),l.lineTo(0,c),l.closePath();let u=new F(new va(l),i);u.position.z=-2,r.add(u);let d=new F(new L(.06,.06,4.6,6),a);d.rotation.x=Math.PI/2,d.position.y=2.42,r.add(d);for(let e of[-2.2,2.2]){let t=new F(new L(.06,.07,2.6999999999999997,6),a);t.position.set(0,2.6999999999999997/2,e),r.add(t);let n=new A(0,0,e+Math.sign(e)*1.6),i=new A(0,2.65,e),s=i.clone().add(n).multiplyScalar(.5),c=new F(new L(.015,.015,i.distanceTo(n),4),o);c.position.copy(s),c.lookAt(n),c.rotateX(Math.PI/2),r.add(c)}let f=new F(new L(.3,.3,.8,8),i);f.rotation.z=Math.PI/2,f.position.set(2,.3,1.6),r.add(f);for(let e of r.children)e.castShadow=!0,e.receiveShadow=!0;r.rotation.y=n.next()*Math.PI*2}get footprint(){return 3}};let nu=null;function ru(){if(nu)return nu;let e=new Aa({color:16777215,flatShading:!0});return e.name=`brasas`,e.onBeforeCompile=e=>{e.uniforms.uEmberTime=Xs,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aHot;
varying float vHot;
varying vec3 vEmberPos;
varying vec3 vEmberN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vHot = aHot;
vEmberPos = (modelMatrix * vec4(position, 1.0)).xyz;
vEmberN = normalize(mat3(modelMatrix) * normal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nuniform float uEmberTime;\nvarying float vHot;\nvarying vec3 vEmberPos;\nvarying vec3 vEmberN;\n${Zs}`).replace(`#include <color_fragment>`,`#include <color_fragment>
float eGrain = eocNoise(vEmberPos.xz * 31.0 + vEmberPos.y * 23.0);
float eAsh = smoothstep(0.25, 0.9, vEmberN.y) * smoothstep(0.35, 0.8, eGrain) * (1.0 - vHot * 0.7);
diffuseColor.rgb = mix(vec3(0.022, 0.018, 0.016), vec3(0.3, 0.27, 0.25), eAsh);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
float eBreath = eocNoise(vEmberPos.xz * 5.0 + vec2(uEmberTime * 0.55, -uEmberTime * 0.4));
float eHeat = vHot * (0.45 + 0.75 * eBreath) * (1.0 - 0.45 * smoothstep(0.1, 0.9, vEmberN.y)) * (0.7 + 0.5 * eGrain);
totalEmissiveRadiance += vec3(1.0, 0.13, 0.015) * eHeat * eHeat * 2.6 + vec3(1.0, 0.55, 0.16) * smoothstep(0.62, 1.05, eHeat) * 2.2;`)},e.customProgramCacheKey=()=>`eoc-embers-1`,e.userData.recipe=[`embers`],nu=e,e}function iu(e,t,n,r,i=.075){let a=e*2654435761>>>0||7,o=()=>(a=a*1664525+1013904223>>>0)/4294967296,s=[],c=[],l=[],u=Math.min(90,Math.max(14,Math.round(t*n/(i*i*1.9)))),d=new jt,f=new ut,p=new Vt,m=new A;for(let e=0;e<u;e++){let a=Math.sqrt((e+.5)/u)*.96,h=e*2.399963+o()*.5,g=new ha(i*(.75+o()*.65),0),_=g.attributes.position,v=.8+o()*.5,y=.6+o()*.4,b=r*(1-a*a)*(.75+o()*.35);d.compose(new A(Math.cos(h)*a*t/2,b,Math.sin(h)*a*n/2),f.setFromEuler(p.set(o()*3,o()*6,o()*3)),new A(v,y,1)),g.applyMatrix4(d),g.computeVertexNormals();let x=Math.max(.12,Math.min(1,1.15-a*.75+(o()-.5)*.5));for(let e=0;e<_.count;e++)m.fromBufferAttribute(_,e),s.push(m.x,m.y,m.z),m.fromBufferAttribute(g.attributes.normal,e),c.push(m.x,m.y,m.z),l.push(x);g.dispose()}let h=new P;return h.setAttribute(`position`,new N(s,3)),h.setAttribute(`normal`,new N(c,3)),h.setAttribute(`aHot`,new N(l,1)),h}function au(e,t,n,r,i){let a=new F(iu(e,t,n,r,i),ru());return a.userData.dynamic=!0,a.userData.keep=!0,a}let ou=new A(0,1,0);var su=class extends Z{flames=[];light;build(){let{lib:e,corruption:t}=this.ctx,n=this.rnd,r=this.root,i=this.ctx.biome===`burnt`||t>.6,a=(e,t,n=!0)=>{let i=new F(e,t);return i.castShadow=n,i.receiveShadow=!0,r.add(i),i},o=bl(e),s=zc(`pebble2-0`,()=>yl(4e3,.6,5));for(let e=0;e<10;e++){let t=e/10*Math.PI*2+n.range(-.08,.08),r=a(s,o);r.scale.setScalar(.24+n.next()*.1),r.position.set(Math.cos(t)*.68,-.02,Math.sin(t)*.68),r.rotation.y=n.next()*6}i?a(iu(5,.96,.96,.09,.075),e.cached(`brasas-eco`,()=>e.glow(`#1a1320`,8011007,.13)),!1):r.add(au(5,.96,.96,.09,.065));let c=e.cached(`lena-corteza`,()=>e.mat(`#ffffff`,{tex:e.T.get(`bark`)})),l=e.cached(`lena-corte-0`,()=>e.mat(`#c19a68`,{roughness:.9})),u=e.cached(`lena-tiznada`,()=>e.mat(`#4a3a30`,{tex:e.T.get(`bark`)})),d=e.cached(`lena-carbon`,()=>e.mat(`#1c1613`,{roughness:.95})),f=n.next()*6,p=new A,m=new A;for(let e=0;e<6;e++){let t=f+(e+n.range(-.18,.18))/6*Math.PI*2,r=n.range(.055,.075),i=.38+n.next()*.14;p.set(Math.cos(t)*.56,r*.7,Math.sin(t)*.56),m.set(Math.cos(t+1.1)*.08,i,Math.sin(t+1.1)*.08).sub(p);let o=m.length();m.divideScalar(o);let s=new ut().setFromUnitVectors(ou,m),h=(e,t,n,r,i)=>{let c=a(new L(r,n,o*(t-e),8,1,!0),i);c.quaternion.copy(s),c.position.copy(p).addScaledVector(m,o*((e+t)/2))};h(0,.42,r,r*.96,c),h(.41,.66,r*.965,r*.86,u),h(.65,1.06,r*.87,r*.5,d);let g=a(new Xr(r*.99,8),l,!1);g.quaternion.setFromUnitVectors(new A(0,0,1),m.clone().negate()),g.position.copy(p)}let h=i?11566335:16752704;for(let[t,n,i,a]of[[0,0,.86,1.34],[-.15,.07,.58,.9],[.16,-.05,.62,1]]){let o=new Er(ec(e.T.sprite(`flame`),h));o.center.set(.5,.06),o.position.set(t,.1,n),r.add(o),this.flames.push({sprite:o,w:i,h:a})}this.light=new ic(h,3.5,11),this.light.lamp=!0,this.light.position.y=.9,r.add(this.light)}update(e){this.flames.forEach(({sprite:t,w:n,h:r},i)=>{let a=.88+Math.sin(e*7.3+i*2.1)*.08+Math.sin(e*17+i)*.04;t.scale.set(n*(.94+.06*Math.sin(e*5+i*1.7)),r*a,1)}),this.light.intensity=3.2+Math.sin(e*11)*.5+Math.sin(e*27)*.3}get footprint(){return 1.4}},cu=class extends Z{build(){let{lib:e}=this.ctx,t=e.T,n=this.rnd,r=this.root,i=e.cached(`doorWood`,()=>e.mat(`#ffffff`,{tex:t.get(`wood`),roughness:.85,repeat:1})),a=e.cached(`mill-wood`,()=>e.mat(`#ffffff`,{tex:t.get(`woodDark`),roughness:.85,repeat:1})),o=e.cached(`sign-carve`,()=>e.mat(`#3a2a1a`,{roughness:1})),s=new F(new I(.16,2.5,.16),a);s.position.y=1.25;let c=new F(new I(.5,.05,.36),a);c.position.y=2.55,r.add(s,c);let l=2+Math.floor(n.next()*2);for(let e=0;e<l;e++){let t=new j,a=e%2==0?1:-1,s=new z;s.moveTo(0,-.13),s.lineTo(.95,-.13),s.lineTo(1.15,0),s.lineTo(.95,.13),s.lineTo(0,.13),s.closePath();let c=new F(new fa(s,{depth:.05,bevelEnabled:!1}),i);c.position.z=-.025,t.add(c);for(let e=0;e<4;e++){let r=new F(new I(.1+n.next()*.08,.03,.01),o);r.position.set(.15+e*.2,(n.next()-.5)*.04,.03),t.add(r)}t.position.y=2.15-e*.34,t.rotation.y=e*1.3+n.next()*.4+(a<0?Math.PI:0),r.add(t)}r.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0)})}get footprint(){return .8}},lu=class extends Z{build(){let{lib:e,seed:t}=this.ctx,n=this.rnd,r=this.root,i=Math.abs(t)%3,a=new F(zc(`menhir-${i}`,()=>yl(6100+i*7,1,6)),bl(e,`#9a9488`)),o=3.2+n.next()*1.4;a.scale.set(.75,o/1.4,.5),a.rotation.set((n.next()-.5)*.12,n.next()*Math.PI,(n.next()-.5)*.12),a.position.y=-.3,a.castShadow=!0,a.receiveShadow=!0,r.add(a);let s=new F(new V(.7,.7),e.cached(`menhir-rune`,()=>{let t=e.mat(`#9fd8ff`,{emissive:6994175,emissiveIntensity:.6,roughness:.6});return t.map=e.T.sprite(`rune`),t.transparent=!0,t.depthWrite=!1,t}));s.position.set(0,o*.55,.42),s.rotation.y=a.rotation.y,s.position.applyAxisAngle(new A(0,1,0),a.rotation.y),r.add(s)}get footprint(){return 1.4}};let uu=A,du=.2,fu=e=>(.75+Math.sin(du)*e)/Math.cos(du),pu=e=>Math.min(1,Math.max(0,e)),mu=e=>pu(e)**2*(3-2*pu(e));function hu(e){let t=[],n=[],r=e=>t.push(e.x,e.y,e.z)/3-1;for(let t=0;t<4;t++){let i=null;for(let a of e){let e=[r(a[t]),r(a[(t+1)%4])];i&&n.push(i[0],e[0],i[1],i[1],e[0],e[1]),i=e}}for(let[t,i]of[[e[0],!1],[e[e.length-1],!0]]){let[e,a,o,s]=t.map(r);i?n.push(e,o,a,e,s,o):n.push(e,a,o,e,o,s)}let i=new P;return i.setAttribute(`position`,new N(t,3)),i.setIndex(n),i.computeVertexNormals(),i}function gu(e,t,n,r){return hu(e.map((i,a)=>{let o=new uu().subVectors(e[Math.min(e.length-1,a+1)],e[Math.max(0,a-1)]).normalize(),s=new uu().copy(t).addScaledVector(o,-t.dot(o)).normalize(),c=new uu().crossVectors(o,s),l=(typeof n==`number`?n:n(a/(e.length-1)))/2;return[[-l,-r/2],[l,-r/2],[l,r/2],[-l,r/2]].map(([e,t])=>new uu().copy(i).addScaledVector(s,e).addScaledVector(c,t))}))}var _u=class{length;beam;constructor(e,t){this.length=e,this.beam=t}x(e){return(e-.5)*this.length}half(e){let t=e<.42?.7+.3*mu(e/.42):(1-Math.min(1,(e-.42)/.58)**2.4)**.75;return this.beam/2*t}sheer(e){return 3.1+1.7*(Math.max(0,.32-e)/.32)**1.4+1.5*(Math.max(0,e-.6)/.4)**1.7}keel(e){return 2.7*(Math.max(0,e-.8)/.2)**2+.4*(Math.max(0,.1-e)/.1)**2}at(e,t,n,r=0){let i=pu(t)*(Math.PI/2),a=this.half(e)*Math.sin(i)**.62,o=this.keel(e)+(this.sheer(e)-this.keel(e))*(t>1?t:(1-Math.cos(i))**.85);return new uu(this.x(e),o-r*Math.cos(i),n*(a+r*Math.sin(i)))}},vu=class extends Z{build(){let{lib:e}=this.ctx,t=this.collider,n=new _u(Math.max(t.size.x,t.size.z),Math.min(t.size.x,t.size.z)*.94),r=t.size.z>t.size.x,i=r?K.beamZ:K.beamX,a=(t,n,r=i)=>e.cached(`wreck-${t}-${r}`,()=>e.mat(n,{kind:r,roughness:.92})),o={weed:a(`weed`,`#59604a`),wet:a(`wet`,`#6a5947`),dry:a(`dry`,`#97866d`),pale:a(`pale`,`#b3a489`),frame:a(`frame`,`#75644f`,K.planks),mast:a(`dry`,`#97866d`,K.planks)},s=new j,c=(e,t)=>void s.add(J(e,t));this.planking(n,c,o),this.frames(n,c,o),this.deck(n,c,o),this.rig(n,c,o),this.stores(n,c,o),s.rotation.set(du,(r?Math.PI/2:0)+(t.variant?Math.PI:0),0,`YXZ`),s.position.y=-.75,this.root.add(s)}get iron(){return this.ctx.lib.cached(`wreck-iron`,()=>this.ctx.lib.mat(`#4d4a49`,{kind:K.metal,gloss:.25}))}planking(e,t,n){let r=this.rnd,i=(i,a,o,s,c,l)=>{if(s-o<.05)return;let u=Math.max(3,Math.round((s-o)*22)),d=a/10+.004,f=(a+1)/10+.02,p=[];for(let t=0;t<=u;t++){let n=o+(s-o)*t/u,a=l&&t===u||c&&t===0?r.next():-1,m=a<0?d:d+(f-d)*.62*a,h=a<0?f:d+(f-d)*(.38+.62*a)*.8,g=[e.at(n,m,i,.1),e.at(n,h,i,.05),e.at(n,h,i,-.03),e.at(n,m,i,.02)];p.push(i<0?g.reverse():g)}t(hu(p),a<3?n.weed:a<5||a===7?n.wet:r.next()<.3?n.pale:n.dry)};for(let e=0;e<10;e++){let t=.34*Math.sin(Math.PI*pu((e-1.4)/8.4)),n=.66+(r.next()-.5)*.06;t<.06?i(-1,e,0,.985,!1,!1):(i(-1,e,0,n-t*(.42+r.next()*.16),!1,!0),i(-1,e,n+t*(.42+r.next()*.16),.985,!0,!1));let a=e<2?.985:.72-.03*e+(r.next()-.5)*.22;(e!==8||r.next()<.5)&&i(1,e,0,a,!1,a<.98)}for(let r=0;r<9;r++){let i=e.at(0,Math.max(.02,r/9),1),a=e.at(0,(r+1)/9-.012,1),o=(e,t,n)=>new uu(e.x-.06-.11*(e.y-.4)+n,e.y,t);for(let[e,s]of r===6||r===5?[[-1,-.62],[-.28,.28],[.62,1]]:[[-1,1]])t(hu([e,s].map(e=>[o(i,i.z*e,0),o(a,a.z*e,0),o(a,a.z*e,.09),o(i,i.z*e,.09)])),r<3?n.wet:r%3==0?n.pale:n.dry)}}frames(e,t,n){let r=this.rnd,i=new uu(0,0,1),a=[];for(let t=0;t<=26;t++)a.push(new uu(e.x(t/26),e.keel(t/26)-.14,0));let o=a[26];for(let[e,t]of[[.28,.9],[.5,1.75],[.66,2.5],[.62,2.95],[.38,3.1],[.24,2.88]])a.push(new uu(o.x+e,o.y+t,0));t(gu(a,i,e=>e>.93?.2:.3,.34),n.frame),t(gu([new uu(e.x(0)-.05,.1,0),new uu(e.x(0)-.5,e.sheer(0)+.35,0)],i,.26,.26),n.frame),t(new I(.95,2.5,.12).translate(-.5,0,0).rotateY(.5).translate(e.x(0)-.3,1.4,0),n.wet);for(let i=0;i<16;i++){let a=.05+i*.0585;for(let i of[-1,1]){let o=i>0?a>.5:a>.5&&a<.84;if(o&&r.next()<.12)continue;let s=o?r.next()<.3?.72+r.next()*.2:1.02+r.next()*.16:1.02,c=[];for(let t=0;t<=9;t++)c.push(e.at(a,.05+(s-.05)*(t/9),i,-.15));t(gu(c,new uu(1,0,0),e=>.24-.07*e,.2),n.frame)}}let s=(n,r,a,o,s,c,l,u)=>{let d=[];for(let t=0;t<=14;t++)d.push(e.at(a+(o-a)*t/14,r,n,l));t(gu(d,r>.95?i:new uu(0,1,0),s,c),u)};for(let[e,t,r]of[[-1,0,.5],[-1,.85,.98],[1,0,.44]])s(e,1.02,t,r,.3,.12,.02,n.pale);s(-1,.74,0,.53,.2,.14,.13,n.frame),s(1,.74,0,.5,.2,.14,.13,n.frame)}deck(e,t,n){let r=this.rnd,i=t=>e.sheer(t)-.85;for(let a=0;a<8;a++){let o=.06+a*.075,s=e.half(o)*.93,c=a>5?.25+r.next()*.5:1;t(gu([new uu(e.x(o),i(o)-.16,-s),new uu(e.x(o),i(o)-.16,s*(c*2-1))],new uu(1,0,0),.2,.2),n.frame)}for(let a=0;a<12;a++){if(a===8)continue;let o=(a+.5)/12*2-1,s=.42+r.next()*.2-(o>.2?.08:0),c=r.next()*.2,l=[];for(let t=0;t<=8;t++){let n=.02+(s-.02)*(t/8);l.push(new uu(e.x(n),i(n)-c*Math.max(0,t-6),o*e.half(n)*.95))}t(gu(l,new uu(0,0,1),t=>e.beam*.93/12*(t>.95?.4:.92),.07),r.next()<.35?n.pale:n.dry)}}rig(e,t,n){let{lib:r}=this.ctx,i=r.cached(`wreck-rope`,()=>r.mat(`#8a7a5c`,{kind:K.cloth,roughness:1})),a=r.cached(`wreck-sail`,()=>r.mat(`#cfc5ac`,{kind:K.cloth,roughness:1,side:2})),o=(e,n,r,i,a,o=0)=>{let s=e.distanceTo(n),c=new L(i,r,s,o?11:r<.05?5:9,1),l=c.attributes.position;if(o){for(let e=0;e<l.count;e++)if(l.getY(e)>0){let t=Math.atan2(l.getZ(e),l.getX(e)),n=Math.hypot(l.getX(e),l.getZ(e))<.01;l.setXYZ(e,l.getX(e)*.8,l.getY(e)+(n?-.35:Math.sin(t*5)*o),l.getZ(e)*.8)}}c.computeVertexNormals(),c.translate(0,s/2,0),c.applyQuaternion(new ut().setFromUnitVectors(new uu(0,1,0),new uu().subVectors(n,e).normalize())),t(c.translate(e.x,e.y,e.z),a)},s=.4,c=new uu(e.x(s),.2,0),l=new uu(e.x(s)-.75,e.sheer(s)+4.3,.1),u=e=>new uu().lerpVectors(c,l,e);o(c,l,.3,.25,n.mast,.42);for(let e of[.5,.86]){let n=u(e);t(new L(.31-.03*e,.31-.03*e,.14,11).translate(n.x,n.y,n.z),this.iron)}let d=[new uu(-.75,.75,-3.35),new uu(1,-.8,3)].map(e=>e.add(u(.9)).add(new uu(.32,0,0)));o(d[0],d[1],.13,.1,n.dry),this.canvas(d,e=>t(e,a),(e,t)=>o(e,t,.03,.03,i));for(let t of[-1,1])for(let n of[.18,.25,.32])o(e.at(n,1.02,t,.05),u(.93),.028,.028,i);o(d[1],new uu(d[1].x+.25,d[1].y-2.3,d[1].z+.15),.028,.02,i),o(new uu(e.x(.45),e.sheer(.45)+.55,-.75),new uu(e.x(1.03),e.sheer(1)+.32,.35),.24,.14,n.dry)}canvas(e,t,n){let r=this.rnd,i=new uu().lerpVectors(e[0],e[1],.06),a=new uu().lerpVectors(e[0],e[1],.95).sub(i),o=new uu().crossVectors(new uu(0,1,0),a).normalize(),s=[0,6,11,17,22,26];[2.7,3.3,2.5,1.9,1].forEach((e,n)=>{let c=s[n],l=s[n+1]-c,u=[],d=[],f=(r.next()-.35)*.5;for(let t=0;t<=11;t++){let n=t/11;for(let s=0;s<=l;s++){let p=(c+s)/26,m=.09*Math.abs(Math.sin(p*Math.PI*9)),h=e+.35*Math.sin(s/l*Math.PI)-(t===11?r.next()*.45:0),g=.55*Math.sin(Math.PI*p)*Math.sin(Math.PI*.62*n)+f*n*n+.09*Math.sin(p*34+n*5)*n,_=new uu().copy(i).addScaledVector(a,p+(s===0?.019:s===l?-.019:0)*n).addScaledVector(o,g);if(u.push(_.x,_.y-.1-m*(1-n)-h*n,_.z),s<l&&t<11){let e=t*(l+1)+s;d.push(e,e+l+1,e+1,e+1,e+l+1,e+l+2)}}}let p=new P;p.setAttribute(`position`,new N(u,3)),p.setIndex(d),p.computeVertexNormals(),t(p)});for(let e=0;e<=9;e++){let t=new uu().copy(i).addScaledVector(a,e/9);n(new uu(t.x,t.y+.12,t.z).addScaledVector(o,.1),new uu(t.x,t.y-.14,t.z).addScaledVector(o,-.06))}}stores(e,t,n){let r=this.rnd,i=(e,r,i,a,o)=>{let s=t=>t.rotateZ(a).rotateY(o).translate(e,fu(i)+r,i);t(s(new B([[0,-.5],[.3,-.5],[.385,-.2],[.4,0],[.385,.2],[.3,.5],[0,.5]].map(([e,t])=>new k(e,t)),14)),a>.8?n.dry:n.mast);for(let e of[-.3,.3])t(s(new L(.378,.378,.07,14,1,!0).translate(0,e,0)),this.iron)};i(e.x(.9),.3,-2.35,1.35,.5),i(e.x(.965),.42,-1.55,.25,1.7);for(let i=0;i<5;i++){let a=e.x(.78+r.next()*.2),o=i%2?2.1+r.next()*.7:-3.4-r.next()*.7,s=1.3+r.next()*1.4,c=r.next()*3,l=new uu(Math.cos(c)*s,0,Math.sin(c)*s*.4),u=(e,t)=>new uu(a+l.x*e,fu(o+l.z*e)+t,o+l.z*e);t(gu([u(-.5,.01),u(.5,.05+r.next()*.1)],new uu(.3,Math.tan(du),1).normalize(),.26,.06),i%2?n.pale:n.wet)}}get footprint(){return 9}};function yu(e,t,n){let r=[],i=[];for(let i=0;i<=14;i++){let a=i/14,o=(a-.5)*e,s=t*.5*Math.sin(Math.PI*a)**.55,c=(Math.abs(a-.5)*2)**2*.35;for(let e=0;e<=8;e++){let t=e/8*Math.PI;r.push(o,-Math.sin(t)*n*Math.sin(Math.PI*a)**.4+c,Math.cos(t)*s)}}for(let e=0;e<14;e++)for(let t=0;t<8;t++){let n=e*9+t,r=n+8+1;i.push(n,r,n+1,n+1,r,r+1)}let a=new P;a.setAttribute(`position`,new N(r,3)),a.setIndex(i),a.computeVertexNormals();let o=[];for(let t=0;t<=14;t++)for(let n=0;n<=8;n++)o.push(t/14*e*.5,n/8*1.5);return a.setAttribute(`uv`,new N(o,2)),a}var bu=class extends Z{hull=new j;build(){let{lib:e}=this.ctx,t=e.T,n=this.rnd,r=this.collider,i=r.size.x>=r.size.z,a=Math.max(r.size.x,r.size.z),o=Math.min(r.size.x,r.size.z),s=[`#5a7a9a`,`#8a4a3a`,`#6a8a5a`,`#c8b48a`][Math.floor(n.next()*4)],c=e.cached(`boat-${s}`,()=>e.mat(s,{tex:t.get(`wood`),roughness:.8,side:2})),l=e.cached(`doorWood`,()=>e.mat(`#ffffff`,{tex:t.get(`wood`),roughness:.85,repeat:1})),u=e.cached(`boat-net`,()=>e.mat(`#8a7a5a`,{tex:t.get(`clothLight`),roughness:1})),d=new F(yu(a,o,.75),c);this.hull.add(d);for(let e of[-1,1]){let t=new F(new I(a*.9,.08,.1),l);t.position.set(0,.05,e*o*.45),this.hull.add(t)}for(let e=0;e<2;e++){let t=new F(new I(.35,.06,o*.85),l);t.position.set((e-.5)*a*.35,-.15,0),this.hull.add(t)}let f=new F(new I(a*.6,.05,.08),l);f.position.set(.2,-.05,.1),f.rotation.y=.15;let p=new F(new H(.4,8,6,0,Math.PI*2,0,Math.PI/2),u);p.scale.set(1.3,.5,1),p.position.set(-a*.28,-.3,0),this.hull.add(f,p),this.hull.rotation.y=i?0:Math.PI/2,this.hull.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0,t.userData.dynamic=!0)}),this.root.add(this.hull)}update(e){let t=this.ctx.seed*.37;this.hull.position.y=Math.sin(e*1.3+t)*.06,this.hull.rotation.z=Math.sin(e*1.1+t)*.04,this.hull.rotation.x=Math.sin(e*.9+t*2)*.03}get footprint(){return 2}};function xu(e){return new Oa({uniforms:{uColor:{value:new M(e.color)},uOpacity:{value:e.opacity},uShape:{value:new kt(e.soft??1.6,e.source??.06,e.fall??1.2,e.near??2.5)}},vertexShader:`
      varying vec3 vN;
      varying vec3 vP;
      varying float vAlong;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalMatrix * normal;
        vP = mv.xyz;
        vAlong = uv.y;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform vec4 uShape;
      varying vec3 vN;
      varying vec3 vP;
      varying float vAlong;
      void main() {
        float face = abs(dot(normalize(vN), normalize(vP)));
        float k = pow(face, uShape.x) * smoothstep(1.0, 1.0 - uShape.y, vAlong) * pow(clamp(vAlong, 0.0, 1.0), uShape.z);
        k *= smoothstep(0.3, uShape.w, -vP.z);
        gl_FragColor = vec4(uColor * (uOpacity * k), 1.0);
      }`,transparent:!0,depthWrite:!1,side:2,blending:2})}var Su=class extends Z{beam=null;light;build(){let{lib:e}=this.ctx,t=e.T,n=this.root,r=this.collider.variant===1;r&&n.scale.setScalar(this.collider.size.y/20);let i=r?e.cached(`lh-negro-a`,()=>e.mat(`#3a3640`,{tex:t.get(`stoneDark`),roughness:.92})):e.cached(`lh-white6`,()=>e.mat(`#fbf8f2`,{tex:t.get(`plaster`),roughness:.85})),a=r?e.cached(`lh-negro-b`,()=>e.mat(`#22202a`,{tex:t.get(`stoneDark`),roughness:.92})):e.cached(`lh-red6`,()=>e.mat(`#b84a3e`,{tex:t.get(`plaster`),roughness:.85})),o=r?e.cached(`lh-negro-b`,()=>e.mat(`#22202a`,{tex:t.get(`stoneDark`),roughness:.92})):e.cached(`mill-stone6`,()=>e.mat(`#efe6d6`,{tex:t.get(`stone`),roughness:.9,rim:15260868})),s=e.cached(`iron`,()=>e.mat(`#b8b8c0`,{tex:t.get(`metalDark`),roughness:.5,metalness:.7})),c=r?e.cached(`lh-negro-b`,()=>e.mat(`#22202a`,{tex:t.get(`stoneDark`),roughness:.92})):e.cached(`lh-copper`,()=>e.mat(`#5a8a78`,{roughness:.55,metalness:.6})),l=r?e.cached(`lh-negro-vidrio`,()=>e.mat(789012,{emissive:3807850,emissiveIntensity:.7,roughness:.2})):e.cached(`lh-glass`,()=>e.mat(16773312,{emissive:16765562,emissiveIntensity:2.2,roughness:.15})),u=new F(X(new L(3.4,3.8,1.6,24),2.5),o);u.position.y=.8,n.add(u);for(let e=0;e<6;e++){let t=1.6+e/6*15,r=1.6+(e+1)/6*15,o=2.7-e/6*1,s=new F(X(new L(2.7-(e+1)/6*1,o,r-t,28,1,!0),1.6),e%2==0?i:a);s.position.y=(t+r)/2,n.add(s)}let d=new F(new L(2.4,2.2,.3,20),o);d.position.y=16.75,n.add(d);for(let e=0;e<16;e++){let t=e/16*Math.PI*2,r=new F(new I(.06,.9,.06),s);r.position.set(Math.cos(t)*2.25,17.35,Math.sin(t)*2.25),n.add(r)}let f=new F(new U(2.25,.04,4,32),s);f.rotation.x=Math.PI/2,f.position.y=17.8,n.add(f);let p=new F(new L(1.2,1.2,1.8,12),l);p.position.y=17.8;let m=new F(new H(1.35,14,8,0,Math.PI*2,0,Math.PI/2),c);m.position.y=18.700000000000003;let h=new F(new R(.12,.8,6),c);h.position.y=20.3,n.add(p,m,h);for(let e of n.children)e.castShadow=!0,e.receiveShadow=!0;if(r)return;let g=this.beam=new j,_=xu({color:16771248,opacity:.34,soft:1.8,source:.03,fall:1.7,near:8});for(let e of[1,-1]){let t=new F(new R(4,34,16,1,!0),_);t.rotation.z=e*Math.PI/2,t.position.x=e*17,t.userData.dynamic=!0,g.add(t)}g.position.y=17.8,n.add(g),this.light=new ic(16767120,8,30),this.light.lamp=!0,this.light.position.y=17.8,n.add(this.light)}update(e){this.beam&&(this.beam.rotation.y=e*.6)}get footprint(){return 4.5}},Cu=class extends Z{fire=[];beacon=null;lit=!1;litAt=0;build(){let{lib:e}=this.ctx,t=e.T,n=this.root,r=e.cached(`tower-stone6`,()=>e.mat(`#ece6dc`,{tex:t.get(`stone`),roughness:.9,rim:15260868,normalScale:1.1})),i=e.cached(`wallTrim`,()=>e.mat(`#f2ece2`,{tex:t.get(`stoneTrim`),roughness:.88,normalScale:.8})),a=e.cached(`mill-wood`,()=>e.mat(`#ffffff`,{tex:t.get(`woodDark`),roughness:.85,repeat:1})),o=e.cached(`iron`,()=>e.mat(`#b8b8c0`,{tex:t.get(`metalDark`),roughness:.5,metalness:.7})),s=Y(3.4,14,3.4,{radius:.18,jitter:.04,step:1,seed:this.ctx.seed,tile:2.5}),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=1-.25*((c.getY(e)+7)/14);c.setXYZ(e,c.getX(e)*t,c.getY(e),c.getZ(e)*t)}s.computeVertexNormals();let l=new F(s,r);l.position.y=7,n.add(l);let u=new F(Y(4.2,.8,4.2,{radius:.1,jitter:.02,seed:this.ctx.seed+1,tile:1.5}),i);u.position.y=.4,n.add(u);let d=new F(Y(2.9,.4,2.9,{radius:.08,seed:this.ctx.seed+2,tile:1.5}),i);d.position.y=13.8,n.add(d);for(let[t,r]of[[5,0],[8.5,Math.PI/2],[11,Math.PI]]){let i=new F(new I(.22,.9,.1),e.cached(`sign-carve`,()=>e.mat(`#3a2a1a`,{roughness:1}))),a=2.4-t/14*.6+.02;i.position.set(Math.sin(r)*a*.72,t,Math.cos(r)*a*.72),i.rotation.y=r,n.add(i)}for(let e of[-.35,.35]){let t=new F(new I(.08,14,.08),a);t.position.set(e,7,1.85),t.rotation.x=-.04,n.add(t)}for(let e=1;e<28;e++){let t=new F(new I(.7,.05,.05),a);t.position.set(0,e*.5,1.85-e*.02),n.add(t)}let f=new F(Y(4,.3,4,{radius:.06,bevel:1,step:2,tile:.8}),a);f.position.y=14.15,n.add(f);for(let e=0;e<12;e++){let t=Math.floor(e/3),r=e%3-1,i=new F(new I(.1,1,.1),a),o=1.9;i.position.set(t%2==0?r*1.3:t===1?o:-1.9,14.8,t%2==0?t===0?o:-1.9:r*1.3),n.add(i)}for(let e=0;e<4;e++){let t=new F(new I(e%2==0?3.9:.08,.08,e%2==0?.08:3.9),a);t.position.set(e===1?1.9:e===3?-1.9:0,15.25,e===0?1.9:e===2?-1.9:0),n.add(t)}let p=new F(new L(.6,.35,.6,10),o);p.position.y=14.6,n.add(p);for(let e of n.children)e.castShadow=!0,e.receiveShadow=!0;for(let t=0;t<3;t++){let r=new Er(ec(e.T.sprite(`flame`),16756816));r.position.set((t-1)*.18,15.3,0),r.visible=!1,n.add(r),this.fire.push(r)}}light(e){if(!this.lit){this.lit=!0,this.litAt=e;for(let e of this.fire)e.visible=!0;this.beacon=new ic(16756816,0,40),this.beacon.position.y=15.4,this.root.add(this.beacon)}}get isLit(){return this.lit}update(e){if(!this.lit)return;let t=Math.min(1,(e-this.litAt)/1.5);this.fire.forEach((n,r)=>{let i=(.85+Math.sin(e*8+r*2)*.15)*t;n.scale.set(1.3*i,2*i,1)}),this.beacon&&(this.beacon.intensity=(7+Math.sin(e*10)*1.2)*t)}get footprint(){return 3.2}};function wu(e){let t=e.T;return{wood:e.cached(`houseBoards`,()=>e.mat(`#ffffff`,{tex:t.get(`wood`),roughness:.85})),dark:e.cached(`houseBeam`,()=>e.mat(`#ffffff`,{tex:t.get(`woodDark`),roughness:.9})),iron:e.cached(`iron`,()=>e.mat(`#b8b8c0`,{tex:t.get(`metalDark`),roughness:.5,metalness:.7})),stone:e.cached(`houseStone`,()=>e.mat(`#ffffff`,{tex:t.get(`stoneTrim`),roughness:.95})),linen:e.cached(`furn-linen`,()=>e.mat(`#efe6d4`,{tex:t.get(`clothLight`),roughness:.95})),blanket:e.cached(`furn-blanket`,()=>e.mat(`#9a3a2e`,{tex:t.get(`cape`),roughness:.95})),clay:e.cached(`furn-clay`,()=>e.mat(`#b8673f`,{roughness:.8})),brass:e.cached(`gold`,()=>e.mat(13212220,{roughness:.35,metalness:.9})),ember:e.cached(`furn-ember`,()=>e.mat(3807754,{emissive:16738842,emissiveIntensity:2.2,roughness:.9}))}}function Tu(e,t=14){return new B(e.map(([e,t])=>new k(e,t)),t)}var Eu=class extends Q{build(){let e=wu(this.ctx.lib),{w:t,d:n}=this,r=.78;this.add(this.blk(t,.08,n,{radius:.025,bevel:1,step:2,tile:1.2}),e.wood,0,.74,0);for(let r of[-1,1])for(let i of[-1,1])this.add(Tu([[.05,0],[.045,.1],[.035,.3],[.05,.45],[.035,.6],[.045,.7000000000000001],[.05,.7000000000000001]],8),e.dark,r*(t/2-.12),0,i*(n/2-.12));this.add(this.timber(t-.3,.06,.05),e.dark,0,.18,0);let i=this.rnd;this.add(Tu([[0,0],[.07,0],[.08,.08],[.06,.18],[.045,.2]],12),e.clay,(i.next()-.5)*t*.5,r,(i.next()-.5)*n*.4,!1);for(let a=0;a<2;a++)this.add(Tu([[0,0],[.04,0],[.09,.05],[.1,.06]],12),e.wood,(i.next()-.5)*t*.6,r,(i.next()-.5)*n*.5,!1);let a=new H(.11,10,6);a.scale(1,.55,.7),this.add(a,this.ctx.lib.cached(`furn-bread`,()=>this.ctx.lib.mat(`#c98a4a`,{roughness:.7})),t*.2,.8200000000000001,-n*.15,!1)}},Du=class extends Q{build(){let e=wu(this.ctx.lib),t=Math.min(this.w,this.d);this.add(this.blk(t,.06,t,{radius:.02,bevel:1,step:2,tile:1.2}),e.wood,0,.46,0);for(let n of[-1,1])for(let r of[-1,1])this.add(this.timber(.05,r<0?1:.46,.05),e.dark,n*(t/2-.05),r<0?.5:.23,r*(t/2-.05));for(let n of[.7,.85,.98])this.add(this.timber(t-.08,.06,.03),e.dark,0,n,-(t/2-.05))}},Ou=class extends Q{build(){let e=wu(this.ctx.lib),{w:t,d:n}=this;this.add(this.blk(t,.08,n,{radius:.025,bevel:1,step:2,tile:1.2}),e.wood,0,.46,0);for(let r of[-1,1])this.add(this.blk(.1,.42,n*.85,{radius:.02,bevel:1,step:2,tile:1.2}),e.dark,r*(t/2-.2),.21,0);this.add(this.timber(t-.4,.05,.05),e.dark,0,.15,0)}},ku=class extends Q{build(){let e=wu(this.ctx.lib),{w:t,d:n}=this;this.add(this.blk(t,.25,n,{radius:.04,bevel:1,step:2,tile:1.2}),e.wood,0,.3,0);for(let r of[-1,1])for(let i of[-1,1])this.add(this.timber(.1,.3,.1),e.dark,r*(t/2-.05),.15,i*(n/2-.05));this.add(this.blk(t-.12,.18,n-.12,{radius:.08,bevel:2,step:2,tile:1.5}),e.linen,0,.5,0);let r=this.add(this.blk(t-.06,.08,n*.62,{radius:.04,bevel:2,step:1,jitter:.015,jitterScale:.3,tile:1}),e.blanket,0,.6,n*.17);r.rotation.x=.02;let i=new H(.3,12,8);i.scale(Math.min(1.2,t*.6),.28,.6),this.add(i,e.linen,0,.64,-n/2+.32),this.add(this.blk(t+.06,.95,.1,{radius:.04,bevel:1,step:2,tile:1.2}),e.dark,0,.48,-n/2-.02)}};let Au=[`#5e2a20`,`#2c3f56`,`#40492a`,`#5a4024`,`#32303c`,`#6d5836`,`#4a2630`];function ju(e,t,n,r,i){let a=wu(n),{w:o,d:s,h:c}=r,l=e=>n.cached(`archive-book-${e}`,()=>n.mat(Au[e%Au.length],{roughness:.75,gloss:.25})),u=n.cached(`archive-paper`,()=>n.mat(`#b9a67f`,{roughness:.95})),d=(e,t,n)=>new I(e,t,n),f=Math.max(2,Math.round(o/1.3)),p=o/f,m=Math.max(3,Math.round((c-.45)/.44)),h=(c-.45)/m;for(let e=0;e<=f;e++)t(d(.09,c-.12,s),a.dark,-o/2+e*p,(c-.12)/2,0);t(d(o-.04,c-.2,.05),a.dark,0,c/2,0),t(d(o+.14,.2,s+.12),a.dark,0,.1,0),t(d(o+.1,.1,s+.08),a.dark,0,c-.17,0),t(d(o+.24,.12,s+.22),a.dark,0,c-.06,0);let g=s/2-.06;for(let e of[-1,1]){for(let n=0;n<m;n++){let r=.22+n*h;t(d(o-.06,.045,g),a.wood,0,r,e*(g/2+.03),!1);for(let a=0;a<f;a++){let s=-o/2+a*p+.08,c=-o/2+(a+1)*p-.08,f=i()<.14;for(;!f&&s<c-.07;){let a=i();if(a<.12)s+=.1+i()*.3;else if(a<.24&&c-s>.34){let n=r+.023;for(let r=0,a=2+Math.floor(i()*3);r<a;r++){let a=.045+i()*.035;t(d(.3-r*.02,a,.22),l(Math.floor(i()*7)),s+.17,n+a/2,g*.62*e,!1).rotation.y=(i()-.5)*.3,n+=a}s+=.37}else if(a<.36&&n>=m-3)for(let n=0,a=2+Math.floor(i()*3);n<a&&s<c-.08;n++){let n=.03+i()*.018,a=t(new L(n,n,.34,7),u,s+n,r+.023+n,g*.6*e,!1);a.rotation.x=Math.PI/2,s+=n*2+.006}else{let n=Math.floor(i()*7),a=Math.min(h-.09,.22+i()*.14);for(let o=0,u=3+Math.floor(i()*6);o<u&&s<c-.07;o++){let c=.035+i()*.04,f=a*(.92+i()*.08),p=o===u-1?.22:(i()-.5)*.03;t(d(c,f,.23),l(i()<.8?n:n+1),s+c/2+(p>.1?.05:0),r+.023+f/2,e*(g*.6+(i()-.5)*.03),!1).rotation.z=p,s+=c+.003}}}}}for(let n=0;n<4;n++){let n=.05+i()*.03,r=t(d(.24,n,.32),l(Math.floor(i()*7)),(i()-.5)*o*.9,n/2+.005,e*(s/2+.25+i()*.5),!0);r.rotation.y=i()*3}}}var Mu=class extends Q{build(){let e=wu(this.ctx.lib),{w:t,d:n,h:r}=this,i=this.rnd;if(n>.9)return ju(this,(e,t,n,r,i,a)=>this.add(e,t,n,r,i,a),this.ctx.lib,{w:t,d:n,h:r},()=>i.next());for(let i of[-1,1])this.add(this.blk(.08,r,n,{radius:.02,bevel:1,step:2,tile:1.2}),e.dark,i*(t/2-.04),r/2,0);this.add(this.blk(t,r,.04,{radius:.01,bevel:1,step:3,tile:1.2}),e.wood,0,r/2,-n/2+.02);let a=Math.max(2,Math.round(r/.5)),o=e=>this.ctx.lib.cached(`furn-book-${e}`,()=>this.ctx.lib.mat(e,{roughness:.8})),s=[`#7a2e24`,`#2e4a6a`,`#4a5a2e`,`#6a4a2a`,`#3a3a4a`];for(let c=0;c<a;c++){let l=.12+c*(r-.2)/(a-1||1);if(this.add(this.blk(t-.12,.04,n-.04,{radius:.01,bevel:1,step:3,tile:1.2}),e.wood,0,l,0,!1),c===a-1)continue;let u=-t/2+.15;for(;u<t/2-.2;)if(i.next()<.5){let e=.04+i.next()*.03,t=.2+i.next()*.12;this.add(new I(e,t,n*.6),o(s[Math.floor(i.next()*s.length)]),u,l+.02+t/2,0,!1).rotation.z=(i.next()-.5)*.15,u+=e+.01}else this.add(Tu([[0,0],[.06,0],[.07,.05],[.06,.14],[.04,.17],[.045,.2]],10),i.next()<.5?e.clay:e.linen,u+.06,l+.02,0,!1),u+=.16}}},Nu=class extends Q{build(){let e=wu(this.ctx.lib),{w:t,d:n}=this,r=this.rnd;this.add(this.blk(t,.95,n,{radius:.04,bevel:1,step:2,tile:1.4}),e.wood,0,.475,0),this.add(this.blk(t+.1,.07,n+.1,{radius:.025,bevel:1,step:2,tile:1.2}),e.dark,0,.985,0);for(let r=-t/2+.3;r<t/2;r+=.6)this.add(this.timber(.06,.9,.04),e.dark,r,.45,n/2+.01,!1);this.add(Tu([[.08,0],[.02,.02],[.015,.28]],8),e.brass,-t*.3,1.02,0,!1),this.add(new I(.34,.015,.015),e.brass,-t*.3,1.3,0,!1);for(let n of[-1,1])this.add(Tu([[0,0],[.07,.01],[.075,.03]],10),e.brass,-t*.3+n*.16,1.18,0,!1);let i=this.ctx.lib.cached(`furn-bread`,()=>this.ctx.lib.mat(`#c98a4a`,{roughness:.7}));for(let e=0;e<5;e++){let a=new H(.1,10,6);a.scale(1,.6,.75),this.add(a,i,t*.1+e*.16-.1,1.06,(r.next()-.5)*n*.4,!1)}}},Pu=class extends Q{flames=[];light=null;build(){let e=wu(this.ctx.lib),{w:t,d:n,h:r}=this,i=.35;for(let r of[-1,1])this.add(this.blk(i,1.2,n,{radius:.05,jitter:.015,step:1,tile:1.5}),e.stone,r*(t/2-i/2),.6,0);this.add(this.blk(t,.25,n+.1,{radius:.05,step:1,tile:1.5}),e.stone,0,1.32,.02),this.add(this.timber(t+.2,.16,.18),e.dark,0,1.52,n/2-.05);let a=this.blk(t*.85,r-1.45,n*.8,{radius:.05,jitter:.015,step:1,tile:1.5}),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=.65+.35*((r-1.45)/2-o.getY(e))/(r-1.45);o.setX(e,o.getX(e)*t)}a.computeVertexNormals(),this.add(a,e.stone,0,1.45+(r-1.45)/2,-.05),this.add(this.blk(t-i*2,.1,n-.1,{radius:.03,step:1,tile:1.5}),e.stone,0,.05,0);for(let n=0;n<3;n++)this.add(new L(.07,.08,t*.5,8),e.dark,(n-1)*.1,.16+(n===1?.1:0),.02,!1).rotation.set(0,(n-1)*.5,Math.PI/2);let s=au(3,.72,.46,.09,.055);s.position.set(0,.1,.02),this.root.add(s);for(let e=0;e<4;e++){let t=new Er(ec(this.ctx.lib.T.sprite(`flame`),16756816));t.position.set((e-1.5)*.12,.42,.05),t.scale.set(.35,.55,1),this.root.add(t),this.flames.push(t)}this.light=new ic(16751168,6,9),this.light.position.set(0,.7,n/2+.4),this.root.add(this.light)}update(e){this.flames.forEach((t,n)=>{let r=.85+Math.sin(e*9+n*1.7)*.15;t.scale.set(.32*r,.55*(.8+Math.sin(e*13+n)*.2),1)}),this.light&&(this.light.intensity=6+Math.sin(e*11)*.8+Math.sin(e*23)*.5)}},Fu=class extends Q{light=null;build(){let e=wu(this.ctx.lib),{w:t,d:n}=this;this.add(this.blk(t,.8,n,{radius:.06,jitter:.02,step:1,tile:1.5}),e.stone,0,.4,0);let r=new H(Math.min(t,n)*.48,18,10,0,Math.PI*2,0,Math.PI/2);this.add(r,this.ctx.lib.cached(`furn-ovenclay`,()=>this.ctx.lib.mat(`#c79a74`,{tex:this.ctx.lib.T.get(`plaster`),roughness:.95})),0,.8,0);let i=new z;i.absarc(0,0,.26,0,Math.PI,!1),i.lineTo(-.26,0);let a=this.add(new va(i,10),e.ember,0,.82,n/2-.02,!1);a.position.z=Math.min(t,n)*.47,this.add(new L(.12,.14,.9,10),e.stone,t*.25,1.8,-n*.2);let o=this.add(this.timber(.06,1.6,.04),e.wood,t/2+.05,.8,n*.3,!1);o.rotation.z=.25,this.light=new ic(16747056,4,6),this.light.position.set(0,.9,n/2+.6),this.root.add(this.light)}update(e){this.light&&(this.light.intensity=4+Math.sin(e*7)*.5)}},Iu=class extends Q{build(){let e=wu(this.ctx.lib);this.add(new L(.32,.36,.55,12),e.dark,0,.275,0),this.add(this.blk(.5,.18,.24,{radius:.03,bevel:2,step:1,tile:1}),e.iron,0,.64,0),this.add(this.blk(.3,.12,.18,{radius:.02,bevel:1,step:1,tile:1}),e.iron,0,.5,0);let t=new R(.09,.32,10);t.rotateZ(-Math.PI/2),this.add(t,e.iron,.4,.66,0);let n=this.add(this.timber(.04,.4,.04),e.wood,-.1,.78,.05,!1);n.rotation.z=Math.PI/2,this.add(this.blk(.12,.06,.06,{radius:.01,bevel:1,step:1,tile:1}),e.iron,-.3,.78,.05,!1)}},Lu=class extends Q{build(){let e=wu(this.ctx.lib),{w:t,d:n}=this,r=this.rnd,i=new B([[0,0],[.27,0],[.31,.12],[.34,.4],[.31,.68],[.27,.8],[0,.8]].map(([e,t])=>new k(e,t)),16),a=Math.max(1,Math.round(t*n/.5));for(let o=0;o<Math.min(4,a);o++){let s=(o%2==0?-1:1)*Math.max(0,t/2-.36),c=(o<2?-1:1)*Math.max(0,n/2-.36);this.add(i,e.wood,a===1?0:s,0,a<=2?0:c).rotation.y=r.next()*Math.PI;for(let t of[.12,.68]){let n=this.add(new U(.315,.022,6,18),e.iron,a===1?0:s,t,a<=2?0:c,!1);n.rotation.x=Math.PI/2}}}},Ru=class extends Q{build(){let e=wu(this.ctx.lib),t=this.rnd,{w:n,d:r,h:i}=this,a=Math.min(n,r,.8),o=[[-n/2+a/2,0,-r/2+a/2],[n/2-a/2,0,r/2-a/2]];i>a*1.5&&o.push([-n/2+a/2,a,-r/2+a/2]);for(let[n,r,i]of o){let o=.85+t.next()*.15,s=this.add(this.blk(a*o,a*o,a*o,{radius:.02,bevel:1,step:3,tile:1.2}),e.wood,n,r+a*o/2,i);s.rotation.y=(t.next()-.5)*.3;for(let t of[.1,.9])this.add(this.timber(a*o+.02,.06,a*o+.02),e.dark,n,r+a*o*t,i,!1).rotation.y=s.rotation.y}}},zu=class extends Q{build(){let e=wu(this.ctx.lib),{w:t,d:n}=this,r=new z;r.moveTo(-n/2,0),r.lineTo(-n/2+.12,0),r.lineTo(-n/2+.12,.06),r.lineTo(n/2-.12,.06),r.lineTo(n/2-.12,0),r.lineTo(n/2,0),r.lineTo(n/2,.5),r.quadraticCurveTo(n/2-.05,.6,n/2-.2,.62),r.lineTo(-n/2+.18,.66),r.lineTo(-n/2+.12,1.02),r.quadraticCurveTo(-n/2+.06,1.12,-n/2-.04,1.06),r.lineTo(-n/2,0);let i=new fa(r,{depth:.07,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1,curveSegments:6});i.rotateY(-Math.PI/2);for(let n of[-1,1])this.add(i.clone(),e.dark,n*(t/2-.02)+.035,0,0);for(let r of[-1,1])this.add(this.timber(t-.12,.05,n*.27),e.wood,0,.46,n*.06+r*n*.14);let a=new j;a.position.set(0,0,-n/2+.12),a.rotation.x=-.1,this.root.add(a);for(let n of[.62,.98])this.add(this.timber(t-.12,.08,.05),e.wood,0,n,0,!0,a);let o=Math.max(2,Math.round(t/.32));for(let n=0;n<o;n++)this.add(this.timber(.05,.3,.03),e.dark,-t/2+.2+(t-.4)*n/Math.max(1,o-1),.8,0,!1,a);this.add(this.timber(t-.16,.06,.12),e.dark,0,.16,n/2-.08,!1)}},Bu=class extends Q{light=null;build(){let e=wu(this.ctx.lib),{w:t,d:n}=this;this.add(this.blk(t,1,n,{radius:.06,jitter:.01,step:1,tile:1.5}),e.stone,0,.5,0),this.add(this.blk(t*.7,.02,n+.06,{radius:.005,bevel:1,step:3,tile:1}),this.ctx.lib.cached(`furn-altarcloth`,()=>this.ctx.lib.mat(`#e8d8b0`,{tex:this.ctx.lib.T.get(`cape`),roughness:.9})),0,1.01,0,!1);let r=this.ctx.lib.cached(`lanternGlass`,()=>this.ctx.lib.mat(16761448,{emissive:16751146,emissiveIntensity:1.4,roughness:.2}));for(let n of[-1,1])this.add(Tu([[.05,0],[.03,.02],[.025,.3]],8),e.linen,n*t*.35,1,0,!1),this.add(new H(.018,6,4).scale(1,1.8,1),r,n*t*.35,1.34,0,!1);let i=Tu([[.005,.3],[.06,.28],[.1,.12],[.13,.02],[.14,0]],18);this.add(i,e.brass,0,1.02,0,!1),this.light=new ic(16760944,3,6),this.light.position.set(0,1.6,n/2+.3),this.root.add(this.light)}update(e){this.light&&(this.light.intensity=3+Math.sin(e*5.3)*.25)}},Vu=class extends Q{build(){let e=this.ctx.lib,t=[`#8a3328`,`#2f4e74`,`#5a6a2e`,`#7a5a2a`],n=t[Math.abs(this.ctx.seed)%t.length],r=e.cached(`furn-rug-${n}`,()=>e.mat(n,{tex:e.T.get(`cape`),roughness:.98})),i=this.add(this.blk(this.w,.03,this.d,{radius:.01,bevel:1,step:3,tile:Math.max(this.w,this.d)}),r,0,.034,0,!1);i.receiveShadow=!0}},Hu=class extends Q{steam=[];build(){let e=wu(this.ctx.lib),t=Math.min(this.w,this.d)/2;this.add(Tu([[.001,0],[t*.6,.02],[t*.95,.25],[t,.45],[t*.9,.6],[t*.85,.62]],18),e.iron,0,.18,0),this.add(new Xr(t*.83,16).rotateX(-Math.PI/2),this.ctx.lib.cached(`furn-stew`,()=>this.ctx.lib.mat(`#7a4a22`,{roughness:.3})),0,.74,0,!1);for(let n=0;n<3;n++){let r=n/3*Math.PI*2;this.add(this.timber(.06,.3,.06),e.iron,Math.cos(r)*t*.7,.1,Math.sin(r)*t*.7,!1)}let n=au(9,t*1.5,t*1.5,.08,.06);n.position.y=.03,this.root.add(n);for(let e=0;e<3;e++){let e=new Er(new fr({map:this.ctx.lib.T.sprite(`glow`),color:15262940,transparent:!0,opacity:.25,depthWrite:!1}));this.root.add(e),this.steam.push(e)}}update(e){this.steam.forEach((t,n)=>{let r=(e*.4+n/3)%1;t.position.set(Math.sin(e+n)*.1,.8+r*1.2,Math.cos(e*.7+n)*.1),t.scale.setScalar(.3+r*.8),t.material.opacity=.25*(1-r)})}};function Uu(e,t,n,r,i,a,o){let s=new j;s.position.set(n,r,i),t.add(s);let c=new F(new I(.05,.05,1.1),e.iron);c.position.set(0,0,.55);let l=new F(new I(.03,.03,.75),e.iron);l.position.set(0,-.26,.3),l.rotation.x=-.65,s.add(c,l);for(let t of[.32,.92]){let n=new F(new L(.008,.008,.22,4),e.iron);n.position.set(0,-.11,t),s.add(n)}let u=new F(e.blk(.07,.62,.8,{radius:.025,bevel:1,step:2,tile:1}),e.boards);u.position.set(0,-.55,.62),u.castShadow=!0,s.add(u);let d=new j;d.position.set(0,-.55,.62),s.add(d);for(let t of[-1,1]){let n=Wu(a,o,e);n.position.x=t*.05,n.rotation.y=Math.PI/2*t,d.add(n)}return s}function Wu(e,t,n){let r=new j;switch(e){case`bread`:{let e=new F(new H(.2,12,8).scale(1,.55,.3),t);r.add(e);for(let e of[-.08,0,.08]){let t=new F(new I(.015,.12,.02),n.beam);t.position.set(e,.03,.06),t.rotation.z=.5,r.add(t)}break}case`scales`:{let e=new F(new I(.4,.025,.03),t);e.position.y=.12;let n=new F(new I(.03,.3,.03),t);r.add(e,n);for(let e of[-1,1]){let n=new F(new L(.08,.05,.03,12).rotateX(Math.PI/2),t);n.position.set(e*.18,-.02,0),r.add(n)}break}case`tankard`:{let e=new F(new L(.11,.12,.26,12).rotateX(Math.PI/2),t),i=new F(new U(.07,.02,6,12,Math.PI),t);i.position.x=.13,i.rotation.z=-Math.PI/2;let a=new F(new H(.12,10,6).scale(1,.4,.6),n.plaster);a.position.y=.14,r.add(e,i,a);break}case`horseshoe`:{let e=new F(new U(.15,.035,8,16,Math.PI*1.4),t);e.rotation.z=-Math.PI*.2-Math.PI/2,r.add(e);break}case`bell`:{let e=new F(new B([[.005,.18],[.07,.16],[.11,.02],[.15,-.1],[.16,-.12]].map(([e,t])=>new k(e,t)),14),t);r.add(e);break}case`fish`:{let e=new F(new H(.18,12,8).scale(1,.45,.2),t),n=new F(new R(.09,.14,3).rotateZ(Math.PI/2),t);n.position.x=-.22,r.add(e,n);break}case`pot`:{let e=new F(new H(.15,12,8).scale(1,.85,.35),t);r.add(e);break}}return r}var Gu=class extends Jl{yard=!1;smoke=[];ovenTop=new A;glow=null;decorate(e){let t=this.ctx.lib,n=this.rnd,{w:r,d:i}=this,a=t.cached(`furn-ovenclay`,()=>t.mat(`#c79a74`,{tex:t.T.get(`plaster`),roughness:.95})),o=t.cached(`furn-ember`,()=>t.mat(3807754,{emissive:16738842,emissiveIntensity:2.2,roughness:.9})),s=r/2+1,c=i*.12;e.add(e.blk(2,.9,2.2,{radius:.08,jitter:.02,step:1,tile:1.5}),e.stone,s,.45,c);let l=new F(new H(1,18,10,0,Math.PI*2,0,Math.PI/2),a);l.position.set(s,.9,c),l.castShadow=!0,this.root.add(l);let u=new F(new Xr(.28,12,0,Math.PI),o);u.position.set(s,.92,c+1),this.root.add(u),e.add(new L(.16,.2,1.5,10),e.stone,s+.35,2.2,c-.3),this.ovenTop.set(s+.35,3,c-.3);for(let e=0;e<4;e++){let e=new Er(new fr({map:t.T.sprite(`glow`),color:13617340,transparent:!0,opacity:.3,depthWrite:!1}));this.root.add(e),this.smoke.push(e)}this.glow=new ic(16747056,3,5),this.glow.position.set(s,1,c+1.6),this.root.add(this.glow);let d=t.cached(`sign-ochre`,()=>t.mat(`#c98a3a`,{roughness:.7}));Uu(e,this.root,-r/2+.3,3.1,e.front-.05,`bread`,d);let f=e.add(e.blk(1.4,.07,.6,{radius:.02,bevel:1,step:2,tile:1.2}),e.boards,-r/2-.2,.85,e.front+1);for(let t of[-.6,.6])e.add(e.timber(.07,.82,.5),e.beam,f.position.x+t,.41,f.position.z);let p=t.cached(`furn-bread`,()=>t.mat(`#c98a4a`,{roughness:.7}));for(let e=0;e<6;e++){let t=new F(new H(.11,10,6).scale(1,.6,.75),p);t.position.set(f.position.x-.5+e%3*.45,.94,f.position.z+(e<3?-.12:.14)),t.rotation.y=n.next()*3,this.root.add(t)}let m=t.cached(`furn-sack`,()=>t.mat(`#d8c8a4`,{tex:t.T.get(`clothLight`),roughness:.95})),h=new B([[.001,0],[.26,.02],[.3,.25],[.26,.5],[.12,.62],[.16,.7],[.001,.72]].map(([e,t])=>new k(e,t)),12);for(let t=0;t<3;t++){let i=new F(h,m);i.position.set(r/2-.4-t*.55,.32,e.front+.5+t%2*.2),i.rotation.set((n.next()-.5)*.2,n.next()*3,(n.next()-.5)*.2),i.castShadow=!0,this.root.add(i)}}update(e){super.update(e);let{x:t,y:n,z:r}=this.ovenTop;this.smoke.forEach((i,a)=>{let o=(e*.3+a/4)%1;i.position.set(t+Math.sin(e+a)*.25*o+o*.4,n+o*2.6,r+Math.cos(e*.8+a)*.25*o),i.scale.setScalar(.5+o*1.8),i.material.opacity=.3*(1-o)}),this.glow&&(this.glow.intensity=3+Math.sin(e*6)*.4)}},Ku=class extends Jl{yard=!1;decorate(e){let t=this.ctx.lib,n=this.rnd,{w:r}=this,i=t.cached(`awning-a`,()=>{let e=t.mat(`#b8432e`,{tex:t.T.get(`cape`),roughness:.9});return e.side=2,e}),a=t.cached(`awning-b`,()=>{let e=t.mat(`#efe2c4`,{tex:t.T.get(`cape`),roughness:.9});return e.side=2,e}),o=r*.86,s=1.7,c=Math.atan2(.55,s);for(let t=0;t<9;t++){let n=new F(new V(o/9,s/Math.cos(c)),t%2?i:a);n.rotation.x=-Math.PI/2+c,n.position.set(-o/2+o/9*(t+.5),2.345,e.front+s/2),n.castShadow=!0,this.root.add(n)}let l=new F(new V(o,.25),i);l.position.set(0,2,e.front+s),this.root.add(l),e.add(e.timber(o+.1,.07,.07),e.beam,0,2.08,e.front+s);for(let t of[-1,1])e.add(e.timber(.08,2.1,.08),e.beam,t*o/2,1.05,e.front+s);let u=t.cached(`sign-brass`,()=>t.mat(`#c99a3c`,{roughness:.35,metalness:.8}));Uu(e,this.root,r/2-.3,3.2,e.front-.05,`scales`,u);let d=t.cached(`furn-apple`,()=>t.mat(`#b8322a`,{roughness:.45}));for(let[t,i]of[[-r*.3,e.front+.9],[r*.28,e.front+1]]){e.add(e.blk(.8,.5,.55,{radius:.02,bevel:1,step:2,tile:1.2}),e.boards,t,.25,i);for(let e=0;e<9;e++){let r=new F(new H(.07,8,6),d);r.position.set(t-.25+e%3*.25+(n.next()-.5)*.05,.55,i-.15+Math.floor(e/3)*.15),this.root.add(r)}}}},qu=class extends Q{smoke=[];chimneyTop=new A;fire=null;flames=[];build(){let e=this.ctx.lib,t=Gl(e),{w:n,d:r,h:i}=this,a=r*.6,o=-r/2+a/2,s=i-1.4;this.add(this.blk(n+.2,.6,a+.2,{radius:.08,jitter:.02,tile:1.5}),t.trim,0,.3,o),this.add(this.blk(n,s,a,{radius:.14,jitter:.035,tile:2.5}),t.stone,0,.5+s/2,o);let c=new j;c.position.z=o,this.root.add(c),c.rotation.y=Math.PI/2,Kl(c,(e,t,n,r)=>this.blk(e,t,n,r),t.slate,a,n,s+.45,.8);let l=o+a/2;this.add(this.blk(1.2,2.1,.1,{radius:.02,bevel:1,step:2,tile:2}),t.planks,-n*.25,1.15,l+.03);for(let e of[-1,1])this.add(this.timber(.16,2.3,.18),t.beam,-n*.25+e*.68,1.15,l+.05);this.add(this.timber(1.5,.18,.2),t.beam,-n*.25,2.3,l+.05);let u=r-a,d=l+u/2;for(let e of[-1,1])this.add(this.timber(.22,3,.22),t.beam,e*(n/2-.2),1.5,l+u-.25);let f=new j;f.position.set(0,3.3,l),f.rotation.x=.28,this.root.add(f);let p=new F(this.blk(n+.4,.14,u+.5,{radius:.04,bevel:2,step:1.2,tile:2.5}),t.tiles);p.position.set(0,0,(u+.5)/2),p.castShadow=!0,f.add(p),this.add(this.timber(n,.2,.2),t.beam,0,3.05,l+u-.25);let m=n*.25;this.add(this.blk(1.6,.9,1.2,{radius:.06,jitter:.02,tile:1.5}),t.trim,m,.45,d-.2);let h=au(5,1.15,.8,.13,.07);h.position.set(m,.92,d-.2),this.root.add(h),this.add(this.blk(1.3,1,1,{radius:.05,jitter:.02,tile:1.5}),t.stone,m,2.4,d-.5),this.add(this.blk(.8,s+1.8,.8,{radius:.06,jitter:.015,tile:1.5}),t.stone,m,(s+1.8)/2+.6,l-.3),this.chimneyTop.set(m,s+2.9,l-.3);for(let t=0;t<3;t++){let n=new Er(ec(e.T.sprite(`flame`),16751168));n.position.set(m+(t-1)*.2,1.15,d-.2),n.scale.set(.3,.4,1),this.root.add(n),this.flames.push(n)}this.fire=new ic(16742954,5,9),this.fire.position.set(m,1.6,d+.4),this.root.add(this.fire);let g=new j;g.position.set(m+1.15,.92,d-.2),g.rotation.y=Math.PI/2,this.root.add(g);let _=e.cached(`smithy-bellows-leather`,()=>e.mat(`#a8784e`,{roughness:.85}));for(let e of[-1,1]){let n=new F(this.blk(.5,.05,.8,{radius:.02,bevel:2,step:1,tile:1}),t.beam);n.position.set(0,e*.11,0),n.rotation.x=e*.12,n.castShadow=!0,g.add(n)}for(let e=0;e<3;e++){let t=new F(new H(.22,10,6).scale(1.05,.28+e*.05,1.5-e*.25),_);t.position.set(0,0,-.08+e*.06),g.add(t)}let v=new F(new R(.06,.45,8).rotateX(-Math.PI/2),t.iron);v.position.set(0,0,-.58),g.add(v);for(let e of[-1,1]){let n=new F(this.timber(.06,.06,.32),t.beam);n.position.set(0,e*.13,.52),g.add(n)}let y=-n*.15;this.add(new L(.32,.36,.55,12),t.beam,y,.275,d+.2),this.add(this.blk(.55,.18,.25,{radius:.03,bevel:2,step:1,tile:1}),t.iron,y,.64,d+.2);let b=new R(.09,.32,10).rotateZ(-Math.PI/2);this.add(b,t.iron,y+.42,.66,d+.2);let x=new L(.45,.4,.6,14);this.add(x,t.boards,-n/2+.8,.3,d+.5);let S=new F(new Xr(.42,14).rotateX(-Math.PI/2),e.cached(`tub-water`,()=>e.mat(`#2a3a44`,{roughness:.1,metalness:.2})));S.position.set(-n/2+.8,.56,d+.5),this.root.add(S);let C=this.add(this.timber(1.4,.08,.1),t.beam,-n*.3,1.6,l+.1);for(let t=0;t<4;t++){let n=new F(new I(.06,.9,.012),e.cached(`rack-steel`,()=>e.mat(`#d0d6dc`,{roughness:.25,metalness:.9})));n.position.set(C.position.x-.5+t*.33,1.15,l+.14),n.rotation.z=(t-1.5)*.04,this.root.add(n)}Uu({iron:t.iron,boards:t.boards,beam:t.beam,plaster:t.white,blk:(e,t,n,r)=>this.blk(e,t,n,r)},this.root,-n/2+.2,2.6,l+u-.2,`horseshoe`,t.iron);for(let t=0;t<4;t++){let t=new Er(new fr({map:e.T.sprite(`glow`),color:10130572,transparent:!0,opacity:.35,depthWrite:!1}));this.root.add(t),this.smoke.push(t)}}update(e){let{x:t,y:n,z:r}=this.chimneyTop;this.smoke.forEach((i,a)=>{let o=(e*.33+a/4)%1;i.position.set(t+Math.sin(e+a)*.3*o+o*.5,n+o*3,r+Math.cos(e*.8+a)*.3*o),i.scale.setScalar(.6+o*2),i.material.opacity=.35*(1-o)}),this.flames.forEach((t,n)=>t.scale.set(.3,.35+Math.sin(e*12+n*2)*.1,1)),this.fire&&(this.fire.intensity=5+Math.sin(e*9)*.8+Math.sin(e*21)*.5)}},Ju=class extends Q{build(){let e=this.ctx.lib,t=Gl(e),{w:n,d:r,h:i}=this,a=i-1.6,o=-r/2,s=r/2;this.add(this.blk(n+.2,.3,r+.2,{radius:.06,jitter:.02,tile:1.5}),t.trim,0,.15,0),this.add(this.blk(n,1.1,.4,{radius:.08,jitter:.03,tile:2}),t.stone,0,.85,o+.2),this.add(this.blk(n,a-1.1,.2,{radius:.03,bevel:1,step:2,tile:2}),t.boards,0,1.4+(a-1.1)/2,o+.2);for(let e of[-1,1])this.add(this.blk(.4,1.1,r,{radius:.08,jitter:.03,tile:2}),t.stone,e*(n-.4)/2,.85,0),this.add(this.blk(.2,a-1.1,r,{radius:.03,bevel:1,step:2,tile:2}),t.boards,e*(n-.2)/2,1.4+(a-1.1)/2,0);let c=Math.max(2,Math.round(n/3)),l=(n-.4)/c;for(let e=0;e<=c;e++){let i=-n/2+.2+e*l;this.add(this.timber(.24,a,.24),t.beam,i,.3+a/2,s-.15),e>0&&e<c&&this.add(this.blk(.1,1.5,r-1.1,{radius:.02,bevel:1,step:2,tile:2}),t.planks,i,1.05,-.3)}this.add(this.timber(n+.3,.24,.26),t.beam,0,a+.3,s-.15);for(let r=0;r<c;r++){let i=-n/2+.2+(r+.5)*l;this.add(this.blk(l*.42,1.05,.08,{radius:.015,bevel:1,step:2,tile:2}),t.planks,i-l*.23,.85,s-.7);let a=new F(new Qr(.72,1),e.cached(`stable-hay`,()=>e.mat(`#c6a854`,{roughness:1})));a.position.set(i+(r%2?.25:-.2),.55,o+1),a.scale.set(1.15,.72,.85),a.rotation.y=r*1.3,a.castShadow=!0,this.root.add(a)}let u=new j;this.root.add(u),u.rotation.y=Math.PI/2,Kl(u,(e,t,n,r)=>this.blk(e,t,n,r),t.slate,r,n,a+.42,.75);let d=n/2-1.5,f=s-.45;this.add(this.blk(2,.55,.62,{radius:.03,bevel:1,step:2,tile:1.5}),t.boards,d,.58,f);let p=new F(new V(1.8,.44).rotateX(-Math.PI/2),e.cached(`tub-water`,()=>e.mat(`#3a5a68`,{roughness:.12,metalness:.2})));p.position.set(d,.84,f),this.root.add(p),Uu({iron:t.iron,boards:t.boards,beam:t.beam,plaster:t.white,blk:(e,t,n,r)=>this.blk(e,t,n,r),timber:(e,t,n)=>this.timber(e,t,n)},this.root,-n/2+.3,a-.2,s+.3,`horseshoe`,t.iron)}},Yu=class extends Q{build(){let e=this.ctx.lib,t=Gl(e,!0),{w:n,d:r,h:i}=this,a=n*.5,o=n*.2,s=i*.5,c=s*.55,l=a*.62,u=r/2,d=-r/2+n*.22,f=u-d-l*.4,p=d+f/2;this.add(this.blk(n*.98,.9,r,{radius:.15,jitter:.02,tile:2}),t.trim,0,.45,0,!1),this.add(this.blk(a,s,f,{radius:.15,jitter:.025,tile:2.5}),t.stone,0,s/2+.5,p);for(let e of[-1,1]){this.add(this.blk(o,c,f,{radius:.12,jitter:.025,tile:2.5}),t.stone,e*(a/2+o/2),c/2+.5,p);let n=this.add(this.blk(o+.6,.3,f+.4,{radius:.05,bevel:1,tile:2}),t.slate,e*(a/2+o/2),c+1.15,p);n.rotation.z=-e*.42}let m=new j;m.position.z=p,this.root.add(m);let h=Kl(m,(e,t,n,r)=>this.blk(e,t,n,r),t.slate,a,f,s+.5,.7,.55),g=d+f*.3,_=a*1.05;this.add(this.blk(n,s*.92,_,{radius:.14,jitter:.025,tile:2.5}),t.stone,0,s*.46+.5,g);let v=new j;v.position.z=g,v.rotation.y=Math.PI/2,this.root.add(v),Kl(v,(e,t,n,r)=>this.blk(e,t,n,r),t.slate,_,n,s*.92+.5,.6,.55);let y=a/2;this.add(X(new L(y,y,s*.8,20,1,!1,Math.PI/2,Math.PI),2.5),t.stone,0,s*.4+.5,d),this.add(X(new R(y+.5,s*.42,20,2,!1,Math.PI/2,Math.PI),2.5),t.slate,0,s*.8+.5+s*.21,d);let b=Math.max(4,Math.floor(f/7));for(let e=0;e<b;e++){let n=d+f/b*(e+.5);if(!(Math.abs(n-g)<_/2+1.5))for(let e of[-1,1]){let r=a/2+o;this.add(this.blk(1.1,c+2,1.3,{radius:.12,jitter:.02,tile:2}),t.trim,e*(r+.5),(c+2)/2+.5,n+f/b/2);let i=e*(r+.5),l=c+2.4,u=a/2*e,d=c+(s-c)*.8,p=this.add(this.blk(Math.hypot(u-i,d-l)+.4,.5,.6,{radius:.08,bevel:1,tile:1.5}),t.trim,(i+u)/2,(l+d)/2,n+f/b/2);p.rotation.z=Math.atan2(d-l,u-i),this.window(t.window,t.trim,e*(r+.03),c*.5+.4,n,c*.56,1.5),this.window(t.window,t.trim,e*(a/2+.03),c+(s-c)*.6+.5,n,(s-c)*.56,1.8)}}for(let e of[-1,1]){let n=e*(a/2-l/2+l*.42),r=u-l/2;this.add(this.blk(l+1,3,l+1,{radius:.15,jitter:.02,tile:2}),t.trim,n,1.5,r),this.add(this.blk(l,i-.5,l,{radius:.15,jitter:.025,tile:2.5}),t.stone,n,i/2+.25,r);for(let e=1;e<=3;e++)this.add(this.blk(l+.5,.35,l+.5,{radius:.06,bevel:1,tile:1.5}),t.trim,n,i*e/3.4,r,!1);this.add(this.blk(l+.7,.6,l+.7,{radius:.08,bevel:1,tile:1.5}),t.trim,n,i+.1,r),this.add(X(new R(l*.72,l*2.4,4,3).rotateY(Math.PI/4),2.5),t.slate,n,i+.4+l*1.2,r);for(let e of[-1,1]){let a=new I(l*.22,i*.13,.15);this.add(a,t.iron,n+e*l*.22,i*.85,r+l/2+.02,!1)}for(let e of[1,2])this.window(t.window,t.trim,n,i*e/4,u+.03,i*.09,1.1,!0)}let x=s*.72,S=new F(new Xr(a*.21,24),t.window);S.position.set(0,x,u-l*.42+.04),this.root.add(S),this.add(new U(a*.22,.22,8,24),t.trim,0,x,u-l*.42+.06,!1);let C=this.add(this.blk(a*.95,s,1,{radius:.12,jitter:.02,tile:2.5}),t.stone,0,s/2+.5,u-l*.42-.5);C.castShadow=!0;for(let e=0;e<4;e++){let n=2.4+e*.5;this.add(this.blk(n,5.4+e*.5,.5,{radius:.08,bevel:1,tile:1.5}),e%2?t.stone:t.trim,0,(5.4+e*.5)/2+.5,u-l*.42+1.4-e*.4,!1)}this.add(this.blk(2.2,4.5,.2,{radius:.02,bevel:1,step:2,tile:2}),t.planks,0,2.9,u-l*.42+1.55,!1);for(let e=0;e<7;e++){let n=d+f/7*(e+.5),r=s+h;this.add(this.blk(1.1,1.8,1.1,{radius:.06,bevel:1,tile:1.5}),t.trim,0,r+.3,n),this.add(X(new R(.95,2.4,4,2).rotateY(Math.PI/4),2),t.slate,0,r+2.4,n)}}window(e,t,n,r,i,a,o,s=!1){let c=new I(s?o:.1,a,s?.1:o);this.add(c,e,n,r,i,!1);let l=new R(o*.72,o*.8,4).rotateY(Math.PI/4);l.scale(s?1:.07,1,s?.07:1),this.add(l,e,n,r+a/2+o*.38,i,!1),this.add(new I(s?o+.3:.14,.22,s?.14:o+.3),t,n,r-a/2-.1,i,!1)}};let Xu={x:665,z:-255,y:14,a:94,b:78,arenaA:41.5,arenaB:24,tier:12,bays:80,seatRows:12,podium:3.6,tunnelHalf:5,tunnelH:9};function Zu(e,t){let n=(e%(Math.PI*2)+Math.PI*2)%(Math.PI*2);return n<3.4||n>4.5||t<1.5+Math.sin(n*9)*.7+Math.sin(n*23)*.4}function $(e,t,n,r=K.flat,i=0){return e.cached(`dress:${t}`,()=>e.mat(n,{kind:r,gloss:i,roughness:i>0?.4:.9}))}function Qu(e,t,n,r,i,a=K.flat){return e.cached(`dressGlow:${t}`,()=>e.glow(n,r,i,{kind:a,gloss:a===K.crystal?.7:0}))}function $u(e,t,n,r,i,a,o=16752704){let s=new Er(t.cached(`dressFlame:${o}`,()=>ec(t.T.sprite(`flame`),o)));s.center.set(.5,.1),s.scale.set(a,a*1.55,1),s.position.set(n,r,i),s.userData.glow=`flame`,e.add(s)}function ed(e,t,n,r,i,a,o,s=.5){let c=new Er(t.cached(`dressHalo:${o}:${s}`,()=>new fr({map:t.T.sprite(`glow`),color:o,transparent:!0,opacity:s,blending:2,depthWrite:!1})));c.scale.setScalar(a),c.position.set(n,r,i),c.userData.glow=!0,e.add(c)}function td(e){let t=Math.round(e*7919)>>>0||1;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function nd(e,t=12){return new B(e.map(([e,t])=>new k(e,t)),t)}function rd(e,t,n=10,r=6){return new ba(new ci(e),n,t,r,!1)}let id=e=>e.index?e.toNonIndexed():e,ad=(e,t,n)=>({x:Math.cos(n)*e,z:Math.sin(n)*t});function od(e,t,n,r,i,a,o,s,c){let l=[],u=[],d=[],f=(e,t,n)=>{let r=l.length/3;for(let t of e)l.push(t.x,t.y,t.z);u.push(0,0,t,0,t,n,0,n),d.push(r,r+2,r+1,r,r+3,r+2)};for(let l=0;l<c;l++){let u=o+(s-o)*l/c,d=o+(s-o)*(l+1)/c,p=ad(n,r,u),m=ad(n,r,d),h=ad(e,t,u),g=ad(e,t,d),_=Math.hypot(m.x-p.x,m.z-p.z),v=(e,t)=>({x:e.x,y:t,z:e.z});f([v(p,i),v(m,i),v(m,a),v(p,a)],_,a-i),f([v(g,i),v(h,i),v(h,a),v(g,a)],_,a-i),f([v(h,a),v(g,a),v(m,a),v(p,a)],_,Math.hypot(p.x-h.x,p.z-h.z))}let p=new P;return p.setAttribute(`position`,new N(l,3)),p.setAttribute(`uv`,new N(u,2)),p.setIndex(d),p.computeVertexNormals(),p}function sd(e,t,n){let r=new z;r.moveTo(-e/2,0),r.lineTo(e/2,0),r.lineTo(e/2,t),r.lineTo(-e/2,t),r.closePath();let i=e*.68,a=t*.48,o=new Oi;o.moveTo(-i/2,0),o.lineTo(i/2,0),o.lineTo(i/2,a),o.absarc(0,a,i/2,0,Math.PI,!1),o.lineTo(-i/2,0),r.holes.push(o);let s=new fa(r,{depth:n,bevelEnabled:!1,curveSegments:5});return s.translate(0,0,-n),s}let cd=new A(0,1,0);function ld(e,t,n,r,i){let a=new z([new k(-e,0),new k(e,0),new k(e,t),new k(-e,t)]),o=new Oi;return o.moveTo(-n,0),o.lineTo(n,0),o.lineTo(n,r-n),o.absarc(0,r-n,n,0,Math.PI,!1),o.lineTo(-n,0),a.holes.push(o),new fa(a,{depth:i,bevelEnabled:!1,curveSegments:18})}function ud(e,t=!1){let n=Xu.bays/4;return[n,n*3].some(n=>e>=n-1&&e<=n+ +!!t)}var dd=class extends Z{avoidZones(){let e=Xu;return[{x:e.x,z:e.z,r:e.a+6}]}build(){let e=this.ctx.lib.T,t=this.ctx.lib,n=t.cached(`coliseo-travertino`,()=>t.mat(`#f6ecd2`,{tex:e.get(`stone`),kind:K.ashlar,roughness:.94})),r=t.cached(`coliseo-labrada`,()=>t.mat(`#e8dabb`,{tex:e.get(`stoneTrim`),roughness:.9})),i=t.cached(`coliseo-grada`,()=>t.mat(`#c9bda0`,{tex:e.get(`stoneTrim`),roughness:.96})),a=t.cached(`coliseo-hueco`,()=>t.mat(`#3a3026`,{kind:K.plaster,roughness:1})),o=Xu,s=(e,t)=>{this.root.add(J(e,t,!0))},c=[],l=[],u=[],d=new jt,f=new ut,p=new A(1,1,1);for(let e=0;e<o.bays;e++){let t=e/o.bays*Math.PI*2,n=(e+1)/o.bays*Math.PI*2,r=ad(o.a,o.b,t),i=ad(o.a,o.b,n),a=Math.hypot(i.x-r.x,i.z-r.z)+.15,s=(r.x+i.x)/2,m=(r.z+i.z)/2;f.setFromAxisAngle(cd,Math.atan2(s/(o.a*o.a),m/(o.b*o.b)));for(let n=0;n<3;n++){if(!Zu(t,n)||n===0&&ud(e))continue;let r=sd(a,o.tier,3.2);d.compose(new A(s,n*o.tier,m),f,p),r.applyMatrix4(d),c.push(id(r)),r.dispose()}if(Zu(t,3)){let t=new I(a,o.tier*.9,2.4);d.compose(new A(s,3*o.tier+o.tier*.45,m),f,p),t.applyMatrix4(d),l.push(id(t)),t.dispose();let n=(e,t,n,r,i)=>{d.compose(new A(s,3*o.tier+r,m).add(new A(n,0,i).applyQuaternion(f)),f,p),e.push(id(t.applyMatrix4(d)))};n(l,new I(.75,o.tier*.86,.5),a/2,o.tier*.45,1.3),e%2&&(n(l,new I(2.3,2.9,.34),0,o.tier*.46,1.26),n(u,new I(1.6,2.2,.4),0,o.tier*.46,1.27))}}s(Nc(c,!1),n),s(Nc(l,!1),n),s(Nc(u,!1),a);for(let e of[...c,...l,...u])e.dispose();let m=[],h=[],g=[],_=[];for(let e=0;e<o.bays;e++){let t=e/o.bays*Math.PI*2,n=ad(o.a+.35,o.b+.35,t),r=Math.atan2(n.x/(o.a*o.a),n.z/(o.b*o.b));f.setFromAxisAngle(cd,r);for(let r=0;r<4;r++){if(!Zu(t,r)||r===0&&ud(e,!0))continue;let i=r*o.tier+.9,a=(r===3?o.tier*.9:o.tier)-1.8,s=r===3?.42:.62-r*.07,c=r===3?new I(s*2,a,.5):new L(s*.9,s,a,10,1,!1,-Math.PI/2,Math.PI);d.compose(new A(n.x,i+a/2,n.z),f,p),c.applyMatrix4(d),m.push(id(c)),c.dispose();let l=new I(s*2.6,.55+(r===2?.35:0),.9);d.compose(new A(n.x,i+a+.25,n.z),f,p),l.applyMatrix4(d),h.push(id(l)),l.dispose()}let i=(e+.5)/o.bays*Math.PI*2,a=ad(o.a-1.4,o.b-1.4,i);for(let t of[1,2]){if(e%2!=0||!Zu(i,t))continue;let n=new ut().setFromAxisAngle(cd,Math.atan2(a.x/(o.a*o.a),a.z/(o.b*o.b))),r=t*o.tier;for(let[e,t]of[[new I(1.4,.8,1.2),.4],[new L(.42,.55,2.4,8),2],[new H(.34,10,8),3.5],[new L(.16,.14,1.1,6).rotateZ(.5),2.6]])d.compose(new A(a.x,r+t,a.z),n,p),e.applyMatrix4(d),g.push(id(e)),e.dispose()}if(Zu(t,3.9)){let e=new L(.16,.22,7,6),n=ad(o.a-.6,o.b-.6,t);e.translate(n.x,4*o.tier-o.tier*.1+3.5,n.z),_.push(id(e)),e.dispose()}}s(Nc(m,!1),r),s(Nc(h,!1),r),s(Nc(g,!1),t.cached(`coliseo-marmol`,()=>t.mat(`#f4f0e6`,{tex:e.get(`stoneTrim`),roughness:.7,normalScale:.5}))),s(Nc(_,!1),t.cached(`coliseo-mastil`,()=>t.mat(`#8a6a4a`,{tex:e.get(`woodDark`),roughness:.9})));for(let e=1;e<=4;e++){let t=null;for(let n=0;n<=96;n++){let i=n/96*Math.PI*2,a=n<96&&Zu(i,e-.1);a&&t===null&&(t=i),!a&&t!==null&&(s(od(o.a-3.6,o.b-3.6,o.a+.5,o.b+.5,e*o.tier-.8,e*o.tier,t,i,Math.max(2,Math.round((i-t)*16))),r),t=null)}}let v=o.tunnelH+.6,y=(o.tunnelHalf+1.2)/(o.a-7);for(let[e,t]of[[Math.PI/2+y,Math.PI*1.5-y],[-Math.PI/2+y,Math.PI/2-y]])s(od(o.a-11,o.b-11,o.a-3.2,o.b-3.2,0,v,e,t,46),a);s(od(o.a-11,o.b-11,o.a-3.2,o.b-3.2,v,o.tier*2.4,0,Math.PI*2,96),a);let b=(e,t,n)=>e+(t-e)*n,x=e=>{let t=(o.tunnelHalf+1.2)/e;return[[Math.PI/2+t,Math.PI*1.5-t],[-Math.PI/2+t,Math.PI/2-t]]},S=o.tier*2.6,C=t.cached(`coliseo-marmol`,()=>t.mat(`#f4f0e6`,{tex:e.get(`stoneTrim`),roughness:.7,normalScale:.5})),w=[],T=[],E=[];for(let e=0;e<36;e++){let t=e/36,n=(e+1)/36,r=o.podium+(S-o.podium)*n,i=e%12==11&&e<35,a=r<o.tunnelH+3.2;for(let[s,c]of a?x(b(o.arenaA+3,o.a-8,t)):[[0,Math.PI*2]]){let l=od(b(o.arenaA+3,o.a-8,t),b(o.arenaB+3,o.b-8,t),b(o.arenaA+3,o.a-8,n),b(o.arenaB+3,o.b-8,n),r-(i?1.6:.95),r,s,c,a?48:96);(e<12?T:i?E:w).push(l),i&&E.push(od(b(o.arenaA+3,o.a-8,n)-.35,b(o.arenaB+3,o.b-8,n)-.35,b(o.arenaA+3,o.a-8,n),b(o.arenaB+3,o.b-8,n),r,r+1.1,s,c,48))}}for(let[e,t]of x(o.arenaA+3))w.push(od(o.arenaA+3,o.arenaB+3,o.a-8,o.b-8,0,o.podium,e,t,36));s(Nc(T,!1),C),s(Nc(w,!1),i),s(Nc(E,!1),r);let D=[];for(let e of[12,24]){let t=e/36,n=o.podium+(S-o.podium)*(t-1/36);for(let r=0;r<28;r++){let i=r/28*Math.PI*2+(e===24?Math.PI/28:0);if(Math.abs(Math.sin(i))>.97)continue;let a=ad(b(o.arenaA+3,o.a-8,t)-.2,b(o.arenaB+3,o.b-8,t)-.2,i),s=new I(2.2,2.2,.6);d.compose(new A(a.x,n-1.05,a.z),f.setFromAxisAngle(cd,Math.atan2(a.x/(o.a*o.a),a.z/(o.b*o.b))),p),s.applyMatrix4(d),D.push(id(s)),s.dispose()}}s(Nc(D,!1),a);let O=(o.tunnelHalf+1.2)/o.arenaA;for(let[e,t]of[[Math.PI/2+O,Math.PI*1.5-O],[-Math.PI/2+O,Math.PI/2-O]])s(od(o.arenaA,o.arenaB,o.arenaA+3,o.arenaB+3,0,o.podium,e,t,40),n);let ee=e=>{let t=Math.min(1,Math.max(0,(e-(o.arenaB+3))/(o.b-8-(o.arenaB+3))));return o.podium+(S-o.podium)*t},te=[],ne=o.tunnelHalf+1.4;for(let e of[-1,1]){let t=o.arenaB,n=o.b-3;for(let r=0;r<10;r++){let i=t+(n-t)*r/10,a=t+(n-t)*(r+1)/10,s=ld(ne,i>o.b-12?o.tunnelH+.8:Math.max(ee(i)-.95,o.tunnelH+.8),o.tunnelHalf,o.tunnelH,a-i+.05);s.translate(0,0,e>0?i:-a),te.push(id(s))}let r=new I(ne*2+.8,.6,1.2);r.translate(0,Math.max(ee(t)-.95,o.tunnelH+.8)+.3,e*(t+.4)),te.push(id(r))}s(Nc(te,!1),n),this.passages(n,r,C)}passages(e,t,n){let{lib:r}=this.ctx,i=Xu,a=(e,t)=>void this.root.add(J(Nc(e.map(id),!1),t,!0)),o=[],s=[],c=[],l=[],u=(e,t,n,r,i,a,o)=>void e.push(new I(t,n,r).translate(i,a,o));for(let e of[-1,1]){let t=t=>e*t;o.push(ld(7.5,i.tier,i.tunnelHalf,i.tunnelH,4.7).translate(0,0,e>0?i.b-3.2:-(i.b+1.5)));for(let e of[-1,1])for(let n of[5.9,7.1])u(s,1.15,.7,1.15,e*n,.35,t(i.b+2)),s.push(new L(.42,.5,i.tier-2.3,14).translate(e*n,.7+(i.tier-2.3)/2,t(i.b+2))),u(s,1.2,.6,1.2,e*n,i.tier-1.3,t(i.b+2));u(s,16,1,2.4,0,i.tier-.5,t(i.b+1.9));let n=new z([new k(-8.2,0),new k(8.2,0),new k(0,3.1)]);s.push(new fa(n,{depth:1.7,bevelEnabled:!1}).translate(0,i.tier,e>0?i.b+1:-(i.b+2.7))),u(c,6.4,1.15,.24,0,i.tier-1.95,t(i.b+1.6));for(let n=i.arenaB+5;n<i.b-4;n+=9){let r=ld(i.tunnelHalf+.02,i.tunnelH+.02,i.tunnelHalf-.34,i.tunnelH-.34,.9);s.push(r.translate(0,0,e>0?n:-(n+.9)));for(let e of[-1,1])u(s,.5,.4,1.1,e*(i.tunnelHalf-.25),i.tunnelH-i.tunnelHalf,t(n+.45))}for(let e=i.arenaB+10;e<i.b-4;e+=18)for(let n of[-1,1]){let a=n*(i.tunnelHalf-.42);u(l,.44,.06,.06,n*(i.tunnelHalf-.2),2.35,t(e)),l.push(new L(.15,.06,.34,8,1,!0).translate(a,2.55,t(e))),$u(this.root,r,a,2.62,t(e),.62),ed(this.root,r,a,2.95,t(e),3,16752704,.4);let o=new ic(16754776,9,13);o.position.set(a-n*.4,3.1,t(e)),this.root.add(o)}}a(o,e),a(s,t),a(c,n),a(l,r.cached(`coliseo-hierro`,()=>r.mat(`#2b2926`,{kind:K.metal,roughness:.6})))}},fd=class extends Z{puffs=[];build(){let e=this.ctx.lib,t=this.collider.radius??1,n=this.rnd,r=e.cached(`fumarola-piedra`,()=>e.mat(`#4a4440`,{tex:e.T.get(`rock`),roughness:.95})),i=e.cached(`fumarola-azufre`,()=>e.mat(`#d8c040`,{tex:e.T.get(`rock`),roughness:.85,normalScale:.6}));for(let e=0;e<9;e++){let a=e/9*Math.PI*2+n.next()*.3,o=t*(.25+n.next()*.2),s=new Qr(o,0);s.scale(1,.6+n.next()*.4,1);let c=J(s,e%3==0?i:r,!0);c.position.set(Math.cos(a)*t*.8,o*.3,Math.sin(a)*t*.8),c.rotation.set(n.next(),n.next()*3,n.next()),this.root.add(c)}let a=new F(new Xr(t*1.5,16).rotateX(-Math.PI/2),i);a.position.y=.04,this.root.add(a);let o=e.T.sprite(`smoke`);for(let e=0;e<6;e++){let t=new Er(new fr({map:o,color:15262940,transparent:!0,opacity:.6,depthWrite:!1,fog:!0}));t.userData.dynamic=!0,this.root.add(t),this.puffs.push({s:t,ph:e/6+n.next()*.1})}}update(e){let t=this.collider.radius??1;for(let n of this.puffs){let r=((e*.16+n.ph)%1+1)%1;n.s.position.set(Math.sin(r*4+n.ph*9)*r*1.2+r*r*3,.5+r*9*t,Math.cos(r*3+n.ph*7)*r*1.2),n.s.scale.setScalar(t*(.8+r*4.5)),n.s.material.opacity=.55*Math.min(1,r*6)*(1-r),n.s.material.rotation=r*2+n.ph*6}}};function pd(e,t,n){let r=[];for(let t=0;t<6;t++)r.push(.82+e()*.36);let i=[],a=n*(.68+e()*.14);for(let n=0;n<6;n++)i.push(a+(e()-.5)*t*1.3);let o=.8+e()*.12,s=(e,n,i)=>{let a=e%6/6*Math.PI*2;return new A(Math.cos(a)*t*r[e%6]*i,n,Math.sin(a)*t*r[e%6]*i)},c=new A((e()-.5)*t*.9,n,(e()-.5)*t*.9),l=[],u=(e,t,n)=>void l.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let e=0;e<6;e++){let t=s(e,0,1),n=s(e+1,0,1),r=s(e,i[e],o),a=s(e+1,i[(e+1)%6],o);u(t,r,n),u(n,r,a),u(r,c,a)}let d=new P;return d.setAttribute(`position`,new N(l,3)),d.computeVertexNormals(),d}function md(e,t,n){let r=[],i=[],a=(e()-.5)*t*.9,o=(e()-.5)*t*.9,s=e()*6;for(let e=0;e<=6;e++){let i=e/6,c=e===6?.02:(1-i)**.72*(1+.16*Math.sin(i*17+s));for(let e=0;e<7;e++){let l=e/7*Math.PI*2,u=t*c*(1+.12*Math.sin(l*2+s));r.push(Math.cos(l)*u+a*i*i,-i*n,Math.sin(l)*u+o*i*i)}}for(let e=0;e<6;e++)for(let t=0;t<7;t++){let n=e*7+t,r=e*7+(t+1)%7;i.push(n,r,n+7,r,r+7,n+7)}let c=new P;return c.setAttribute(`position`,new N(r,3)),c.setIndex(i),c.computeVertexNormals(),c}var hd=class extends Z{build(){let e=this.ctx.lib,t=this.collider.size.y,n=this.collider.radius??.9,r=this.rnd,i=e.cached(`obsidiana`,()=>e.mat(`#1c191d`,{kind:K.crystal})),a=4+Math.floor(r.next()*4);for(let e=0;e<a;e++){let o=e/a*Math.PI*2+r.next()*.6,s=t*(e===0?1:.35+r.next()*.55),c=J(pd(()=>r.next(),n*(.35+r.next()*.3),s).scale(1,1,.55),i,!0),l=e===0?0:n*(.4+r.next()*.4);c.position.set(Math.cos(o)*l,-.2,Math.sin(o)*l),c.rotation.set(Math.sin(o)*(e===0?.05:.35),r.next()*Math.PI,-Math.cos(o)*(e===0?.05:.35)),this.root.add(c)}}};let gd=new A(0,1,0);function _d(e,t){let n=[],r=[],i=[],a=[],o=[],s=t.segments??6,c=new A,l=new A,u=new A,d=new A,f=new M;for(let p=0;p<t.count;p++){let m=p/t.count*Math.PI*2+(e()-.5)*.5,h=t.length[0]+e()*(t.length[1]-t.length[0]),g=t.lift[0]+e()*(t.lift[1]-t.lift[0]),_=(e()-.5)*.9,v=Math.cos(m),y=Math.sin(m);f.copy(t.tint).multiplyScalar(.85+e()*.3);let b=n.length/3;c.copy(t.origin);for(let e=0;e<=s;e++){let p=e/s,m=g*(1-p)-t.droop*p*p;d.set(v*Math.cos(m),Math.sin(m),y*Math.cos(m)).normalize(),e>0&&c.addScaledVector(d,h/s),l.set(-y,0,v).applyAxisAngle(d,_*p);let x=t.width*(.25+Math.sin(Math.min(1,p*1.1+.05)*Math.PI)*.75);u.crossVectors(l,d).normalize(),u.y<0&&u.multiplyScalar(-1),u.lerp(gd,.45).normalize();let S=.55+.45*Math.min(1,p*1.6);for(let e of[-1,1])n.push(c.x+l.x*x*e,c.y+l.y*x*e,c.z+l.z*x*e),r.push(u.x,u.y,u.z),i.push(e<0?0:1,p),a.push(f.r*S,f.g*S,f.b*S);if(e<s){let t=b+e*2;o.push(t,t+1,t+3,t,t+3,t+2)}}}let p=new P;return p.setAttribute(`position`,new N(n,3)),p.setAttribute(`normal`,new N(r,3)),p.setAttribute(`uv`,new N(i,2)),p.setAttribute(`color`,new N(a,3)),p.setIndex(o),p.computeBoundingSphere(),p}var vd=class extends Z{build(){let e=this.ctx.lib,t=this.collider.size.y,n=this.collider.radius??.6,r=this.rnd,i=()=>r.next(),a=e.cached(`cicada-tronco`,()=>e.mat(`#7a6448`,{tex:e.T.get(`bark`),roughness:.95,normalScale:1.6})),o=t*.42,s=new L(n*.62,n*.85,o,12,8),c=s.getAttribute(`position`);for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getZ(e),r=c.getY(e),i=Math.atan2(n,t),a=1+.09*Math.max(Math.sin(i*6+r*7),Math.sin(-i*6+r*7+1.3));c.setXYZ(e,t*a,r,n*a)}s.computeVertexNormals();let l=J(s,a,!0);l.position.y=o/2,this.root.add(l);let u=new A(0,o,0),d=new M(`#7aa860`).multiplyScalar(.8+i()*.25),f=_d(i,{count:14+Math.floor(i()*4),origin:u,length:[t*.62,t*.78],width:t*.17,lift:[.75,1.05],droop:1.1,tint:d,segments:5});this.root.add(J(f,dl(e,`frondCard`),!0));let p=new F(new R(n*.28,t*.22,8,3),e.cached(`cicada-cono`,()=>e.mat(`#c8782e`,{tex:e.T.get(`bark`),roughness:.8,normalScale:2})));p.position.y=o+t*.1,this.root.add(p)}},yd=class extends Z{build(){let e=this.ctx.lib,t=this.collider.size.y,n=this.collider.radius??.6,r=this.rnd,i=e.cached(`araucaria-corteza`,()=>e.mat(`#9a7a62`,{tex:e.T.get(`bark`),roughness:.94,normalScale:1.2})),a=J(X(new L(n*.45,n,t,10,8),1.6),i,!0);a.position.y=t/2,this.root.add(a);let o=dl(e,`pineCard`),s=e.cached(`araucaria-rama`,()=>e.mat(`#6a5440`,{tex:e.T.get(`bark`),roughness:.95})),c=[],l=[],u=[],d=[],f=[],p=new M(`#86b070`).multiplyScalar(.85+r.next()*.2),m=new j,h=4+Math.floor(r.next()*2);for(let e=0;e<h;e++){let i=e/(h-1),a=t*(.8+i*.2),o=t*(.3-i*.17),g=6+Math.floor(r.next()*2);for(let t=0;t<g;t++){let h=t/g*Math.PI*2+e*.6+r.next()*.3,_=Math.cos(h),v=Math.sin(h),y=[];for(let e=0;e<=4;e++){let t=e/4;y.push(new A(_*o*t,a-o*.06*t+o*.22*t*t*t,v*o*t))}let b=new ci(y);m.add(new F(new ba(b,4,n*.12*(1-i*.4),4),s));for(let e=1;e<=4;e++){let t=e/4.4,n=b.getPoint(t),r=o*.3*(1-t*.35);for(let e of[!0,!1]){let i=c.length/3,a=e?new A(-v,0,_):new A(0,1,0),s=new A(_,.15,v).normalize();for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let f=n.clone().addScaledVector(a,r*e).addScaledVector(s,o*.16*i);c.push(f.x,f.y,f.z),l.push(0,1,0),u.push((e+1)/2,(i+1)/2);let m=.7+.3*t;d.push(p.r*m,p.g*m,p.b*m)}f.push(i,i+1,i+2,i,i+2,i+3)}}}}this.root.add(m);let g=new P;g.setAttribute(`position`,new N(c,3)),g.setAttribute(`normal`,new N(l,3)),g.setAttribute(`uv`,new N(u,2)),g.setAttribute(`color`,new N(d,3)),g.setIndex(f),g.computeBoundingSphere(),this.root.add(J(g,o,!0))}},bd=class extends Z{build(){let e=this.ctx.lib,t=this.collider.size.y,n=this.collider.radius??1,r=this.rnd,i=e.cached(`cola-caballo`,()=>e.mat(`#6f9a48`,{roughness:.7})),a=e.cached(`cola-caballo-nudo`,()=>e.mat(`#2e3a22`,{roughness:.8})),o=[],s=[],c=18+Math.floor(r.next()*10);for(let e=0;e<c;e++){let e=r.next()*Math.PI*2,i=Math.sqrt(r.next())*n,a=t*(.55+r.next()*.45),c=.045+r.next()*.03,l=i/n*.25,u=new jt().makeRotationFromEuler(new Vt(Math.sin(e)*l,0,-Math.cos(e)*l));u.setPosition(Math.cos(e)*i,0,Math.sin(e)*i);let d=new L(c*.8,c,a,6,1);d.translate(0,a/2,0),o.push(d.applyMatrix4(u));for(let e=.35;e<a-.2;e+=.32+r.next()*.1){let t=new L(c*1.25,c*1.25,.04,6,1);t.translate(0,e,0),s.push(t.applyMatrix4(u))}let f=new R(c*1.15,.16,6);f.translate(0,a+.06,0),s.push(f.applyMatrix4(u))}this.root.add(J(Nc(o),i,!0)),this.root.add(J(Nc(s),a,!1))}};function xd(e){return e.cached(`huevo-cascara`,()=>{let t=e.mat(`#ffffff`,{kind:K.flat,gloss:.22,roughness:.55});return t.vertexColors=!0,t.side=2,t})}function Sd(e){let t=(t,n,r)=>{let i=t*374761393+n*668265263+r*1274126177+e*974711|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},n=e=>e*e*(3-2*e),r=(e,t,n)=>e+(t-e)*n;return(e,i,a)=>{let o=Math.floor(e),s=Math.floor(i),c=Math.floor(a),l=n(e-o),u=n(i-s),d=n(a-c),f=(e,n,r)=>t(o+e,s+n,c+r);return r(r(r(f(0,0,0),f(1,0,0),l),r(f(0,1,0),f(1,1,0),l),u),r(r(f(0,0,1),f(1,0,1),l),r(f(0,1,1),f(1,1,1),l),u),d)}}let Cd=new M(`#cfc2a0`),wd=new M(`#e4dabf`),Td=new M(`#8d7c55`),Ed=new M(`#4f4330`),Dd=new M(`#f0e8d4`);function Od(e,t,n=!1,r=!1){let i=r?32:22,a=r?22:14,o=Sd(Math.floor(e()*1e6)),s=.5+e()*.12,c=[],l=[],u=[],d=new M,f=e=>{let r=c.length/3;for(let r=0;r<=a;r++){let u=r/a;for(let r=0;r<=i;r++){let a=r%i/i*Math.PI*2,f=n?s+(r%i%2?.05:-.045)+.05*Math.sin(a*3+t*40):1,p=Math.PI*u*f,m=-Math.cos(p),h=Math.sin(p)*(1-.13*m),g=Math.cos(a)*h,_=Math.sin(a)*h,v=(e?.94:1)*(1+(o(g*2.1+5,m*2.1,_*2.1)-.5)*.035);if(c.push(g*t*v,m*t*1.32*v,_*t*v),e)d.copy(Dd).multiplyScalar(.72+.28*u);else{let e=o(g*2.6+11,m*2.2,_*2.6),t=o(g*8.5,m*8.5+3,_*8.5);d.copy(Cd).lerp(wd,Math.max(0,Math.min(1,(.62-e)*2.4))),d.lerp(Td,lt.smoothstep(e,.6,.74)*.75),d.lerp(Ed,lt.smoothstep(t,.7,.8)*.85)}l.push(d.r,d.g,d.b)}}let f=i+1;for(let t=0;t<a;t++)for(let n=0;n<i;n++){let i=r+t*f+n;e?u.push(i,i+1,i+f,i+1,i+f+1,i+f):u.push(i,i+f,i+1,i+1,i+f,i+f+1)}};f(!1),n&&f(!0);let p=new P;p.setAttribute(`position`,new N(c,3)),p.setAttribute(`color`,new N(l,3)),p.setIndex(u),p.computeVertexNormals();let m=p.getAttribute(`normal`),h=i+1;for(let e=0;e<m.count/h;e++){let t=e*h,n=t+i,r=m.getX(t)+m.getX(n),a=m.getY(t)+m.getY(n),o=m.getZ(t)+m.getZ(n),s=Math.hypot(r,a,o)||1;for(let e of[t,n])m.setXYZ(e,r/s,a/s,o/s)}return p}function kd(e,t){let n=new H(t,4,3,e()*6,.7+e()*.5,.9,.6+e()*.3),r=n.getAttribute(`position`);n.computeBoundingBox();let i=n.boundingBox.getCenter(new A),a=new Float32Array(r.count*3);for(let n=0;n<r.count;n++){r.setXYZ(n,r.getX(n)-i.x+(e()-.5)*t*.12,r.getY(n)-i.y,r.getZ(n)-i.z+(e()-.5)*t*.12);let o=e()<.3?Td:wd;a.set([o.r,o.g,o.b],n*3)}return n.setAttribute(`color`,new Un(a,3)),n.computeVertexNormals(),n}var Ad=class extends Z{build(){let e=this.ctx.lib,t=this.collider.radius??1.6,n=this.rnd,r=()=>n.next(),i=e.cached(`nido-barro`,()=>e.mat(`#7a634a`,{kind:K.soil,roughness:.98})),a=[`#7d6549`,`#5f4b36`,`#94805f`].map((t,n)=>e.cached(`nido-rama-${n}`,()=>e.mat(t,{kind:K.bark,roughness:.95}))),o=r()*6.283,s=t*.7,c=t*.3,l=e=>e<s?c*(.22+.78*(e/s)**2.6):c*Math.max(-.5,1-((e-s)/(t*.56))**1.35*1.5),u=[0,l(0),0],d=[];for(let e=1;e<=14;e++)for(let n=0;n<34;n++){let r=n/34*Math.PI*2,i=1+Math.sin(r*3+o)*.06+Math.sin(r*7+o*2)*.035,a=e/14*t*1.28,c=Math.sin(r*11+a*7+o)*.025*t*Math.min(1,a/s);u.push(Math.cos(r)*a*i,l(a)+c,Math.sin(r)*a*i)}let f=(e,t)=>e===0?0:1+(e-1)*34+t%34;for(let e=0;e<34;e++)d.push(0,f(1,e+1),f(1,e));for(let e=1;e<14;e++)for(let t=0;t<34;t++)d.push(f(e,t),f(e,t+1),f(e+1,t),f(e,t+1),f(e+1,t+1),f(e+1,t));let p=new P;p.setAttribute(`position`,new N(u,3)),p.setIndex(d),p.computeVertexNormals(),this.root.add(J(p,i,!0));for(let e=0;e<34;e++){let n=e/34*Math.PI*2+r()*.3,i=s*(.84+r()*.42),o=.5+r()*.75,c=r()<.18?.35:.08,u=l(i)+.02+r()*t*.07,d=[0,1,2,3].map(e=>{let a=e/3-.5,s=n+a*o,d=i+(r()-.5)*t*.09+(Math.abs(a)>.4?c*t*.5*r():0);return new A(Math.cos(s)*d,Math.max(l(d)+.01,u+(r()-.5)*.06+(Math.abs(a)>.4?c*r()*.5:0)),Math.sin(s)*d)});this.root.add(J(new ba(new ci(d),7,t*(.012+r()*.013),5),a[e%3],e%3==0))}let m=xd(e),h=4+Math.floor(r()*4);for(let e=0;e<h;e++){let n=t*(.125+r()*.025),i=e/h*Math.PI*2+r()*.35,a=t*(h>5?.33:.27)*(.85+r()*.3),o=J(Od(r,n,e===0),m,!0,!0);o.position.set(Math.cos(i)*a,l(a)+n*(e===0?.95:.8),Math.sin(i)*a);let s=e===0?.35:.55+r()*.8;o.rotation.set(Math.sin(i)*s,r()*6,-Math.cos(i)*s),this.root.add(o)}for(let e=0;e<5;e++){let e=J(kd(r,t*.11),m,!1,!0),n=t*(.08+r()*.4),i=r()*6.283;e.position.set(Math.cos(i)*n,l(n)+.02,Math.sin(i)*n),e.rotation.set(r()*1.2-.6,r()*6,r()*1.2-.6),this.root.add(e)}}},jd=class extends Z{build(){let e=this.ctx.lib,t=this.collider.size.x/2,n=this.rnd,r=e.cached(`meteorito`,()=>e.mat(`#322f2f`,{tex:e.T.get(`rock`),roughness:.92,metalness:.25})),i=e.cached(`meteorito-grieta`,()=>e.mat(`#1a0a14`,{emissive:16734746,emissiveIntensity:2.2,roughness:.7})),a=e.cached(`estelar-cristal`,()=>e.mat(`#8d80cc`,{kind:K.crystal,emissive:6968008,emissiveIntensity:.5})),o=new ha(t,3),s=o.getAttribute(`position`);for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getY(e),r=s.getZ(e),i=1+Math.sin(t*1.3+n*.7)*.12+Math.sin(n*2.1+r*1.2)*.1+Math.cos(r*1.7+t)*.08;s.setXYZ(e,t*i,n*i*.82,r*i)}o.computeVertexNormals();let c=J(o,r,!0);c.position.y=t*.42,c.rotation.y=n.next()*6,this.root.add(c);for(let e=0;e<5;e++){let r=n.next()*Math.PI*2,a=[];for(let n=0;n<5;n++){let i=n/4,o=r+(i-.5)*.9+Math.sin(i*7+e)*.1,s=.2+i*.9-.3;a.push(new A(Math.cos(o)*Math.cos(s)*t*1,t*.42+Math.sin(s)*t*.82,Math.sin(o)*Math.cos(s)*t*1))}this.root.add(J(new ba(new ci(a),10,t*.022,5),i,!1))}for(let e=0;e<7;e++){let e=n.next()*Math.PI*2,r=t*(.25+n.next()*.45),i=J(pd(()=>n.next(),t*.075,r),a,!0),o=t*(.8+n.next()*.35);i.position.set(Math.cos(e)*o,-.05,Math.sin(e)*o),i.rotation.set((n.next()-.5)*.7,n.next()*6,(n.next()-.5)*.7),this.root.add(i)}let l=new ic(16738858,3.5,t*4);l.position.y=t*1.2,this.root.add(l)}},Md=class extends Z{disc=null;runes=null;build(){let e=this.ctx.lib,t=this.collider.size.x/2-1,n=e.cached(`anillo-piedra`,()=>e.mat(`#3e3a48`,{tex:e.T.get(`stoneDark`),roughness:.82})),r=e.cached(`anillo-runa`,()=>e.mat(`#140c28`,{emissive:9075455,emissiveIntensity:2.6,roughness:.5})),i=new Oa({side:2,fog:!1,uniforms:{uTime:{value:0},uBody:{value:new M(this.collider.variant===1?4161496:14211294)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform float uTime; uniform vec3 uBody; varying vec2 vUv;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main(){
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          float a = atan(p.y, p.x);
          vec2 g = floor(p * 46.0);
          float h = hash(g);
          float star = step(0.975, h) * (0.45 + 0.55 * sin(uTime * 1.6 + h * 40.0));
          vec3 col = vec3(0.008, 0.01, 0.028) + max(star, 0.0) * vec3(0.95, 0.95, 1.1);
          vec2 q = p - vec2(0.08, 0.1);
          float body = 1.0 - smoothstep(0.31, 0.325, length(q));
          float lit = smoothstep(-0.32, 0.28, q.x + q.y * 0.6);
          float mottled = 0.86 + 0.14 * sin(q.x * 9.0 + sin(q.y * 7.0) * 1.5) * cos(q.y * 8.0 + sin(q.x * 6.0));
          col = mix(col, uBody * mottled * (0.05 + 0.95 * lit), body);
          float arms = 0.5 + 0.5 * sin(a * 5.0 + r * 9.0 - uTime * 1.2);
          float rim = smoothstep(0.5, 1.0, r);
          col += vec3(0.5, 0.42, 1.0) * rim * rim * (0.55 + 0.75 * arms) * 1.7;
          gl_FragColor = vec4(col, 1.0);
        }`}),a=J(new U(t,.72,10,44),n,!0);a.position.y=t+.3,this.root.add(a);for(let e of[-1,1]){let r=J(new I(1.8,1.8,2.6),n,!0);r.position.set(e*(t-.2),.7,0),this.root.add(r)}let o=new j;o.position.y=t+.3;for(let e=0;e<24;e++){let n=e/24*Math.PI*2;for(let e of[-.73,.73]){let i=new F(new I(.2,.46,.05),r);i.position.set(Math.cos(n)*(t-.02),Math.sin(n)*(t-.02),e),i.rotation.z=n,i.userData.dynamic=!0,o.add(i)}}o.userData.dynamic=!0,this.root.add(o),this.runes=o;let s=new F(new Xr(t-.55,40),i);s.position.y=t+.3,s.userData.dynamic=!0,this.root.add(s),this.disc=s;for(let e=0;e<8;e++){let r=e/8*Math.PI*2+.39,i=4+e%3*1.1,a=J(X(new L(.55,.85,i,5),2),n,!0);a.position.set(Math.cos(r)*(t+6),i/2-.2,Math.sin(r)*(t+6)),a.rotation.set(e%2?.05:-.06,r,e%3?.04:-.04),this.root.add(a)}let c=new ic(10128127,14,34);c.position.y=t,this.root.add(c)}update(e){this.disc&&(this.disc.material.uniforms.uTime.value=e),this.runes&&(this.runes.rotation.z=e*.12)}},Nd=class extends Q{build(){let e=this.ctx.lib,t=wu(e),{w:n,d:r}=this,i=e.cached(`dosel`,()=>e.mat(`#7d6a94`,{kind:K.cloth,side:2})),a=e.cached(`colcha`,()=>e.mat(`#c9b8a0`,{kind:K.cloth}));this.add(this.blk(n,.3,r,{radius:.04,bevel:1,step:2,tile:1.2}),t.dark,0,.32,0),this.add(this.blk(n-.14,.24,r-.14,{radius:.09,bevel:3,step:2,tile:1.5}),t.linen,0,.57,0),this.add(this.blk(n-.06,.07,r*.56,{radius:.035,bevel:2,step:1,jitter:.02,jitterScale:.35,tile:1}),a,0,.7,r*.2);for(let e of[-1,1])this.add(new H(.32,14,9).scale(1.35,.3,.62),t.linen,e*n*.24,.74,-r/2+.36);let o=new z;o.moveTo(-n/2,0),o.lineTo(n/2,0),o.lineTo(n/2,.95),o.quadraticCurveTo(0,1.75,-n/2,.95),this.add(new fa(o,{depth:.08,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1,curveSegments:14}),t.dark,0,.3,-r/2-.04);let s=()=>Tu([[.055,0],[.07,.1],[.05,.6],[.075,.72],[.045,.86],[.042,2.15],[.066,2.29],[.045,2.4499999999999997],[.045,2.65]],12);for(let e of[-1,1])for(let i of[-1,1])this.add(s(),t.dark,e*(n/2-.02),0,i*(r/2-.02));this.add(this.blk(n+.2,.12,r+.2,{radius:.03,bevel:1,tile:1.2}),t.dark,0,2.6799999999999997,0),this.add(Pd(n+.24,r+.24,.34),i,0,2.63,0);for(let e of[-1,1])for(let t of[-1,1])this.add(Fd(2.5),i,e*(n/2+.03),.06,t*(r/2+.03))}};function Pd(e,t,n){let r=[],i=[],a=[],o=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t),o=Math.ceil(i/.045),s=(r-t)/i,c=-(n-e)/i;for(let l=0;l<=o;l++){let u=l/o,d=Math.sin(u*i*21)*.022;a.push([e+(n-e)*u+s*d,t+(r-t)*u+c*d,u*i,d])}};o(-e/2,-t/2,e/2,-t/2),o(e/2,-t/2,e/2,t/2),o(e/2,t/2,-e/2,t/2),o(-e/2,t/2,-e/2,-t/2);for(let[e,t,i]of a)r.push(e,0,t,e*1.012,-n*(.82+.18*Math.abs(Math.sin(i*5.2))),t*1.012);for(let e=0;e<a.length-1;e++)i.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);return Id(r,i)}function Fd(e){let t=[],n=[];for(let n=0;n<=14;n++)for(let r=0;r<=28;r++){let i=n/14,a=r/28*Math.PI*2,o=.55+.45*Math.min(1,Math.abs(i-.42)*3.2),s=(.115+.02*Math.sin(a*7)+.012*Math.sin(a*3+i*4))*o*(i<.42?1.12:1);t.push(Math.cos(a)*s,i*e,Math.sin(a)*s)}for(let e=0;e<14;e++)for(let t=0;t<28;t++){let r=e*29+t,i=r+28+1;n.push(r,i,r+1,r+1,i,i+1)}return Id(t,n)}function Id(e,t){let n=new P;return n.setAttribute(`position`,new N(e,3)),n.setAttribute(`uv`,new N(new Float32Array(e.length/3*2),2)),n.setIndex(t),n.computeVertexNormals(),n}var Ld=class extends Q{build(){let e=this.ctx.lib,t=e.cached(`ventanal-piedra`,()=>e.mat(`#c8c0b6`,{kind:K.carved})),n=e.cached(`ventanal-plomo`,()=>e.mat(`#2b2a30`,{kind:K.metal,gloss:.3})),r=e.cached(`ventanal-vidrio`,()=>e.glow(`#5a7ab0`,8365288,1.15,{kind:K.flat})),{w:i,h:a}=this,o=a-i*.62,s=(e,t)=>{let n=new z;return n.moveTo(-e,t),n.lineTo(e,t),n.lineTo(e,o),n.quadraticCurveTo(e*.92,o+e*.85,0,o+e*1.24),n.quadraticCurveTo(-e*.92,o+e*.85,-e,o),n},c=s(i/2,.72);c.holes.push(new Oi(s(i/2-.24,.96).getPoints(14))),this.add(new fa(c,{depth:.26,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:14}),t,0,0,-.13),this.add(new va(s(i/2-.22,.95),14),r,0,0,-.05,!1);for(let e=-7;e<=7;e++)for(let t of[-1,1]){let r=zd(e*.36,t,i/2-.25,.97,o+(i/2-.25)*.86);r&&this.add(r,n,0,0,-.03,!1)}this.add(this.blk(.11,o+i*.5-.95,.14,{radius:.02,bevel:1}),t,0,.95+(o+i*.5-.95)/2,0),this.add(this.blk(i+.3,.14,.5,{radius:.03,bevel:2}),t,0,.72,.12);for(let e=0;e<7;e++)this.add(new I(.018,.012,.13),n,i*.2+e*.055,.795,.27,!1);let l=new F(new V(i*1.5,4.6,1,1),new Oa({transparent:!0,depthWrite:!1,fog:!1,blending:2,vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vUv;
void main(){
  vec2 p = vec2((vUv.x - 0.5) * 2.6, 1.0 - vUv.y);
  float r = 0.78 * (p.y < 0.62 ? 1.0 : sqrt(max(0.0, 1.0 - pow((p.y - 0.62) / 0.36, 2.0))));
  float in1 = smoothstep(0.10, -0.06, abs(p.x) - r) * smoothstep(0.0, 0.12, p.y) * smoothstep(1.0, 0.85, p.y);
  float mull = smoothstep(0.03, 0.09, abs(p.x));
  vec2 q = vec2(p.x + p.y * 1.6, p.x - p.y * 1.6) * 3.4;
  float lead = smoothstep(0.02, 0.12, min(abs(fract(q.x) - 0.5), abs(fract(q.y) - 0.5)));
  gl_FragColor = vec4(vec3(0.30, 0.42, 0.72) * in1 * mull * (0.55 + 0.45 * lead) * 0.62, 1.0);
}`}));l.rotation.x=-Math.PI/2,l.position.set(0,.075,3),l.userData.dynamic=!0,l.renderOrder=2,this.root.add(l);let u=new F(Rd(i*.72,a-.9,5.2),new Oa({transparent:!0,depthWrite:!1,fog:!1,side:2,blending:2,vertexShader:`attribute float aK; varying float vK; void main(){ vK = aK; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying float vK; void main(){ gl_FragColor = vec4(vec3(0.42, 0.55, 0.9) * 0.05 * (1.0 - vK) * (1.0 - vK), 1.0); }`}));u.position.set(0,.95,.05),u.userData.dynamic=!0,this.root.add(u);let d=new ic(10139903,16,13);d.position.set(0,2.6,2.2),this.root.add(d)}};function Rd(e,t,n){let r=[],i=[],a=(e,t,n,a)=>{r.push(...e,...t,...n,...e,...n,...a),i.push(0,1,1,0,1,0)},o=t,s=e/2;for(let e of[-1,1])a([e*s,o,0],[e*s*1.3,-.9,n],[e*s*1.3,-.9,n*.35],[e*s,0,0]);a([-s,o,0],[-s*1.3,-.9,n],[s*1.3,-.9,n],[s,o,0]),a([-s,0,0],[-s*1.3,-.9,n*.35],[s*1.3,-.9,n*.35],[s,0,0]);let c=new P;return c.setAttribute(`position`,new N(r,3)),c.setAttribute(`aK`,new N(i,1)),c}function zd(e,t,n,r,i){let a=(r+i)/2,o=.62*t,s=r,c=i,l=t=>e+o*(t-a),u=t=>a+(t-e)/o;for(let e of[-n,n]){let t=u(e);t>s&&t<c&&(Math.abs(l(s))>n?s=t:c=t)}return c-s<.12||Math.abs(l((s+c)/2))>n?null:new I(.022,Math.hypot(c-s,o*(c-s)),.022).rotateZ(-Math.atan(o)).translate(l((s+c)/2),(s+c)/2,0)}var Bd=class extends Q{build(){let e=this.ctx.lib,t=wu(e),n=e.cached(`caballito`,()=>e.mat(`#d8d0c4`,{kind:K.planks})),r=e.cached(`caballito-crin`,()=>e.mat(`#8a7a66`,{kind:K.thatch})),i=e.cached(`caballito-silla`,()=>e.mat(`#7a2f38`,{kind:K.cloth})),a=this.h/1.05,o=new j;o.scale.setScalar(a),this.root.add(o);for(let e of[-1,1]){let r=this.add(new U(1.05,.032,6,24,1.1),t.dark,e*.2,1.05,0,!0,o);r.rotation.set(0,Math.PI/2,0),r.rotateZ(-Math.PI/2-.55);for(let t of[-.26,.27])this.add(new L(.045,.026,.52,8),n,e*.15,.3,t*1.18,!0,o).rotation.set(-Math.sign(t)*.28,0,e*.18)}for(let e of[-.33,.33])this.add(new L(.018,.018,.42,6).rotateZ(Math.PI/2),t.wood,0,.08,e,!0,o);this.add(new Yr(.15,.46,6,14).rotateX(Math.PI/2),n,0,.6,0,!0,o);let s=this.add(new L(.075,.13,.42,12),n,0,.83,.33,!0,o);s.rotation.x=.5;let c=this.add(new Yr(.075,.2,5,12),n,0,1,.53,!0,o);c.rotation.x=1.95;for(let e of[-1,1])this.add(new R(.026,.09,6),n,e*.045,1.1,.44,!0,o);let l=this.add(new Yr(.04,.36,4,8).scale(.6,1,1.4),r,0,.9,.24,!0,o);l.rotation.x=.5;let u=this.add(new R(.06,.42,8),r,0,.52,-.46,!0,o);u.rotation.x=Math.PI+.35,this.add(new L(.162,.162,.24,14,1,!0,-1.3,2.6).rotateX(Math.PI/2).rotateZ(0),i,0,.6,-.02,!0,o).rotation.z=Math.PI/2,this.add(new L(.014,.014,.3,6).rotateZ(Math.PI/2),t.wood,0,.92,.38,!0,o)}},Vd=class extends Q{build(){let e=this.ctx.lib,t=[`#7a4a44`,`#5d6a58`,`#8a7a5c`,`#4f5a70`,`#8c6a4a`][(this.collider.variant??0)%5];this.root.rotation.y=Math.floor((this.collider.variant??0)/5)*Math.PI/8;let n=e.cached(`manta-${t}`,()=>e.mat(t,{kind:K.cloth,side:2})),r=[],i=[],a=this.rnd.next()*9,o=(e,t,n,r,i,a,o,s,c)=>{let l=i-n,u=a-r,d=Math.max(0,Math.min(1,((e-n)*l+(t-r)*u)/(l*l+u*u))),f=Math.max(0,Math.hypot(e-n-l*d,t-r-u*d)-o)/s;return f>=1?0:c*(1-f*f*(3-2*f))},s=(e,t)=>{let n=Math.max(0,.14-Math.abs(e-t))/.14;return Math.max(e,t)+n*n*.035*Math.min(1,Math.min(e,t)*6)};for(let e=0;e<=38;e++)for(let t=0;t<=34;t++){let n=t/34,i=e/38,c=.66+.34*Math.min(1,n*3.2),l=-.25+n*.94,u=-.03+(-.46+i*1.06+.03)*c,d=s(s(o(l,u,-.3,0,.02,-.05,.13,.2,.4),o(l,u,0,.02,.05,.25,.14,.19,.4)),o(l,u,.05,.25,.4,.08,.09,.2,.28)),f=Math.min(1,Math.min(i,1-i,1-n)*8),p=(Math.sin(l*17+u*6+a)*.5+Math.sin(u*23-l*9+a*2)*.35)*.011*(.5+d*2),m=Math.sin(i*13+a)*.02*(1-f);r.push(l+m,Math.max(.012,d*f+p*f+.014),u+Math.sin(n*11+a)*.02*(1-f))}for(let e=0;e<38;e++)for(let t=0;t<34;t++){let n=e*35+t,r=n+34+1;i.push(n,r,n+1,n+1,r,r+1)}this.add(Id(r,i),n,0,0,0);let c=e.cached(`manta-lino`,()=>e.mat(`#cfc6b4`,{kind:K.cloth})),l=this.add(this.blk(.34,.1,.5,{radius:.05,bevel:3,jitter:.008,step:.08,tile:.6}),c,-.5,.045,.04);l.rotation.y=Math.sin(a)*.12}};let Hd=[[.43,.07],[.51,0],[.555,.005],[.55,.04],[.5,.085],[.41,.19],[.345,.34],[.32,.52],[.315,.72],[.305,.86],[.25,.95],[.15,.995],[0,1]];var Ud=class extends Q{build(){let e=this.ctx.lib,t=e.cached(`trono-piedra`,()=>e.mat(`#8d8798`,{kind:K.carved})),n=e.cached(`trono-oscura`,()=>e.mat(`#5a5464`,{kind:K.carved})),r=e.cached(`trono-oro`,()=>e.mat(`#a8874a`,{kind:K.metal,gloss:.7})),i=e.cached(`trono-tela`,()=>e.mat(`#4a1f5c`,{kind:K.cloth})),{w:a,d:o}=this,s=.24;for(let e=0;e<3;e++)this.add(this.blk(a-e*.9,s,o-e*.55,{radius:.035,bevel:2,tile:1.4}),t,0,s*(e+.5),-e*.275);let c=s*3;this.add(this.blk(1.75,.62,1.25,{radius:.04,bevel:2,tile:1.2}),n,0,1.03,-.75),this.add(this.blk(1.3,.16,1.05,{radius:.07,bevel:3,tile:1}),i,0,1.41,-.67);for(let e of[-1,1])this.add(this.blk(.3,1.12,1.3,{radius:.05,bevel:2,tile:1.2}),t,e*.86,1.28,-.73),this.add(this.blk(.38,.14,1.42,{radius:.05,bevel:2,tile:1.2}),n,e*.86,1.9,-.73),this.add(Tu([[0,0],[.16,.02],[.2,.13],[.17,.25],[.07,.31],[0,.32]],16),r,e*.86,1.97,-.19999999999999996),this.add(this.blk(.34,3.7,.42,{radius:.04,bevel:2,tile:1.2}),t,e*.93,2.5700000000000003,-1.4100000000000001),this.add(this.blk(.44,.16,.52,{radius:.03,bevel:2,tile:1.2}),n,e*.93,4.46,-1.4100000000000001),this.add(new R(.2,.95,4).rotateY(Math.PI/4),t,e*.93,5,-1.4100000000000001),this.add(new H(.075,10,8),r,e*.93,5.5,-1.4100000000000001);let l=new z;l.moveTo(-.8,0),l.lineTo(.8,0),l.lineTo(.8,3.35),l.quadraticCurveTo(.74,4.35,0,5.05),l.quadraticCurveTo(-.74,4.35,-.8,3.35),this.add(new fa(l,{depth:.3,bevelEnabled:!0,bevelSize:.035,bevelThickness:.035,bevelSegments:2,curveSegments:14}),n,0,c,-1.5699999999999998);let u=new z;u.moveTo(-.56,0),u.lineTo(.56,0),u.lineTo(.56,1.75),u.quadraticCurveTo(.5,2.35,0,2.7),u.quadraticCurveTo(-.5,2.35,-.56,1.75),this.add(new fa(u,{depth:.05,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:12}),i,0,1.5699999999999998,-1.27),this.add(new U(.42,.045,10,36),r,0,4.739999999999999,-1.21).scale.set(.92,1,1),this.add(new B(Hd.map(([e,t])=>new k(e*.46,t*.46)),20).scale(1,1,.45),r,0,4.4799999999999995,-1.21);let d=e.cached(`trono-eco`,()=>e.glow(`#5a3c8c`,9063679,.55,{kind:K.crystal})),f=()=>this.rnd.next();for(let e=0;e<17;e++){let t=e%2?1:-1,n=f(),r=J(pd(f,.05+f()*.1,.35+f()*.95),d,!0);r.position.set(t*(.5+n*.55),c+f()*3.4,-1.6099999999999999+f()*.2),r.rotation.set(-.5+f()*.7,f()*6,-t*(.35+f()*.75)),this.root.add(r)}this.bells()}bells(){let e=this.ctx.lib,t=e.cached(`trono-bronce`,()=>e.mat(`#7d6442`,{kind:K.metal,gloss:.55,side:2})),n=e.cached(`trono-cadena`,()=>e.mat(`#33313a`,{kind:K.metal,gloss:.35}));[1.15,1.5,1.25,1.95,1.35,1.6,1.1].forEach((e,r)=>{let i=r-3,a=i*1.72,o=7.1+Math.abs(i)*.42+r%2*.5,s=.35-Math.abs(i)*.12,c=Wd(e,r,()=>this.rnd.next());this.add(c,t,a,o-e,s).rotation.set((this.rnd.next()-.5)*.3,this.rnd.next()*6,(this.rnd.next()-.5)*.36),this.add(new U(.14*e,.035*e,6,14),t,a,o+.08*e,s);for(let t=0;t<24;t++){let r=this.add(new U(.085,.022,5,10).scale(.75,1.3,1),n,a,o+.2*e+t*.185,s,!1);r.rotation.y=t%2?Math.PI/2:0}})}};function Wd(e,t,n){let r=new B(Hd.map(([t,n])=>new k(t*e,n*e)),40).toNonIndexed(),i=r.attributes.position,a=[.5,.28,.75,.42,1.15,.35,.6][t],o=[.55,.92,.45,.7,.6,.85,.4][t],s=Array.from({length:12},()=>n()),c=[];for(let t=0;t<i.count;t+=3){let n=(i.getX(t)+i.getX(t+1)+i.getX(t+2))/3,r=(i.getY(t)+i.getY(t+1)+i.getY(t+2))/3/e,l=(i.getZ(t)+i.getZ(t+1)+i.getZ(t+2))/3,u=Math.abs(Math.atan2(l,n)),d=a*(1-r/o)*(.7+.6*s[Math.floor(r*11.9)]);r<o&&u<d||c.push(t,t+1,t+2)}let l=new Float32Array(c.length*3);c.forEach((e,t)=>l.set([i.getX(e),i.getY(e),i.getZ(e)],t*3));let u=new P;u.setAttribute(`position`,new Un(l,3)),u.setAttribute(`uv`,new Un(new Float32Array(c.length*2),2));let d=new Float32Array(c.length*3),f=r.attributes.normal;return c.forEach((e,t)=>d.set([f.getX(e),f.getY(e),f.getZ(e)],t*3)),u.setAttribute(`normal`,new Un(d,3)),u}let Gd=(e,t,n)=>e+(t-e)*n,Kd=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function qd(e,t,n){let r=(e,t,n)=>{let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,1274126177);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967295},i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=e-i,c=t-a,l=n-o,u=s*s*(3-2*s),d=c*c*(3-2*c),f=l*l*(3-2*l),p=e=>Gd(Gd(r(i,a,e),r(i+1,a,e),u),Gd(r(i,a+1,e),r(i+1,a+1,e),u),d);return Gd(p(o),p(o+1),f)}function Jd(e,t,n,r){let i=.5,a=0;for(let o=0;o<r;o++)a+=qd(e,t,n)*i,e=e*2.03+7.1,t=t*2.03+3.3,n=n*2.03+5.7,i*=.5;return a}let Yd=[232,238,244],Xd=[158,130,84];function Zd(e){let t=/* @__PURE__ */ new Uint8Array(1179648);for(let n=0;n<384;n++){let r=(n+.5)/384*Math.PI,i=Math.cos(r),a=Math.sin(r),o=Math.abs(i);for(let r=0;r<768;r++){let s=(r+(383-n)*768)*4,c=r/768*Math.PI*2,l=Math.cos(c)*a,u=Math.sin(c)*a;if(e){let e=Jd(l*2+9,i*2.6,u*2,2)*1.5,n=Jd(l*2.4+e,i*5.2+e*.7+20,u*2.4-e,5);t[s]=t[s+1]=t[s+2]=255,t[s+3]=Kd(.47,.68,n+(o>.8?.04:0))*235;continue}let d=Jd(l*1.7+3.4,i*1.7+11,u*1.7+8.2,6)-.5,f=Kd(.46,.62,Jd(l*2.6+30,i*2.6,u*2.6,3))*Kd(.75,.3,o),p=Kd(.86,.93,o+d*.35),m=Kd(-.004,.006,d),h=Kd(-.075,0,d),g=[Gd(9,34,h),Gd(34,92,h),Gd(84,128,h)],_=[58+d*260,88+d*120,44+d*90];for(let e=0;e<3;e++)t[s+e]=Math.min(255,Gd(Gd(g[e],Gd(_[e],Xd[e],f),m),Yd[e],p));t[s+3]=255}}let n=new qr(t,768,384);return n.colorSpace=xe,n.wrapS=oe,n.magFilter=ue,n.minFilter=de,n.generateMipmaps=!0,n.needsUpdate=!0,n}var Qd=class extends Z{always=!0;clouds=null;earth=null;build(){let e=new A(-190,128,440),t=new F(new H(74,48,32),new Nr({map:Zd(!1),fog:!1})),n=new F(new H(74.888,48,32),new Nr({map:Zd(!0),fog:!1,transparent:!0,depthWrite:!1})),r=new F(new H(75.48,48,32),new Oa({transparent:!0,depthWrite:!1,fog:!1,vertexShader:`varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix * normal); vec4 p = modelViewMatrix * vec4(position, 1.0); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform vec3 uSun; varying vec3 vN; varying vec3 vV; void main(){ float l = clamp(dot(normalize(vN), uSun) * 1.6 + 0.35, 0.0, 1.0); float rim = pow(1.0 - clamp(dot(normalize(vN), vV), 0.0, 1.0), 3.0); vec3 c = vec3(0.35, 0.6, 1.0) * rim * l * 1.5; float a = max(1.0 - l, rim * l); gl_FragColor = vec4(c, a); }`,uniforms:{uSun:{value:new A(.75,.45,.5).normalize()}}}));for(let i of[t,n,r])i.position.copy(e),i.frustumCulled=!1,i.userData.dynamic=!0,this.root.add(i);t.rotation.z=.32,n.rotation.z=.32,this.earth=t,this.clouds=n}update(e){this.earth&&(this.earth.rotation.y=e*.006),this.clouds&&(this.clouds.rotation.y=e*.011)}},$d=class extends Z{build(){let e=this.ctx.lib,t=this.collider.size.y,n=()=>this.rnd.next(),r=e.cached(`cristal-aguja`,()=>e.mat(`#9cc2d8`,{kind:K.crystal})),i=4+Math.floor(n()*4);for(let e=0;e<i+9;e++){let a=e>=i,o=t*(e===0?1:a?.06+n()*.12:.35+n()*.45),s=J(pd(n,t/12*(e===0?.9:a?.12+n()*.14:.36+n()*.35),o),r,!0),c=e*2.39996+n(),l=e===0?0:t/12*(a?1.3+n()*1.4:.8+n()*.7),u=e===0?.1:a?1.1:.5;s.position.set(Math.cos(c)*l,-.15,Math.sin(c)*l),s.rotation.set((n()-.5)*u,n()*6,(n()-.5)*u),this.root.add(s)}}};let ef=[`position`,`normal`,`color`];function tf(e){let t=Nc(e.map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))ef.includes(e)||t.deleteAttribute(e);return t}),!1);return t.userData.shared=!0,t.computeBoundingSphere(),t}function nf(e,t){let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),i=new Float32Array(n.count*3),a=new A,o=new A,s=new M;for(let e=0;e<n.count;e++)a.fromBufferAttribute(n,e),o.fromBufferAttribute(r,e),t(a,o,s),i.set([s.r,s.g,s.b],e*3);return e.setAttribute(`color`,new Un(i,3)),e}function rf(e,t,n,r){let i=e.computeFrenetFrames(t,!1),a=[],o=[],s=new A;for(let o=0;o<=t;o++){e.getPointAt(o/t,s);let c=i.normals[o],l=i.binormals[o];for(let e=0;e<n;e++){let i=e/n*Math.PI*2,u=r(o/t,e),d=Math.cos(i)*u,f=Math.sin(i)*u;a.push(s.x+c.x*d+l.x*f,s.y+c.y*d+l.y*f,s.z+c.z*d+l.z*f)}}for(let e=0;e<t;e++)for(let t=0;t<n;t++){let r=e*n+t,i=e*n+(t+1)%n;o.push(r,i,r+n,i,i+n,r+n)}let c=new P;return c.setAttribute(`position`,new N(a,3)),c.setIndex(o),c.computeVertexNormals(),af(c,e)}function af(e,t){let n=new A().fromBufferAttribute(e.getAttribute(`position`),0),r=new A().fromBufferAttribute(e.getAttribute(`normal`),0);if(n.sub(t.getPointAt(0)).dot(r)>=0)return e;let i=e.index;for(let e=0;e<i.count;e+=3){let t=i.getX(e);i.setX(e,i.getX(e+1)),i.setX(e+1,t)}return e.computeVertexNormals(),e}let of=(...e)=>new ci(e.map(e=>new A(...e)));new M(.4,.38,.22),new M(.17,.23,.1),new M(.06,.098,.046),new M(.12,.092,.062);let sf=[[new M(.085,.036,.024),new M(.2,.098,.055)],[new M(.05,.043,.062),new M(.14,.12,.15)],[new M(.11,.066,.026),new M(.26,.18,.09)]],cf=new M(.35,1.5,1.2);function lf(e,t){let n=[],r=[],i=[],[a,o]=sf[t%sf.length],s=(t,s,c,l,u)=>{let d=(e()-.5)*c*.16,f=(e()-.5)*c*.16,p=l*(.13+e()*.04),m=of([t,-.15,s],[t+d*.2,c*.4,s+f*.2],[t+d,c,s+f]),h=e()*10,g=rf(m,7,12,(e,t)=>p*(1.75-1.05*Math.min(1,e*2.6)+.28*Math.max(0,e-.75)*4*.3)*(1+.05*Math.sin(t*2.1+h)));if(n.push(nf(g,(e,n,r)=>{let i=Math.min(1,Math.max(0,e.y/c)),a=.85+.15*Math.sin(Math.atan2(e.z-s,e.x-t)*11+h);r.setRGB((.3+i*.12)*a,(.25+i*.12)*a,(.17+i*.12)*a)})),u){let e=new R(p*2.3,p*1.6,14,1,!0),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)t.getY(e)<0&&t.setY(e,t.getY(e)-Math.abs(Math.sin(e*1.7+h))*p*.7);e.computeVertexNormals();let r=m.getPointAt(.76);e.translate(r.x,r.y,r.z),n.push(nf(e,(e,t,n)=>void n.setRGB(.34,.29,.2)))}let _=(e,t)=>{let n=new P,r=[],i=[];for(let n=0;n<=t;n++){let i=n/t;for(let t=0;t<e;t++){let n=t/e*Math.PI*2,a=1+i*i*(.05*Math.sin(n*3+h)+.035*Math.sin(n*7-h)),o=l*Math.sin(i*Math.PI*.5)*a,s=l*(.42*Math.cos(i*Math.PI*.5)+.1*Math.exp(-i*i*22))-l*.1*i**7*(1+.6*Math.sin(n*5+h));r.push(Math.cos(n)*o,s,Math.sin(n)*o)}}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=n*e+t,a=n*e+(t+1)%e;i.push(r,r+e,a,a,r+e,a+e)}return n.setAttribute(`position`,new N(r,3)),n.setIndex(i),n.computeVertexNormals(),nf(n,(e,t,n)=>{let r=Math.min(1,Math.hypot(e.x,e.z)/l),i=Math.atan2(e.z,e.x),s=Math.sin(i*17+r*31+h)*Math.sin(r*38+Math.sin(i*5)*2)>.3?1.35:.92;n.copy(a).lerp(o,r**1.4).multiplyScalar(s*(.85+.15*Math.sin(i*23)))})},v=(e,t)=>{let n=[],r=[],i=(e,i,a,o)=>{n.push(Math.cos(a)*e,i,Math.sin(a)*e),t?r.push(t.r*o,t.g*o,t.b*o):r.push(o,o,o)};for(let t=0;t<e;t++){let n=t/e*Math.PI*2,r=(t+1)/e*Math.PI*2,a=e=>.965*(1+.05*Math.sin(e*3+h)+.035*Math.sin(e*7-h)),o=e=>-l*.1*(1+.6*Math.sin(e*5+h))+.01,s=t%2?1:.42,c=t%2?-l*.05:l*.03;i(l*.12,l*.1,n,s*.55),i(l*a(n),o(n),n,s*1.15),i(l*.62,l*.02+c,(n+r)/2,s),i(l*a(n),o(n),n,s*1.15),i(l*a(r),o(r),r,s*1.15),i(l*.62,l*.02+c,(n+r)/2,s),i(l*a(r),o(r),r,s*1.15),i(l*.12,l*.1,r,s*.55),i(l*.62,l*.02+c,(n+r)/2,s),i(l*.12,l*.1,r,s*.55),i(l*.12,l*.1,n,s*.55),i(l*.62,l*.02+c,(n+r)/2,s)}let a=new P;return a.setAttribute(`position`,new N(n,3)),a.setAttribute(`color`,new N(r,3)),a.computeVertexNormals(),a},y=e=>(e.rotateZ(-d/c*.9),e.rotateX(f/c*.9),e.translate(t+d,c-l*.08,s+f),e);if(n.push(y(_(u?30:16,u?9:5))),r.push(y(v(u?44:20,null))),u){let e=rf(m,2,5,()=>p*1.05);i.push(nf(e,(e,t,n)=>void n.setRGB(.3,.26,.18)),y(_(10,3)),y(v(10,cf)))}};s(0,0,3.6+e()*2.6,1.5+e()*.9,!0);let c=1+Math.floor(e()*3.4);for(let t=0;t<c;t++){let n=t*2.1+e()*1.3,r=.8+e()*1;s(Math.cos(n)*r,Math.sin(n)*r,.5+e()*1.5,.28+e()*.5,!1)}return{solid:tf(n),kind:K.cloth,glow:tf(r),crystal:null,far:tf(i),farAs:`glow`}}function uf(e,t){return e.cached(`vertexTinted-${t}`,()=>{let n=e.mat(`#ffffff`,{kind:t});return n.vertexColors=!0,n})}var df=class extends Z{build(){let e=this.ctx.lib,t=lf(()=>this.rnd.next(),Math.floor(this.rnd.next()*3)),n=e.cached(`seta-laminas`,()=>{let t=e.mat(`#5ea88f`,{kind:K.flat,emissive:4168832,emissiveIntensity:.5,side:2});return t.vertexColors=!0,t}),r=new j;r.add(J(t.solid,uf(e,t.kind),!0),new F(t.glow,n));let i=new Tn().setFromBufferAttribute(t.solid.getAttribute(`position`)),a=Math.max(i.max.x-i.min.x,i.max.z-i.min.z),o=this.collider.size.y/i.max.y,s=Math.max(o*.7,Math.min(o*1.3,this.collider.size.x/a));r.scale.set(s,o,s),this.root.add(r)}},ff=class extends Q{build(){let e=this.ctx.lib,t=e.cached(`hueso-viejo`,()=>e.mat(`#d6cdb4`,{tex:e.T.get(`stoneTrim`),roughness:.92})),{w:n,h:r}=this,i=n/2,a=new ci([new A(-i,r*.35,0),new A(-i*.4,r*.9,0),new A(i*.4,r,0),new A(i,r*.45,0),new A(i*1.3,.1,0)]);this.add(new ba(a,22,r*.055,7),t,0,0,0);for(let e=0;e<8;e++){let n=(e+.5)/8,o=-i*.7+i*1.4*n,s=a.getPoint(.15+n*.6),c=(.55+Math.sin(n*Math.PI)*.55)*r*.46;for(let e of[-1,1]){let n=new ci([new A(o,s.y,0),new A(o+.1,s.y-.05*r,e*c*.8),new A(o+.25,s.y*.55,e*c*1.15),new A(o+.35,.05,e*c*.95)]);this.add(new ba(n,10,r*.03,6),t,0,0,0)}this.add(new I(r*.1,r*.14,r*.07),t,o,s.y+r*.05,0)}let o=new F(new ha(r*.28,1),t);o.scale.set(1.5,.8,.8),o.position.set(-i*1.12,r*.25,0),o.castShadow=!0,this.root.add(o);let s=new F(new I(r*.6,r*.05,r*.26),t);s.position.set(-i*1.2,r*.05,0),s.rotation.z=.12,s.castShadow=!0,this.root.add(s);for(let t of[-1,1]){let n=new F(new H(r*.07,8,6),e.cached(`slit-dark`,()=>e.mat(`#14100c`,{roughness:1})));n.position.set(-i*1.17,r*.3,t*r*.18),this.root.add(n)}}},pf=class extends Z{build(){let e=this.ctx.lib,t=this.collider.size.y,n=this.collider.radius??.5,r=this.rnd,i=()=>r.next(),a=e.cached(`helecho-tronco`,()=>e.mat(`#c8b49a`,{tex:e.T.get(`bark`),roughness:.96,normalScale:1.4})),o=t*.7,s=new A((i()-.5)*.25,1,(i()-.5)*.25).normalize(),c=X(new L(n*.5,n*1.05,o,10,6),1.2),l=c.getAttribute(`position`);for(let e=0;e<l.count;e++){let t=l.getY(e)+o/2,n=t/o,r=1+Math.max(0,Math.sin(t*9+l.getX(e)*3))*.12;l.setXYZ(e,l.getX(e)*r+s.x*t*.6*n,l.getY(e),l.getZ(e)*r+s.z*t*.6*n)}c.computeVertexNormals();let u=J(c,a,!0);u.position.y=o/2,this.root.add(u);let d=new A(s.x*o*.6*.5,o,s.z*o*.6*.5),f=new M(`#8ab872`).multiplyScalar(.85+i()*.25),p=_d(i,{count:16+Math.floor(i()*5),origin:d,length:[t*.5,t*.66],width:t*.11,lift:[.55,.95],droop:1.5,tint:f,segments:7});this.root.add(J(p,dl(e,`frondCard`),!0));let m=e.cached(`helecho-cayado`,()=>e.mat(`#7a9a4a`,{roughness:.8}));for(let e=0;e<4;e++){let t=e/4*Math.PI*2+i(),r=new F(new U(n*.28,n*.08,5,10,Math.PI*1.5),m);r.position.set(d.x+Math.cos(t)*n*.25,d.y+n*.5,d.z+Math.sin(t)*n*.25),r.rotation.set(Math.PI/2,0,t),this.root.add(r)}}},mf=class extends Z{always=!0;puffs=[];cloud=[];build(){let e=this.ctx.lib,t=this.collider.radius??30,n=e.T.sprite(`smoke`);for(let e=0;e<36;e++){let t=new Er(new fr({map:n,color:3946036,transparent:!0,opacity:.8,depthWrite:!1,fog:!0}));t.userData.dynamic=!0,t.renderOrder=2,this.root.add(t),this.puffs.push({s:t,ph:e/36,sp:.02+e%5*.002,lane:e%3})}for(let e=0;e<9;e++){let e=new Er(new fr({map:n,color:6971998,transparent:!0,opacity:.4,depthWrite:!1,fog:!0}));e.userData.dynamic=!0,e.renderOrder=2,this.root.add(e),this.cloud.push(e)}let r=new ic(16738852,70,t*6);r.position.y=12,this.root.add(r);let i=new Er(e.glowSprite(16742960,.55));i.scale.setScalar(t*2.4),i.position.y=6,i.userData.dynamic=!0,this.root.add(i)}update(e){let t=this.collider.radius??30;for(let n of this.puffs){let r=((e*n.sp+n.ph)%1+1)%1,i=14+r*170,a=(t*.35+r*38)*(n.lane-1),o=Math.sin(r*6+n.lane*2.1+e*.2)*(t*.25+r*14);n.s.position.set(o+a*.6+r*r*80,i,Math.cos(r*5+n.lane)*(t*.2+r*12)+a*.4),n.s.scale.setScalar(t*1.25+r*95);let s=n.s.material;s.opacity=.78*Math.min(1,r*10)*(1-r*.7);let c=1-Math.min(1,r*5);s.color.setRGB(.3+c*.45,.27+c*.14,.25+c*.03),s.rotation=r*1.5+n.lane}this.cloud.forEach((t,n)=>{let r=n/this.cloud.length*Math.PI*2+e*.004;t.position.set(80+Math.cos(r)*70,185+Math.sin(n*1.7)*12,Math.sin(r)*55),t.scale.setScalar(150+Math.sin(e*.05+n)*14),t.material.rotation=r})}},hf=class extends Jl{yard=!1;lamps=[];decorate(e){let t=this.ctx.lib,{w:n,h:r}=this;for(let t of[-1,1]){let r=t*n*.32,i=new F(new I(.8,.9,.06),e.winMat);i.position.set(r,1.7,e.front-.1),this.root.add(i),e.add(e.timber(1,.1,.14),e.beam,r,2.2,e.front-.05),e.add(e.timber(1,.1,.2),e.beam,r,1.2,e.front-.03);for(let t of[-.45,.45])e.add(e.timber(.1,1,.12),e.beam,r+t,1.7,e.front-.05)}let i=r*.5+.1,a=n*.55;e.add(e.blk(a,.12,1.1,{radius:.03,bevel:1,step:2,tile:1.2}),e.boards,0,i,e.front+.5);for(let t of[-1,1]){let n=e.add(e.timber(.1,1.2,.1),e.beam,t*(a/2-.1),i-.45,e.front+.35);n.rotation.x=.6}e.add(e.timber(a,.08,.08),e.beam,0,i+.95,e.front+1.02);for(let t=-a/2+.1;t<=a/2-.05;t+=.22)e.add(e.timber(.05,.9,.05),e.beam,t,i+.5,e.front+1.02);let o=t.cached(`sign-pewter`,()=>t.mat(`#a8a8b0`,{roughness:.4,metalness:.7}));Uu(e,this.root,n/2-.3,3.3,e.front-.05,`tankard`,o);for(let t of[-1,1]){let r=t*(n/2+.6),i=e.front+2;e.add(e.blk(.8,.07,1.6,{radius:.02,bevel:1,step:2,tile:1.2}),e.boards,r,.78,i);for(let t of[-.6,.6])e.add(e.timber(.6,.74,.08),e.beam,r,.37,i+t);for(let t of[-.75,.75])e.add(e.blk(.3,.06,1.6,{radius:.02,bevel:1,step:2,tile:1.2}),e.boards,r+t,.45,i),e.add(e.timber(.25,.42,.08),e.beam,r+t,.21,i);let a=new F(new L(.06,.065,.16,10),o);a.position.set(r,.9,i+.3),this.root.add(a)}let s=new B([[0,0],[.27,0],[.31,.12],[.34,.4],[.31,.68],[.27,.8],[0,.8]].map(([e,t])=>new k(e,t)),16);for(let t=0;t<3;t++){let r=new F(s,e.boards);r.position.set(-n/2-.5,t===2?.8:0,e.front-1-(t===1?.7:0)-(t===2?.35:0)),r.castShadow=!0,this.root.add(r)}for(let t of[-1,1]){let n=new ic(16756832,3.5,7);n.lamp=!0,n.position.set(t*1.2,2.4,e.front+.5),this.root.add(n),this.lamps.push(n);let r=ql(Gl(this.ctx.lib),.95);r.position.set(t*1.2,2.4,e.front+.2),this.root.add(r)}}},gf=class extends Q{bell=new j;lamp=null;build(){let e=this.ctx.lib,t=Gl(e),{w:n,d:r,h:i}=this,a=Math.min(3.4,n*.5),o=r-a*.6,s=-r/2+o/2,c=i*.45;this.add(this.blk(n+.3,.7,o+.3,{radius:.1,jitter:.02,tile:1.5}),t.trim,0,.35,s),this.add(this.blk(n,c,o,{radius:.15,jitter:.03,tile:2.5}),t.stone,0,.6+c/2,s);let l=new j;l.position.z=s,this.root.add(l),Kl(l,(e,t,n,r)=>this.blk(e,t,n,r),t.slate,n,o,c+.55,1.3,.35);for(let e of[-1,1])for(let r=0;r<3;r++){let i=s-o/2+o/3*(r+.5),a=this.add(this.blk(.6,c*.85,.6,{radius:.08,bevel:1,jitter:.02,tile:1.5}),t.trim,e*(n/2+.25),c*.85/2+.3,i);if(a.scale.z=1,r<2){let r=i+o/6,a=this.lancet(t);a.position.set(e*(n/2+.02),c*.62,r),a.rotation.y=Math.PI/2*e,this.root.add(a)}}let u=new F(X(new L(n*.38,n*.4,c,20,2,!1,Math.PI/2,Math.PI),2.5),t.stone);u.position.set(0,.6+c/2,s-o/2),u.castShadow=!0,this.root.add(u);let d=new F(X(new R(n*.44,c*.6,20,2,!1,Math.PI/2,Math.PI),2.5),t.slate);d.position.set(0,.6+c+c*.3,s-o/2),this.root.add(d);let f=r/2-a/2,p=i-3.2;this.add(this.blk(a,p,a,{radius:.14,jitter:.03,tile:2.5}),t.stone,0,p/2,f);let m=p;for(let[e,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])this.add(this.blk(.45,2,.45,{radius:.06,bevel:1,tile:1.5}),t.trim,e*(a-.45)/2,m+1,f+n*(a-.45)/2);this.add(this.blk(a+.3,.3,a+.3,{radius:.06,bevel:1,tile:1.5}),t.trim,0,m+2.15,f);let h=new F(X(new R(a*.78,3,4,3),2.5),t.slate);h.rotation.y=Math.PI/4,h.position.set(0,m+2.3+1.5,f),h.castShadow=!0,this.root.add(h);let g=new F(new H(.12,10,8),t.bronze);g.position.set(0,m+5.35,f),this.root.add(g);let _=new F(new B([[.03,.75],[.25,.7],[.42,.35],[.5,.05],[.56,0]].map(([e,t])=>new k(e,t)),20),t.bronze);_.position.y=-.8,_.castShadow=!0,this.bell.add(_),this.bell.position.set(0,m+1.9,f),this.bell.userData.dynamic=!0,_.userData.dynamic=!0,this.root.add(this.bell),this.add(this.timber(a-.4,.16,.16),t.beam,0,m+1.95,f);let v=1.4,y=2.5,b=r/2+.01,x=new z;x.moveTo(-1.4/2,0),x.lineTo(v/2,0),x.lineTo(v/2,y-v/2),x.absarc(0,y-v/2,v/2,0,Math.PI,!1),x.closePath();let S=new fa(x,{depth:.08,bevelEnabled:!1,curveSegments:12}),C=S.attributes.uv;for(let e=0;e<C.count;e++)C.setXY(e,C.getX(e)/2,C.getY(e)/2);this.add(S,t.planks,0,0,b-.05);let w=new z;w.moveTo(-1.4/2-.35,0),w.lineTo(1.0499999999999998,0),w.lineTo(1.0499999999999998,y-v/2),w.absarc(0,y-v/2,1.0499999999999998,0,Math.PI,!1),w.closePath(),w.holes.push(x);let T=new fa(w,{depth:.22,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2,curveSegments:12}),E=T.attributes.uv;for(let e=0;e<E.count;e++)E.setXY(e,E.getX(e)/1.5,E.getY(e)/1.5);this.add(T,t.trim,0,0,b-.12);let D=new F(new U(.45,.1,8,20),t.trim);D.position.set(0,3.6,b+.02),this.root.add(D);let O=new F(new Xr(.42,18),t.window);O.position.set(0,3.6,b),this.root.add(O);for(let e=0;e<3;e++){let n=new F(new I(.03,.84,.03),t.iron);n.position.set(0,3.6,b+.015),n.rotation.z=e/3*Math.PI,this.root.add(n)}let ee=new F(new U(.2,.018,5,18),t.iron);ee.position.set(0,3.6,b+.015),this.root.add(ee),this.lamp=new ic(16756832,3.5,7),this.lamp.lamp=!0,this.lamp.position.set(1.2999999999999998,2.2,b+.5),this.root.add(this.lamp)}update(e){this.bell.rotation.x=Math.sin(e*.7)*.04}lancet(e){let t=new j,n=.32,r=.72,i=.5,a=e=>{let t=new z,a=n+e,o=r+e;return t.moveTo(-a,-o),t.lineTo(a,-o),t.lineTo(a,r),t.quadraticCurveTo(a,r+(i+e)*.62,0,1.22+e),t.quadraticCurveTo(-a,r+(i+e)*.62,-a,r),t},o=new F(new va(a(0),10),e.window);t.add(o);let s=a(.14);s.holes.push(a(0));let c=new F(new fa(s,{depth:.1,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1,curveSegments:10}),e.trim);c.castShadow=!0,t.add(c);let l=new F(this.blk(1.08,.1,.22,{radius:.03,bevel:1,tile:1.5}),e.trim);l.position.set(0,-.88,.06),t.add(l);let u=(n,r,i,a,o=.014)=>{let s=new F(new I(o,Math.hypot(i-n,a-r),.018),e.iron);s.position.set((n+i)/2,(r+a)/2,.012),s.rotation.z=-Math.atan2(i-n,a-r),t.add(s)};u(0,-.72,0,1.2,.022);for(let e of[-.72*.34,r*.36])u(-.32,e,n,e,.022);for(let e=-.72-n*2;e<r;e+=.32)for(let t of[1,-1]){let r=Math.max(e,-.72),i=(r-e)/(2*n),a=Math.min(e+2*n,.945),o=(a-e)/(2*n);o>i&&u(t*(-.32+i*2*n),r,t*(-.32+o*2*n),a)}return t}},_f=class extends Q{build(){let e=this.ctx.lib,t=Gl(e),n=Math.min(this.w,this.d)/2,r=new B([[n*.72,0],[n,0],[n*1.04,.85],[n*.98,.95],[n*.7,.95],[n*.7,.2]].map(([e,t])=>new k(e,t)),28);this.add(X(r,1.5),t.trim,0,0,0);let i=new F(new Xr(n*.7,20).rotateX(-Math.PI/2),e.cached(`tub-water`,()=>e.mat(`#2a3a44`,{roughness:.1,metalness:.2})));i.position.y=.3,this.root.add(i);for(let e of[-1,1])this.add(this.timber(.16,2.4,.16),t.beam,e*n*.92,1.2,0);let a=new j;a.position.y=2.35,this.root.add(a);for(let e of[-1,1]){let r=new F(this.blk(n*2.6,.08,1.1,{radius:.03,bevel:1,step:2,tile:2.5}),t.tiles);r.position.set(0,.3,e*.45),r.rotation.x=e*.55,r.castShadow=!0,a.add(r)}let o=new F(new L(.07,.07,n*1.9,10).rotateZ(Math.PI/2),t.beam);o.position.y=1.7,this.root.add(o);let s=this.add(this.timber(.05,.4,.05),t.iron,n*.98,1.55,.05);s.rotation.x=.3;let c=new F(new L(.015,.015,1.1,5),e.cached(`rope`,()=>e.mat(`#b89a6a`,{roughness:.95})));c.position.set(0,1.15,0),this.root.add(c);let l=new F(new L(.16,.13,.26,12),t.boards);l.position.set(0,.55,0),l.castShadow=!0,this.root.add(l)}};let vf=[.2,.66,.96,1,.8,.34],yf={col:[`#46603c`,`#87a06c`],repollo:[`#5d7748`,`#a3b67e`],puerro:[`#4a6a2e`,`#8fae55`],calabaza:[`#3c5626`,`#6f8a3c`],judia:[`#35521f`,`#6d8f3a`]};var bf=class{rnd;pos=[];col=[];idx=[];constructor(e){this.rnd=e}leaf(e,t,n,r,i,a,o,s,c,l,u=.25){let d=this.pos.length/3,f=Math.sin(r),p=Math.cos(r),m=0,h=0;for(let r=0;r<=3;r++){let g=r/3,_=a/2*(r===3?u:Math.sin(Math.PI*(.18+g*.62))),v=c.clone().lerp(l,g);for(let i of[-1,1])this.pos.push(e+f*m+p*_*i,t+h+(r>0&&r<3?_*.35:0),n+p*m-f*_*i),this.col.push(v.r,v.g,v.b);let y=o+(s-o)*(g+.5/3);m+=Math.cos(y)*i/3,h+=Math.sin(y)*i/3,r<3&&this.idx.push(d+r*2,d+r*2+1,d+r*2+2,d+r*2+1,d+r*2+3,d+r*2+2)}}broad(e,t,n,r,i,a,o,s,c,l,u=0){let d=vf.length-1,f=this.pos.length/3,p=Math.sin(r),m=Math.cos(r),h=l.clone().lerp(new M(`#cfd8ae`),.45),g=u,_=0;for(let r=0;r<=d;r++){let u=r/d,v=a/2*vf[r],y=o+(s-o)*u,b=c.clone().lerp(l,.25+.75*u);for(let r of[-1,0,1]){let i=r?v*.42+this.rnd.range(-.1,.1)*v:0;this.pos.push(e+p*(g-Math.sin(y)*i)+m*v*r,t+_+Math.cos(y)*i,n+m*(g-Math.sin(y)*i)-p*v*r);let a=r?b:h,o=r?this.rnd.range(.9,1.06):1-u*.12;this.col.push(a.r*o,a.g*o,a.b*o)}if(g+=Math.cos(y)*i/d,_+=Math.sin(y)*i/d,r<d)for(let e of[0,1])this.idx.push(f+r*3+e,f+r*3+1+e,f+r*3+3+e,f+r*3+1+e,f+r*3+4+e,f+r*3+3+e)}}heart(e,t,n,r,i,a){let o=this.pos.length/3,[s,c]=[6,10],l=a.clone().lerp(new M(`#d6dcae`),.4);for(let a=0;a<=s;a++)for(let u=0;u<=c;u++){let d=a/s*Math.PI*.92,f=u/c*Math.PI*2,p=r*(1+.05*Math.sin(f*3+d*2.2));this.pos.push(e+Math.cos(f)*Math.sin(d)*p,t+Math.cos(d)*p*.9,n+Math.sin(f)*Math.sin(d)*p);let m=i.clone().lerp(l,.55+.35*Math.cos(d)+(u%2?.12:-.06));if(this.col.push(m.r,m.g,m.b),a<s&&u<c){let e=o+a*(c+1)+u;this.idx.push(e,e+1,e+c+1,e+1,e+c+2,e+c+1)}}}plant(e,t,n,r,i=1){let a=this.rnd,o=i*a.range(.82,1.15),[s,c]=yf[e],l=new M(s).multiplyScalar(a.range(.85,1.1)),u=new M(c).multiplyScalar(a.range(.88,1.1)),d=a.next()*6.28,f=(e,i,s,c,f,p=.25)=>{for(let m=0;m<e;m++)this.leaf(t,n,r,d+m/e*6.283+a.range(-.2,.2),i*o*a.range(.85,1.12),s*o,c+a.range(-.1,.1),f+a.range(-.15,.15),l,u,p)},p=(e,i,s,c,d,f)=>{let p=a.next()*6.28;for(let m=0;m<e;m++)this.broad(t,n,r,p+m/e*6.283+a.range(-.18,.18),i*o*a.range(.88,1.1),s*o,c+a.range(-.1,.1),d+a.range(-.14,.14),l,u,f*o)};if(e===`col`)p(7,.3,.32,.8,.02,.01),p(5,.22,.25,1.15,.7,.02),this.heart(t,n+.115*o,r,.092*o,l,u);else if(e===`repollo`)this.heart(t,n+.15*o,r,.155*o,l,u),p(5,.27,.27,1.05,1.75,.09);else if(e===`puerro`)f(8,.4,.045,1.35,.7,.1);else if(e===`calabaza`)p(6,.5,.36,.95,-.2,0);else for(let e=0;e<26;e++){let i=e/26,s=e%3*2.094+d,c=.3*(1-i);this.leaf(t+Math.sin(s)*c,n+i*1.5*o,r+Math.cos(s)*c,a.next()*6.28,.17*o,.13*o,.5,-.5,l,u,.2)}}flower(e,t,n,r,i){let a=this.rnd,o=new M(`#4b6a30`),s=new M(`#7a9a4a`),c=a.next()*6.28;this.leaf(e,t,n,c,r,.022,1.5,1.2,o,s,.5),this.leaf(e,t,n,c+1.8,r*.6,.06,1.1,.3,o,s,.1),this.leaf(e,t,n,c-1.9,r*.5,.06,1,.2,o,s,.1);let l=new M(i),u=l.clone().multiplyScalar(.6),d=Math.cos(1.35)*r;for(let i=0;i<6;i++)this.leaf(e+Math.sin(c)*d,t+Math.sin(1.35)*r,n+Math.cos(c)*d,i/6*6.283+c,.062,.05,.5,.1,u,l,.7)}straw(e,t,n,r,i,a=1){let o=new M(`#c2a462`).multiplyScalar(a);this.leaf(e,t,n,this.rnd.next()*6.28,r,.018,i,i-.4,o.clone().multiplyScalar(.7),o,.6)}get empty(){return this.idx.length===0}build(){let e=new P;return e.setAttribute(`position`,new N(this.pos,3)),e.setAttribute(`color`,new N(this.col,3)),e.setIndex(this.idx),e.computeVertexNormals(),e}static material(e){return e.cached(`huerto-hoja`,()=>{let t=e.mat(`#ffffff`,{roughness:.8,side:2});return t.vertexColors=!0,t})}};function xf(e){let t=new H(e,20,10),n=t.getAttribute(`position`);for(let t=0;t<n.count;t++){let r=Math.atan2(n.getZ(t),n.getX(t)),i=1-.09*Math.abs(Math.cos(r*4.5)),a=n.getY(t)/e;n.setXYZ(t,n.getX(t)*i,(a*.74-Math.exp(-((1-Math.abs(a))*9))*Math.sign(a)*.1+.68)*e,n.getZ(t)*i)}return t.computeVertexNormals(),t}function Sf(e){let t=new B([[0,0],[.2,.005],[.265,.07],[.275,.2],[.245,.34],[.17,.44],[.075,.49],[.07,.52],[.12,.6],[.02,.585],[0,.58]].map(([e,t])=>new k(e,t)),14),n=t.getAttribute(`position`),r=e.next()*6.28,i=e.range(.03,.1),a=e.range(.82,1);for(let e=0;e<n.count;e++){let t=n.getY(e),o=Math.atan2(n.getZ(e),n.getX(e)),s=1+.06*Math.sin(o*3+r)+.035*Math.sin(o*7+t*18);n.setXYZ(e,n.getX(e)*s+Math.cos(r)*i*(t/.6)**2,t,n.getZ(e)*s*a+Math.sin(r)*i*(t/.6)**2)}return t.computeVertexNormals(),t}let Cf=new jt,wf=new ut,Tf=new Vt,Ef=new A,Df=new A,Of=new A;var kf=class{pos=[];nor=[];col=[];idx=[];add(e,t,n=0,r=0,i=0,a=0,o=0,s=0,c=1){Cf.compose(Ef.set(n,r,i),wf.setFromEuler(Tf.set(a,o,s)),Df.setScalar(c));let l=this.pos.length/3,u=e.getAttribute(`position`),d=e.getAttribute(`normal`),f=new A;for(let e=0;e<u.count;e++){f.fromBufferAttribute(u,e),Of.fromBufferAttribute(d,e);let n=typeof t==`function`?t(f,Of):t;this.col.push(n.r,n.g,n.b),f.applyMatrix4(Cf),Of.applyQuaternion(wf),this.pos.push(f.x,f.y,f.z),this.nor.push(Of.x,Of.y,Of.z)}if(e.index)for(let t=0;t<e.index.count;t++)this.idx.push(l+e.index.getX(t));else for(let e=0;e<u.count;e++)this.idx.push(l+e);return this}build(){let e=new P;return e.setAttribute(`position`,new N(this.pos,3)),e.setAttribute(`normal`,new N(this.nor,3)),e.setAttribute(`color`,new N(this.col,3)),e.setIndex(this.idx),e}static material(e,t=.35){return e.cached(`pintado-${t}`,()=>{let n=e.mat(`#ffffff`,{roughness:1-t,gloss:t});return n.vertexColors=!0,n})}};let Af=e=>new M(e),jf=(e,t=12)=>new B(e.map(([e,t])=>new k(e,t)),t),Mf=(e,t,n)=>e.clone().lerp(t,Math.min(1,Math.max(0,n))),Nf=jf([[0,-.036],[.018,-.046],[.04,-.034],[.053,-.002],[.05,.026],[.034,.043],[.014,.041],[0,.028]],10),Pf=jf([[0,-.034],[.026,-.032],[.046,-.006],[.043,.016],[.022,.036],[.008,.05],[.004,.072],[0,.074]],10),Ff=jf([[0,-.085],[.004,-.07],[.012,-.045],[.04,-.02],[.05,.004],[.042,.026],[.018,.036],[0,.036]],10),If={"manzana-roja":{geo:Nf,a:`#a3271d`,b:`#c99a3a`,r:.053},"manzana-verde":{geo:Nf,a:`#7d9433`,b:`#b9a83f`,r:.053},cebolla:{geo:Pf,a:`#a5642c`,b:`#c98f4e`,r:.047},nabo:{geo:Ff,a:`#d8d0bc`,b:`#8a4568`,r:.05}};var Lf=class{paint;greens;rnd;constructor(e,t,n){this.paint=e,this.greens=t,this.rnd=n}heap(e,t,n,r,i,a,o=0){let s=this.rnd,{geo:c,a:l,b:u,r:d}=If[e],f=Af(l),p=Af(u),m=d*2.02,h=(i,a,l)=>{let u=s.next()*6.28,m=s.range(.75,1.15),h=s.range(.9,1.08),g=n+a*Math.cos(o)-l*Math.sin(o),_=r+l*Math.cos(o)+a*Math.sin(o),v=s.range(-.7,.7),y=s.range(-.7,.7);if(this.paint.add(c,t=>{let n=.5+.5*Math.cos(Math.atan2(t.z,t.x)-u),r=e===`nabo`?t.y/.03+.2:e===`cebolla`?.5+.5*Math.sin(Math.atan2(t.z,t.x)*8):n*.75*m+Math.max(0,t.y/d)*.3;return Mf(f,p,r).multiplyScalar(.94)},t+i,g,_,v,s.next()*6.28,y,h),e.startsWith(`manzana`)&&s.next()<.8){let e=Af(`#4a3422`);this.greens.leaf(t+i,g+d*.55,_,s.next()*6.28,.035,.006,1.3,.9,e,e,1),s.next()<.3&&this.greens.leaf(t+i,g+d*.6,_,s.next()*6.28,.05,.022,.5,.1,Af(`#48642f`),Af(`#7c9a4e`),.1)}if(e===`nabo`||e===`cebolla`)for(let n=0;n<(e===`nabo`?4:0);n++)this.greens.leaf(t+i,g+d*.5,_,s.next()*6.28,s.range(.09,.15),.03,1.1,.1,Af(`#4c6a30`),Af(`#86a455`),.2)},g=Math.max(1,Math.floor(i/m)),_=Math.max(1,Math.floor(a/m));for(let e=0;e<_;e++)for(let t=0;t<g;t++)h((t+.5-g/2)*m+s.range(-.006,.006),0,(e+.5-_/2)*m+s.range(-.006,.006));for(let e=0;e<_-1;e++)for(let t=0;t<g-1;t++)s.next()<.62&&h((t+1-g/2)*m,d*1.36,(e+1-_/2)*m)}fish(e,t,n,r,i,a){let o=Af(a===`trucha`?`#5d5a3a`:`#3f5560`),s=Af(a===`trucha`?`#c9b487`:`#c3c9c8`),c=[],l=[];for(let e=0;e<=11;e++){let t=e/11,n=Math.max(.004,.115*Math.sin(Math.PI*Math.min(1,t*.86+.1))**.75*(1-t*.35))*(t===0?.35:1);for(let e=0;e<8;e++){let r=e/8*Math.PI*2;c.push((.5-t)*.86,Math.sin(r)*n*.42,Math.cos(r)*n)}}for(let e=0;e<11;e++)for(let t=0;t<8;t++){let n=e*8+t,r=e*8+(t+1)%8;l.push(n,n+8,r,r,n+8,r+8)}let u=new P;u.setAttribute(`position`,new N(c,3)),u.setIndex(l),u.computeVertexNormals();let d=t+.05*i;this.paint.add(u,e=>Mf(o,s,e.z*9+.42).multiplyScalar(.94+.1*Math.sin(e.x*60)*(e.z<.01)),e,d,n,0,r,0,i);let f=(t,a,o=0)=>{let s=new va(new z(t.map(([e,t])=>new k(e,t)))).rotateX(-Math.PI/2);this.paint.add(s,a,e,d+o,n,0,r,0,i)},p=o.clone().multiplyScalar(.8);f([[-.4,-.012],[-.4,.012],[-.53,.095],[-.49,0],[-.53,-.095]],p,.008),f([[.06,.09],[-.1,.075],[-.12,.13],[0,.14]],p,.004),f([[-.12,-.06],[-.2,-.05],[-.22,-.1]],s.clone().multiplyScalar(.8),.004),this.paint.add(new H(.014,6,5),Af(`#0e1214`),e+Math.cos(r)*.35*i+Math.sin(r)*-.012*i,d+.028*i,n-Math.sin(r)*.35*i+Math.cos(r)*-.012*i,0,0,0,i)}loaf(e,t,n,r){let i=this.rnd,a=new H(1,20,12),o=a.getAttribute(`position`),s=i.next()*1.5,c=(e,t)=>{let n=e*Math.cos(s)+t*Math.sin(s),r=-e*Math.sin(s)+t*Math.cos(s);return Math.max(Math.exp(-((n/.07)**2)),Math.exp(-((r/.07)**2)))};for(let e=0;e<o.count;e++){let[t,n,i]=[o.getX(e),o.getY(e),o.getZ(e)],a=Math.max(0,n);o.setXYZ(e,t*r,(n>0?n*.62-c(t,i)*.1*a:n*.16)*r,i*r)}a.computeVertexNormals();let l=Af(`#84502a`),u=Af(`#b58248`),d=Af(`#e0d0ae`);this.paint.add(a,e=>{let t=e.x/r,n=e.z/r,i=e.y/(r*.62),a=.5+.5*Math.sin(t*13+n*7)*Math.sin(n*17-t*5);return Mf(Mf(u,l,Math.abs(i-.45)*1.4),d,c(t,n)*1.1*Math.max(0,i)+Math.max(0,i-.55)*(.35+a*.9))},e,t+r*.15,n,0,i.next()*6,0)}baton(e,t,n,r,i){let a=new H(1,12,20).rotateX(Math.PI/2),o=a.getAttribute(`position`),s=(e,t)=>Math.exp(-((((e*3.2+t*.8)%1+1)%1-.5)**2)/.012);for(let e=0;e<o.count;e++){let[t,n,r]=[o.getX(e),o.getY(e),o.getZ(e)];o.setXYZ(e,t*.055,n>0?n*.045-s(r,t)*.007:n*.022,r*i*.5)}a.computeVertexNormals();let c=Af(`#94592a`),l=Af(`#dcc091`);this.paint.add(a,e=>Mf(c,l,s(e.z/(i*.5),e.x/.055)*Math.max(0,e.y/.045)*1.1),e,t+.022,n,0,r,0)}cheese(e,t,n,r,i,a=.9){let o=this.rnd.next()*6,s=Af(`#b98a3a`),c=Af(`#e3cd8c`);this.paint.add(new L(r,r,i,22,1,!1,a/2,Math.PI*2-a),e=>Math.abs(e.y)>i*.49?Mf(s,c,.35):s,e,t+i/2,n,0,o,0);for(let s of[-1,1])this.paint.add(new V(r,i).translate(r/2,0,0).rotateY(-Math.PI/2+s*a/2+0),c,e,t+i/2,n,0,o,0)}pot(e,t,n,r,i,a){let o=this.rnd,s=Af(`#a5623f`),c=Af(a),l=o.range(.35,.6),u=[[[0,0],[.055,0],[.085,.05],[.095,.11],[.078,.17],[.046,.215],[.045,.25],[.056,.275],[.048,.277],[.038,.25],[.036,.2],[0,.19]],[[0,0],[.04,0],[.045,.012],[.09,.045],[.112,.085],[.104,.087],[.082,.05],[0,.02]],[[0,0],[.06,0],[.13,.018],[.15,.03],[.146,.034],[.06,.012],[0,.01]],[[0,0],[.07,0],[.11,.06],[.12,.14],[.1,.21],[.08,.235],[.088,.25],[.05,.272],[.018,.28],[.022,.305],[0,.312]]][r%4],d=Math.max(...u.map(e=>e[1])),f=r%4==2?1.25:0;this.paint.add(jf(u,16),e=>Mf(s,c,(e.y/d-l+.09*Math.sin(Math.atan2(e.z,e.x)*5+i*20))*14+.5).multiplyScalar(.96),e,t+(f?.145*i:0),n,f,o.next()*.6,0,i),r%4==0&&this.paint.add(new U(.052,.0105,7,12,Math.PI*1.05).rotateZ(-Math.PI/2),c,e+.074*i,t+.165*i,n,0,0,.18,i)}cloth(e,t,n,r,i,a){let o=this.rnd,s=Af(r);if(i){let r=new L(.075,.075,a,16,1).rotateZ(Math.PI/2);this.paint.add(r,e=>{let t=Math.hypot(e.y,e.z);return s.clone().multiplyScalar(Math.abs(e.x)>a*.49&&t<.07?.72+.3*Math.sin(t*420):.94)},e,t+.075,n,0,o.range(-.04,.04),0);for(let r of[-1,1])for(let i of[.03,.052])this.paint.add(new U(i,.0035,5,16).rotateY(Math.PI/2),s.clone().multiplyScalar(.6),e+r*a/2,t+.075,n);this.paint.add(new I(a*.99,.008,.07),s.clone().multiplyScalar(1.05),e,t+.022,n+.085,.3);return}let c=4+Math.floor(o.next()*3);for(let r=0;r<c;r++){let i=new Yr(.014,a-.03,3,8).rotateZ(Math.PI/2).scale(1,1,1),c=new I(a,.026,.3,6,1,1),l=c.getAttribute(`position`);for(let e=0;e<l.count;e++)l.setY(e,l.getY(e)+Math.sin(l.getX(e)*9+r)*.004);c.computeVertexNormals();let u=s.clone().multiplyScalar(.9+r%2*.1);this.paint.add(c,u,e,t+.015+r*.029,n,0,o.range(-.03,.03),0),this.paint.add(i,u,e,t+.015+r*.029,n+.15)}}};let Rf=[`fruit`,`fish`,`cloth`,`pots`,`bread`],zf=[`#8f5747`,`#56697a`,`#757d55`,`#a88d58`,`#75606a`],Bf={fruit:.22,fish:.5,cloth:0,pots:.4,bread:.03};var Vf=class extends Q{build(){let e=this.ctx.lib,t=Gl(e),n=this.rnd,{w:r,d:i}=this,a=Math.abs(this.ctx.seed),o=this.collider.variant,s=Rf[o?(o-1)%Rf.length:a%Rf.length],c=zf[a%zf.length],l=2.95,u=2.3;for(let e of[-1,1])for(let n of[-1,1])this.add(this.timber(.12,n<0?l:u,.12),t.beam,e*(r/2-.1),(n<0?l:u)/2,n*(i/2-.1));for(let e of[-1,1])this.add(this.timber(r+.1,.09,.09),t.beam,0,e<0?2.89:2.2399999999999998,e*(i/2-.1));let d=t=>e.cached(`stall-${t}`,()=>{let n=e.mat(t,{tex:e.T.get(`cape`),roughness:.9});return n.side=2,n}),f=Math.max(6,Math.round(r/.42));for(let e=0;e<f;e++)this.root.add(this.awning(d(e%2?c:`#cdbf9f`),-r/2-.15+(r+.3)/f*e,(r+.3)/f,l,u,i));let p=i*.18,m=.9,h=i*.46;for(let e=0;e<4;e++)this.add(this.timber(r-.24,.045,h/4-.012),t.boards,0,.878,p-h/2+h/4*(e+.5));for(let e of[-1,1])for(let n of[-1,1]){let i=this.add(this.timber(.07,m,.07),t.beam,e*(r/2-.42),m/2-.02,p+n*h*.3);i.rotation.x=n*-.16}this.add(this.skirt(r-.26,.6),d(`#9a8768`),0,.88,p+h/2+.012);let g=new kf,_=new bf(n),v=new Lf(g,_,n),y=(e,n,r,i,a,o)=>{let s=new j;s.position.set(e,r,n),s.rotation.x=o,this.root.add(s);let c=.13;for(let e of[-1,1]){for(let n of[.03,.098])this.add(this.timber(i,.05,.018),t.boards,0,n,e*(a/2-.009),!0,s);this.add(this.timber(.018,c,a-.03),t.boards,e*(i/2-.009),c/2,0,!0,s)}this.add(this.timber(i-.03,.014,a-.03),t.boards,0,.012,0,!1,s)},b=h-.1;switch(s){case`fruit`:{let t=[`manzana-roja`,`cebolla`,`manzana-verde`,`nabo`],i=(r-.42)/4,a=Math.sin(.3)*b*.5;t.forEach((e,t)=>{let n=-r/2+.21+i*(t+.5);y(n,p,m+a,i-.03,b,.3),v.heap(e,n,m+a+.1,p,i-.1,b-.07,.3)});for(let t=0;t<3;t++)this.add(xf(n.range(.13,.19)),e.cached(`calabaza`,()=>e.mat(`#a8602a`,{roughness:.6})),-r*.28+t*.36,0,p+h/2+.24+n.range(-.05,.05)).rotation.y=n.next()*6;for(let e=0;e<4;e++)_.plant(`repollo`,r*.12+e%2*.34+n.range(-.03,.03),0,p+h/2+.2+Math.floor(e/2)*.31,1);break}case`fish`:{let t=e.cached(`puesto-losa`,()=>e.mat(`#8f9696`,{roughness:.25,gloss:.6}));this.add(this.blk(r-.5,.035,b,{radius:.012,bevel:1,step:1}),t,0,.918,p);for(let e=0;e<26;e++)_.leaf(n.range(-.44,.44)*r,.936,p+n.range(-.38,.38)*b,n.next()*6.28,n.range(.14,.24),.09,.12,-.06,new M(`#42603a`),new M(`#7d9c62`),.2);for(let e=0;e<5;e++)v.fish(-r/2+.52+e*((r-1)/4.4),.9500000000000001,p-b*.2,(e%2?Math.PI:0)+Math.PI/2+n.range(-.14,.14),n.range(.4,.5),`trucha`);for(let e=0;e<11;e++)v.fish(-r/2+.44+e*((r-.88)/10),.9500000000000001,p+b*.31,Math.PI/2+n.range(-.18,.18),n.range(.2,.25),`sardina`);break}case`cloth`:{let e=[`#7d2f28`,`#33506e`,`#b08b3c`,`#4c6338`,`#6c4a34`,`#8a8272`,`#54385a`];for(let t=0;t<3;t++)v.cloth(-r*.27,m+(t===2?.13:0),p-.1+(t===2?0:(t-.5)*.155),e[(a+t)%e.length],!0,r*.38);for(let t=0;t<3;t++)v.cloth(r*.08+t*r*.16,m,p+.02,e[(a+3+t)%e.length],!1,r*.14);this.add(this.skirt(r*.3,1),d(e[(a+5)%e.length]),-r*.26,2.1999999999999997,i/2-.16);break}case`pots`:{let e=[`#5e7358`,`#8a5a2c`,`#3f5a66`,`#c9b98e`];for(let t=0;t<5;t++)v.pot(-r/2+.42+t*((r-.84)/4),m,p-b*.27,t%2?3:0,n.range(.95,1.2),e[(a+t)%4]);for(let t=0;t<6;t++)for(let i=0;i<=t%3;i++)v.pot(-r/2+.36+t*((r-.72)/5),m+i*.04,p+b*.25,1,n.range(.86,.96),e[(a+t+1)%4]);for(let t=0;t<3;t++)v.pot(-r*.24+t*r*.24,0,p+h/2+.26,t===1?0:3,n.range(1.7,2.1),e[(a+t+2)%4]);break}case`bread`:for(let e=0;e<7;e++)v.loaf(-r/2+.36+e%4*.3+(e>3?.15:0),m+(e>3?.115:0),p-.02+(e>3?0:e%2*.13-.06),n.range(.125,.15));for(let e=0;e<7;e++)v.baton(r*.14+e%4*.115+(e>3?.055:0),m+(e>3?.055:0),p+n.range(-.02,.02),n.range(-.12,.12),n.range(.52,.62));v.cheese(r/2-.36,m,p-.08,.17,.11),v.cheese(r/2-.33,1.01,p-.1,.13,.085,.02)}this.add(g.build(),kf.material(e,Bf[s]),0,0,0),_.empty||this.add(_.build(),bf.material(e),0,0,0)}skirt(e,t){let n=new V(e,t,Math.max(8,Math.round(e/.07)),5).translate(0,-t/2,0),r=n.getAttribute(`position`),i=this.rnd.next()*6;for(let e=0;e<r.count;e++){let n=-r.getY(e)/t,a=r.getX(e);r.setZ(e,(Math.sin(a*11+i)*.028+Math.sin(a*23+i*2)*.012)*n),n>.99&&r.setY(e,r.getY(e)+Math.sin(a*11+i)*.012)}return n.computeVertexNormals(),n}awning(e,t,n,r,i,a){let o=[],s=[],c=[],l=a/2+.38,u=(e,r,i)=>{o.push(t,e,r,t+n,e,r),s.push(t,i,t+n,i)},d=(r-i)/(a-.2);for(let e=0;e<7;e++){let t=e/6,n=-a/2-.05+t*(l+a/2+.05);u(r+.02-d*(n+a/2)-Math.sin(Math.PI*Math.min(1,t*1.12))*.13,n,t*a)}for(let e=0;e<6;e++)c.push(e*2,e*2+2,e*2+1,e*2+1,e*2+2,e*2+3);let f=o[37],p=o.length/3;for(let e=0;e<=6;e++){let r=e/6,i=.14+Math.sin(Math.PI*r)*.12;o.push(t+n*r,f,l,t+n*r,f-i,l+.02),s.push(t+n*r,0,t+n*r,i),e<6&&c.push(p+e*2,p+e*2+1,p+e*2+2,p+e*2+2,p+e*2+1,p+e*2+3)}let m=new P;m.setAttribute(`position`,new N(o,3)),m.setAttribute(`uv`,new N(s,2)),m.setIndex(c),m.computeVertexNormals();let h=new F(m,e);return h.castShadow=!0,h.receiveShadow=!0,h}},Hf=class extends Q{flames=[];lights=[];banners=[];build(){let e=this.ctx.lib,{w:t,d:n,h:r}=this,i=Gl(e,r>12),a=n/2,o=t-4*a,s=o/2+a,c=this.ctx.corruption>.7||this.ctx.biome===`burnt`,l=new B([[a*1.12,0],[a*1.05,1],[a,1.8],[a,r-1],[a*1.06,r-.9],[a*1.06,r-.55],[.01,r-.55]].map(([e,t])=>new k(e,t)),26),u=e.cached(`slit-dark`,()=>e.mat(`#14100c`,{roughness:1})),d=e.cached(c?`banner-echo`:`banner-vael`,()=>{let t=e.mat(c?`#3a2a4a`:`#8a2a24`,{tex:e.T.get(`cape`),roughness:.9});return t.side=2,t});for(let e of[-1,1]){let t=e*s;this.add(X(l.clone(),2.5),i.stone,t,0,0);for(let e=0;e<10;e++){let n=e/10*Math.PI*2,o=this.add(this.blk(.55,.6,.35,{radius:.06,bevel:1,jitter:.01,tile:1.5}),i.trim,t+Math.cos(n)*a*1,r-.25,Math.sin(n)*a*1);o.rotation.y=-n+Math.PI/2}if(!c){let e=new F(X(new R(a*.92,a*1.9,18,3),2.5),i.slate);e.position.set(t,r-.55+a*.95,0),e.castShadow=!0,this.root.add(e);let n=new F(new H(.1,8,6),i.bronze);n.position.set(t,r-.55+a*1.9+.05,0),this.root.add(n)}for(let[n,i]of[[r*.45,0],[r*.45,Math.PI],[r*.7,e>0?Math.PI/2:-Math.PI/2]]){let e=new F(new V(.16,.9),u);e.position.set(t+Math.sin(i)*(a+.01),n,Math.cos(i)*(a+.01)),e.rotation.y=i,this.root.add(e)}}let f=r-1.6,p=Math.min(5.1,f-1.6),m=.7,h=o+a*1.6,g=new z;g.moveTo(-h/2,0),g.lineTo(-o/2,0),g.lineTo(-o/2,p),g.quadraticCurveTo(0,p+m*2,o/2,p),g.lineTo(o/2,0),g.lineTo(h/2,0),g.lineTo(h/2,f),g.lineTo(-h/2,f),g.closePath();let _=n*.62,v=new fa(g,{depth:_,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:14}),y=v.attributes.uv;for(let e=0;e<y.count;e++)y.setXY(e,y.getX(e)/2.5,y.getY(e)/2.5);this.add(v,i.stone,0,0,-_/2);for(let t of[-1,1]){for(let e=0;e<9;e++){let n=e/8,r=(n-.5)*o,a=p+4*m*n*(1-n),s=this.add(this.blk(.42,.62,.16,{radius:.05,bevel:1,tile:1.5}),i.trim,r,a+.2,t*(_/2+.07));s.rotation.z=-(n-.5)*.6}let n=Math.max(3,Math.floor(h/1.3));for(let e=0;e<n;e++)this.add(this.blk(.6,.65,.3,{radius:.06,bevel:1,jitter:.01,tile:1.5}),i.trim,-h/2+.5+e*((h-1)/(n-1)),f+.32,t*(_/2-.15));let r=new F(new V(1.1,2.4,1,6),d);r.position.set(0,f-1.3,t*(_/2+.12)),r.rotation.y=t>0?0:Math.PI,r.userData.dynamic=!0,this.root.add(r),this.banners.push(r);let a=new F(new B([[.01,.42],[.12,.4],[.18,.22],[.26,.03],[.29,0]].map(([e,t])=>new k(e,t)),10).scale(1,1,.05),i.bronze);a.position.set(0,-.15,.02),r.add(a);for(let n of[-1,1]){let r=n*(o/2+.45),a=t*(_/2+.25);this.add(this.timber(.1,.5,.1),i.iron,r,3.2,a).rotation.x=t*.35;let s=new F(new L(.14,.07,.18,8),i.iron);s.position.set(r,3.5,a+t*.08),this.root.add(s);let c=new Er(ec(e.T.sprite(`flame`),16752704));if(c.position.set(r,3.8,a+t*.08),c.scale.set(.45,.7,1),this.root.add(c),this.flames.push(c),t>0){let e=new ic(16752720,4,9);e.lamp=!0,e.position.set(r,3.9,a+t*.4),this.root.add(e),this.lights.push(e)}}}let b=this.blk(o/2-.1,p-.1,.16,{radius:.03,bevel:1,step:2,tile:2});for(let e of[-1,1]){let t=new j;t.position.set(e*(o/2-.12),0,-_/2-.05),t.rotation.y=e*(Math.PI/2-.12),this.root.add(t),this.add(b,i.planks,-e*(o/4),(p-.1)/2,0,!0,t);for(let n of[.2,.55,.85])this.add(this.timber(o/2-.2,.14,.05),i.iron,-e*(o/4),(p-.1)*n,.1,!1,t)}this.add(this.blk(o+.4,.12,_+.6,{radius:.03,bevel:1,step:2,tile:1.5}),i.trim,0,0,0,!1)}update(e){this.flames.forEach((t,n)=>{let r=1+Math.sin(e*13+n*1.7)*.12+Math.sin(e*7.1+n)*.08;t.scale.set(.45*r,.7*r,1)}),this.lights.forEach((t,n)=>t.intensity=4*(1+Math.sin(e*9+n*2.3)*.08)),this.banners.forEach((t,n)=>t.rotation.x=Math.sin(e*1.3+n)*.05)}},Uf=class extends Q{smoke=[];chimneyTop=new A;build(){let e=this.ctx.lib,t=Gl(e),n=this.rnd,{w:r,h:i}=this,a=1.7,o=this.d-a,s=e.cached(`cabin-log`,()=>e.mat(`#c9a27a`,{tex:e.T.get(`woodDark`),roughness:.85})),c=e.cached(`icicle`,()=>e.mat(`#dff0ff`,{roughness:.08,metalness:.1,emissive:10143999,emissiveIntensity:.15})),l=Math.max(2.6,i*.46),u=.17,d=.35,f=-r*.16,p=1.15;this.add(this.blk(r+.5,.5,o+.5,{radius:.1,jitter:.03,tile:1.5}),t.stone,0,.25,0),this.add(this.blk(r-.1,l,o-.1,{radius:.05,bevel:1,step:2,tile:2}),s,0,.5+l/2,0);let m=e=>new L(u,u,e,9).rotateZ(Math.PI/2),h=e=>new L(u,u,e,9).rotateX(Math.PI/2),g=0;for(let e=.67;e<.5+l;e+=.31450000000000006/2,g++)if(g%2==0){let t=o/2-.02;if(e<2.5){let n=-r/2-d,i=f-p/2-.12,a=f+p/2+.12,o=r/2+d;this.add(m(i-n),s,(n+i)/2,e,t,!1),this.add(m(o-a),s,(a+o)/2,e,t,!1)}else this.add(m(r+d*2),s,0,e,t,!1);this.add(m(r+d*2),s,0,e,-o/2+.02,!1)}else for(let t of[-1,1])this.add(h(o+d*2),s,t*(r/2-.02),e,0,!1);let _=o/2+u;this.add(this.blk(p,2,.1,{radius:.02,bevel:1,step:2,tile:2}),t.planks,f,1.5,_-.08);for(let e of[-1,1])this.add(this.timber(.16,2.1,.2),t.beam,f+e*.635,1.5,_-.02);this.add(this.timber(1.5499999999999998,.2,.22),t.beam,f,2.6,_-.02);let v=r*.24,y=.5+l*.55,b=new F(new V(.8,.8),t.window);b.position.set(v,y,_-.03),this.root.add(b),this.add(this.timber(1,.12,.16),t.beam,v,y-.46,_),this.add(this.timber(1,.12,.16),t.beam,v,y+.46,_);for(let e of[-1,1]){let n=this.add(this.blk(.42,.9,.06,{radius:.015,bevel:1,step:1,tile:1.2}),t.boards,v+e*.66,y,_+.02);n.rotation.y=e*.35}let x=r>9?.85:1.25,S=.5+l,C=Kl(this.root,(e,t,n,r)=>this.blk(e,t,n,r),t.boards,r+d*2,o,S,x,.55),w=new j;w.position.y=.16,this.root.add(w),Kl(w,(e,t,n,r)=>this.blk(e,t,n,{...r,jitter:.05,jitterScale:1.5}),t.snow,r+d*2-.1,o-.1,S,x,.5);let T=new z,E=r/2+d;T.moveTo(-E,0),T.lineTo(E,0),T.lineTo(0,E*x),T.closePath();let D=new fa(T,{depth:.12,bevelEnabled:!1}),O=D.attributes.uv;for(let e=0;e<O.count;e++)O.setXY(e,O.getX(e)/1.2,O.getY(e)/1.2);for(let e of[-1,1])this.add(D,t.boards,0,S,e*(o/2+.05)-.06);let ee=S+C-(E+.55)*x+.08,te=new R(.05,1,5).rotateX(Math.PI).translate(0,-.5,0);for(let e of[-1,1])for(let t=-o/2-.4;t<o/2+.4;t+=.35+n.next()*.3){let r=.2+n.next()*.55;this.add(te,c,e*(E+.5),ee,t,!1).scale.set(.8+n.next()*.6,r,.8+n.next()*.6)}let ne=r/2-.65,re=-o*.2,ie=S+C+.9;this.add(this.blk(.85,ie,.85,{radius:.08,jitter:.03,tile:1.5}),t.stone,ne,ie/2,re),this.add(this.blk(1.05,.25,1.05,{radius:.05,bevel:1,tile:1.5}),t.snow,ne,ie+.1,re),this.chimneyTop.set(ne,ie+.3,re);for(let t=0;t<4;t++){let t=new Er(new fr({map:e.T.sprite(`glow`),color:14210252,transparent:!0,opacity:.3,depthWrite:!1}));this.root.add(t),this.smoke.push(t)}let ae=o/2+.95,oe=S-.55,se=oe-Math.sin(.38)*1.55-.08;this.add(this.blk(r+.3,.18,1.6,{radius:.03,bevel:1,step:2,tile:1.3}),t.boards,0,.2,ae);for(let e of[-1,1])this.add(this.timber(.18,se-.5,.18),t.beam,e*(r/2-.05),(se+.5)/2,ae+.65);this.add(this.timber(r+.2,.16,.16),t.beam,0,se,ae+.65);for(let e of[-1,1])this.add(this.timber(r/2-.9,.1,.1),t.beam,e*(r/4+.35),1.35,ae+.65);let ce=new j;ce.position.set(0,oe,o/2+.1),ce.rotation.x=.38,this.root.add(ce),this.add(this.blk(r+.6,.12,2,{radius:.03,bevel:1,step:2,tile:2}),t.boards,0,0,1,!0,ce),this.add(this.blk(r+.5,.14,1.9,{radius:.05,jitter:.03,jitterScale:1.5,tile:2}),t.snow,0,.12,.98,!1,ce);let le=new L(.09,.09,.55,7).rotateX(Math.PI/2);for(let e=0;e<4;e++)for(let t=0;t<7-e;t++){let i=this.add(le,s,-r/2-.45,.55+e*.16,-o*.3+(t+e*.5)*.19,!1);i.rotation.z=n.next()*3}let ue=new ic(16756832,3,7);ue.lamp=!0,ue.position.set(f,3,_+.5),this.root.add(ue);for(let e of this.root.children)e.position.z-=a/2;this.chimneyTop.z-=a/2}update(e){let{x:t,y:n,z:r}=this.chimneyTop;this.smoke.forEach((i,a)=>{let o=(e*.25+a/4)%1;i.position.set(t+Math.sin(e+a)*.25*o+o*.5,n+o*2.8,r+Math.cos(e*.8+a)*.25*o),i.scale.setScalar(.5+o*2),i.material.opacity=.3*(1-o)})}};function Wf(e){return e.cached(`villa-leaf`,()=>{let t=e.mat(`#5f8a34`,{roughness:.75});return t.side=2,t})}function Gf(e,t,n=Wf(e),r=1){let i=e.cached(`palm-bark`,()=>e.mat(`#a8875e`,{tex:e.T.get(`woodDark`),roughness:.95})),a=new j;a.userData.dynamic=!0;let o=(5.5+t.next()*1.5)*r,s=.6+t.next()*.6,c=0;for(let e=0;e<12;e++){let t=e/12,n=new F(new L((.17-t*.05)*r,(.2-t*.05)*r,o/12+.04,9),i);c=t*t*s,n.position.set(c,(e+.5)*(o/12),0),n.rotation.z=-t*.3*s,n.castShadow=!0,a.add(n)}let l=new j;l.position.set(c+.05,o,0),a.add(l),a.userData.crown=l;for(let e=0;e<9;e++){let i=(2.2+t.next()*.6)*r,a=new V(i,.55*r,8,1),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=(o.getX(e)+i/2)/i;o.setX(e,t*i),o.setY(e,o.getY(e)*(1-t*.8)),o.setZ(e,-t*t*1.2*r)}a.rotateX(-Math.PI/2),a.computeVertexNormals();let s=new F(a,n);s.rotation.y=e/9*Math.PI*2+t.next()*.3,s.rotation.z=.25,s.castShadow=!0,l.add(s)}return a}var Kf=class extends Z{crown=null;build(){let e=Gf(this.ctx.lib,this.rnd,void 0,.9+this.rnd.next()*.3);e.rotation.y=this.rnd.next()*Math.PI*2,this.root.add(e),this.crown=e.userData.crown}update(e){this.crown&&(this.crown.rotation.y=Math.sin(e*.6+this.ctx.seed)*.05)}get footprint(){return 1.2}},qf=class extends Q{fronds=null;build(){let e=this.ctx.lib,t=Gl(e),n=this.rnd,{w:r,d:i,h:a}=this,o=Math.abs(this.ctx.seed),s=o%3,c=e.cached(`villa-tile`,()=>e.mat(`#3d86b0`,{tex:e.T.get(`stoneTrim`),roughness:.35,normalScale:.4})),l=e.cached(`villa-teal`,()=>e.mat(`#3a9aa0`,{tex:e.T.get(`woodDoor`),roughness:.6})),u=e.cached(`furn-clay`,()=>e.mat(`#b8673f`,{roughness:.8})),d=e.cached(`villa-leaf`,()=>{let t=e.mat(`#5f8a34`,{roughness:.75});return t.side=2,t}),f=s===1?Math.min(a*.5,4.2):Math.min(a*.72,5.2);this.add(this.blk(r+.2,.5,i+.2,{radius:.18,jitter:.02,tile:1.5}),t.trim,0,.25,0),this.add(this.blk(r,f,i,{radius:.32,jitter:.04,jitterScale:2,tile:2.5}),t.white,0,.4+f/2,0),this.add(this.blk(r+.08,.22,i+.08,{radius:.06,bevel:1,step:2,tile:1.2}),c,0,.4+f-.6,0,!1);let p=.4+f;if(this.parapet(t.white,r,i,p),s===0){let e=Math.min(r,i)*.28;this.add(X(new L(e*1.05,e*1.05,.9,24),2.5),t.white,0,p+.45,-i*.1);let n=new F(new H(e,24,12,0,Math.PI*2,0,Math.PI/2),c);n.scale.y=1.15,n.position.set(0,p+.9,-i*.1),n.castShadow=!0,this.root.add(n);let a=new F(new B([[.12,0],[.06,.2],[.11,.35],[.03,.55],[.01,.9]].map(([e,t])=>new k(e,t)),10),t.bronze);a.position.set(0,p+.9+e*1.15-.02,-i*.1),this.root.add(a)}else if(s===1){let e=r*.55,n=i*.6,o=Math.max(2.4,a-f-.9);this.add(this.blk(e,o,n,{radius:.28,jitter:.04,jitterScale:2,tile:2.5}),t.white,-r*.18,p+o/2,-i*.15),this.parapet(t.white,e,n,p+o,-r*.18,-i*.15);let s=new F(new V(.7,1.1),t.window);s.position.set(-r*.18,p+o*.5,-i*.15+n/2+.01),this.root.add(s);for(let[e,n]of[[.42,.1],[.42,.42],[.1,.42]])this.add(this.timber(.12,2,.12),t.beam,r*e,p+1,i*n);for(let e=0;e<5;e++)this.add(this.timber(.08,.08,i*.4),t.beam,r*.1+e*r*.08,p+2,i*.26)}else{let e=1.6,n=Math.min(3.2,f-.6),a=r/3,o=new z;o.moveTo(-r/2,0);for(let e=0;e<3;e++){let t=-r/2+e*a+.25,i=t+a-.5;o.lineTo(t,0),o.lineTo(t,n-(i-t)/2),o.absarc((t+i)/2,n-(i-t)/2,(i-t)/2,Math.PI,0,!0),o.lineTo(i,0)}o.lineTo(r/2,0),o.lineTo(r/2,n+.6),o.lineTo(-r/2,n+.6),o.closePath();let s=new fa(o,{depth:.4,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:3,curveSegments:12}),c=s.attributes.uv;for(let e=0;e<c.count;e++)c.setXY(e,c.getX(e)/2.5,c.getY(e)/2.5);this.add(s,t.white,0,.4,i/2+e-.2),this.add(this.blk(r+.2,.2,1.8,{radius:.08,bevel:1,step:2,tile:1.5}),t.white,0,.4+n+.7,i/2+e/2),this.add(this.blk(r,.1,e,{radius:.03,bevel:1,step:2,tile:1.2}),t.trim,0,.45,i/2+e/2,!1)}let m=i/2+.01,h=1.2,g=2.4,_=(e,t,n)=>{let r=t/2,i=r*Math.cos(.5),a=n-r-r*Math.sin(.5);e.moveTo(-i,0),e.lineTo(i,0),e.lineTo(i,a),e.absarc(0,n-r,r,-.5,Math.PI+.5,!1),e.lineTo(-i,0)},v=new z;_(v,h,g);let y=new fa(v,{depth:.08,bevelEnabled:!1,curveSegments:14}),b=y.attributes.uv;for(let e=0;e<b.count;e++)b.setXY(e,b.getX(e)/2,b.getY(e)/2);this.add(y,l,0,.4,m-.05);let x=new z;_(x,1.7,2.6999999999999997);let S=new Oi;_(S,h,g),x.holes.push(S);let C=new fa(x,{depth:.12,bevelEnabled:!1,curveSegments:14}),w=C.attributes.uv;for(let e=0;e<w.count;e++)w.setXY(e,w.getX(e)/1.5,w.getY(e)/1.5);this.add(C,c,0,.4,m-.04,!1);let T=e.cached(`villa-lattice`,()=>e.mat(`#5a3a24`,{tex:e.T.get(`woodDark`),roughness:.8}));for(let e of s===2?[]:[-1,1]){let n=new j;n.position.set(e*r*.3,.4+f*.5,m),this.root.add(n);let i=new F(new V(.8,1.1),t.window);n.add(i);for(let e=-2;e<=2;e++){let t=new F(new I(.03,1.1,.04),T);t.position.set(e*.16,0,.03),t.rotation.z=.6,n.add(t);let r=t.clone();r.rotation.z=-.6,n.add(r)}this.add(this.blk(1,.1,.2,{radius:.03,bevel:1,step:1,tile:1.2}),c,e*r*.3,.4+f*.5-.6,m+.05,!1)}let E=new B([[0,0],[.14,0],[.24,.2],[.2,.42],[.24,.48]].map(([e,t])=>new k(e,t)),14);for(let e of[-1,1]){let t=e*1.2;this.add(E,u,t,.4,m+.45);for(let e=0;e<5;e++){let n=new F(new H(.16,8,6).scale(.5,1.4,.25),d);n.position.set(t+Math.cos(e*1.3)*.1,1.05,m+.45+Math.sin(e*1.3)*.1),n.rotation.set(Math.sin(e*1.3)*.5,e,Math.cos(e*1.3)*.5),this.root.add(n)}}if(o%2==0){let t=Gf(e,this.rnd,d);t.position.set(-r/2-1+n.next()*.2,.3,i/2-.6),this.root.add(t),this.fronds=t.userData.crown}let D=new ic(16760944,3,7);D.lamp=!0,D.position.set(0,3.4,m+.6),this.root.add(D)}parapet(e,t,n,r,i=0,a=0){let o=.3,s=[[i,a+n/2-o/2,t,0],[i,a-n/2+o/2,t,0],[i-t/2+o/2,a,n-o*2,Math.PI/2],[i+t/2-o/2,a,n-o*2,Math.PI/2]];for(let[t,n,i,a]of s){this.add(this.blk(i,.55,o,{radius:.1,bevel:2,step:2,tile:2}),e,t,r+.27,n).rotation.y=a;let s=Math.max(2,Math.floor(i/1.1));for(let c=0;c<s;c++){let l=-i/2+i/s*(c+.5),u=a===0?t+l:t,d=a===0?n:n+l,f=this.add(this.blk(.45,.32,o,{radius:.1,bevel:1,step:1,tile:1.5}),e,u,r+.7,d,!1);f.rotation.y=a;let p=this.add(this.blk(.22,.2,o,{radius:.08,bevel:1,step:1,tile:1.5}),e,u,r+.95,d,!1);p.rotation.y=a}}}update(e){this.fronds&&(this.fronds.rotation.y=Math.sin(e*.6)*.04)}},Jf=class extends Q{glow=null;crystals=[];build(){let e=this.ctx.lib,t=Gl(e),n=this.rnd,{w:r,d:i,h:a}=this,o=e.cached(`wallStoneEcho`,()=>e.mat(`#d4ccdc`,{tex:e.T.get(`stone`),roughness:.92,rim:14735560,normalScale:1.2})),s=e.cached(`charred-wood`,()=>e.mat(`#3a302a`,{tex:e.T.get(`woodDark`),roughness:.95})),c=e.cached(`eco-crystal`,()=>e.mat(6961824,{emissive:10115839,emissiveIntensity:1.6,roughness:.15,metalness:.2})),l=.5,u=(e,t,r,i,s)=>{let c=Math.max(3,Math.round(r/.8)),u=r/c;for(let d=0;d<c;d++){let f=(d+.5)/c,p=-r/2+u*(d+.5);if(s&&Math.abs(p)<.75)continue;let m=Math.min(f,1-f)<.15,h=m?a*(.75+n.next()*.25):a*(.25+n.next()*.55);if(!m&&n.next()<.12)continue;let g=i===`x`?e+p:e,_=i===`x`?t:t+p,v=this.add(this.blk(i===`x`?u+.04:l,h,i===`x`?l:u+.04,{radius:.08,jitter:.05,jitterScale:1.5,tile:2.5}),o,g,h/2,_);v.rotation.y=(n.next()-.5)*.03}};u(0,i/2-l/2,r,`x`,!0),u(0,-i/2+l/2,r,`x`,!1),u(-r/2+l/2,0,i-l*2,`z`,!1),u(r/2-l/2,0,i-l*2,`z`,!1);let d=i/2;for(let e of[-1,1])this.add(this.blk(.4,2.5,.6,{radius:.05,bevel:1,tile:1.5}),t.trim,e*.8500000000000001,1.25,d-l/2);this.add(this.blk(2.2,.4,.6,{radius:.05,bevel:1,tile:1.5}),t.trim,0,2.6,d-l/2),this.add(this.blk(1.3,2.3,.08,{radius:.02,bevel:1,step:2,tile:2}),s,0,1.15,d-l-.02,!1);let f=a+.6;for(let e of[-i*.3,i*.15])for(let t of[-1,1]){let n=Math.hypot(r/2,f-a*.75),i=this.add(this.timber(n,.18,.2),s,t*r*.25,(f+a*.75)/2,e);i.rotation.z=-t*Math.atan2(f-a*.75,r/2)}let p=this.add(this.timber(.22,.22,i*.6),s,.2,f-.4,-i*.08);p.rotation.x=.15;for(let e=0;e<4;e++){let e=2+n.next()*2.5;this.add(this.timber(e,.2,.2),s,(n.next()-.5)*(r-2),.4+n.next()*.6,(n.next()-.5)*(i-2)).rotation.set((n.next()-.5)*.4,n.next()*3,(n.next()-.5)*.7)}for(let e=0;e<14;e++){let t=.25+n.next()*.45,a=e<8,s=a?(n.next()-.5)*(r-1):(n.next()-.5)*(r+2),c=a?(n.next()-.5)*(i-1):(n.next()<.5?-1:1)*(i/2+.4+n.next()*.8);this.add(this.blk(t,t*.7,t*.9,{radius:t*.2,jitter:.03,step:1,tile:1.5}),o,s,t*.3,c,!1).rotation.set(n.next()-.5,n.next()*3,n.next()-.5)}let m=new ga(.35,0).scale(.6,2.2,.6),h=(n.next()<.5?-1:1)*(r/2-.9),g=-i/2+1;for(let e=0;e<5;e++){let e=new F(m,c),t=.6+n.next()*.8;e.scale.setScalar(t),e.position.set(h+(n.next()-.5)*1,.3*t,g+(n.next()-.5)*.8),e.rotation.set((n.next()-.5)*.9,n.next()*3,(n.next()-.5)*.9),e.castShadow=!0,this.root.add(e),this.crystals.push(e)}this.glow=new ic(10115839,3.5,9),this.glow.position.set(h,1.4,g),this.root.add(this.glow)}update(e){this.glow&&(this.glow.intensity=3.5*(1+Math.sin(e*1.7)*.25))}},Yf=class extends Z{build(){let{lib:e,corruption:t,seed:n,biome:r}=this.ctx,i=this.collider,a=this.rnd,o=t>.7||r===`burnt`,s=r===`snow`,c=e.cached(o?`charred-wood`:`palisade-log`,()=>o?e.mat(`#3a302a`,{tex:e.T.get(`woodDark`),roughness:.95}):e.mat(`#c9a27a`,{tex:e.T.get(`woodDark`),roughness:.88})),l=e.cached(`rope`,()=>e.mat(`#b89a6a`,{roughness:.95})),u=e.cached(`roof-snow`,()=>e.mat(`#f4f7fb`,{tex:e.T.get(`snow`),roughness:.75})),d=i.size.x>=i.size.z?`x`:`z`,f=d===`x`?i.size.x:i.size.z,p=i.size.y,m=new j;d===`z`&&(m.rotation.y=Math.PI/2),this.root.add(m);let h=.38,g=Math.max(2,Math.floor(f/h)),_=[],v=[];for(let e=0;e<g;e++){let t=-f/2+h*(e+.5);if(o&&a.next()<.12)continue;let n=.17+a.next()*.04,r=o&&a.next()<.25?p*(.4+a.next()*.4):p*(.9+a.next()*.15),i=X(new L(n,n*1.05,r,8),1.5);if(i.rotateY(a.next()*3),i.rotateZ((a.next()-.5)*.04),i.translate(t,r/2,(a.next()-.5)*.06),_.push(i),r>p*.8){let e=new R(n,.45,8).translate(t,r+.22,0);_.push(e),s&&v.push(new H(n*.9,7,4,0,Math.PI*2,0,Math.PI/2).scale(1,.5,1).translate(t,r+.04,0))}}for(let e of _)m.add(J(e,c));for(let e of v)m.add(J(e,u,!1));for(let e of[.7,p*.78]){let t=J(Y(f,.16,.14,{radius:.04,bevel:1,step:3,seed:n+Math.round(e*10),tile:1.2}),c);t.position.set(0,e,-.26),m.add(t);for(let t=0;t<g;t+=4){let n=J(new U(.2,.025,5,10),l,!1);n.position.set(-f/2+h*(t+.5),e,-.08),n.rotation.y=Math.PI/2,m.add(n)}}}},Xf=class extends Z{vane=null;build(){let e=this.ctx.lib,t=this.collider,n=Gl(e,t.size.y>12),r=t.radius??Math.min(t.size.x,t.size.z)/2,i=t.size.y,a=this.ctx.corruption>.7||this.ctx.biome===`burnt`,o=(e,t,n,r,i,a=!0)=>{let o=J(e,t,a);return o.position.set(n,r,i),this.root.add(o),o};o(X(new B([[r*1.14,0],[r*1.06,1.2],[r,2.2],[r,i-1.4],[.01,i-1.4]].map(([e,t])=>new k(e,t)),26),2.5),n.stone,0,0,0);for(let e=0;e<12;e++){let t=e/12*Math.PI*2,a=o(Y(.3,.5,.45,{radius:.05,bevel:1,seed:this.ctx.seed+e,tile:1.5}),n.trim,Math.cos(t)*(r+.12),i-1.55,Math.sin(t)*(r+.12));a.rotation.y=-t}o(X(new L(r+.35,r+.25,.35,26),1.5),n.trim,0,i-1.22,0),o(X(new L(r+.3,r+.3,.9,26,1,!0),2.5),n.stone,0,i-.6,0);for(let e=0;e<12;e++){let t=(e+.5)/12*Math.PI*2,a=o(Y(.55,.6,.32,{radius:.06,bevel:1,seed:this.ctx.seed+40+e,tile:1.5}),n.trim,Math.cos(t)*(r+.28),i+.15,Math.sin(t)*(r+.28));a.rotation.y=-t+Math.PI/2}if(!a){let e=new F(X(new R(r*.95,r*2.1,20,3),2.5),n.slate);e.position.set(0,i-.4+r*1.05,0),e.castShadow=!0,this.root.add(e);let t=new j;t.position.set(0,i-.4+r*2.1,0),t.userData.dynamic=!0;let a=new F(new L(.02,.02,.9,5),n.iron);a.position.y=.45;let o=new F(new I(.5,.25,.02),n.iron);o.position.set(.25,.75,0),t.add(a,o),t.traverse(e=>e.userData.dynamic=!0),this.root.add(t),this.vane=t}let s=e.cached(`slit-dark`,()=>e.mat(`#14100c`,{roughness:1}));for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.4;for(let e of[i*.35,i*.62]){let n=new F(new V(.16,.85),s);n.position.set(Math.sin(t)*(r+.01),e,Math.cos(t)*(r+.01)),n.rotation.y=t,this.root.add(n)}}}update(e){this.vane&&(this.vane.rotation.y=Math.sin(e*.13)*1.2+Math.sin(e*.7)*.15)}},Zf=class{root;curtains=[];drops=[];armil=null;constructor(e,t,n){this.root=e;let r=t.T,i=Gl(t),a=t.cached(`fountainMarble`,()=>t.mat(`#efe9dc`,{tex:r.get(`stoneTrim`),roughness:.62,normalScale:.45})),o=t.cached(`fountainDark`,()=>t.mat(`#8f8a84`,{tex:r.get(`stoneDark`),roughness:.8,normalScale:.7})),s=t.cached(`fountainGilt`,()=>t.mat(`#e2b84e`,{tex:r.get(`metal`),roughness:.3,metalness:.9})),c=t.cached(`fountainBronze`,()=>t.mat(`#7a8a6a`,{tex:r.get(`metal`),roughness:.55,metalness:.7})),l=t.cached(`fountain-water`,()=>t.mat(`#3a7a8a`,{roughness:.05,metalness:.3,emissive:666160,emissiveIntensity:.4})),u=(t,n,r=0,i=0,a=0,o=!0)=>{let s=J(t,n,o);return s.position.set(r,i,a),e.add(s),s},d=(e,t)=>X(new B(e.map(([e,t])=>new k(e,t)),t),1.5),f=(t,n,r)=>{t.rotateX(-Math.PI/2);let i=J(Qc(t,2),n,!1,!0);i.position.y=r,e.add(i)},p=n*3.45;f(new _a(p*.955,p,72),a,.135),f(new _a(p*.62,p*.645,64),a,.135),f(new _a(p*.9,p*.915,72),o,.136);let m=new z;for(let e=0;e<32;e++){let t=e/32*Math.PI*2,n=e/2%4==0?.94:e/2%2==0?.82:.72,r=e%2==0?p*n:p*.5;e===0?m.moveTo(Math.cos(t)*r,Math.sin(t)*r):m.lineTo(Math.cos(t)*r,Math.sin(t)*r)}m.closePath();let h=new Oi;h.absarc(0,0,n*1.42,0,Math.PI*2,!0),m.holes.push(h),f(new va(m,24),a,.132),[[n*1.36,.1],[n*1.24,.3],[n*1.12,.5]].forEach(([e,t])=>u(X(new L(e,e+.05,.2,48),1.5),o,0,t)),u(d([[n*.9,.6],[n*1.02,.6],[n*1.06,.78],[n*1,.95],[n*1,1.6],[n*1.07,1.75],[n*1.07,1.9100000000000001],[n*.93,1.9100000000000001],[n*.9,1.6500000000000001],[n*.9,.7]],12),a);let g=new F(new Xr(n*.92,12).rotateX(-Math.PI/2),l);g.position.y=1.71,g.rotation.y=Math.PI/12,e.add(g);for(let e=0;e<12;e++){let t=e/12*Math.PI*2+Math.PI/12,r=Math.cos(t)*n*1.03,i=Math.sin(t)*n*1.03;u(new L(.16,.22,.5,8),a,r,2.1500000000000004,i,!1),u(new H(.16,10,8),s,r,2.51,i,!1)}u(d([[1.5,.6],[1.35,2.05],[1,2.35],[.72,2.85],[.6,3.95],[.85,4.25],[.6,4.45]],16),a);let _=n*.46;u(d([[.5,0],[_*.7,.16],[_,.42],[_*1.04,.62],[_*.96,.66],[_*.86,.46],[.4,.26]],24),a,0,4.35);let v=new F(new Xr(_*.93,24).rotateX(-Math.PI/2),l);v.position.y=4.91,e.add(v),u(d([[.42,0],[.3,.3],[.24,1.3],[.36,1.55],[.28,1.7]],12),a,0,4.6499999999999995);let y=n*.24;u(d([[.26,0],[y*.7,.1],[y,.3],[y*1.04,.46],[y*.94,.48],[.22,.18]],20),a,0,6.25);let b=new F(new Xr(y*.92,20).rotateX(-Math.PI/2),l);b.position.y=6.65,e.add(b),u(d([[.2,0],[.12,.3],[.1,.95]],8),s,0,6.45),this.armil=new j,this.armil.position.y=8,this.armil.userData.dynamic=!0;for(let[e,t]of[[0,0],[Math.PI/2,0],[Math.PI/4,Math.PI/3],[-Math.PI/4,-Math.PI/3]]){let n=new F(new U(.78,.035,6,36),s);n.rotation.set(e,0,t),n.castShadow=!0,this.armil.add(n)}let x=new F(new B([[0,.3],[.12,.28],[.17,.05],[.25,-.2],[.33,-.3],[.28,-.32],[.16,-.1],[.08,.2]].map(([e,t])=>new k(e,t)),18),s);x.castShadow=!0,this.armil.add(x),this.armil.traverse(e=>e.userData.dynamic=!0),e.add(this.armil);for(let e=0;e<7;e++){let r=e/7*Math.PI*2+.2,i=Math.cos(r),a=Math.sin(r),o=u(new ha(.3,1),c,i*1.08,2.7,a*1.08,!1);o.scale.set(1,.9,1.1),o.rotation.y=-r,u(new L(.08,.13,.3,8),c,i*1.36,2.6500000000000004,a*1.36,!1).rotation.set(0,-r,Math.PI/2-.25);for(let i=0;i<6;i++)this.drop(t,r,1.45,n*.62,2.6500000000000004,1.75,i/6+e*.13,.2)}for(let[t,n,r]of[[_*1,4.949999999999999,1.75],[y*1,6.69,4.93]]){let i=this.streaks();i.repeat.set(Math.max(4,Math.round(t*5)),1),this.curtains.push(i);let a=new F(new L(t,t*1.04,n-r,28,1,!0),new Nr({map:i,color:14217471,transparent:!0,opacity:.5,depthWrite:!1,side:2,blending:2}));a.position.y=(n+r)/2,a.userData.dynamic=!0,e.add(a)}for(let e=0;e<10;e++)this.drop(t,e/10*Math.PI*2,.05,y*.8,7.25,6.67,e/10,.16,1.1);for(let t=0;t<4;t++){let r=t/4*Math.PI*2+Math.PI/4,a=Math.cos(r)*n*1.62,o=Math.sin(r)*n*1.62;u(d([[.34,0],[.2,.25],[.08,.5],[.07,3.2],[.16,3.3]],8),i.iron,a,0,o),u(new L(.2,.15,.48,6),i.lampGlass,a,3.56,o,!1),u(new R(.3,.26,6),i.iron,a,3.93,o,!1);let s=new ic(16760944,7,13);s.lamp=!0,s.position.set(a,3.5,o),e.add(s)}}drop(e,t,n,r,i,a,o,s,c=.45){let l=new Er(e.cached(`fountainDrop`,()=>new fr({map:e.T.sprite(`glow`),color:15005439,transparent:!0,opacity:.6,depthWrite:!1})));l.scale.setScalar(s),l.userData.arc=c,this.root.add(l),this.drops.push({s:l,a:t,r0:n,r1:r,y0:i,y1:a,ph:o})}streaks(){let e=/* @__PURE__ */ new Uint8Array(16384),t=7,n=()=>(t=t*1664525+1013904223>>>0)/4294967296,r=Array.from({length:64},()=>n());for(let t=0;t<64;t++)for(let n=0;n<64;n++){let i=Math.max(0,r[n]*1.3-.35)*(.5+.5*Math.sin(t/64*Math.PI*2*3+r[n]*20)),a=Math.min(255,Math.round(i*255));e.set([a,a,a,255],(t*64+n)*4)}let i=new qr(e,64,64);return i.wrapS=i.wrapT=oe,i.colorSpace=xe,i.needsUpdate=!0,i}update(e){for(let t of this.curtains)t.offset.y=e*.9%1;this.armil&&(this.armil.rotation.y=e*.25);for(let t of this.drops){let n=(e*.8+t.ph)%1,r=t.r0+(t.r1-t.r0)*n,i=t.s.userData.arc;t.s.position.set(Math.cos(t.a)*r,t.y0+(t.y1-t.y0)*n+i*4*n*(1-n),Math.sin(t.a)*r)}}},Qf=class extends Z{drops=[];top=0;grand=null;build(){let e=this.ctx.lib,t=Gl(e),n=this.collider,r=n.radius??Math.min(n.size.x,n.size.z)/2;if(n.variant===1){this.grand=new Zf(this.root,e,r/1.36);return}let i=e.cached(`villa-tile`,()=>e.mat(`#3d86b0`,{tex:e.T.get(`stoneTrim`),roughness:.35,normalScale:.4})),a=e.cached(`fountain-water`,()=>e.mat(`#2c4a4c`,{roughness:.05,metalness:.3,gloss:.9,emissive:662558,emissiveIntensity:.3})),o=new B([[r*.86,.05],[r,0],[r*1.03,.62],[r*.98,.7],[r*.88,.7],[r*.86,.2]].map(([e,t])=>new k(e,t)),8);this.root.add(J(X(o,1.5),t.white));let s=J(new L(r*1.035,r*1.035,.14,8,1,!0),i,!1);s.position.y=.48,this.root.add(s);let c=new F(new Xr(r*.88,8).rotateX(-Math.PI/2),a);c.position.y=.5,this.root.add(c);let l=J(new B([[.3,0],[.22,.2],[.14,.4],[.12,1.2],[.2,1.3],[.12,1.4]].map(([e,t])=>new k(e,t)),12),t.white);this.root.add(l);let u=J(new B([[.12,0],[.7,.12],[.78,.3],[.72,.32],[.1,.2]].map(([e,t])=>new k(e,t)),16),t.white);u.position.y=1.35,this.root.add(u);let d=new F(new Xr(.7,16).rotateX(-Math.PI/2),a);d.position.y=1.62,this.root.add(d),this.top=1.62;for(let t=0;t<10;t++){let t=new Er(new fr({map:e.T.sprite(`glow`),color:14217471,transparent:!0,opacity:.5,depthWrite:!1}));t.scale.setScalar(.18),this.root.add(t),this.drops.push(t)}}update(e){if(this.grand)return this.grand.update(e);this.drops.forEach((t,n)=>{let r=n/this.drops.length*Math.PI*2,i=(e*.9+n*.37)%1,a=.15+i*.6;t.position.set(Math.cos(r)*a,this.top+.35+.5*i-1.6*i*i,Math.sin(r)*a),t.material.opacity=.55*(1-i*.6)})}},$f=class extends Q{flames=[];lights=[];build(){let e=this.ctx.lib,t=Gl(e),n=this.rnd,{w:r,d:i,h:a}=this,o=i/2,s=r-4*o,c=e.cached(`palisade-log`,()=>e.mat(`#c9a27a`,{tex:e.T.get(`woodDark`),roughness:.88}));for(let r of[-1,1]){let l=r*(s/2+o);for(let e=0;e<12;e++){let t=e/12*Math.PI*2,r=a-1.6+n.next()*.3;this.add(X(new L(.2,.22,r,8),1.5),c,l+Math.cos(t)*(o-.2),r/2,Math.sin(t)*(o-.2))}this.add(X(new L(o+.3,o+.3,.25,14),1.5),t.boards,l,a-1.5,0);for(let e=0;e<8;e++){let n=e/8*Math.PI*2;this.add(this.timber(.12,1.1,.12),t.beam,l+Math.cos(n)*(o+.15),a-.9,Math.sin(n)*(o+.15))}let u=new F(X(new R(o+.6,1.6,10),2),t.boards);u.position.set(l,a-.1+.8,0),u.castShadow=!0,this.root.add(u);let d=new F(X(new R(o+.45,1.25,10),2),t.snow);d.position.set(l,a-.1+.95,0),this.root.add(d);let f=r*(s/2+.2),p=i/2+.5;this.add(new L(.3,.18,.35,10),t.iron,f,1.25,p),this.add(this.timber(.08,1.1,.08),t.iron,f,.55,p),this.add(new H(.22,8,5).scale(1,.4,1),t.ember,f,1.42,p,!1);let m=new Er(ec(e.T.sprite(`flame`),16752704));m.position.set(f,1.8,p),m.scale.set(.6,.9,1),this.root.add(m),this.flames.push(m);let h=new ic(16752720,4,9);h.lamp=!0,h.position.set(f,2,p+.3),this.root.add(h),this.lights.push(h)}let l=a-2.4;this.add(X(new L(.22,.22,s+2*o,10).rotateZ(Math.PI/2),1.5),c,0,l,0),this.add(this.blk(Math.min(4,s*.7),.8,.12,{radius:.04,bevel:1,step:2,tile:1.4}),t.boards,0,l-.75,.2);let u=e.cached(`sign-carve`,()=>e.mat(`#3a2a1a`,{roughness:.9}));for(let e=0;e<9;e++)this.add(new I(.16,.36,.02),u,(e-4)*.36,l-.75,.27,!1);let d=l-.6;for(let e of[-1,1]){let n=new j;n.position.set(e*(s/2-.1),0,-i/2+.2),n.rotation.y=e*(Math.PI/2-.2),this.root.add(n);let r=Math.max(3,Math.round(s/2/.36));for(let t=0;t<r;t++)this.add(X(new L(.17,.17,d,7),1.5),c,-e*(.2+t*.36),d/2,0,!0,n);this.add(this.timber(s/2,.14,.1),t.beam,-e*(s/4),d*.3,.2,!1,n),this.add(this.timber(s/2,.14,.1),t.beam,-e*(s/4),d*.75,.2,!1,n)}}update(e){this.flames.forEach((t,n)=>{let r=1+Math.sin(e*12+n*2.1)*.12;t.scale.set(.6*r,.9*r,1)}),this.lights.forEach((t,n)=>t.intensity=4*(1+Math.sin(e*9+n)*.08))}},ep=class extends Q{lamps=[];build(){let e=this.ctx.lib,t=Gl(e),{w:n,d:r,h:i}=this,a=r/2,o=n-4*a,s=e.cached(`villa-tile`,()=>e.mat(`#3d86b0`,{tex:e.T.get(`stoneTrim`),roughness:.35,normalScale:.4}));for(let e of[-1,1]){let n=e*(o/2+a),r=new B([[a*1.1,0],[a*1.05,.6],[a*.9,.9],[a*.88,i-2.2],[a,i-2],[a,i-1.6],[a*.7,i-1.5],[.01,i-1.5]].map(([e,t])=>new k(e,t)),16);this.add(X(r,2.5),t.white,n,0,0);let c=new F(new L(a*.9,a*.9,.3,16,1,!0),s);c.position.set(n,i*.5,0),this.root.add(c);let l=new F(new H(a*.7,16,10,0,Math.PI*2,0,Math.PI/2),s);l.scale.y=1.4,l.position.set(n,i-1.5,0),l.castShadow=!0,this.root.add(l);let u=new F(new B([[.1,0],[.05,.2],[.1,.35],[.02,.6],[.01,.8]].map(([e,t])=>new k(e,t)),10),t.bronze);u.position.set(n,i-1.5+a*.98-.05,0),this.root.add(u)}let c=o+a*1.4,l=i-3.2,u=o/2,d=l-u-1.2,f=new z;f.moveTo(-c/2,0);let p=u*Math.cos(.5),m=d-u*Math.sin(.5);f.lineTo(-p,0),f.lineTo(-p,m),f.absarc(0,d,u,Math.PI+.5,-.5,!0),f.lineTo(p,0),f.lineTo(c/2,0),f.lineTo(c/2,l),f.lineTo(-c/2,l),f.closePath();let h=r*.7,g=new fa(f,{depth:h,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:3,curveSegments:20}),_=g.attributes.uv;for(let e=0;e<_.count;e++)_.setXY(e,_.getX(e)/2.5,_.getY(e)/2.5);this.add(g,t.white,0,0,-h/2);for(let e of[-1,1]){let n=new F(new U(u+.25,.12,6,28,Math.PI+1),s);n.rotation.z=-.5,n.position.set(0,d,e*(h/2+.06)),this.root.add(n),this.add(this.blk(c,.25,.1,{radius:.04,bevel:1,step:2,tile:1.2}),s,0,l-.6,e*(h/2+.05),!1);let r=Math.max(3,Math.floor(c/1));for(let n=0;n<r;n++){let i=-c/2+c/r*(n+.5);this.add(this.blk(.5,.35,.3,{radius:.1,bevel:1,step:1,tile:1.5}),t.white,i,l+.17,e*(h/2-.15),!1),this.add(this.blk(.24,.22,.3,{radius:.08,bevel:1,step:1,tile:1.5}),t.white,i,l+.45,e*(h/2-.15),!1)}}for(let e of[-1,1]){let n=e*h*.25,r=new F(new L(.01,.01,.8,4),t.iron);r.position.set(0,d+u-.45,n),this.root.add(r);let i=new F(new ga(.22,0).scale(1,1.4,1),t.window);i.position.set(0,d+u-1,n),this.root.add(i);let a=new ic(16760944,3.5,8);a.lamp=!0,a.position.copy(i.position),this.root.add(a),this.lamps.push(a)}}update(e){this.lamps.forEach((t,n)=>t.intensity=3.5*(1+Math.sin(e*5+n*1.7)*.05))}},tp=class extends Z{build(){let e=this.ctx.lib,t=Gl(e),n=this.collider,r=e.cached(`villa-tile`,()=>e.mat(`#3d86b0`,{tex:e.T.get(`stoneTrim`),roughness:.35,normalScale:.4})),i=n.size.x>=n.size.z?`x`:`z`,a=i===`x`?n.size.x:n.size.z,o=i===`x`?n.size.z:n.size.x,s=n.size.y,c=new j;i===`z`&&(c.rotation.y=Math.PI/2),this.root.add(c);let l=this.ctx.seed,u=(e,t,n,r,i,a=!0)=>{let o=J(e,t,a);o.position.set(n,r,i),c.add(o)};u(Y(a+.2,.6,o+.25,{radius:.12,jitter:.02,seed:l,tile:1.5}),t.trim,0,.3,0,!1),u(Y(a,s,o,{radius:.3,jitter:.04,jitterScale:2,seed:l+1,tile:2.5}),t.white,0,s/2,0);for(let e of[-1,1])u(Y(a-.2,.2,.06,{radius:.03,bevel:1,step:3,seed:l+2,tile:1.2}),r,0,s-.55,e*(o/2+.02),!1);let d=Math.max(1,Math.floor(a/1.2));for(let e=0;e<d;e++){let n=-a/2+a/d*(e+.5);u(Y(.55,.38,o*.8,{radius:.12,bevel:1,step:1,seed:l+10+e,tile:1.5}),t.white,n,s+.19,0,!1),u(Y(.26,.24,o*.8,{radius:.1,bevel:1,step:1,seed:l+60+e,tile:1.5}),t.white,n,s+.5,0,!1)}}},np=class extends Q{hands=[];bells=null;build(){let e=this.ctx.lib,t=Gl(e),n=e.T,r=this.w,i=this.h,a=e.cached(`fountainGilt`,()=>e.mat(`#e2b84e`,{tex:n.get(`metal`),roughness:.3,metalness:.9})),o=e.cached(`clockFace`,()=>e.mat(`#f6efd8`,{roughness:.5,emissive:16767120,emissiveIntensity:.55})),s=e.cached(`clockDark`,()=>e.mat(`#2a2622`,{roughness:.6})),c=r/2;this.add(this.blk(r+.9,1.4,r+.9,{radius:.14,jitter:.02,tile:1.5}),t.trim,0,.7,0);let l=[.42,.24,.16,.18],u=1.4,d=i-1.4;l.forEach((e,n)=>{let i=d*e,a=r-n*.35;if(n<3){this.add(this.blk(a,i,a,{radius:.12,jitter:.03,tile:2.5}),t.stone,0,u+i/2,0);for(let e of[-1,1])for(let n of[-1,1])this.add(this.blk(.7,i,.7,{radius:.08,jitter:.015,tile:1.5}),t.trim,e*(a/2-.2),u+i/2,n*(a/2-.2));if(this.add(this.blk(a+.7,.4,a+.7,{radius:.1,bevel:2,tile:1.5}),t.trim,0,u+i+.1,0),n===0)for(let[e,t]of[[0,1],[1,0],[0,-1],[-1,0]])for(let n of[.45,.75])this.add(new I(e?.12:.34,1.5,t?.12:.34),s,e*(a/2+.01),u+i*n,t*(a/2+.01),!1)}u+=i});let f=new z,p=r*.42;f.moveTo(-p/2,0),f.lineTo(p/2,0),f.lineTo(p/2,3.2),f.absarc(0,3.2,p/2,0,Math.PI,!1),f.closePath(),this.add(new fa(f,{depth:.3,bevelEnabled:!1,curveSegments:14}),s,0,1.4,c-.12,!1);let m=new z;m.moveTo(-p/2-.5,0),m.lineTo(p/2+.5,0),m.lineTo(p/2+.5,3.2),m.absarc(0,3.2,p/2+.5,0,Math.PI,!1),m.closePath(),m.holes.push(f),this.add(new fa(m,{depth:.45,bevelEnabled:!1,curveSegments:14}),t.trim,0,1.4,c-.1);let h=1.4+d*(.42+.24+.08),g=r-.7,_=Math.min(g*.36,d*.07);for(let e=0;e<4;e++){let n=new j;n.rotation.y=e*Math.PI/2,this.root.add(n);let r=g/2+.06;this.add(new L(_*1.16,_*1.16,.2,32).rotateX(Math.PI/2),t.trim,0,h,r,!0,n),this.add(new L(_,_,.08,32).rotateX(Math.PI/2),o,0,h,r+.1,!1,n).userData.dynamic=!0,this.add(new U(_*1.04,.07,6,32),a,0,h,r+.13,!1,n);for(let e=0;e<12;e++){let t=e/12*Math.PI*2,i=this.add(new I(.07,_*(e%3==0?.22:.12),.03),s,Math.sin(t)*_*.84,h+Math.cos(t)*_*.84,r+.15,!1,n);i.rotation.z=-t}let i=(e,t)=>{let i=new I(t,e,.04);i.translate(0,e*.4,0);let a=this.add(i,s,0,h,r+.19,!1,n);return a.userData.dynamic=!0,a};this.hands.push({hour:i(_*.55,.13),minute:i(_*.82,.08)}),this.add(new H(.12,8,6),a,0,h,r+.2,!1,n)}let v=1.4+d*.82,y=d*.18,b=r-1.05;for(let e of[-1,1])for(let n of[-1,1])this.add(this.blk(.9,y,.9,{radius:.08,jitter:.015,tile:1.5}),t.trim,e*(b/2-.25),v+y/2,n*(b/2-.25));this.add(this.blk(b+.2,.5,b+.2,{radius:.08,tile:1.5}),t.trim,0,v+.25,0);for(let e=0;e<4;e++){let n=new j;n.rotation.y=e*Math.PI/2,this.root.add(n);for(let e=-2;e<=2;e++)this.add(new L(.07,.1,.9,6),t.trim,b/6.5*e,v+.95,b/2-.2,!1,n);this.add(this.blk(b-1.4,.16,.34,{radius:.04,tile:1.5}),t.trim,0,v+1.45,b/2-.2,!1,n);let r=this.add(new U((b-1.6)/2,.24,6,16,Math.PI),t.trim,0,v+y-(b-1.6)/2-.1,b/2-.25,!0,n);r.scale.y=Math.min(1,(y-1.8)/((b-1.6)/2))}this.bells=new j,this.bells.position.y=v+y-.9,this.bells.userData.dynamic=!0;let x=new B([[0,0],[.24,-.04],[.32,-.5],[.46,-.95],[.62,-1.12],[.52,-1.16],[.3,-.6],[.14,-.06]].map(([e,t])=>new k(e,t)),20);for(let[e,n,r]of[[0,0,1.25],[-b*.24,b*.2,.7],[b*.24,-b*.2,.7]]){let i=new F(x,t.bronze);i.position.set(e,0,n),i.scale.setScalar(r),i.castShadow=!0,i.userData.dynamic=!0,this.bells.add(i)}this.add(this.blk(b-.6,.24,.3,{radius:.04,tile:1.2}),t.beam,0,v+y-.75,0,!1),this.root.add(this.bells),this.add(this.blk(b+1,.5,b+1,{radius:.12,bevel:2,tile:1.5}),t.trim,0,i+.25,0);for(let e of[-1,1])for(let n of[-1,1])this.add(new L(.3,.38,1.6,8),t.trim,e*(b/2+.1),i+1.3,n*(b/2+.1)),this.add(new R(.42,1.8,8),t.slate,e*(b/2+.1),i+3,n*(b/2+.1)),this.add(new H(.14,8,6),a,e*(b/2+.1),i+4,n*(b/2+.1),!1);let S=new R(b*.62,r*1.5,4,3);S.rotateY(Math.PI/4);let C=S.getAttribute(`uv`);for(let e=0;e<C.count;e++)C.setXY(e,C.getX(e)*6,C.getY(e)*5);this.add(S,t.slate,0,i+.5+r*.75,0);let w=i+.5+r*1.5;this.add(new L(.05,.08,1.8,6),a,0,w+.8,0,!1),this.add(new H(.3,12,10),a,0,w+.3,0,!1);let T=this.add(new R(.22,1.1,4),a,.45,w+1.4,0,!1);T.rotation.z=-Math.PI/2;let E=new ic(16763e3,9,22);E.lamp=!0,E.position.set(0,v+1.6,0),this.root.add(E)}update(e){let t=e/1440%1*24;for(let e of this.hands)e.hour.rotation.z=-(t%12/12)*Math.PI*2,e.minute.rotation.z=-(t%1)*Math.PI*2;this.bells&&(this.bells.rotation.z=Math.sin(e*.9)*.05)}},rp=class extends Q{build(){let e=this.ctx.lib,t=Gl(e),n=e.T,r=e.cached(`statueBronze`,()=>e.mat(`#6f8a74`,{tex:n.get(`metal`),roughness:.6,metalness:.65})),i=e.cached(`fountainGilt`,()=>e.mat(`#e2b84e`,{tex:n.get(`metal`),roughness:.3,metalness:.9})),a=this.h,o=a*.38,s=(a-o)/3.4,c=this.collider.variant??0;this.add(this.blk(2.5,.3,2.5,{radius:.06,tile:1.5}),t.trim,0,.15,0),this.add(this.blk(2,.3,2,{radius:.06,tile:1.5}),t.trim,0,.45,0),this.add(this.blk(1.5,o-.9,1.5,{radius:.08,jitter:.015,tile:1.8}),t.stone,0,.6+(o-.9)/2,0),this.add(this.blk(1.9,.3,1.9,{radius:.08,bevel:2,tile:1.5}),t.trim,0,o-.15,0),this.add(new I(.9,.45,.04),i,0,o*.55,.77,!1);let l=new j;l.position.y=o,l.scale.setScalar(s),this.root.add(l);let u=(e,t,n=0,r=0,i=0)=>this.add(e,t,n,r,i,!0,l),d=(e,t=14)=>new B(e.map(([e,t])=>new k(e,t)),t);u(d([[.46,0],[.42,.4],[.33,1.1],[.3,1.55],[.36,1.9],[.4,2.3],[.3,2.55],[.12,2.62]]),r),u(new H(.2,14,12),r,0,2.84,0).scale.set(.95,1.12,1),u(new L(.09,.11,.14,8),r,0,2.66,0),u(new L(.42,.62,2.45,12,1,!0,Math.PI*.62,Math.PI*.76),e.cached(`statueCloak`,()=>e.mat(`#6f8a74`,{tex:n.get(`metal`),roughness:.6,metalness:.65,side:2})),0,1.25,-.04),u(d([[.42,0],[.44,.1],[.3,.22]],12),r,0,2.32,0),u(new L(.2,.19,.1,12,1,!0),i,0,3.02,0);for(let e=0;e<6;e++){let t=e/6*Math.PI*2;u(new R(.035,.14,4),i,Math.cos(t)*.19,3.13,Math.sin(t)*.19)}let f=(e,t,n,i,a)=>{let o=new A(e,t,.02),s=new A(n,i,a),c=new L(.075,.09,o.distanceTo(s),7);u(c,r,(o.x+s.x)/2,(o.y+s.y)/2,(o.z+s.z)/2).quaternion.setFromUnitVectors(new A(0,1,0),s.clone().sub(o).normalize()),u(new H(.085,8,6),r,s.x,s.y,s.z)};if(c===0){for(let e of[-1,1])f(e*.4,2.28,e*.07,1.62,.36);u(new I(.09,1.5,.03),r,0,.85,.38),u(new I(.46,.07,.07),i,0,1.58,.38),u(new H(.07,8,6),i,0,1.72,.38)}else if(c===1){f(.4,2.28,.62,3.05,.1),f(-.4,2.28,-.1,1.95,.3);let e=u(d([[0,0],[.09,-.02],[.12,-.2],[.2,-.36],[.16,-.38],[.06,-.1]],12),i,.62,3.05,.1);e.rotation.z=-.25}else f(-.4,2.28,-.12,1.9,.3),u(new I(.34,.44,.1),i,-.06,1.95,.36).rotation.z=.15,f(.4,2.28,.6,1.75,.2),u(new L(.03,.035,3.3,6),r,.6,1.65,.22),u(new U(.14,.03,6,14),i,.6,3.42,.22)}};let ip=[`#ffd9a0`,`#ff9a5a`,`#ffe6b8`,`#ff7a4a`,`#ffc878`];var ap=class extends Z{build(){let e=this.collider,t=this.ctx.lib,n=e.size.x>=e.size.z,r=n?e.size.x:e.size.z,i=e.center.y,a=r*.075,o=e=>{let t=(e-.5)*r,o=i-a*4*e*(1-e);return n?new A(t,o,0):new A(0,o,t)},s=t.cached(`buntingCord`,()=>t.mat(`#4a3a2a`,{roughness:.9})),c=Math.max(5,Math.round(r/1.5));this.root.add(J(new ba(new ci(Array.from({length:17},(e,t)=>o(t/16))),16,.016,4,!1),s,!1,!1));let l=cp(),u=t.cached(`lanternHalo`,()=>new fr({map:t.T.sprite(`glow`),color:`#ff9a4a`,transparent:!0,opacity:.3,blending:2,depthWrite:!1}));for(let e=1;e<c;e++){let n=o(e/c),r=ip[(e*3+(this.ctx.seed&3))%ip.length],i=.72+e*7%5*.06,a=new F(l,t.cached(`lantern-${r}`,()=>t.glow(r,r,.62)));a.position.set(n.x,n.y-.3*i,n.z),a.scale.setScalar(i),this.root.add(a);for(let e of[1,-1]){let t=J(new L(.055,.055,.035,8),s,!1,!1);t.position.set(n.x,n.y-.3*i+e*.175*i,n.z),this.root.add(t)}let d=new Er(u);d.scale.setScalar(1.35*i),d.position.copy(a.position),d.userData.glow=!0,this.root.add(d)}if(r<24){let e=new F(op,t.cached(`lanternPool`,()=>new Nr({map:t.T.sprite(`glow`),color:`#ff9a48`,transparent:!0,opacity:.17,blending:2,depthWrite:!1})));e.rotation.x=-Math.PI/2,e.scale.set(n?r*1.15:8,n?8:r*1.15,1),e.position.y=.06,e.userData.glow=!0,this.root.add(e);let o=new ic(16752720,4,13);o.lamp=!0,o.position.set(0,i-a-.6,0),this.root.add(o)}let d=t.cached(`houseBeam`,()=>t.mat(`#ffffff`,{tex:t.T.get(`woodDark`),roughness:.9})),f=e.variant===2?[]:e.variant===1?[0]:[0,1];for(let e of f){let t=o(e),n=J(new L(.055,.085,i+.35,8),d);n.position.set(t.x,(i+.35)/2,t.z);let r=J(new H(.1,10,8),d,!1,!1);r.position.set(t.x,i+.4,t.z),this.root.add(n,r)}}get footprint(){return 0}avoidZones(){return[]}};let op=new V(1,1);op.userData.shared=!0;let sp=null;function cp(){if(sp)return sp;let e=[];for(let t=0;t<=12;t++){let n=t/12,r=Math.PI*(.12+n*.76);e.push(new k(Math.sin(r)*.17*(t%2?1:.94),Math.cos(r)*.19))}return sp=new B(e.reverse(),12),sp.userData.shared=!0,sp}let lp=[[`#7a2a8a`,`#e2b84e`,`#f4efe2`],[`#b8322a`,`#2f5f8f`,`#e6c452`,`#f4efe2`],[`#e08a2a`,`#f4d27a`,`#b8322a`],[`#2f7a5a`,`#f4efe2`,`#2f5f8f`]];var up=class extends Z{build(){let e=this.collider,t=e.size.x>=e.size.z,n=t?e.size.x:e.size.z,r=e.center.y,i=Math.min(1.3,n*.08),a=(lp[(e.variant??0)%lp.length]??lp[0]).map(e=>new M(e)),o=[],s=[],c=Math.max(6,Math.round(n/.62)),l=e=>[(e-.5)*n,r-i*4*e*(1-e)],u=[];for(let e=0;e<=c;e++){let[n,r]=l(e/c);if(u.push(t?new A(n,r,0):new A(0,r,n)),e===c)break;let[i,d]=l((e+1)/c),f=a[e%a.length],p=(n+i)/2,m=.62+e*7%3*.05,h=t?[n+.04,r,0,i-.04,d,0,p,(r+d)/2-m,0]:[0,r,n+.04,0,d,i-.04,0,(r+d)/2-m,p];o.push(...h);for(let e=0;e<3;e++)s.push(f.r,f.g,f.b)}let d=new P;d.setAttribute(`position`,new N(o,3)),d.setAttribute(`color`,new N(s,3)),d.computeVertexNormals();let f=this.ctx.lib,p=f.cached(`buntingCloth`,()=>{let e=f.mat(`#ffffff`,{roughness:.85,side:2});return e.vertexColors=!0,e});this.root.add(J(d,p,!1,!1));let m=f.cached(`buntingCord`,()=>f.mat(`#4a3a2a`,{roughness:.9}));this.root.add(J(new ba(new ci(u),c,.02,4,!1),m,!1,!1))}get footprint(){return 0}avoidZones(){return[]}},dp=class extends Z{light=null;build(){let e=this.ctx.lib,t=Gl(e),n=this.rnd,r=new j;r.rotation.y=n.next()*Math.PI*2,this.root.add(r);let i=J(new L(.2,.26,.4,8),t.trim);i.position.y=.2,r.add(i);let a=J(new B([[.07,0],[.06,.2],[.045,.3],[.04,2.6],[.06,2.7],[.03,2.8]].map(([e,t])=>new k(e,t)),8),t.iron);a.position.y=.38,r.add(a);let o=J(new U(.3,.02,5,12,Math.PI*.75),t.iron,!1);o.position.set(.3,2.9,0),o.rotation.z=Math.PI*.25,r.add(o);let s=ql(t);s.position.set(.55,2.62,0),r.add(s),this.light=new ic(16759928,3.5,9),this.light.lamp=!0,this.light.position.set(.55,2.55,0),r.add(this.light)}update(e){this.light&&(this.light.intensity=3.5*(1+Math.sin(e*7+this.ctx.seed)*.04))}get footprint(){return .6}};let fp=[[.6,0],[.615,.03],[.6,.065],[.555,.09],[.515,.12],[.46,.2],[.415,.3],[.38,.42],[.362,.52],[.376,.545],[.376,.57],[.358,.59],[.345,.68],[.325,.76],[.334,.785],[.318,.81],[.27,.86],[.18,.91],[.08,.935],[0,.94]];function pp(){let e=[],t=[],n=[];for(let e=0;e+1<fp.length;e++){let[t,r]=fp[e],[i,a]=fp[e+1],o=Math.max(1,Math.round((a-r)/.045));for(let e=0;e<o;e++)n.push({y:r+(a-r)*e/o,r:t+(i-t)*e/o})}n.push({y:.94,r:.001});let r=.76,i=e=>e>=r?0:.045*(1-e/r)**.65*(.8+.35*Math.abs(Math.sin(e*41)))+.004,a=e=>e>=r?0:(Math.sin(e*9.5)*.05+Math.sin(e*27+1)*.022)*(1-e/r*.4),o=r=>{let o=e.length/3;for(let{y:t,r:o}of n){let n=Math.max(.001,o-r*(t<.06?.4:1)),s=t-(r&&t>.8?r*.8:0),c=i(t)/Math.max(.05,o),l=a(t)/Math.max(.05,o);for(let t=0;t<=44;t++){let r=l+c+(Math.PI*2-2*c)*t/44;e.push(Math.sin(r)*n,s,Math.cos(r)*n)}}for(let e=0;e+1<n.length;e++)for(let n=0;n<44;n++){let i=o+e*45+n,a=i+44+1;r?t.push(i,a,i+1,i+1,a,a+1):t.push(i,i+1,a,i+1,a+1,a)}return o},s=o(0),c=o(.045),l=new P;l.setAttribute(`position`,new N(e,3)),l.setIndex(t),l.computeVertexNormals();let u=l.toNonIndexed(),d=Array.from(u.attributes.position.array),f=Array.from(u.attributes.normal.array),p=t=>new A(e[t*3],e[t*3+1],e[t*3+2]),m=(e,t,n,r)=>{let[i,a,o,s]=[p(e),p(t),p(n),p(r)],c=a.clone().sub(i).cross(o.clone().sub(i)).normalize();for(let e of[i,a,o,i,o,s])d.push(e.x,e.y,e.z),f.push(c.x,c.y,c.z)};for(let e=0;e+1<n.length&&n[e+1].y<=.79;e++)for(let t of[0,44])m(s+e*45+t,s+(e+1)*45+t,c+(e+1)*45+t,c+e*45+t);for(let e=0;e<44;e++)m(s+e,c+e,c+e+1,s+e+1);let h=new P;return h.setAttribute(`position`,new N(d,3)),h.setAttribute(`normal`,new N(f,3)),h}var mp=class extends Z{build(){let e=this.ctx.lib,t=Gl(e),n=e.cached(`crackedbell-bronze`,()=>{let t=e.mat(`#8a7646`,{kind:K.metal,roughness:.6,metalness:.35});return t.side=2,t}),r=e.cached(`crackedbell-rope`,()=>e.mat(`#b8a070`,{roughness:.95})),i=new j;this.root.add(i);for(let e of[-.78,.78]){for(let n of[-1,1]){let r=J(new I(.16,3.1999999999999997,.16),t.beam);r.position.set(n*.42,3/2,e),r.rotation.z=-n*.28,i.add(r)}let n=J(new I(1.9,.14,.2),t.beam);n.position.set(0,.07,e),i.add(n)}let a=J(new I(.22,.24,1.9),t.beam);a.position.y=2.9,i.add(a);let o=new j;o.position.y=1.68,o.rotation.y=.75,i.add(o),o.add(J(pp(),n));let s=J(new L(.07,.07,.36,8),t.iron);s.position.y=2.6799999999999997,i.add(s);let c=J(new H(.1,10,8),t.iron,!1);c.position.set(.04,1.7799999999999998,0),i.add(c);let l=J(new I(.05,.05,1.05),t.iron,!1);l.position.set(0,2.82,.52),i.add(l);let u=J(new L(.02,.02,1.75,6),r,!1,!1);u.position.set(0,1.94,1.02),i.add(u);let d=J(new H(.06,8,6),r,!1,!1);d.position.set(0,1.0499999999999998,1.02),i.add(d),i.rotation.y=-Math.PI/2}get footprint(){return 1.1}},hp=class extends Q{build(){let e=this.ctx.lib,t=Gl(e),n=this.rnd,{w:r,d:i,h:a}=this;this.add(this.blk(r+.2,.6,i+.2,{radius:.08,jitter:.02,tile:1.5}),t.trim,0,.3,0,!1),this.add(this.blk(r,a-.4,i,{radius:.14,jitter:.035,tile:2.5}),t.stone,0,(a-.4)/2,0);let o=Math.max(2,Math.round(r/1.2));for(let e=0;e<o;e++){let s=.25+n.next()*.5;this.add(this.blk(r/o-.06,s,i*(.8+n.next()*.2),{radius:.08,jitter:.03,tile:1.5}),t.trim,-r/2+r/o*(e+.5),a-.4+s/2,0)}let s=new gp,c=i/2+.06,l=e.cached(`vine-stem`,()=>e.mat(`#8a7650`,{tex:e.T.get(`woodDark`),roughness:.9})),u=Math.max(6,Math.round(r*a*.32));for(let e=0;e<u;e++){let t=(n.next()-.5)*(r-.6),i=.4+n.next()**.9*(a-.6),o=.45+n.next()*.65,u=.85+n.next()*.3,d=Math.round(16+o*30);for(let e=0;e<d;e++){let e=n.next()*Math.PI*2,r=Math.sqrt(n.next())*o,l=i+Math.sin(e)*r*1.4;l<.05||l>a-.05||s.leaf(t+Math.cos(e)*r*.75,l,c+n.next()*.14,.2+n.next()*.2,n.next()*Math.PI*2,u*(.85+n.next()*.3)*(1-r/o*.25))}let f=[],p=t+(n.next()-.5)*.8;for(let n=0;n<=5;n++){let r=n/5;f.push(new A(p+(t-p)*r+Math.sin(r*7+e)*.15,r*i,c+.03+Math.sin(r*Math.PI)*.05))}let m=new ba(new ci(f),8,.03,4);this.add(m,l,0,0,0,!1)}let d=Math.max(2,Math.round(r/2.5));for(let e=0;e<d;e++){let t=-r/2+.5+(r-1)*((e+n.next()*.7)/d),i=a*(.35+n.next()*.35),o=[];for(let n=0;n<=6;n++){let r=n/6;o.push(new A(t+Math.sin(r*5+e)*.1,a-.2-r*i,c+.12+Math.sin(r*Math.PI)*.1))}this.add(new ba(new ci(o),10,.025,4),l,0,0,0,!1);for(let e=0;e<10;e++){let e=o[1+Math.floor(n.next()*6)];s.leaf(e.x+(n.next()-.5)*.18,e.y+(n.next()-.5)*.3,e.z+.04,.18+n.next()*.14,n.next()*Math.PI*2,.95)}}let f=new F(s.geometry(),dl(e,`leafCard`));f.castShadow=!0,f.receiveShadow=!0,this.root.add(f)}},gp=class{pos=[];nor=[];uv=[];col=[];idx=[];leaf(e,t,n,r,i,a){let o=this.pos.length/3,s=Math.cos(i)*r,c=Math.sin(i)*r,l=[[-s+c,-c-s,0],[s+c,c-s,0],[s-c,c+s,.08],[-s-c,-c+s,.08]],u=[0,0,1,0,1,1,0,1],d=Math.min(.85,a*(.42+Math.min(1,t/4)*.2));for(let r=0;r<4;r++){let[i,a,o]=l[r];this.pos.push(e+i,t+a,n+o),this.nor.push(i*.4,a*.4,1),this.uv.push(u[r*2],u[r*2+1]),this.col.push(d*.74,d,d*.5)}this.idx.push(o,o+1,o+2,o,o+2,o+3)}geometry(){let e=new P;e.setAttribute(`position`,new N(this.pos,3));let t=new N(this.nor,3);return e.setAttribute(`normal`,t),e.normalizeNormals(),e.setAttribute(`uv`,new N(this.uv,2)),e.setAttribute(`color`,new N(this.col,3)),e.setIndex(this.idx),e}},_p=class extends Z{build(){let{lib:e,biome:t}=this.ctx,n=Cl(e,t,void 0,this.ctx.theme),r=this.rnd,i=this.collider,a=i.size.x*.38,o=i.size.y,s=((i.variant??0)&1)==1,c=(e,t,n,r,i,a=!0)=>{let o=J(e,t,a);return o.position.set(n,r,i),this.root.add(o),o};c(Y(a*2.7,a*.45,a*2.7,{radius:a*.08,bevel:1,jitter:.01,seed:this.ctx.seed,tile:1.5}),n.dressed,0,a*.22,0),c(X(new B([[a*1.25,0],[a*1.28,a*.12],[a*1.18,a*.3],[a*1.05,a*.38],[a,a*.42]].map(([e,t])=>new k(e,t)),28),1.5),n.dressed,0,a*.45,0);let l=a*.85,u=s?0:a*1.1,d=Math.max(.6,o-l-u),f=El(a,d,16);if(s&&(f=Dl(f,d,a*.9,this.ctx.seed)),c(X(f,2),n.dressed,0,l+d/2,0),!s)c(X(new B([[a*.88,0],[a*.95,a*.12],[a*1.25,a*.45],[a*1.32,a*.55]].map(([e,t])=>new k(e,t)),28),1.5),n.dressed,0,l+d,0),c(Y(a*2.9,a*.5,a*2.9,{radius:a*.06,bevel:1,jitter:.008,seed:this.ctx.seed+1,tile:1.5}),n.dressed,0,l+d+a*.55+a*.25,0);else for(let e=0;e<3;e++){let e=r.next()*Math.PI*2,t=a*(1.8+r.next()*1.6);c(X(El(a*.95,a*(.8+r.next()*.8),16),2),n.dressed,Math.cos(e)*t,a*.85,Math.sin(e)*t).rotation.set(Math.PI/2+(r.next()-.5)*.3,r.next()*Math.PI,(r.next()-.5)*.4)}let p=s?l+d:o;if(this.ctx.biome===`snow`&&c(new H(a*1.2,16,6,0,Math.PI*2,0,Math.PI/2).scale(1,.32,1),n.snow,0,p-.02,0,!1),this.ctx.biome===`swamp`||this.ctx.biome===`forest`)for(let e=0;e<2;e++)this.root.add(Hl(this.ctx.lib,r,a*1.05,r.next()*Math.PI*2,a*.9,Math.min(p,1.2+r.next()*2.6),{clusters:4,card:.35+a*.35}))}get footprint(){return this.collider.size.x*.7}},vp=class extends Z{build(){let{lib:e,biome:t}=this.ctx,n=Cl(e,t,void 0,this.ctx.theme),r=this.rnd,i=this.collider,a=i.size.x>=i.size.z,o=a?i.size.x:i.size.z,s=(a?i.size.z:i.size.x)*.45,c=new j;a||(c.rotation.y=Math.PI/2),this.root.add(c);let l=Math.max(2,Math.round(o/(s*2.6))),u=(o-s*2)/l;for(let e=0;e<l;e++){let t=J(X(El(s*(1-e*.03),u*.94,16,.97),2).rotateZ(Math.PI/2),n.dressed);t.position.set(-o/2+u*(e+.5),s*.8,(r.next()-.5)*s*.5),t.rotation.set(r.next()*Math.PI,(r.next()-.5)*.25,0),c.add(t)}let d=J(Y(s*2.6,s*.9,s*2.6,{radius:s*.08,bevel:1,jitter:.02,seed:this.ctx.seed,tile:1.5}),n.dressed);if(d.position.set(o/2-s*1.1,s*.35,(r.next()-.5)*s),d.rotation.set((r.next()-.5)*.3,r.next()*.8,(r.next()-.5)*.4),c.add(d),t===`snow`){let e=J(new L(s*.7,s*.9,o*.85,10,1,!1,Math.PI*.6,Math.PI*.8).rotateZ(Math.PI/2),n.snow,!1);e.position.set(0,s*1.05,0),c.add(e)}}},yp=class extends Z{build(){let{lib:e,biome:t}=this.ctx,n=Cl(e,t,void 0,this.ctx.theme),r=this.collider,i=r.size.x>=r.size.z,a=i?r.size.x:r.size.z,o=i?r.size.z:r.size.x,s=r.size.y,c=r.center.y-s/2,l=new j;i||(l.rotation.y=Math.PI/2),l.position.y=c,this.root.add(l);let u=this.ctx.seed,d=(e,t,n,r,i,a=!0)=>{let o=J(e,t,a);o.position.set(n,r,i),l.add(o)};d(Y(a,s*.42,o*.86,{radius:.06,bevel:1,jitter:.015,seed:u,tile:1.5}),n.dressed,0,s*.21,0),d(Y(a-.05,s*.36,o*.8,{radius:.04,bevel:1,jitter:.01,seed:u+1,tile:1.5}),n.dressed,0,s*.42+s*.18,0);let f=Math.max(2,Math.round(a/1.1));for(let e of[-1,1])for(let t=0;t<f;t++)d(new I(.32,s*.3,.06),n.dark,-a/2+a/f*(t+.5),s*.6,e*(o*.4+.02),!1);d(Y(a+.3,s*.22,o+.2,{radius:.05,bevel:1,jitter:.012,seed:u+2,tile:1.5}),n.dressed,0,s*.89,0),t===`snow`&&d(Y(a+.2,.18,o+.1,{radius:.08,jitter:.04,seed:u+3,tile:2}),n.snow,0,s+.06,0,!1)}},bp=class extends Z{build(){let{lib:e,biome:t}=this.ctx,n=Cl(e,t,void 0,this.ctx.theme),r=this.rnd,i=this.collider,a=1.4,o=Math.max(1,Math.round(i.size.x/a)),s=Math.max(1,Math.round(i.size.z/a)),c=i.size.x/o,l=i.size.z/s,u=0;for(let e=0;e<o;e++)for(let t=0;t<s;t++){if(r.next()<.14)continue;let a=r.next()<.1?.08+r.next()*.12:0,o=J(Y(c-.06-r.next()*.08,.16,l-.06-r.next()*.08,{radius:.04,bevel:1,jitter:.012,seed:this.ctx.seed+u++,tile:1.4,uvOffset:[r.next(),r.next()]}),r.next()<.3?n.worn:n.dressed,a>0);o.position.set(-i.size.x/2+c*(e+.5),.02+a,-i.size.z/2+l*(t+.5)),o.rotation.set((r.next()-.5)*(a?.18:.02),(r.next()-.5)*.04,(r.next()-.5)*(a?.18:.02)),this.root.add(o)}}},xp=class extends Q{build(){let{lib:e,biome:t}=this.ctx,n=Cl(e,t,void 0,this.ctx.theme),r=this.rnd,{w:i,d:a,h:o}=this,s=Math.min(2.2,i*.2),c=i-s*2,l=c/2,u=Math.max(2,o-l-1.2),d=((this.collider.variant??0)&1)==1;for(let e of[-1,1]){let t=e*(c/2+s/2);this.add(this.blk(s+.3,.7,a+.3,{radius:.08,jitter:.02,tile:1.5}),n.dressed,t,.35,0),this.add(this.blk(s,u-.7,a,{radius:.12,jitter:.03,tile:2.5}),n.stone,t,.7+(u-.7)/2,0),this.add(this.blk(s+.25,.3,a+.25,{radius:.05,bevel:1,tile:1.5}),n.dressed,t,u-.15,0),this.add(this.blk(s,o-u,a,{radius:.12,jitter:.03,tile:2.5}),n.stone,t,u+(o-u)/2,0)}let f=new z;f.moveTo(-c/2-.01,u),f.absarc(0,u,l,Math.PI,0,!0),f.lineTo(c/2+.01,o),f.lineTo(-c/2-.01,o),f.closePath();let p=new fa(f,{depth:a*.96,bevelEnabled:!1,curveSegments:24}),m=p.attributes.uv;for(let e=0;e<m.count;e++)m.setXY(e,m.getX(e)/2.5,m.getY(e)/2.5);this.add(p,n.stone,0,0,-a*.48);let h=d?4+Math.floor(r.next()*5):99;for(let e=0;e<15;e++){let t=Math.PI-(e+.5)/15*Math.PI,i=e===7;if(e>=h&&e<h+3){this.add(this.blk(.8,.6,a*.9,{radius:.1,jitter:.03,tile:1.5}),n.dressed,Math.cos(t)*l+(r.next()-.5),.3,(r.next()-.5)*a*2.2).rotation.set((r.next()-.5)*.6,r.next()*3,(r.next()-.5)*.6);continue}let o=this.add(this.blk(.42,i?1:.8,a+(i?.18:.1),{radius:.05,bevel:1,jitter:.01,tile:1.5}),n.dressed,Math.cos(t)*(l+(i?.48:.38)),u+Math.sin(t)*(l+(i?.48:.38)),0);o.rotation.z=t-Math.PI/2}let g=Math.max(2,Math.round(i/1.4));for(let e=0;e<g;e++)d&&r.next()<.35||this.add(this.blk(i/g-.04,.32,a+.3,{radius:.05,bevel:1,jitter:.015,tile:1.5}),n.dressed,-i/2+i/g*(e+.5),o+.16,0);if(t===`snow`)this.add(this.blk(i+.2,.25,a+.15,{radius:.1,jitter:.04,tile:2}),n.snow,0,o+.1,0,!1);else if(t===`forest`||t===`swamp`)for(let t=0;t<6;t++){let n=.8+r.next()*1.3,s=new A((r.next()-.5)*(i-1),o+.3-n*.5,(t%2?1:-1)*(a/2+.16));this.root.add(Vl(e,r,s,new A(.7+r.next()*.7,n*.62,.16),{clusters:5}))}}},Sp=class extends Z{build(){let{lib:e,biome:t}=this.ctx,n=Cl(e,t),r=this.rnd,i=this.collider,a=i.size.x>=i.size.z,o=a?i.size.x:i.size.z,s=a?i.size.z:i.size.x,c=i.size.y,l=new j;a||(l.rotation.y=Math.PI/2),this.root.add(l);let u=this.ctx.seed,d=0,f=(e,t,n,r,i,a=!0)=>{let o=J(e,t,a);return o.position.set(n,r,i),l.add(o),o},p=(e,t,n,i=.03)=>Y(e,t,n,{radius:.12,jitter:i,seed:u+d++,tile:2.5,uvOffset:[r.next(),r.next()]}),m=Math.max(1,Math.round(o/7)),h=o/m,g=1.6,_=h-g,v=_/2,y=1.2,b=c-y-v-.5,x=i.variant??0;for(let e=0;e<=m;e++){let t=-o/2+h*e,i=e>0&&x>>e-1&1,a=e<m&&x>>e&1,c=i&&a?b*(.35+r.next()*.3):b;f(p(1.9000000000000001,.6,s+.3,.02),n.dressed,t,.3,0),f(p(g,c-.6,s),n.stone,t,.6+(c-.6)/2,0),c>=b&&f(p(1.9000000000000001,.3,s+.2,.01),n.dressed,t,b-.15,0)}for(let e=0;e<m;e++){let t=-o/2+h*(e+.5);if(x>>e&1){for(let e=0;e<5;e++){let e=.5+r.next()*.7;f(p(e*1.4,e,e*1.1,.04),r.next()<.5?n.stone:n.dressed,t+(r.next()-.5)*_,e*.35,(r.next()-.5)*s*2).rotation.set((r.next()-.5)*.6,r.next()*3,(r.next()-.5)*.6)}continue}let i=new z;i.moveTo(-h/2,b),i.lineTo(-v,b),i.absarc(0,b,v,Math.PI,0,!0),i.lineTo(h/2,b),i.lineTo(h/2,c-y),i.lineTo(-h/2,c-y),i.closePath();let a=new fa(i,{depth:s,bevelEnabled:!1,curveSegments:16}),l=a.attributes.uv;for(let e=0;e<l.count;e++)l.setXY(e,l.getX(e)/2.5,l.getY(e)/2.5);f(a,n.stone,t,0,-s/2);for(let e of[-1,1])for(let r=0;r<9;r++){let i=Math.PI-(r+.5)/9*Math.PI,a=f(p(.35,.6,.12,.005),n.dressed,t+Math.cos(i)*(v+.3),b+Math.sin(i)*(v+.3),e*(s/2+.04),!1);a.rotation.z=i-Math.PI/2}f(p(h+.02,.4,s+.2,.01),n.dressed,t,c-y+.2,0);for(let e of[-1,1])f(p(h+.02,.7999999999999999,.3,.015),n.stone,t,c-y+.4+.7999999999999999/2,e*(s/2-.15))}t===`snow`&&f(p(o,.2,s,.04),n.snow,0,c+.02,0,!1)}};let Cp=.38;var wp=class e extends Z{build(){let{lib:t,biome:n}=this.ctx,r=Cl(t,n),i=this.rnd,a=this.collider,o=a.size.x/2,s=a.size.y,c=this.ctx.seed,l=(e,t,n,r,i,a=!0)=>{let o=J(e,t,a);return o.position.set(n,r,i),this.root.add(o),o},u=i.next()*Math.PI*2,d=.7+i.next()*.5;l(X(new L(o*1.02,o*1.15,1.6,28),2.5),r.stone,0,.8,0);let f=u+d/2,p=Math.PI*2-d,m=Math.max(18,Math.round(p*o/.7)),h=[],g=0,_=0;for(let e=0;e<m;e++){g--<=0&&(g=1+Math.floor(i.next()*4),_=i.next()*i.next()*.3);let t=s*(1-.42*(Math.abs((e+.5)/m-.5)*2)**2.2-_)+(i.next()-.5)*.7;h.push(Math.max(1.9,Math.round(t/Cp)*Cp))}let v=Math.min(.85,o*.28);l(e.ring(o,v,f,p,1.55,h),r.stone,0,0,0),h.forEach((e,t)=>{if(i.next()>.22)return;let n=f+(t+.5)/m*p,a=l(Y(.62,Cp*.85,v*(.6+i.next()*.35),{radius:.05,bevel:1,jitter:.03,seed:c+60+t,step:.5,tile:1.5}),r.stone,Math.sin(n)*(o-v/2),e+Cp*.42,Math.cos(n)*(o-v/2),!1);a.rotation.y=n+(i.next()-.5)*.5});for(let e=0;e<5;e++){let e=Math.PI/2-(u+d+i.next()*(Math.PI*2-d*2)),t=3+i.next()*(s*.32),n=new F(new V(.2,1),r.shadow);n.position.set(Math.cos(e)*(o+.01),t,Math.sin(e)*(o+.01)),n.rotation.y=Math.PI/2-e,this.root.add(n)}for(let e=0;e<4;e++){let t=Math.PI/2-(u+d+(e+.5)*((Math.PI*2-d*2)/4)),n=l(Y(1.2,.35,.6,{radius:.06,bevel:1,seed:c+10+e,tile:1.5}),r.dressed,Math.cos(t)*(o+.1),s*(.4+i.next()*.08),Math.sin(t)*(o+.1));n.rotation.y=Math.PI/2-t}for(let e=0;e<12;e++){let t=Math.PI/2-(u+(i.next()-.5)*1.6),n=o+.8+i.next()*3.5,a=.4+i.next()*.9;l(Y(a*1.3,a*.8,a,{radius:a*.15,jitter:.04,seed:c+30+e,tile:1.5}),i.next()<.6?r.stone:r.dressed,Math.cos(t)*n,a*.3,Math.sin(t)*n).rotation.set((i.next()-.5)*.7,i.next()*3,(i.next()-.5)*.7)}if(n===`forest`||n===`swamp`||n===`plains`)for(let e=0;e<7;e++){let e=Math.PI/2-(u+d+i.next()*(Math.PI*2-d*2));this.root.add(Hl(this.ctx.lib,i,o+.2,e,.8+i.next()*.6,1.4+i.next()*i.next()*s*.45,{clusters:6,cards:7,card:.7}))}}static ring(e,t,n,r,i,a){let o=[],s=[],c=[],l=[],u=a.length,d=(e,t,n)=>{let r=o.length/3;for(let r=0;r<4;r++)o.push(...e[r]),s.push(...t[r]),c.push(n[r][0]/2.5,n[r][1]/2.5);l.push(r,r+1,r+2,r,r+2,r+3)},f=(e,t,n)=>[Math.sin(t)*e,n,Math.cos(t)*e],p=(n,r,i,a)=>{let o=[Math.cos(n)*a,0,-Math.sin(n)*a],s=[f(e,n,r),f(e-t,n,r),f(e-t,n,i),f(e,n,i)],c=[[0,r],[t,r],[t,i],[0,i]];d(a>0?s:[...s].reverse(),[o,o,o,o],a>0?c:[...c].reverse())};for(let o=0;o<u;o++){let s=n+o/u*r,c=n+(o+1)/u*r,l=a[o],[m,h]=[f(1,s,0),f(1,c,0)],g=e=>[-e[0],0,-e[2]];d([f(e,s,i),f(e,c,i),f(e,c,l),f(e,s,l)],[m,h,h,m],[[s*e,i],[c*e,i],[c*e,l],[s*e,l]]),d([f(e-t,c,i),f(e-t,s,i),f(e-t,s,l),f(e-t,c,l)],[g(h),g(m),g(m),g(h)],[[c*e,i],[s*e,i],[s*e,l],[c*e,l]]);let _=[0,1,0];d([f(e,s,l),f(e,c,l),f(e-t,c,l),f(e-t,s,l)],[_,_,_,_],[[s*e,0],[c*e,0],[c*e,t],[s*e,t]]);let v=a[o+1];v!==void 0&&v!==l&&p(c,Math.min(l,v),Math.max(l,v),l>v?1:-1)}p(n,i,a[0],-1),p(n+r,i,a[u-1],1);let m=new P;return m.setAttribute(`position`,new N(o,3)),m.setAttribute(`normal`,new N(s,3)),m.setAttribute(`uv`,new N(c,2)),m.setIndex(l),m}},Tp=class extends Z{build(){let{lib:e,biome:t}=this.ctx,n=Cl(e,t,void 0,this.ctx.theme),r=this.rnd,i=this.collider,a=Math.max(5,Math.round(i.size.x*i.size.z*.9));for(let e=0;e<a;e++){let t=.35+r.next()*.8,o=(r.next()-.5)*(i.size.x-t),s=(r.next()-.5)*(i.size.z-t),c=1-Math.hypot(o/i.size.x,s/i.size.z)*1.6,l=J(Y(t*1.3,t*.75,t,{radius:t*.15,jitter:.04,seed:this.ctx.seed+e,tile:1.5,uvOffset:[r.next(),r.next()]}),r.next()<.6?n.stone:n.dressed,e<a*.6);l.position.set(o,t*.3+Math.max(0,c)*(i.size.y-t)*r.next(),s),l.rotation.set((r.next()-.5)*.8,r.next()*3,(r.next()-.5)*.8),this.root.add(l)}}},Ep=class extends Q{build(){let{lib:e,biome:t}=this.ctx,n=Cl(e,t,void 0,this.ctx.theme),r=this.rnd,i=Math.min(this.w,this.d)*.5,a=new j;a.position.y=i*.55,a.rotation.set((r.next()-.5)*.3,0,.25+r.next()*.15),this.root.add(a);let o=(e,t,n,r,i,o=!0)=>{let s=J(e,t,o);return s.position.set(n,r,i),a.add(s),s};o(X(new B([[.001,i],[i*.45,i*.92],[i*.78,i*.6],[i*.9,i*.15],[i*.88,-i*.4],[i*.75,-i*.75],[i*.45,-i*.95],[i*.3,-i*1.05]].map(([e,t])=>new k(e,t)),32),2.5),n.dressed,0,0,0);let s=o(new H(i*.86,24,12,-.75,1.5,Math.PI*.32,Math.PI*.42),n.stone,0,0,i*.06);s.rotation.y=Math.PI/2;for(let e of[-1,1]){let t=o(new I(i*.38,i*.07,i*.3),n.shadow,e*i*.22,i*.12,i*.8,!1);t.rotation.y=e*.25}for(let e=0;e<5;e++)o(new I(i*.05,i*.22,i*.2),n.shadow,(e-2)*i*.12,-i*.32,i*.84,!1);o(new U(i*.96,i*.07,8,24,Math.PI*.85),n.dressed,0,0,0).rotation.set(0,Math.PI/2,Math.PI*.075),o(X(new L(i*.72,i*.8,i*.22,28,1,!0),1.5),n.dressed,0,i*.62,0);for(let e=0;e<8;e++){if(e===3)continue;let t=e/8*Math.PI*2,r=o(new R(i*.11,i*(e===5?.18:.4),4),n.dressed,Math.cos(t)*i*.74,i*(e===5?.78:.88),Math.sin(t)*i*.74);r.rotation.y=t}o(X(new L(i*.42,i*.5,i*.5,20),1.5),n.stone,0,-i*1.2,-i*.1);for(let e=0;e<6;e++){let e=r.next()*Math.PI*2;o(new I(i*.03,i*(.25+r.next()*.3),i*.05),n.shadow,Math.cos(e)*i*.86,(.05+r.next()*.4)*i,Math.sin(e)*i*.86,!1).rotation.set(0,Math.PI/2-e,(r.next()-.5)*.8)}if(t===`snow`&&o(new H(i*1.01,24,6,0,Math.PI*2,0,Math.PI*.22),n.snow,0,0,0,!1),t===`desert`){let t=e.cached(`st-sand`,()=>e.mat(`#e8cf9a`,{tex:e.T.get(`sand`),roughness:.95})),n=J(new H(i*1.2,20,10,0,Math.PI*2,0,Math.PI/2).scale(1.2,.35,.9),t,!1);n.position.set(-i*.8,0,0),this.root.add(n)}}},Dp=class extends Z{glow=null;build(){let{lib:e,biome:t,corruption:n}=this.ctx,r=Cl(e,t,void 0,this.ctx.theme),i=this.rnd,a=this.collider,o=a.size.x*.5,s=a.size.y,c=this.ctx.seed,l=(e,t,n,r,i,a=!0)=>{let o=J(e,t,a);return o.position.set(n,r,i),this.root.add(o),o};l(Y(o*2.6,.45,o*2.6,{radius:.06,bevel:1,jitter:.015,seed:c,tile:1.5}),r.dressed,0,.22,0),l(Y(o*1.9,.5,o*1.9,{radius:.06,bevel:1,jitter:.015,seed:c+1,tile:1.5}),r.dressed,0,.7,0);let u=s-1-o*.9;l(Qc(new L(o*.62,o*.9,u,4,6).rotateY(Math.PI/4),2),r.stone,0,.95+u/2,0),l(new R(o*.62*1,o*.9,4).rotateY(Math.PI/4),r.dressed,0,.95+u+o*.45,0);let d=t===`crypt`||t===`burnt`||n>.6,f=d?e.cached(`rune-echo`,()=>e.mat(3807834,{emissive:10115839,emissiveIntensity:1.3,roughness:.6})):r.shadow;for(let e=0;e<4;e++){let t=e/4*Math.PI*2;for(let e=0;e<7;e++){let n=1.6+u*.11*e,r=(n-.95)/u,a=o*(.9-.28*r)*.7;for(let e=0;e<3;e++){if(i.next()<.25)continue;let s=l(new I(a*.28,u*.05,.03),f,0,n,0,!1),c=(e-1)*a*.55,d=o*(.9-.28*r)*.707+.005;s.position.set(Math.sin(t)*d+Math.cos(t)*c,n,Math.cos(t)*d-Math.sin(t)*c),s.rotation.y=t}}}d&&(this.glow=new ic(10115839,2.2,7),this.glow.position.set(0,s*.5,0),this.root.add(this.glow)),t===`snow`&&l(new R(o*.66,o*.5,4).rotateY(Math.PI/4),r.snow,0,.95+u+o*.62,0,!1)}update(e){this.glow&&(this.glow.intensity=2.2*(1+Math.sin(e*1.3+this.ctx.seed)*.3))}},Op=class extends Q{build(){let{lib:e,biome:t}=this.ctx,n=Cl(e,t,void 0,this.ctx.theme),r=this.rnd,{w:i,d:a,h:o}=this,s=a-1.6,c=-.8,l=o*.62;this.add(this.blk(i+.6,.3,a+.4,{radius:.05,jitter:.015,tile:1.5}),n.dressed,0,.15,0),this.add(this.blk(i+.2,.3,a,{radius:.05,jitter:.015,tile:1.5}),n.dressed,0,.45,.1),this.add(this.blk(i-.4,l,s,{radius:.12,jitter:.025,tile:2.5}),n.stone,0,.6+l/2,c);let u=c+s/2;for(let e of[-1,1]){let t=this.add(X(El(.24,l-.2,12),2),n.dressed,e*(i/2-.6),.6+(l-.2)/2,u+1);t.castShadow=!0}this.add(this.blk(i+.1,.45,a-.3,{radius:.05,bevel:1,jitter:.01,tile:1.5}),n.dressed,0,.6+l+.2,.15);let d=new z;d.moveTo(-i/2-.05,0),d.lineTo(i/2+.05,0),d.lineTo(0,i*.32),d.closePath();let f=new fa(d,{depth:a-.3,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1}),p=f.attributes.uv;for(let e=0;e<p.count;e++)p.setXY(e,p.getX(e)/2.5,p.getY(e)/2.5);this.add(f,n.stone,0,.6+l+.42,-(a-.3)/2+.15),this.add(new L(.32,.32,.08,6).rotateX(Math.PI/2),n.dark,0,.6+l+.42+i*.12,a/2-.1,!1);let m=Math.min(1.4,i*.4);this.add(new V(m,l*.75),n.shadow,0,.6+l*.375,u+.01,!1);let h=new j;h.position.set(-m/2,.6,u+.06),h.rotation.y=-.6,this.root.add(h);for(let e=0;e<6;e++)this.add(new L(.025,.025,l*.75,5),n.iron,.1+e*(m/2/5),l*.375,0,!1,h);for(let e of[.15,.5,.85])this.add(new I(m/2+.05,.05,.04),n.iron,m/4+.05,l*.75*e,0,!1,h);let g=new B([[.001,0],[.18,0],[.22,.12],[.16,.2],[.3,.45],[.26,.62],[.14,.7],[.18,.76],[.001,.78]].map(([e,t])=>new k(e,t)),14);for(let e of[-1,1])this.add(g,n.dressed,e*(i/2+.05),.6,a/2-.05);if(t===`snow`&&this.add(this.blk(i+.3,.2,a,{radius:.08,jitter:.04,tile:2}),n.snow,0,.6+l+.5+i*.05,.1,!1),r.next()<.6)for(let t=0;t<2;t++){let t=.7+r.next()*.8;this.root.add(Vl(e,r,new A((r.next()-.5)*(i-1),.6+t*.7,c-s/2-.12),new A(.6+r.next()*.5,t,.14)))}}},kp=class extends Z{build(){let{lib:e,biome:t}=this.ctx,n=Cl(e,t,void 0,this.ctx.theme),r=this.rnd,i=this.collider,a=e.cached(`st-earth`,()=>e.mat(`#9a8e6c`,{tex:e.T.get(`dirt`),roughness:.98})),o=Math.max(1,Math.round(i.size.x/1.6)),s=Math.max(1,Math.round(i.size.z/2.2)),c=0;for(let e=0;e<o;e++)for(let t=0;t<s;t++){if(r.next()<.15)continue;let l=-i.size.x/2+i.size.x/o*(e+.5)+(r.next()-.5)*.3,u=-i.size.z/2+i.size.z/s*(t+.5),d=new j;d.position.set(l,0,u-.45),d.rotation.set((r.next()-.5)*.25,(r.next()-.5)*.3,(r.next()-.5)*.25),this.root.add(d);let f=r.next(),p=(e,t,r=0)=>{let i=J(e,n.dressed);i.position.set(r,t,0),d.add(i)};if(f<.45){let e=new z;e.moveTo(-.3,0),e.lineTo(.3,0),e.lineTo(.3,.75),e.absarc(0,.75,.3,0,Math.PI,!1),e.closePath();let t=new fa(e,{depth:.14,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2}),n=t.attributes.uv;for(let e=0;e<n.count;e++)n.setXY(e,n.getX(e)/1.5,n.getY(e)/1.5);p(t,-.05)}else f<.75?(p(Y(.16,1.3,.14,{radius:.03,bevel:1,seed:this.ctx.seed+c++,tile:1.5}),.6),p(Y(.7,.16,.14,{radius:.03,bevel:1,seed:this.ctx.seed+c++,tile:1.5}),.95)):(p(Y(.34,.9,.34,{radius:.04,bevel:1,seed:this.ctx.seed+c++,tile:1.5}),.42),p(new H(.17,10,8),.98));let m=J(this.mound(),a,!0);m.position.set(l,0,u+.62),this.root.add(m)}}mound(){let e=this.rnd,t=new V(1.24,2,11,16).rotateX(-Math.PI/2),n=t.getAttribute(`position`),[r,i]=[e.next()*6,e.next()*6];for(let t=0;t<n.count;t++){let[a,o]=[n.getX(t)/.62,n.getZ(t)/1],s=Math.atan2(o,a),c=Math.hypot(a,o)/(.86+.09*Math.sin(s*3+r)+.06*Math.sin(s*5+i));n.setY(t,c<1?.21*(1-c*c)**.8+(e.next()-.4)*.045*(1-c*.5):-.05)}return t.computeVertexNormals(),t}},Ap=class extends Q{build(){let{lib:e,biome:t}=this.ctx,n=this.rnd,{w:r,d:i,h:a}=this,o=bl(e,`#bdb6a8`),s=t===`snow`?`#f2f5f8`:t===`desert`?`#d9c08a`:`#7c8a58`,c=Math.min(1.4,r*.24),l=a-.6;for(let e of[-1,1]){let t=J(yl(this.ctx.seed+(e>0?1:2),1,7,s).scale(c*.55,l/1.35,i*.4),o);t.position.set(e*(r/2-c/2),0,0),t.rotation.y=(n.next()-.5)*.3,this.root.add(t)}let u=J(yl(this.ctx.seed+3,.45,8,s).scale(r*.55,1,i*.6),o);u.position.set(0,l-.1,0),u.rotation.set((n.next()-.5)*.1,(n.next()-.5)*.2,(n.next()-.5)*.1),this.root.add(u)}},jp=class extends Q{build(){let{lib:e,biome:t}=this.ctx,n=Cl(e,t),r=this.rnd,{w:i,d:a,h:o}=this,s=1.7,c=Math.max(1.9,o-s-1.6);for(let e of[-1,0,1])for(let t of[-1,1])this.add(X(new L(.11,.14,2.3,7),1.5),n.wood,e*(i/2-.2),2.3/2-.4,t*(a/2-.2)).rotation.set((r.next()-.5)*.12,0,(r.next()-.5)*.12);this.add(this.blk(i+.6,.14,a+.6,{radius:.03,bevel:1,step:2,jitter:.02,tile:1.3}),n.wood,0,s,.2);let l=[[0,-a/2+.1,i,0,!1],[-i/2+.1,0,a,Math.PI/2,!1],[i/2-.1,0,a,Math.PI/2,!0]];for(let[e,t,i,a,o]of l){let l=Math.round(i/.32);for(let u=0;u<l;u++){let d=-i/2+i/l*(u+.5),f=o&&u>l*.4?c*(.25+r.next()*.4):c-r.next()*.15,p=this.add(this.blk(i/l-.03,f,.07,{radius:.015,bevel:1,step:1,jitter:.008,tile:1.2}),n.wood,0,s+f/2,0,!0);p.position.set(e+(a===0?d:0),s+f/2,t+(a===0?0:d)),p.rotation.y=a}}let u=a/2-.1;for(let e of[-1,1])this.add(this.blk(i/2-.55,c,.08,{radius:.015,bevel:1,step:1,tile:1.2}),n.wood,e*(i/4+.28),s+c/2,u);this.add(this.blk(1.1,.5,.08,{radius:.015,bevel:1,step:1,tile:1.2}),n.wood,0,s+c-.25,u);let d=new j;d.position.y=s+c,this.root.add(d);let f=i/2+.5,p=Math.atan2(1.5,f);for(let e of[-1,1]){let t=this.add(this.blk(f/Math.cos(p)+.1,.22,a+1,{radius:.08,jitter:.05,jitterScale:1.5,tile:1.5}),n.reed,e*f/2,.75,0,!0,d);t.rotation.z=-e*p,e>0&&(t.scale.z=.7)}for(let e=0;e<5;e++){let t=this.add(this.timber(.9,.08,.1),n.wood,0,1.4-e*.35,a/2+.6+e*.18);t.rotation.x=.4}for(let e of[-1,1]){let t=this.add(this.timber(.08,2.2,.08),n.wood,e*.45,.7999999999999999,a/2+.95);t.rotation.x=.55}let m=e.cached(`st-net`,()=>{let t=e.mat(`#7a6a4a`,{tex:e.T.get(`cloth`),roughness:.95});return t.side=2,t}),h=this.add(new V(1.4,1.1,4,4),m,-i/2-.05,2.7,.4,!1);h.rotation.y=Math.PI/2}},Mp=class extends Z{build(){let{lib:e}=this.ctx,t=this.rnd,n=()=>t.next(),r=this.collider,i=r.size.x/2,a=r.size.y,o=e.cached(`st-ice`,()=>e.mat(`#cde4ee`,{kind:K.ice})),s=e.cached(`roof-snow`,()=>e.mat(`#f4f7fb`,{tex:e.T.get(`snow`),roughness:.75})),c=5+Math.floor(n()*4);for(let e=0;e<c+7;e++){let t=e===0,r=e>=c,s=e*2.39996+n()*.7,l=t?0:i*(r?.75+n()*.5:.35+n()*.5),u=t?a:a*(r?.08+n()*.14:.3+n()*.5),d=J(pd(n,t?i*.42:i*(r?.08+n()*.08:.17+n()*.17),u),o),f=t?.12:r?1.1:.55;d.position.set(Math.cos(s)*l,-.2,Math.sin(s)*l),d.rotation.set((n()-.5)*f,n()*Math.PI,(n()-.5)*f),this.root.add(d)}let l=J(new H(i*1.1,14,6,0,Math.PI*2,0,Math.PI/2).scale(1,.3,1),s,!1);this.root.add(l)}};function Np(e,t,n,r,i,a,o,s=0,c){let l=t.cached(`heraldCloth${c?.cloth??``}`,()=>t.mat(c?.cloth??`#5a2a86`,{tex:t.T.get(`clothLight`),roughness:.92,side:2})),u=t.cached(`heraldTrim${c?.trim??``}`,()=>t.mat(c?.trim??`#d9b24c`,{tex:t.T.get(`clothLight`),roughness:.7,metalness:.25,side:2})),d=t.cached(`fountainGilt`,()=>t.mat(`#e2b84e`,{tex:t.T.get(`metal`),roughness:.3,metalness:.9})),f=new j;f.position.set(n,r,i),f.rotation.y=s,e.add(f);let p=Math.min(1.4,o*.14),m=(e,t,n)=>{let r=new z;return r.moveTo(-e/2,0),r.lineTo(e/2,0),r.lineTo(e/2,-t),r.lineTo(0,-t+n),r.lineTo(-e/2,-t),r.closePath(),new va(r)},h=(e,t,n=0,r=0,i=0,a=!1)=>{let o=new F(e,t);return o.position.set(n,r,i),o.castShadow=a,o.receiveShadow=!0,f.add(o),o};h(m(a,o,p),u,0,0,.02,!0),h(m(a*.84,o-a*.1,p),l,0,-a*.05,.035),h(new V(a*.84,a*.09),u,0,-a*.32,.045);let g=-Math.min(o*.42,a*.32+a*.62),_=a*.27;h(new _a(_*.86,_,28),u,0,g,.045);let v=new z;v.moveTo(-_*.12,_*.5),v.lineTo(_*.12,_*.5),v.quadraticCurveTo(_*.3,_*.3,_*.34,-_*.2),v.lineTo(_*.56,-_*.42),v.lineTo(-_*.56,-_*.42),v.lineTo(-_*.34,-_*.2),v.quadraticCurveTo(-_*.3,_*.3,-_*.12,_*.5),h(new va(v,8),u,0,g,.047),h(new Xr(_*.1,10),u,0,g-_*.56,.047);let y=h(new L(.06,.06,a+.5,6),d,0,.04,.06,!0);y.rotation.z=Math.PI/2;for(let e of[-1,1])h(new H(.11,8,6),d,e*(a/2+.25),.04,.06);return f}function Pp(e,t,n,r,i,a){let o=t.cached(`fountainGilt`,()=>t.mat(`#e2b84e`,{tex:t.T.get(`metal`),roughness:.3,metalness:.9})),s=t.cached(`heraldField`,()=>t.mat(`#5a2a86`,{roughness:.6,metalness:.1})),c=e=>{let t=new z,n=a*e;return t.moveTo(-n/2,n*.5),t.lineTo(n/2,n*.5),t.lineTo(n/2,-n*.1),t.quadraticCurveTo(n/2,-n*.55,0,-n*.75),t.quadraticCurveTo(-n/2,-n*.55,-n/2,-n*.1),t.closePath(),t},l=(t,a,o,s,c)=>{let l=new F(t,a);l.position.set(n+o,r+s,i+c),l.castShadow=!0,e.add(l)};l(new fa(c(1),{depth:.16,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2}),o,0,0,0),l(new fa(c(.84),{depth:.1,bevelEnabled:!1}),s,0,0,.14);let u=a*.27;l(new B([[.05,-.62],[.86,-.62],[.9,-.5],[.72,-.34],[.56,.1],[.48,.5],[.3,.72],[.1,.78],[.1,.92],[0,.94]].map(([e,t])=>new k(e*u,t*u)),20).scale(1,1,.42),o,0,-a*.04,.24),l(new H(u*.15,10,8),o,0,-a*.04-u*.7,.26),l(Y(a*.72,a*.12,.2,{radius:.02,seed:5}),o,0,a*.63,.1);for(let e=-2;e<=2;e++){let t=a*(e===0?.3:e%2==0?.22:.17);l(new R(a*.075,t,4).rotateY(Math.PI/4).scale(1,1,.6),o,e*a*.155,a*.69+t/2,.1),l(new H(a*.032,8,6),o,e*a*.155,a*.69+t,.1)}}let Fp=2.2,Ip=4.4,Lp=2.8200000000000003,Rp=e=>{let t=e.toNonIndexed();return t.computeVertexNormals(),t};function zp(e){let{w:t,h:n,f:r,lib:i,m:a}=e,o=()=>e.rnd.next(),s=a.s,c=i.cached(`gate-pylonBlock`,()=>i.mat(`#cdae7b`,{kind:K.carved,roughness:.92})),l=[`#8a4a30`,`#2f6f7c`,`#a07a3a`].map((e,t)=>i.cached(`gate-pylonPaint-${t}`,()=>i.mat(e,{kind:K.plaster,roughness:.95}))),u=i.cached(`gate-pylonTrim`,()=>i.mat(`#dcc091`,{kind:K.carved,roughness:.88})),d=i.cached(`gate-pylonTile`,()=>i.mat(`#2f8288`,{kind:K.tiles,gloss:.45,roughness:.4})),f=n+3,p=3.4;for(let n of[-1,1]){let i=t/2-Fp-.6,m=n*(2.8000000000000003+i/2),h=e=>1-e/f*.18,g=e=>r-.4+p/2*(1-(1-h(e))*.6),_=e.blk(i,f,p,{radius:.1,jitter:.015,tile:2.5,step:.8}),v=_.attributes.position;for(let e=0;e<v.count;e++){let t=h(v.getY(e)+f/2);v.setX(e,v.getX(e)*t),v.setZ(e,v.getZ(e)*(1-(1-t)*.6))}_.computeVertexNormals(),e.add(_,c,m,f/2,r-.4);for(let[t,n]of[[1.75,.6],[f-1.15,.5]]){let r=i*h(t)+.06;e.add(e.blk(r,n,.1,{radius:.02,tile:1}),d,m,t,g(t)+.02,!1);for(let i of[-1,1])e.add(e.blk(r+.06,.1,.18,{radius:.03,bevel:1,tile:1}),u,m,t+i*(n/2+.05),g(t)+.04,!1)}for(let t=0;t<6;t++)for(let n=0;n<4;n++){let r=2.95+t*((f-5.2)/5),a=m+(n-3/2)*((i*h(r)-1.1)/3);Bp(e,l[(t+ +(n===0||n===3))%3],a,r,g(r)+.025,.56,Math.floor(o()*7))}for(let t=0;t<5;t++){let n=2.95+(t+.5)*((f-5.2)/5);e.add(new I(i*h(n)-.5,t%2?.07:.03,.03),t%2?u:s.dark,m,n,g(n)+.015,!1)}e.add(new L(.13,.13,i*h(f)+.1,8).rotateZ(Math.PI/2),u,m,f-.05,g(f)+.02,!1);let y=new z;y.moveTo(-1.3,0),y.lineTo(.02,0),y.quadraticCurveTo(.06,.55,.46,.75),y.lineTo(.46,.98),y.lineTo(-1.3,.98),y.closePath();let b=i*h(f)+.5,x=new fa(y,{depth:b,bevelEnabled:!1,curveSegments:6}).translate(0,0,-b/2).rotateY(-Math.PI/2);e.add(x,u,m,f+.05,g(f)),e.add(e.blk(b,.98,p*.72,{radius:.05,tile:2}),u,m,f+.54,r-.9,!1);let S=n*(t/2+.6);e.add(e.blk(1.15,.5,1.15,{radius:.05,bevel:1,tile:1}),u,S,.2,r+1.8),e.add(Rp(new L(.36,.56,6.2,4,1).rotateY(Math.PI/4)),c,S,3.55,r+1.8),e.add(Rp(new R(.4,.75,4).rotateY(Math.PI/4)),a.b.bronze,S,7,r+1.8);for(let t=0;t<6;t++)Bp(e,l[t%2],S,1.45+t*.86,r+1.8+.375-t*.02,.2,(t*3+(n>0?2:0))%7)}e.add(e.blk(6.4,1.25,1.8,{radius:.06,bevel:1,tile:1.8}),u,0,n-.4,r+.1),e.add(new L(.62,.62,.14,28).rotateX(Math.PI/2),a.b.bronze,0,n+.25,r+1.08),e.add(new U(.62,.05,6,28),a.b.bronze,0,n+.25,r+1.14,!1);for(let t of[-1,1])for(let i=0;i<5;i++){let o=e.add(e.blk(1.5-i*.16,.13,.05,{radius:.02,tile:1}),a.b.bronze,t*(1.32-i*.05),n+.36-i*.135,r+1.05,!1);o.rotation.z=t*(.16-i*.05)}for(let t=0;t<7;t++)e.add(new B([[0,.13],[.05,.12],[.075,.02],[.12,-.1],[0,-.1]].map(([e,t])=>new k(e,t)).reverse(),12),a.b.bronze,(t-3)*.72,n-.72,r+1.03,!1);for(let t=0;t<22;t++){let n=t%2?1:-1;e.add(pd(o,.07+o()*.12,.3+o()*.75),a.ice,n*(3.4200000000000004+Math.floor(o()*3)*1.6+o()*.5),-.05,r+1.35+o()*.45,!1).rotation.set(o()*.5,o()*3,(o()-.5)*.9)}e.torch(-2.75,2.9,r+1.3),e.torch(2.75,2.9,r+1.3)}function Bp(e,t,n,r,i,a,o){let s=(o,s,c,l,u=0)=>{let d=e.add(new I(c*a,l*a,.035),t,n+o*a,r+s*a,i,!1);d.rotation.z=u},c=(o,s,c)=>void e.add(new L(c*a,c*a,.035,10).rotateX(Math.PI/2),t,n+o*a,r+s*a,i,!1),l=(o,s,c,l=0)=>{let u=e.add(new L(c*a,c*a,.035,3).rotateX(Math.PI/2),t,n+o*a,r+s*a,i,!1);u.rotation.z=l};if(o===0)c(0,.3,.24),s(0,-.22,.14,.62),s(0,-.5,.6,.1);else if(o===1)for(let e of[-.36,0,.36])s(-.2,e,.36,.09,.5),s(.12,e,.36,.09,-.5);else o===2?(s(0,-.42,.8,.12),s(-.3,0,.12,.8),s(.3,0,.12,.8),c(0,.12,.15)):o===3?(l(0,.24,.32),s(0,-.3,.12,.5),s(.16,-.18,.3,.09,.6)):o===4?(c(-.22,.24,.16),c(.22,.24,.16),s(0,-.12,.8,.1),s(0,-.36,.5,.1)):o===5?(s(0,.4,.7,.1),s(-.12,0,.1,.8,.25),s(.2,-.05,.1,.7,-.25)):(l(0,-.24,.3,Math.PI),c(0,.3,.18),s(0,.02,.62,.08))}function Vp(e,t=4){let n=Array.from({length:t},(t,n)=>({f:1+n*1.7+e(),p:e()*6.283,a:1/(1+n*.8)})),r=n.reduce((e,t)=>e+t.a,0);return e=>n.reduce((t,n)=>t+Math.sin(e*n.f+n.p)*n.a,0)/r}function Hp(e,t,n){let r=Array.from({length:3},()=>({n:2+Math.floor(e()*5),p:e()*6.283,a:.05+e()*.05})),i=[0,n*.95,0],a=[];for(let e=1;e<=8;e++){let a=e/8;for(let o=0;o<22;o++){let s=o/22*Math.PI*2,c=1+r.reduce((e,t)=>e+Math.sin(s*t.n+t.p)*t.a,0),l=1-.09*Math.max(0,Math.sin(s*7+r[0].p))*Math.sin(a*Math.PI),u=n*Math.min(.95,(1-a)**1.12)*l,d=t*a*(1+(c-1)*a);i.push(Math.cos(s)*d,e===8?-.06:u,Math.sin(s)*d)}}let o=(e,t)=>e===0?0:1+(e-1)*22+t%22;for(let e=0;e<22;e++)a.push(0,o(1,e+1),o(1,e));for(let e=1;e<8;e++)for(let t=0;t<22;t++)a.push(o(e,t),o(e,t+1),o(e+1,t),o(e,t+1),o(e+1,t+1),o(e+1,t));return Gp(i,a)}function Up(e,t,n,r){let i=Math.max(6,Math.ceil(t/.32)),a=Vp(e),o=Vp(e),s=.25+e()*.5,c=[],l=[],u=e=>Math.max(0,Math.min(1,e))**2*(3-2*Math.max(0,Math.min(1,e)));for(let e=0;e<=i;e++){let l=e/i,d=(l-.5)*t,f=u(l/s)*u((1-l)/(1-s)),p=r*f*(.86+.14*a(d*1.1)),m=n*(.25+.75*f)*(.9+.1*o(d*1.4));for(let e=0;e<=7;e++){let t=e/7;c.push(d,e===7?-.06:p*(1-t)**1.18,m*t)}}for(let e=0;e<i;e++)for(let t=0;t<7;t++){let n=e*8+t;l.push(n,n+1,n+8,n+1,n+8+1,n+8)}return Gp(c,l)}function Wp(e,t,n,r){let i=Math.max(8,Math.ceil(t/.22)),a=Vp(e),o=new z;o.moveTo(-t/2,0),o.lineTo(t/2,0);for(let s=i;s>=0;s--){let c=(s/i-.5)*t,l=n+(r-n)*(.5+.5*a(c*.9))+(e()-.5)*.16;o.lineTo(c,Math.max(.12,l))}return o.closePath(),o}function Gp(e,t){let n=new P;return n.setAttribute(`position`,new N(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function Kp(e){let{w:t,h:n,f:r,D:i,lib:a,m:o}=e,s=()=>e.rnd.next(),c=a.cached(`gate-saltpile`,()=>a.mat(`#ece8df`,{kind:K.soil,roughness:.9})),l=a.cached(`gate-brine`,()=>a.glow(`#6fb8a8`,4166792,.16,{kind:K.ice,gloss:.85})),u=a.cached(`gate-saltwood`,()=>a.mat(`#7a5c40`,{kind:K.planks,roughness:.9})),d=a.cached(`gate-saltgrey`,()=>a.mat(`#8c7f6e`,{kind:K.planks,roughness:.95}));for(let n of[-1,1]){let i=t/2+.3-Lp,a=n*(Lp+i/2);e.add(new fa(Wp(s,i,.9,3),{depth:.07,bevelEnabled:!0,bevelThickness:.04,bevelSize:.05,bevelSegments:1}),c,a,0,r+.02,!1),e.add(Up(s,i+.4,n<0?2.3:1.7,n<0?2.3:1.6),c,a,0,r+.06)}for(let[n,i,a,o]of[[-t/2+1.2,1.55,1.7,1.5],[-t/2+3,.95,.95,1.6],[t/2-1.4,1.3,1.35,1.5]])e.add(Hp(s,i,a),c,n,0,r+o);let f=new j;f.position.set(-t/2+1.75,1,r+2.1),f.rotation.set(-.42,.3,-.24),e.root.add(f),e.add(new L(.028,.034,1.5,7),d,0,.75,0,!0,f),e.add(new L(.026,.026,.26,6).rotateZ(Math.PI/2),d,0,1.5,0,!1,f),e.add(e.blk(.26,.36,.03,{radius:.012,tile:1}),d,0,-.08,0,!1,f);let p=new j;p.position.set(0,n,r-i/2),p.rotation.z=.05,e.root.add(p);let m=.42,h=t*.57,g=i+1.4;for(let t of[-1,1]){let n=e.add(e.blk(h,.16,g,{radius:.04,tile:1.2}),u,Math.cos(m)*h*t/2,2.95-Math.sin(m)*h/2,0,!0,p);n.rotation.z=-t*m;let r=e.add(e.blk(h*.42,.07,g+.05,{radius:.03,jitter:.03,tile:1}),c,t*Math.cos(m)*h*.78,2.95-Math.sin(m)*h*.78+.1,0,!1,p);r.rotation.z=-t*m;for(let n of[-1,1]){let r=e.add(e.timber(h+.1,.3,.09),d,Math.cos(m)*h*t/2,2.93-Math.sin(m)*h/2,n*g/2+n*.04,!1,p);r.rotation.z=-t*m}}e.add(e.timber(.26,.26,g+.5),d,0,3.02,0,!0,p);let _=new z,v=2.85-Math.tan(m)*(t/2-.1);_.moveTo(-t/2+.1,v-.6),_.lineTo(t/2-.1,v-.6),_.lineTo(t/2-.1,v),_.lineTo(0,2.85),_.lineTo(-t/2+.1,v),_.closePath();let y=new Oi;y.absarc(0,1.35,.62,0,Math.PI*2,!0),_.holes.push(y);for(let t of[i/2-.22,-i/2+.1])e.add(e.extrude(_,.12,1.2,0),u,0,0,t,!0,p);e.add(new Xr(.66,20),o.s.shadow,0,1.35,i/2-.2,!1,p),e.add(new U(.66,.075,6,22),d,0,1.35,i/2-.06,!1,p);for(let n=0;n<18;n++){let r=(n%2?1:-1)*(1.2+s()*(t/2-1.6));e.add(md(s,.05+s()*.05,.25+s()*.6),c,r,2.8-Math.tan(m)*Math.abs(r),g/2-.12,!1,p)}e.add(new V(t+4,1.1).rotateX(-Math.PI/2),l,0,.08,r+3.35,!1);for(let n of[-1,1]){e.add(e.timber(t+4,.26,.12),d,0,.08,r+3.35+n*.6,!1);for(let i=0;i<7;i++)e.add(e.timber(.12,.62,.12),d,-t/2-1.7+i*(t+3.4)/6,.12,r+3.35+n*.7,!1);e.add(Up(s,5.5,.5,.22),c,n*(t/2-.6),.02,r+4.05,!1)}for(let t=0;t<6;t++)e.add(e.timber(.4,.07,1.9),u,-1.1+t*.44,.25,r+3.35+(s()-.5)*.12,!1);let b=t/2-.5;e.add(e.timber(.28,n+3.2,.28),d,b,(n+3.2)/2,r+.45);let x=e.add(e.timber(4.2,.22,.22),d,b-1.8,n+2.85,r+.75);x.rotation.z=.1;let S=e.add(e.timber(2,.14,.14),d,b-.75,n+2.1,r+.7,!1);S.rotation.z=-.86,e.add(new L(.018,.018,2.9,5),o.s.iron,b-3.6,n+1.2,r+.75,!1),e.add(new L(.4,.3,.55,14),u,b-3.6,n-.4,r+.75);for(let t of[-.55,-.27])e.add(new L(.4+t*.12+.05,.39+t*.12+.05,.05,14),o.s.iron,b-3.6,n-.02+t,r+.75,!1);e.add(Hp(s,.36,.22),c,b-3.6,n-.13,r+.75,!1),e.torch(-2.2-.95,3.1,r+.05),e.torch(3.1500000000000004,3.1,r+.05)}let qp={up:[0,0],front:[Math.PI/2,0],back:[-Math.PI/2,0],left:[0,Math.PI/2],right:[0,-Math.PI/2]};function Jp(e){let{w:t,h:n,f:r,D:i,lib:a,m:o}=e,s=()=>e.rnd.next(),c=a.cached(`gate-crystal`,()=>a.glow(11065599,8042751,1.2,{kind:K.crystal,gloss:.7})),l=a.cached(`gate-crystalV`,()=>a.glow(13150463,11041023,1.1,{kind:K.crystal,gloss:.7})),u=a.cached(`gate-grottoPale`,()=>a.mat(`#7f8ca6`,{kind:K.rock,roughness:.92})),d=0,f=(t,n,r,i,a,s,c)=>{let[l,f]=qp[c],p=Il(d).clone();p.rotateY(d*2.399),l&&p.rotateX(l),f&&p.rotateZ(f);let m=e.add(p,d%4==3?u:o.s.stone,t,n,r);c===`up`?m.scale.set(i,s,a):c===`front`||c===`back`?m.scale.set(i,a,s):m.scale.set(s,a,i),d++};for(let e of[-1,1]){f(e*3.97,1,r-.1,1.25,1.7,1,`front`),f(e*3.8200000000000003,3.4,r-.1,1.35,1.6,1.15,`front`),f(e*5.92,.8,r-.15,1.7,1.5,1,`front`),f(e*5.82,3,r-.2,1.9,1.7,1.1,`front`),f(e*(t/2-.4),5,r-.8,1.9,1.6,1,`front`);let n=e<0?`left`:`right`;for(let[i,a,o]of[[-1.4,1.4,1.9],[-1.8,4,1.9],[-4.4,1.6,2.1],[-4.6,4.2,2],[-6.9,1.4,1.8],[-6.7,3.9,1.9]])f(e*(t/2-.15),a,r+i,o,o*.95,1+s()*.4,n)}for(let[e,t,n,i]of[[-2,5.75,1.7,1.5],[.1,6.15,1.9,1.9],[2.1,5.7,1.6,1.4]])f(e,t,r-.15,n,1.15,i,`front`);for(let[e,t,i,a]of[[-5.4,-2.2,2.4,1.8],[-2.7,-1.6,2.5,2.5],[.4,-1.9,2.7,3.2],[3.2,-1.7,2.4,2.3],[5.6,-2.4,2.2,1.6],[-4.4,-5.4,2.6,2.2],[-1.2,-4.9,2.9,3.9],[2.4,-5.2,2.8,3.1],[5,-5.8,2.4,1.9]])f(e,n-.5,r+t,i,i,a,`up`);for(let e of[-5,-1.6,1.8,5.2])f(e,2.4,r-i+.2,2.2,2.6,.9,`back`);let p=(t,n,r,i,a,o,c=6)=>{for(let l=0;l<c;l++){let c=i*(l===0?1.25:.45+s()*.6),u=s()*Math.PI*2,d=e.add(pd(s,i*(l===0?.17:.09+s()*.05),c),a,t,n,r,!1),f=l===0?.12:.34+s()*.3;d.rotation.set(Math.sin(u)*f,s()*3,-Math.cos(u)*f-o)}};p(-3.6700000000000004,-.1,r+1.15,2.3,c,-.16),p(3.8200000000000003,-.1,r+1.1,1.8,l,.2),p(-1.3,6.7,r+1,1.2,c,-.15,5),p(-t/2+.7,4.6,r+.3,1.5,l,-.6,5),p(t/2-.5,3.4,r+.6,1.4,c,.6,5),p(.7,n+2.3,r-2,3.6,c,.1,9),p(-3,n+1.5,r-1.9,1.9,l,-.3,6),e.light(10147071,3.4,13,0,2.6,r+2.2)}let Yp=.75;function Xp(e){let{w:t,h:n,f:r,D:i,lib:a,m:o}=e,s=o.s,c=a.cached(`gate-gunmetal`,()=>a.mat(`#3b3d42`,{kind:K.metal,gloss:.42,roughness:.5,metalness:.7})),l=a.cached(`gate-fortwood`,()=>a.mat(`#6b4f38`,{kind:K.planks,roughness:.92})),u=n-1.35;for(let n of[-1,1]){let i=t/2+.25-Lp,a=e.blk(i,u,Yp,{radius:.03,jitter:.012,tile:2.2,step:.9}),o=a.attributes.position;for(let e=0;e<o.count;e++)o.getZ(e)>0&&o.setZ(e,-.75/2+Yp*(1-(o.getY(e)+u/2)/u)+.04);a.computeVertexNormals(),e.add(a,s.stone,n*(Lp+i/2),u/2,r+Yp/2);let c=e.blk(.34,u,.87,{radius:.04,bevel:1,tile:1.2,step:.8}),l=c.attributes.position;for(let e=0;e<l.count;e++)l.getZ(e)>0&&l.setZ(e,-.75/2+.81*(1-(l.getY(e)+u/2)/u)+.1);c.computeVertexNormals(),e.add(c,s.dressed,n*2.9400000000000004,u/2,r+Yp/2)}e.add(new L(.21,.21,t+.5,10).rotateZ(Math.PI/2),s.dressed,0,u+.08,r+.04);for(let n of[-1,1])e.add(new L(.21,.21,i+.4,10).rotateX(Math.PI/2),s.dressed,n*(t/2+.02),u+.08,r-i/2);let d=n+.02,f=[-3.9,0,3.9],p=[-t/2-.05,...f.flatMap(e=>[e-.55,e+.55]),t/2+.05];for(let t=0;t<p.length;t+=2){let n=p[t],i=p[t+1];e.add(Zc(e.blk(i-n,1.35,1.35,{radius:.06,jitter:.012,tile:1.8}),`z`,1,.32),s.dressed,(n+i)/2,d+.6,r-.62)}for(let n of[-1,1])for(let i=0;i<3;i++)e.add(Zc(e.blk(1.1,1.3,1.7,{radius:.06,jitter:.012,tile:1.8}),`x`,n,.3),s.dressed,n*(t/2-.5),d+.58,r-2.6-i*2.4,!1);for(let t of f){let n=new j;n.position.set(t,d+.46,r-.5),n.rotation.set(.05,t*.018,0),e.root.add(n),e.add(new B([[0,-1],[.2,-.98],[.23,-.8],[.21,-.2],[.17,.75],[.165,1],[.22,1.06],[.22,1.14],[.12,1.16],[.11,1]].map(([e,t])=>new k(e,t)),14).rotateX(Math.PI/2),c,0,0,0,!0,n),e.add(new Xr(.115,12),s.shadow,0,0,1.06,!1,n);for(let t of[-.45,.2])e.add(new U(.215-(t+.45)*.03,.026,6,16),c,0,0,t,!1,n)}for(let n of[-1,1]){let i=new j;i.position.set(n*(t/2+.02),u+.1,r+.05),e.root.add(i),e.add(X(new B([[0,-1.75],[.12,-1.72],[.2,-1.5],[.34,-1.42],[.36,-1.2],[.56,-1.08],[.58,-.84],[.8,-.7],[.82,-.44],[1,-.3],[1.02,-.06],[.9,0],[.88,2.3],[1.04,2.38],[1.06,2.56],[.92,2.62]].map(([e,t])=>new k(e,t)),18),2),s.dressed,0,0,0,!0,i),e.add(X(new B([[.94,2.6],[.9,2.92],[.74,3.24],[.48,3.47],[.2,3.58],[.14,3.66],[.17,3.78],[.11,3.9],[0,3.94]].map(([e,t])=>new k(e,t)),18),2),s.worn,0,0,0,!0,i);for(let t of[-.95,0,.95]){let r=e.add(new I(.16,.72,.06),s.shadow,Math.sin(t+n*.5)*.885,1.35,Math.cos(t+n*.5)*.885,!1,i);r.rotation.y=t+n*.5}}Pp(e.root,a,0,6.05,r+.02,1.25);for(let t of[-1,1])Np(e.root,a,t*4.970000000000001,u-.55,r+.22,1.25,3.7).rotation.x=-Math.atan(Yp/u);let m=-t/2+2.3,h=r-i*.62,g=n+4.6;e.add(X(new L(1.45,1.7,g,20,4),2.2),s.stone,m,g/2,h),e.add(X(new B([[1.45,-.5],[1.75,-.1],[1.85,0],[1.85,.35],[1.3,.36]].map(([e,t])=>new k(e,t)),20),2),s.dressed,m,g,h);for(let t=0;t<9;t++){let n=t/9*Math.PI*2,r=e.add(e.blk(.62,.62,.34,{radius:.04,bevel:1,tile:1.2}),s.dressed,m+Math.sin(n)*1.66,g+.62,h+Math.cos(n)*1.66,!1);r.rotation.y=n}e.add(new B([[.06,0],[.12,.5],[.5,.75],[.62,1.05],[.54,1.05],[.4,.82],[0,.78]].map(([e,t])=>new k(e,t)),12),c,m,g+.3,h);for(let t=0;t<3;t++){let n=new Er(a.cached(`gateTorchFlame`,()=>ec(a.T.sprite(`flame`),16752704)));n.center.set(.5,.06),n.scale.set(1-t*.14,1.75-t*.3,1),n.position.set(m+(t-1)*.24,g+1.2,h+t%2*.12),n.userData.glow=`flame`,e.root.add(n)}let _=4.15,v=.17;for(let t=0,n=v;t<3;t++,n+=v*1.633){let i=3-t;for(let a=0;a<i;a++)for(let o=0;o<i-a;o++)e.add(new H(v,12,9),c,_-v*2+t*v+(a*2+o)*v,n,r+1.45+t*v*.577+o*v*1.732,t===0)}e.add(e.timber(1.15,.1,1),l,_,.02,r+1.7,!1);let y=new j;y.position.set(-4.15,.16,r+1.35),y.rotation.set(-.3,.12,.1),e.root.add(y),e.add(new L(.06,.09,2.3,9),c,0,1.25,0,!0,y),e.add(new U(.8,.075,7,18,2.1).rotateZ(Math.PI+(Math.PI-2.1)/2),c,0,.9,0,!0,y);for(let t of[-1,1]){let n=e.add(new R(.2,.46,4).scale(1,1,.34),c,t*.74,.62,0,!1,y);n.rotation.z=-t*.5}e.add(e.timber(1.5,.16,.16),l,0,2.12,.02,!0,y),e.add(new U(.17,.035,6,14),c,0,2.56,0,!1,y),e.torch(3.35,2.9,r+.45),e.torch(-3.35,2.9,r+.45)}let Zp=`
#include <common>
#include <fog_pars_fragment>
uniform float uTime;
uniform float uFlow;
varying vec3 vWPos;
varying vec2 vUv;
${Zs}
void main() {
  // Coladas: la V recorre la cinta en metros y corre hacia abajo; el lago, en el plano, removiéndose despacio.
  vec2 p = uFlow > 0.5 ? vec2(vUv.x * 2.2, vUv.y * 0.42 - uTime * 0.22) : vWPos.xz * 0.28 + vec2(sin(uTime * 0.07), cos(uTime * 0.05)) * 2.0;
  float a = eocNoise(p * 1.3 + vec2(0.0, uTime * 0.04));
  float b = eocNoise(p * 3.7 - vec2(uTime * 0.06, 0.0));
  float c = eocNoise(p * 11.0 + 7.3);
  float m = a * 0.62 + b * 0.38;
  // Placas de costra y, en sus bordes, grietas encendidas.
  float crust = smoothstep(0.42, 0.56, m);
  float crack = 1.0 - smoothstep(0.0, 0.07, abs(m - 0.53));
  float heat = (1.0 - crust) * 0.95 + crack * 0.75;
  heat *= 0.78 + 0.22 * sin(uTime * 1.9 + c * 6.2832);
  // Las orillas de una colada se enfrían antes.
  if (uFlow > 0.5) {
    float edge = abs(vUv.x - 0.5) * 2.0;
    heat *= 1.0 - smoothstep(0.55, 1.0, edge) * 0.85;
  }
  vec3 cold = vec3(0.045, 0.032, 0.03) + c * vec3(0.05, 0.03, 0.02);
  vec3 hot = mix(vec3(1.9, 0.3, 0.03), vec3(3.4, 1.5, 0.35), smoothstep(0.7, 1.2, heat));
  vec3 col = mix(cold, hot, clamp(heat, 0.0, 1.2));
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
}`;function Qp(e){let t=new Oa({uniforms:Ta.merge([W.fog,{uTime:{value:0},uFlow:{value:+!!e}}]),vertexShader:`
#include <common>
#include <fog_pars_vertex>
varying vec3 vWPos;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWPos = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,fragmentShader:Zp,fog:!0,side:2});return t.uniforms.uTime=Xs,t}function $p(e,t,n,r){let i=new L(e,e*1.03,t,6,1).rotateY(r),a=i.attributes.position;for(let e=0;e<a.count;e++)a.getY(e)>0&&a.setY(e,a.getY(e)+(a.getX(e)+a.getZ(e)*.6)*n);let o=i.toNonIndexed();return o.computeVertexNormals(),o}function em(e){let{w:t,h:n,f:r,D:i,lib:a,m:o}=e,s=()=>e.rnd.next(),c=[`#453c3a`,`#544945`,`#3a3332`].map((e,t)=>a.cached(`gate-basalt-${t}`,()=>a.mat(e,{kind:K.rock,roughness:.94}))),l=a.cached(`gate-bronzeDark`,()=>a.mat(`#6b4629`,{kind:K.metal,gloss:.42,roughness:.45,metalness:.8})),u=a.cached(`gate-bronzeLit`,()=>a.mat(`#a9783c`,{kind:K.metal,gloss:.6,roughness:.35,metalness:.85})),d=a.cached(`gate-forgeIron`,()=>a.mat(`#34302f`,{kind:K.metal,gloss:.3,roughness:.6,metalness:.7})),f=a.cached(`gate-hot`,()=>a.glow(`#5a2412`,16738846,1.5,{kind:K.rock})),p=.5,m=p*1.76;for(let n=0;n<3;n++){let i=r+.12-n*p*1.5,a=Math.floor((t+.9)/m);for(let r=0;r<=a;r++){let o=(r-a/2)*m+n%2*m*.5;if(Math.abs(o)>t/2+.55)continue;let l=Math.min(1,Math.abs(o)/(t/2)),u=6.3+l*l*2.6+n*1.05+s()*1.5,d=Math.abs(o)<3.3200000000000003,f=d?5.15+s()*.55:-.5;d&&n>0&&f>u||e.add($p(p*(.97+s()*.05),u-f,(s()-.5)*.5,Math.PI/6),c[Math.floor(s()*3)],o,(u+f)/2,i)}}for(let n of[-1,1])for(let a=0;a<Math.floor(i/m);a++){let i=7.2+s()*2.4;e.add($p(p*1.02,i,(s()-.5)*.5,0),c[a%3],n*(t/2+.05),i/2-.4,r-1.2-a*m)}let h=e.arch(5.75,5.1000000000000005);h.holes.push(e.arch(4.42,4.41)),e.add(e.extrude(h,.5,1.2,.06),l,0,0,r+.2);let g=e.arch(6.0200000000000005,5.24);g.holes.push(e.arch(5.6000000000000005,5.0200000000000005)),e.add(e.extrude(g,.62,1.2,.03),d,0,0,r+.18);let _=2.5,v=[];for(let e of[.35,.95,1.55,2.15])v.push([-2.5,e],[_,e]);for(let e=1;e<9;e++)v.push([Math.cos(e/9*Math.PI)*_,2.2+Math.sin(e/9*Math.PI)*_]);for(let[t,n]of v)e.add(new H(.085,10,6),u,t,n,r+.76,!1);for(let t of[-1,1]){let n=e.add(e.blk(2.1,3.1000000000000005,.14,{radius:.03,tile:1}),l,t*2.1,3.1000000000000005/2,r-1.75,!1);n.rotation.y=t*1.47}let y=7.35;e.add(e.timber(3.3,.34,.34),d,0,7.699999999999999,r+.95);for(let t of[-1,1])e.add(e.timber(.3,1.5,.3),d,t*1.45,7.1,r+.75,!1).rotation.x=.35,e.add(new U(.13,.035,6,12),d,t*.2,7.489999999999999,r+.95,!1);e.add(new B([[0,0],[.28,-.04],[.44,-.22],[.5,-.62],[.6,-1],[.8,-1.32],[.86,-1.46],[.8,-1.5],[.6,-1.34]].map(([e,t])=>new k(e,t)).reverse(),26),l,0,y,r+.95);for(let[t,n]of[[-.3,.465],[-1.12,.69]])e.add(new U(n,.03,6,26).rotateX(Math.PI/2),u,0,y+t,r+.95,!1);e.add(new U(.8,.05,6,26).rotateX(Math.PI/2),f,0,5.88,r+.95,!1);let b=Qp(!0),x=(t,n,r,i,a,o)=>{let s=new V(i,a,1,1),c=s.attributes.uv;for(let e=0;e<c.count;e++)c.setY(e,(1-c.getY(e))*a);o||s.rotateX(-Math.PI/2);let l=new F(s,b);l.position.set(t,n,r),l.userData.dynamic=!0,e.root.add(l)};for(let t of[-1,1]){let n=t*4.5;e.add(e.blk(1.15,.9,.9,{radius:.08,bevel:1,tile:1}),d,n,3.6,r+.6),e.add(new L(.33,.33,.7,12,1,!0,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),l,n,3.47,r+1.1,!1),e.add(new Xr(.3,14),f,n,3.5700000000000003,r+1.06,!1),x(n,1.795,r+1.42,.5,3.25,!0),e.add(e.blk(1.3,.2,4.4,{radius:.04,tile:1.5}),o.s.dark,n,-.02,r+1.7,!1);for(let t of[-1,1])e.add(e.blk(.2,.42,4.5,{radius:.05,jitter:.02,tile:1.2}),o.s.dressed,n+t*.56,.12,r+1.7);e.add(e.blk(1.32,.42,.22,{radius:.05,jitter:.02,tile:1.2}),o.s.dressed,n,.12,r+3.94,!1),x(n,.16,r+2.35,.94,3.1,!1),e.light(16738848,5,9,n,1.5,r+2.1)}for(let a of[-1,1]){let o=a*(t/2-2),s=r-i*.58,l=n+6.5;e.add(new B([[1.15,0],[.98,1.2],[.84,4.4],[.78,7],[.98,7.2],[.98,7.6],[.7,7.6],[.66,6.6]].map(([e,t])=>new k(e,t)),14),c[1],o,l-7.6,s);for(let t of[2.2,4,5.8])e.add(new U(.985-t*.032,.055,6,18).rotateX(Math.PI/2),d,o,l-7.6+t,s,!1);e.add(new Xr(.72,16).rotateX(-Math.PI/2),f,o,l-.35,s,!1)}e.torch(-3.1700000000000004,2.7,r+.5),e.torch(3.1700000000000004,2.7,r+.5)}let tm=[[-.96,.3,.7],[-.88,.7,.5],[-.79,.24,.6],[-.71,.62,.5],[-.2,.12,.8],[-.12,.42,.6],[-.07,.8,.6],[.07,.8,.6],[.12,.42,.6],[.2,.12,.8],[0,0,1.1],[.71,.7,.6],[.78,.26,.5],[.87,.5,.8],[.96,.8,.5]],nm=[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,4],[11,12],[12,13],[13,14]];function rm(e){let{w:t,h:n,f:r,D:i,lib:a,m:o}=e,s=()=>e.rnd.next(),c=o.s,l=a.cached(`gate-verdigris`,()=>a.mat(`#5d8f86`,{kind:K.metal,gloss:.32,roughness:.6,metalness:.5})),u=a.cached(`gate-brass`,()=>a.mat(`#c79a4e`,{kind:K.metal,gloss:.72,roughness:.3,metalness:.85})),d=a.cached(`gate-stariron`,()=>a.mat(`#3a3a50`,{kind:K.metal,gloss:.5,roughness:.4,metalness:.8})),f=a.cached(`gate-night`,()=>a.mat(`#1d2444`,{kind:K.plaster,roughness:.85})),p=a.cached(`gate-star`,()=>a.glow(15266047,11585791,1.8,{kind:K.crystal})),m=a.cached(`gate-thread`,()=>a.glow(10466536,9414911,.55,{kind:K.flat}));for(let i of[-t/2+.55,-3.5700000000000003,3.5700000000000003,t/2-.55])e.add(e.blk(.95,.5,.75,{radius:.05,bevel:1,tile:1.2}),c.dressed,i,.25,r+.24),e.add(e.blk(.7,n-.7,.5,{radius:.05,bevel:1,tile:1.4,step:1}),c.dressed,i,.5+(n-.7)/2,r+.16),e.add(e.blk(.95,.26,.75,{radius:.05,bevel:1,tile:1.2}),c.dressed,i,n-.12,r+.24,!1);e.add(e.blk(t+.9,.34,1.5,{radius:.05,bevel:1,tile:1.6}),c.dressed,0,n+.18,r-.05),e.add(e.blk(t+1.3,.24,1.8,{radius:.06,bevel:1,tile:1.6}),c.dressed,0,n+.46,r-.05);let h=1.25,g=n-.38-h,_=t-2.2;e.add(e.blk(_,h,.12,{radius:.02,tile:2}),f,0,g+h/2,r+.06,!1);let v=([e,t])=>[e*_/2,g+.16+t*.9099999999999999];for(let[t,n]of nm){let[i,a]=v(tm[t]),[o,s]=v(tm[n]),c=e.add(new I(Math.hypot(o-i,s-a),.022,.02),m,(i+o)/2,(a+s)/2,r+.14,!1);c.rotation.z=Math.atan2(s-a,o-i)}for(let t of tm){let[n,i]=v(t);e.add(new ga(.075*t[2],0).scale(1,1.5,.5),p,n,i,r+.16,!1)}let y=r-i*.52,b=n+.5,x=3.45;e.add(X(new L(3.5500000000000003,3.7,2.3,28),2),c.stone,0,b+1.15,y);for(let t=0;t<9;t++){let n=(t-4)/4*1.5,r=e.add(e.extrude(e.arch(.5,1.15),.05,1,0),c.shadow,Math.sin(n)*3.6100000000000003,b+.5,y+Math.cos(n)*3.6100000000000003,!1);r.rotation.y=n}e.add(X(new B([[3.5500000000000003,0],[3.9000000000000004,.18],[3.9000000000000004,.4],[x,.46]].map(([e,t])=>new k(e,t)),28),2),c.dressed,0,b+2.2,y);let S=b+2.6,C=.44;e.add(new H(x,30,12,Math.PI/2+C/2,Math.PI*2-C,0,Math.PI/2).scale(1,.98,1),l,0,S,y),e.add(new H(3.29,20,9,0,Math.PI*2,0,Math.PI/2),c.shadow,0,S,y,!1);for(let t=0;t<12;t++){let n=t/12*Math.PI*2;if(Math.cos(n)>.99)continue;let r=e.add(new U(3.47,.055,5,12,Math.PI/2),l,0,S,y,!1);r.rotation.y=n-Math.PI/2}for(let t of[-1,1]){let n=e.add(new U(3.48,.1,6,14,Math.PI/2),u,0,S,y,!1);n.rotation.y=-Math.PI/2+C/2*t}e.add(new U(3.5,.12,6,36).rotateX(Math.PI/2),u,0,S+.04,y,!1),e.add(new B([[0,.75],[.07,.6],[.2,.42],[.08,.26],[.3,.06],[.42,0]].map(([e,t])=>new k(e,t)).reverse(),12),u,0,S+x*.97,y,!1);let w=new j;w.position.set(0,S+1.3,y+1.1),w.rotation.x=.72,e.root.add(w),e.add(new B([[0,-1.6],[.26,-1.6],[.27,.6],[.36,.72],[.38,3.1],[.45,3.14],[.45,3.4],[.36,3.42],[.34,3.2]].map(([e,t])=>new k(e,t)),18),d,0,0,0,!0,w);for(let t of[.72,1.7,2.7])e.add(new U(.39,.045,6,20).rotateX(Math.PI/2),u,0,t,0,!1,w);e.add(new Xr(.34,18).rotateX(-Math.PI/2),p,0,3.24,0,!1,w);let T=n+2.05,E=r+.35;e.add(new B([[.62,0],[.62,.14],[.3,.24],[.14,.5],[.12,.62]].map(([e,t])=>new k(e,t)),16),u,0,n+.58,E);for(let[t,n,r,i]of[[.98,Math.PI/2,0,u],[.92,0,.35,d],[.86,0,.35+Math.PI/2,d],[.9,Math.PI/2-.41,.3,u]])e.add(new U(t,.05,6,36),i,0,T,E,!1).rotation.set(n,r,0);let D=e.add(new L(.025,.025,2.5,6),u,0,T,E,!1);D.rotation.z=.41,e.add(new ga(.24,0),p,0,T,E,!1);for(let n of[-1,1]){let i=n*(t/2-.8);for(let t=0;t<4;t++)e.add(pd(s,.34-t*.05,2.5-t*.5),d,i+(s()-.5)*.9,-.25,r+1.2+(s()-.5)*.7).rotation.set((s()-.5)*.5,s()*3,n*.16+(s()-.5)*.5);for(let t=0;t<5;t++){let t=e.add(pd(s,.1,.5+s()*.6),p,i+(s()-.5)*1.5,-.05,r+1.7+(s()-.5)*.9,!1);t.rotation.z=(s()-.5)*.9}}e.light(13162751,3,12,0,n-.4,r+1.8),e.torch(-3.75,2.9,r+.4),e.torch(3.75,2.9,r+.4)}let im=2.4,am=1.2,om=[`burnt`,`swamp`,`ruins`,`snow`,`desert`,`snow`,`crypt`,`castle`,`salt`,`crystal`,`fort`,`forge`,`star`];function sm(e,t){let n=Cl(e,`ruins`),[r,i,a]=[[`#9a9284`,K.masonry,`#b8b0a2`],[`#6c7a96`,K.rock,`#8a98b2`],[`#9e9a90`,K.ashlar,`#bcb8ae`],[`#4e403b`,K.basalt,`#6a5852`],[`#5e5a74`,K.rock,`#8a86a4`]][t-8];return{...n,tone:r,stone:e.cached(`gate-stone-${t}`,()=>e.mat(r,{kind:i,roughness:.92})),dressed:e.cached(`gate-dressed-${t}`,()=>e.mat(a,{kind:i===K.rock||i===K.basalt?i:K.carved,roughness:.9})),dark:e.cached(`gate-dark-${t}`,()=>e.mat(r,{kind:i,roughness:.95}))}}let cm=[8,5,9,7.5,10,8,7.5,12,6.5,5.6,8.6,6.4,6.8],lm={4:zp,8:Kp,9:Jp,10:Xp,11:em,12:rm},um=/* @__PURE__ */ new Set([9,11]);var dm=class extends Q{lights=[];build(){let e=Math.max(0,Math.min(om.length-1,this.collider.variant??0)),t=this.ctx.lib,n=t.T,r={s:Cl(t,om[e],e!==1),b:Gl(t),soot:t.cached(`gate-soot`,()=>t.mat(`#4a423c`,{tex:n.get(`woodDark`),roughness:.97})),ice:t.cached(`gate-ice`,()=>t.mat(`#cfe6ee`,{kind:K.ice})),banner:t.cached(`gate-banner`,()=>t.mat(`#5a6f9a`,{tex:n.get(`clothLight`),roughness:.95,side:2})),eco:t.cached(`gate-eco`,()=>t.mat(`#3a1a4a`,{tex:n.get(`clothLight`),emissive:5909126,emissiveIntensity:.35,roughness:.8,side:2})),root:t.cached(`gate-root`,()=>t.mat(`#2a1830`,{tex:n.get(`bark`),emissive:6959014,emissiveIntensity:.07,roughness:.9})),candle:t.cached(`gate-candle`,()=>t.mat(`#f2e6c8`,{emissive:16756816,emissiveIntensity:.5,roughness:.8}))};e>=8&&(r.s=sm(t,e));let i=cm[e];this.skeleton(r,i,e);let a=lm[e];if(a)return a(this.kit(r,i));[this.abbey,this.sluice,this.guardGate,this.iceTemple,this.iceTemple,this.bellTower,this.mausoleum,this.castleGate][e].call(this,r,i)}kit(e,t){return{w:this.w,h:t,f:this.front,D:this.depth,m:e,lib:this.ctx.lib,rnd:this.rnd,root:this.root,add:(...e)=>this.add(...e),blk:(...e)=>this.blk(...e),timber:(...e)=>this.timber(...e),arch:(...e)=>this.arch(...e),extrude:(...e)=>this.extrude(...e),torch:(t,n,r)=>this.torch(e,t,n,r),light:(e,t,n,r,i,a)=>{let o=new ic(e,t,n);o.position.set(r,i,a),this.root.add(o)}}}get front(){return this.d/2-im}get depth(){return this.d-im}get corridor(){return Math.min(6,this.depth-1)}arch(e,t,n=0){let r=new z;return r.moveTo(-e/2,n),r.lineTo(e/2,n),r.lineTo(e/2,n+t-e/2),r.absarc(0,n+t-e/2,e/2,0,Math.PI,!1),r.closePath(),r}extrude(e,t,n,r=.05){let i=new fa(e,{depth:t,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:14}),a=i.attributes.uv;for(let e=0;e<a.count;e++)a.setXY(e,a.getX(e)/n,a.getY(e)/n);return i}skeleton(e,t,n){let{w:r}=this,i=this.front,a=this.depth,o=this.corridor,s=n===4?this.ctx.lib.cached(`gate-pylon`,()=>this.ctx.lib.mat(`#c9ae7c`,{kind:K.ashlar,roughness:.92})):e.s.stone;this.add(this.blk(r+.8,1.4,a+.8,{radius:.12,jitter:.03,tile:2}),e.s.dressed,0,-.45,i-a/2);for(let t=0;t<3;t++){let n=7.6000000000000005-t*.8;this.add(this.blk(n,.16,.8,{radius:.05,bevel:1,jitter:.01,tile:1.5}),e.s.dressed,0,.16-t*.05-.08,i+.4+t*.75,t===0)}let c=new z;if(c.moveTo(-r/2,0),c.lineTo(r/2,0),c.lineTo(r/2,t),c.lineTo(-r/2,t),c.closePath(),c.holes.push(this.arch(Fp*2,Ip)),this.add(this.extrude(c,1.0999999999999999,2.5,.05),s,0,0,i-am+.05),!um.has(n)){let t=this.arch(5.5,4.95);t.holes.push(this.arch(Fp*2,Ip)),this.add(this.extrude(t,.25,1.5,.06),e.s.dressed,0,0,i+.02),this.add(this.blk(.7,.9,.45,{radius:.06,bevel:1,tile:1}),e.s.dressed,0,4.550000000000001,i+.2)}for(let t of[-1,1])this.add(this.blk(.6,Ip,o-am+.1,{radius:.04,bevel:1,tile:2}),e.s.dark,t*2.5,Ip/2,i-am-(o-am)/2+.05,!1);this.add(this.blk(5,.4,o,{radius:.04,bevel:1,tile:2}),e.s.dark,0,4.6000000000000005,i-o/2,!1);let l=r/2-Fp-.4;for(let e of[-1,1])this.add(this.blk(l,t-.2,a-am,{radius:.15,jitter:.03,tile:2.5}),s,e*(2.6+l/2),(t-.2)/2,i-am-(a-am)/2);this.add(this.blk(5.2,t-.2,a-o,{radius:.15,jitter:.03,tile:2.5}),s,0,(t-.2)/2,i-o-(a-o)/2),this.add(this.blk(5.2,t-Ip-.6,o-am+.1,{radius:.1,jitter:.02,tile:2.5}),s,0,4.800000000000001+(t-Ip-.6)/2,i-am-(o-am)/2)}torch(e,t,n,r){this.add(new L(.06,.04,.6,6).rotateX(-.5),e.s.iron,t,n,r+.2,!1);let{lib:i}=this.ctx,a=new Er(i.cached(`gateTorchFlame`,()=>ec(i.T.sprite(`flame`),16752704)));a.center.set(.5,.06),a.scale.set(.46,.82,1),a.position.set(t,n+.24,r+.36),a.userData.glow=`flame`,this.root.add(a);let o=new ic(16752714,3.5,8);o.lamp=!0,o.position.set(t,n+.6,r+.8),this.root.add(o),this.lights.push(o)}merlons(e,t,n,r,i,a=.8){let o=Math.max(2,Math.floor(n/(a*2)));for(let s=0;s<o;s++)this.add(this.blk(a,a*1.1,a*.9,{radius:.06,bevel:1,jitter:.02,tile:1.5}),e,t-n/2+a/2+s*(n-a)/(o-1),r+a*.55,i,!1)}abbey(e,t){let{w:n}=this,r=this.front,i=this.depth,a=new z;a.moveTo(-n/2,0),a.lineTo(n/2,0),a.lineTo(1.6,4.2),a.lineTo(-1.6,4.2),a.closePath(),this.add(this.extrude(a,1.0999999999999999,2.5),e.s.stone,0,t,r-am+.05);let o=new z;o.moveTo(-1.6,0),o.lineTo(1.6,0),o.lineTo(1.6,2.6),o.lineTo(0,3.4),o.lineTo(-1.6,2.6),o.closePath(),o.holes.push(this.arch(1.4,2,.3)),this.add(this.extrude(o,.8,1.5),e.s.dressed,0,t+4.2,r-.95);let s=6.300000000000001;this.add(new U(1.1,.16,8,28),e.s.dressed,0,s,r+.1,!1),this.add(new Xr(1,24),e.s.shadow,0,s,r+.04,!1);for(let t=0;t<8;t++){let n=this.add(new I(.08,1.9,.08),e.s.dressed,0,s,r+.08,!1);n.rotation.z=t/8*Math.PI}for(let i of[-1,1])this.add(this.blk(1.3,t*.9,2.2,{radius:.1,jitter:.03,tile:2}),e.s.dressed,i*(n/2-.4),t*.9/2,r+.3),this.add(this.blk(1.1,1.2,1.4,{radius:.1,bevel:1,jitter:.03,tile:1.5}),e.s.dressed,i*(n/2-.4),t*.9+.3,r+.1,!1).rotation.x=.5;for(let a=0;a<6;a++){let o=r-am-.6-a*((i-2)/6);for(let r of[-1,1])(a+ +(r>0))%3!=2&&this.add(this.timber(.32,.32,n*.62),e.soot,r*n*.2,t+1.2+a%2*.2,o).rotation.set(0,Math.PI/2,r*(.55+this.rnd.next()*.25))}this.add(this.timber(.35,.35,5.5),e.soot,-3.4,.25,r+1.3).rotation.set(0,.4,.08),this.climbers(6,t*.55),this.torch(e,-3.2,2.6,r),this.torch(e,3.2,2.6,r)}sluice(e,t){let{w:n}=this,r=this.front,i=this.depth,a=3.4;this.add(this.blk(n+.6,.35,i+.4,{radius:.06,bevel:1,tile:2}),e.b.beam,0,t+.15,r-i/2+.2),this.add(this.blk(n,a,i-.4,{radius:.1,jitter:.02,tile:2}),e.b.white,0,t+.3+a/2,r-i/2+.1);for(let i=0;i<=6;i++)this.add(this.timber(.22,a,.22),e.b.beam,-n/2+i*n/6,t+.3+a/2,r+.15,!1);for(let i of[.25,3.1999999999999997])this.add(this.timber(n+.2,.22,.22),e.b.beam,0,t+.3+i,r+.16,!1);for(let i=0;i<6;i++){let o=this.add(this.timber(.16,a*1.05,.16),e.b.beam,-n/2+(i+.5)*n/6,t+.3+a/2,r+.17,!1);o.rotation.z=i%2?.5:-.5}let o=new j;o.position.set(0,0,r-i/2+.1),o.rotation.y=Math.PI/2,this.root.add(o),Kl(o,(e,t,n,r)=>this.blk(e,t,n,r),e.b.boards,i,n,t+.3+a,.7,.6);let s=new j;s.position.set(n/2+.9,2.2,r-i/2),s.rotation.y=Math.PI/2,this.root.add(s),this.add(new U(2.4,.16,6,28),e.b.beam,0,0,0,!0,s);for(let t=0;t<12;t++){let n=t/12*Math.PI*2,r=this.add(new I(.12,.9,1),e.b.boards,Math.cos(n)*2.4,Math.sin(n)*2.4,0,!0,s);r.rotation.z=n;let i=this.add(new I(2.4,.1,.1),e.b.beam,Math.cos(n)*1.2,Math.sin(n)*1.2,0,!1,s);i.rotation.z=n}for(let[t,a]of[[-n/2-.8,r+.6],[-n/2-.6,r-i+1],[n/2+2.6,r-1]]){this.add(new L(.2,.24,2.6,7),e.b.beam,t,.9,a);for(let n=0;n<6;n++)this.add(new R(.05,1.4+this.rnd.next(),4),e.s.reed,t+(this.rnd.next()-.5)*1.6,.6,a+(this.rnd.next()-.5)*1.6,!1)}this.add(this.blk(4.800000000000001,.9,.25,{radius:.04,bevel:1,tile:1}),e.b.planks,0,3.8000000000000003,r+.1);for(let t of[-1,1])this.add(new L(.03,.03,2.4,5),e.s.iron,t*2,5.1000000000000005,r+.15,!1);this.torch(e,3.1,2.4,r),this.climbers(5,t*.5)}climbers(e,t){let n=this.rnd,r=Math.max(.5,this.w/2-Fp-2.6);for(let i=0;i<e;i++){let e=.8+n.next()*n.next()*t,a=new A((i%2?1:-1)*(3.8000000000000003+n.next()*r),e*.75,this.front+.14);this.root.add(Vl(this.ctx.lib,n,a,new A(.8+n.next()*.8,e,.16),{clusters:6,cards:7,card:.7}))}}guardGate(e,t){let{w:n}=this,r=this.front;for(let i of[-1,1]){let a=i<0?t+2.2:t+4.6,o=i*(n/2-1.6);if(this.add(this.blk(3.4,a,3.6,{radius:.14,jitter:.035,tile:2.5}),e.s.stone,o,a/2,r-.6),i>0){this.add(this.blk(3.9,.4,4.1,{radius:.06,bevel:1,tile:1.5}),e.s.dressed,o,a+.2,r-.6);for(let t of[-1,1])this.merlons(e.s.dressed,o,3.8,a+.4,r-.6+t*1.8,.7)}else for(let t=0;t<5;t++)this.add(this.blk(.8+this.rnd.next()*.6,.5+this.rnd.next()*.8,.8,{radius:.1,bevel:1,jitter:.06,tile:1.5}),e.s.stone,o+(this.rnd.next()-.5)*2.6,a+.2,r-.6+(this.rnd.next()-.5)*2.6,!1);for(let n of[t*.45,t*.8])this.add(new I(.2,.9,.05),e.s.shadow,o,n,r+1.21,!1);Np(this.root,this.ctx.lib,o,t*.62+1.6,r+1.26,1.3,3.2,0,{cloth:`#5c6f92`,trim:`#a99a72`})}this.add(this.blk(n-6.8,.4,1.6,{radius:.06,bevel:1,tile:1.5}),e.s.dressed,0,t+.2,r-.6),this.merlons(e.s.dressed,0,n-7,t+.4,r+.05,.75);for(let t=0;t<7;t++)this.add(new R(.07,.5,4),e.s.iron,-2.2+.3+(Fp*2-.6)/6*t,3.9000000000000004,r-.5,!1).rotateX(Math.PI);this.add(new I(Fp*2-.2,.12,.1),e.s.iron,0,4.15,r-.5,!1);for(let t=0;t<6;t++)this.add(this.blk(.6+this.rnd.next()*.7,.4+this.rnd.next()*.4,.6+this.rnd.next()*.6,{radius:.12,bevel:1,jitter:.06,tile:1.5}),e.s.stone,-n/2+1+this.rnd.next()*3,.25,r+1.2+this.rnd.next()*1.6);this.torch(e,-3.1,2.5,r),this.torch(e,3.1,2.5,r)}iceTemple(e,t){let{w:n}=this,r=this.front,i=this.depth,a=t-.6;for(let t of[-n/2+1.4,-2.2-1.1,3.3000000000000003,n/2-1.4])this.add(X(El(.42,a,14),2),e.s.dressed,t,a/2+.1,r+1.2),this.add(this.blk(1.15,.3,1.15,{radius:.05,bevel:1,tile:1}),e.s.dressed,t,a+.25,r+1.2,!1);this.add(this.blk(n+.3,.7,3,{radius:.06,bevel:1,jitter:.01,tile:1.5}),e.s.dressed,0,t+.15,r-.1);let o=new z;o.moveTo(-n/2-.15,0),o.lineTo(n/2+.15,0),o.lineTo(0,n*.2),o.closePath(),this.add(this.extrude(o,i*.6,2.5),e.s.stone,0,t+.5,r+1.4-i*.6),this.add(new U(.6,.12,8,24),e.s.dressed,0,t+.5+n*.08,r+1.45,!1),this.add(this.blk(n+.5,.25,3.2,{radius:.1,jitter:.05,tile:2}),e.s.snow,0,t+.55,r-.1,!1);for(let[t,a,o]of[[-n/2-.4,r-1,1.2],[n/2+.6,r-2.4,1.5],[n/2+.3,r-i+1.6,1],[-n/2-.2,r-i+2.2,1.3],[-n/2+.6,r+2.4,.6]])for(let n=0;n<7;n++){let r=n<3,i=(r?2.4+this.rnd.next()*2.4:.6+this.rnd.next()*.9)*o,s=this.add(pd(()=>this.rnd.next(),(r?.3:.16)*o*(.8+this.rnd.next()*.4),i),e.ice,t+(this.rnd.next()-.5)*1.3,-.15,a+(this.rnd.next()-.5)*1.3),c=r?.5:1;s.rotation.set((this.rnd.next()-.5)*c,this.rnd.next()*3,(this.rnd.next()-.5)*c)}for(let i=0;i<22;i++)this.add(md(()=>this.rnd.next(),.05+this.rnd.next()*.05,.25+this.rnd.next()*.85),e.ice,-n/2+.4+this.rnd.next()*(n-.8),t-.2,r+1.4,!1);this.torch(e,-2.6,2.6,r),this.torch(e,2.6,2.6,r)}bellTower(e,t){let{w:n}=this,r=this.front,i=this.depth,a=Math.min(n,i)/2-.4,o=t+14,s=r-i/2-.4;this.add(X(new L(a*.92,a,o,28,8),2.5),e.s.stone,0,o/2,s),this.add(X(new L(a+.35,a+.35,.5,28),2),e.s.dressed,0,o,s);for(let t=0;t<14;t++){let n=t/14*Math.PI*2,r=this.add(this.blk(.9,1,.7,{radius:.06,bevel:1,tile:1.5}),e.s.dressed,Math.sin(n)*(a+.1),o+.75,s+Math.cos(n)*(a+.1),!1);r.rotation.y=n}for(let n=0;n<6;n++){let r=-Math.PI/2+n/5*Math.PI,i=this.add(new I(.22,1.1,.06),e.s.shadow,Math.sin(r)*(a*.93+.02),t+2+n%3*3.4,s+Math.cos(r)*(a*.93+.02),!1);i.rotation.y=r}let c=new j;c.position.set(0,o+1.2,s),this.root.add(c);for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])this.add(this.blk(.5,3,.5,{radius:.06,bevel:1,tile:1.5}),e.s.dressed,t*1.3,1.5,n*1.3,!0,c);this.add(this.blk(3.3,.4,3.3,{radius:.06,bevel:1,tile:1.5}),e.s.dressed,0,3.2,0,!0,c);let l=new F(X(new R(2.4,3.2,4,2),2.5),e.b.slate);l.rotation.y=Math.PI/4,l.position.set(0,5,0),l.castShadow=!0,c.add(l);let u=new B([[.03,1],[.35,.95],[.55,.5],[.68,.06],[.74,0]].map(([e,t])=>new k(e,t)),18,0,Math.PI*1.7);this.add(u,e.b.bronze,0,1.6,0,!0,c),this.add(this.blk(3,.3,3,{radius:.08,jitter:.04,tile:2}),e.s.snow,0,3.5,0,!1,c),this.add(this.blk(n+.3,.35,2.6,{radius:.05,bevel:1,tile:1.5}),e.s.dressed,0,t+.17,r-1.1),this.merlons(e.s.dressed,0,n,t+.35,r-.15,.75),this.add(this.blk(n,.22,2.4,{radius:.08,jitter:.05,tile:2}),e.s.snow,0,t+.46,r-1.3,!1),this.torch(e,-3.1,2.6,r),this.torch(e,3.1,2.6,r)}mausoleum(e,t){let{w:n}=this,r=this.front,i=this.depth;for(let n of[-1,1])this.add(X(El(.4,t-.5,14),2),e.s.dressed,n*3.4000000000000004,(t-.5)/2,r+1.3),this.add(this.blk(1.1,.3,1.1,{radius:.05,bevel:1,tile:1}),e.s.dressed,n*3.4000000000000004,t-.35,r+1.3,!1);this.add(this.blk(9,.6,2.4,{radius:.05,bevel:1,tile:1.5}),e.s.dressed,0,t+.1,r+.4);let a=new z;a.moveTo(-4.6,0),a.lineTo(4.6,0),a.lineTo(0,2.4),a.closePath(),this.add(this.extrude(a,2.3,2.5),e.s.dark,0,t+.4,r-.75);let o=new B([[.02,.9],[.3,.85],[.45,.45],[.55,.05],[.6,0]].map(([e,t])=>new k(e,t)),14,0,Math.PI);this.add(o,e.s.dressed,0,t+.65,r+1.56,!1),this.add(this.blk(n+.3,.4,i,{radius:.06,bevel:1,tile:1.5}),e.s.dressed,0,t+.2,r-i/2);let s=new F(X(new H(n*.26,20,10,0,Math.PI*2,0,Math.PI/2),2.5),e.s.dark);s.position.set(0,t+.4,r-i*.6),s.castShadow=!0,this.root.add(s);for(let t of[-1,1]){let i=t*(n/2-1.2),a=new rp({center:{x:0,y:0,z:0},size:{x:1.8,y:4.3,z:1.8},look:`statue`,variant:0},this.ctx);a.build(),a.root.position.set(i,0,r+1.2),a.root.scale.set(.72,1,.72),this.root.add(a.root);for(let n=0;n<6;n++)this.add(new L(.025,.025,1.3,5),e.s.iron,t*(4.5+n*.35),.65,r+2.3,!1);for(let n=0;n<4;n++){let n=t*(2.6+this.rnd.next()*.8),i=.2+this.rnd.next()*.3;this.add(new L(.05,.05,i,6),e.candle,n,.1+i/2,r+.6+this.rnd.next()*.9,!1)}}this.torch(e,-2.6,2.7,r),this.torch(e,2.6,2.7,r)}castleGate(e,t){let{w:n}=this,r=this.front;for(let i of[-1,1]){let a=2.4,o=t+6,s=i*(n/2-a+.4);this.add(X(new L(a*.94,a,o,22,6),2.5),e.s.stone,s,o/2,r-.4),this.add(X(new L(2.8,2.65,.9,22),2),e.s.dressed,s,o+.2,r-.4);let c=new F(X(new R(2.9,6,22,3),2.5),e.b.slate);c.position.set(s,o+3.6,r-.4),c.castShadow=!0,this.root.add(c);for(let n of[t*.5,t*.9])this.add(new I(.22,1,.05),e.s.shadow,s,n,r-.4+a*.97,!1);let l=this.add(new V(1.4,4.2,1,8),e.eco,s,o-3,r-.4+a+.05,!1),u=l.geometry.attributes.position;for(let e=0;e<u.count;e++)u.setZ(e,Math.sin(u.getY(e)*1.6+i)*.1),u.getY(e)<-1.8&&u.setX(e,u.getX(e)*(.4+e*37%10/16));l.geometry.computeVertexNormals()}this.add(this.blk(n-8,.5,2.2,{radius:.06,bevel:1,tile:1.5}),e.s.dressed,0,t-.2,r+.6);for(let i=0;i<6;i++)this.add(this.blk(.4,.8,.9,{radius:.04,bevel:1,tile:1}),e.s.dressed,-(n-9)/2+i*(n-9)/5,t-.85,r+1.1,!1);this.merlons(e.s.dressed,0,n-8.2,t+.05,r+1.4,.8);for(let n=0;n<3;n++){let i=(n-1)*4.4,a=[[2.95,-.2],[3.1,2.2],[2.7,4.4],[1.3,5.7],[-.5,6.9],[-1.1,t*.86]],o=Array.from({length:6},(e,o)=>n===1?new A(a[o][0],a[o][1],r+.3):new A(i+Math.sin(o*1.3+n)*.8,t/6*o*.85,r+.12));this.add(new ba(new ci(o),24,.16,6),e.root,0,0,0,!1);for(let t=1;t<5;t++){let n=o[t],r=t%2?1:-1,i=new ci([n.clone(),n.clone().add(new A(r*.9,.6,.02)),n.clone().add(new A(r*1.7,.7+this.rnd.next(),.04))]);this.add(new ba(i,8,.06,5),e.root,0,0,0,!1)}}this.torch(e,-3.1,2.8,r),this.torch(e,3.1,2.8,r)}update(e){for(let[t,n]of this.lights.entries())n.intensity=3.3+Math.sin(e*9+t*1.7)*.5+Math.sin(e*13+t)*.3}get footprint(){return Math.max(this.w,this.d)*.62}},fm=class extends Z{build(){let{lib:e,corruption:t,seed:n}=this.ctx,r=e.T,i=this.collider,a=t>.7,o=e.cached(a?`wallTrimEcho`:`wallTrim`,()=>e.mat(a?`#c8c0d0`:`#f2ece2`,{tex:r.get(`stoneTrim`),roughness:.88,normalScale:.8})),s=i.size.x>=i.size.z?`x`:`z`,c=s===`x`?i.size.x:i.size.z,l=i.size.y,u=new j;s===`z`&&(u.rotation.y=Math.PI/2),this.root.add(u);let d=J(Y(c,.22,.34,{radius:.05,seed:n,tile:1.5}),o,!1);d.position.y=.11,u.add(d);let f=J(Y(c+.06,.16,.36,{radius:.06,seed:n+1,tile:1.5}),o);f.position.y=l-.08,u.add(f);let p=zc(`rail-baluster`,()=>new B([[.001,0],[.09,0],[.09,.06],[.06,.12],[.1,.32],[.05,.55],[.08,.66],[.08,.7],[.001,.7]].map(([e,t])=>new k(e,t)),10)),m=Math.max(2,Math.floor(c/.45)),h=l-.38;for(let e=0;e<m;e++){let t=J(p,o,!1);t.position.set(-c/2+c/m*(e+.5),.22,0),t.scale.y=h/.7,u.add(t)}}};let pm=.36,mm=[`burnt`,`swamp`,`ruins`,`snow`,`desert`,`snow`,`crypt`,`castle`];var hm=class extends Z{build(){let{lib:e,seed:t}=this.ctx,n=this.collider,r=n.variant??2,i=r>>4,a=Cl(e,i>0?mm[(i-1)%mm.length]:this.ctx.biome),o=n.size.x>=n.size.z?`x`:`z`,s=o===`x`?n.size.x:n.size.z,c=o===`x`?n.size.z:n.size.x,l=n.size.y,u=new j;o===`z`&&(u.rotation.y=Math.PI/2),this.root.add(u);let d=this.rnd,f=Math.max(1,Math.round(s/4.2)),p=s/f,m=r&4?.45:.22,h=new z;h.moveTo(-s/2,0),h.lineTo(s/2,0);let g=[];for(let e=0;e<=f*3;e++)g.push(l*(1-m*(.2+d.next()*.8)*(e%3==0?1.4:1)));g[0]=l*(.92+d.next()*.08),g[g.length-1]=l*(.92+d.next()*.08);let _=Math.max(4,Math.round(s/.66)),v=[],y=-s/2;for(let e=0;e<_;e++){let t=(e+.5)/_*(g.length-1),n=Math.floor(t),r=g[n]+(g[Math.min(g.length-1,n+1)]-g[n])*(t-n)+(d.next()-.5)*.5,i=e===_-1?s/2:-s/2+(e+1)/_*s+(d.next()-.5)*.24;v.push({a:y,b:i,h:Math.max(.72,Math.round(r/pm)*pm)}),y=i}for(let e=_-1;e>=0;e--)h.lineTo(v[e].b,v[e].h),h.lineTo(v[e].a,v[e].h);if(h.closePath(),!(r&1))for(let e=0;e<f;e++){let t=-s/2+p*(e+.5),n=Math.min(1.6,p*.42),r=1.6,i=Math.min(l*.62,4.2),a=i+n*.9;if(a>Math.min(g[e*3],g[e*3+1],g[e*3+2],g[e*3+3])-.6)continue;let o=new Oi;o.moveTo(t-n/2,r),o.lineTo(t+n/2,r),o.lineTo(t+n/2,i),o.quadraticCurveTo(t+n/2,i+(a-i)*.7,t,a),o.quadraticCurveTo(t-n/2,i+(a-i)*.7,t-n/2,i),o.closePath(),h.holes.push(o)}let b=new fa(h,{depth:c,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:10});b.translate(0,0,-c/2),Qc(b,2.5,[d.next(),d.next()]),u.add(J(b,a.stone)),v.forEach((e,n)=>{if(d.next()>.3||e.b-e.a<.4)return;let r=J(Y((e.b-e.a)*.92,pm*.86,c*(.55+d.next()*.4),{radius:.05,bevel:1,jitter:.03,seed:t+90+n,step:.5,tile:1.5}),a.stone,!1);r.position.set((e.a+e.b)/2+(d.next()-.5)*.12,e.h+pm*.42+.05,(d.next()-.5)*c*.25),r.rotation.set(0,(d.next()-.5)*.5,(d.next()-.5)*.08),u.add(r)});let x=J(Y(s+.3,.7,c+.3,{radius:.1,jitter:.02,seed:t,tile:1.5}),a.dressed,!1);if(x.position.y=.35,u.add(x),r&2)for(let e=0;e<=f;e++){let n=l*(.55+d.next()*.25),r=J(Y(.8,n,.9,{radius:.1,bevel:1,jitter:.02,seed:t+e,step:.6,tile:2.5}),a.stone);r.position.set(-s/2+p*e,n/2,-(c/2+.42)),r.rotation.x=.06,u.add(r)}let S=Math.round(f*(r&4?2.5:1.2));for(let e=0;e<S;e++){let n=.35+d.next()*.5,r=J(Y(n*1.4,n,n,{radius:.08,bevel:1,jitter:.06,seed:t+40+e,step:.5,tile:1.5}),a.stone,!1);r.position.set(-s/2+d.next()*s,n/2-.05,(d.next()<.5?-1:1)*(c/2+.4+d.next()*1.2)),r.rotation.set(d.next()*.5,d.next()*Math.PI,d.next()*.4),u.add(r)}if(this.ctx.corruption<.5)for(let e=0;e<Math.max(1,Math.round(s/5));e++){let e=.7+d.next()*1.4,t=new A((d.next()-.5)*(s-1),e*.7,(d.next()<.5?-1:1)*(c/2+.14));u.add(Vl(this.ctx.lib,d,t,new A(.7+d.next()*.8,e,.15),{clusters:5}))}}},gm=class extends Q{build(){let e=Cl(this.ctx.lib,`castle`),{w:t,d:n}=this,r=this.h,i=this.ctx.corruption>.6;this.add(this.blk(t,r,n,{radius:.12,jitter:.03,tile:2.5}),e.stone,0,r/2,0);let a=this.blk(t+.1,1.8,1.1,{radius:.1,jitter:.02,tile:2}),o=this.add(a,e.dressed,0,.9,n/2+.35,!1);o.rotation.x=-.18;for(let i of[-1,1])this.add(this.blk(t+.05,.28,.35,{radius:.06,bevel:1,tile:1.5}),e.dressed,0,r-1.4,i*(n/2+.1),!1);this.add(this.blk(t,.18,n-.2,{radius:.04,bevel:1,step:1.2,tile:1.5}),e.dressed,0,r+.06,0,!1),this.add(this.blk(t,1.25,.62,{radius:.08,jitter:.02,tile:2}),e.stone,0,r+.62,n/2-.31);let s=Math.max(1,Math.floor(t/1.9)),c=t/s;for(let i=0;i<s;i++){let a=this.add(this.blk(c*.52,.85,.66,{radius:.07,bevel:1,jitter:.015,step:.6,tile:1.5}),e.stone,-t/2+c*(i+.5),r+1.67,n/2-.31);a.rotation.z=(this.rnd.next()-.5)*.03}this.add(this.blk(t,.75,.45,{radius:.07,jitter:.02,tile:2}),e.stone,0,r+.42,-n/2+.22);let l=n/2;this.add(this.blk(t+.05,.36,.7,{radius:.06,bevel:1,tile:1.5}),e.dressed,0,r-.2,l+.2,!1);let u=Math.max(2,Math.floor(t/1.25));for(let n=0;n<u;n++){let i=-t/2+t/u*(n+.5),a=this.add(new I(.34,.62,.5),e.dressed,i,r-.68,l+.18,!1);a.rotation.x=.32}if(t>=12){let n=Math.max(1,Math.round(t/9)-1);for(let i=0;i<n;i++){let a=-t/2+t/(n+1)*(i+1),o=r-2.2;this.add(this.blk(1.5,o,.8,{radius:.1,jitter:.02,tile:2}),e.dressed,a,o/2,l+.3);let s=this.add(this.blk(1.5,1.3,.8,{radius:.1,tile:2}),e.dressed,a,o+.3,l+.12,!1);s.rotation.x=-.5;let c=a+t/(n+1)/2;c<t/2-1&&(this.add(new I(.2,1.7,.12),e.shadow,c,r*.45,l+.02,!1),this.add(new I(.8,.2,.12),e.shadow,c,r*.45+.2,l+.02,!1),this.add(new L(.2,.2,.12,8).rotateX(Math.PI/2),e.shadow,c,r*.45-.85,l+.02,!1))}}if(t>=15&&r>=10){let e=Math.min(3.4,r*.2),n=Math.min(r*.5,9),i=t>=44?[-t*.27,t*.27]:[0],a=t/(Math.max(1,Math.round(t/9)-1)+1);for(let t of i)Np(this.root,this.ctx.lib,(Math.floor(t/a)+.5)*a,r-1.9,l+.5,e,n)}let d=Math.max(1,Math.floor(t/6));for(let i=0;i<d;i++){let a=-t/2+t/d*(i+.5);this.add(new I(.22,1.5,.12),e.shadow,a,r-3.4,n/2+.02,!1),this.add(new I(.7,.18,.12),e.shadow,a,r-3.4,n/2+.02,!1)}if(i){let e=this.ctx.lib.cached(`castle-eco-root`,()=>this.ctx.lib.mat(`#2a1830`,{tex:this.ctx.lib.T.get(`bark`),emissive:6959014,emissiveIntensity:.25,roughness:.9}));for(let i=0;i<Math.max(1,Math.floor(t/9));i++){let i=-t/2+this.rnd.next()*t,a=new L(.07,.18,r*(.5+this.rnd.next()*.4),5),o=this.add(a,e,i,r*.3,n/2+.12,!1);o.rotation.z=(this.rnd.next()-.5)*.5}}}},_m=class extends Z{banner=null;build(){let e=this.ctx.lib,t=Cl(e,`castle`),n=Gl(e),r=this.collider,i=r.radius??Math.min(r.size.x,r.size.z)/2,a=r.size.y,o=r.variant??0,s=(e,t,n,r,i,a=!0)=>{let o=J(e,t,a);return o.position.set(n,r,i),this.root.add(o),o};s(X(new B([[i*1.16,0],[i*1.07,1.6],[i,3],[i,a-1.2],[i*.2,a-1.2]].map(([e,t])=>new k(e,t)),30),2.5),t.stone,0,0,0);let c=Math.max(3,Math.floor(a/7));for(let e=0;e<c;e++)for(let n=0;n<4;n++){let r=n/4*Math.PI*2+e*.6+.4,o=s(new I(.24,1.4,.3),t.shadow,Math.cos(r)*(i-.08),3.5+e*(a-6)/(c-.8),Math.sin(r)*(i-.08),!1);o.rotation.y=-r+Math.PI/2}for(let e=0;e<16;e++){let n=e/16*Math.PI*2,r=s(Y(.34,.6,.5,{radius:.05,bevel:1,seed:this.ctx.seed+e,tile:1.5}),t.dressed,Math.cos(n)*(i+.15),a-1,Math.sin(n)*(i+.15),!1);r.rotation.y=-n}if(s(X(new L(i+.45,i+.3,.4,30),1.5),t.dressed,0,a-.5,0),o&32){this.roofed(i,a,s,t,n);return}s(X(new L(i+.4,i+.4,.3,30),1.5),t.dressed,0,a-.15,0,!1);let l=e=>{let t=Math.cos(e),n=Math.sin(e);return Math.abs(n)>=Math.abs(t)?n>0?1:4:t>0?2:8};for(let e=0;e<18;e++){let n=(e+.5)/18*Math.PI*2,r=l(n),c=Math.abs(n-(r===1?Math.PI/2:r===4?-Math.PI/2:r===2?0:Math.PI));if(c>Math.PI&&(c=Math.PI*2-c),o&r&&c<.42)continue;let u=s(Y(i*.36,1.25,.55,{radius:.06,bevel:1,seed:this.ctx.seed+50+e,tile:1.5}),t.stone,Math.cos(n)*(i+.15),a+.62,Math.sin(n)*(i+.15));if(u.rotation.y=-n+Math.PI/2,e%2==0){let r=s(Y(i*.3,.8,.6,{radius:.06,bevel:1,seed:this.ctx.seed+90+e,tile:1.5}),t.stone,Math.cos(n)*(i+.15),a+1.65,Math.sin(n)*(i+.15));r.rotation.y=-n+Math.PI/2}}if(o&16){let r=i*.42,o=-i*.38,c=-i*.38;s(X(new L(r,r*1.05,5,18),2.5),t.stone,o,a+2.5,c),s(X(new L(r+.2,r+.2,.3,18),1.5),t.dressed,o,a+5.1,c,!1);let l=s(X(new R(r+.35,r*3.2,18,3),2.5),n.slate,o,a+5.25+r*1.6,c);l.castShadow=!0;let u=s(new L(.04,.04,2.2,6),t.iron,o,a+5.2+r*3.2+1.1,c,!1);u.castShadow=!1;let d=e.cached(`castle-banner`,()=>e.mat(`#4a2a6a`,{tex:e.T.get(`clothLight`),emissive:2756416,emissiveIntensity:.3,roughness:.9,side:2})),f=new F(new V(1.6,.9,6,1),d);f.position.set(o+.82,a+5.2+r*3.2+1.8,c),f.userData.dynamic=!0,this.root.add(f),this.banner=f}}roofed(e,t,n,r,i){let a=2.6;n(X(new L(e+.4,e+.4,a,30),2.5),r.stone,0,t+a/2-.3,0);let o=Math.max(6,Math.round(e*1.1));for(let i=0;i<o;i++){let s=(i+.5)/o*Math.PI*2,c=n(new I(.5,.9,.2),r.shadow,Math.cos(s)*(e+.42),t+a/2-.2,Math.sin(s)*(e+.42),!1);c.rotation.y=-s+Math.PI/2}let s=e*2.4+2,c=n(X(new R(e+1,s,30,4),2.5),i.slate,0,t+a-.3+s/2,0);c.castShadow=!0,n(X(new L(e+1.05,e+.5,.35,30),1.5),i.slate,0,t+a-.4,0,!1);let l=t+a-.3+s;n(new H(.28,10,8),i.bronze,0,l+.1,0,!1),n(new L(.05,.05,2.6,6),r.iron,0,l+1.3,0,!1);let u=this.ctx.lib.cached(`castle-banner`,()=>this.ctx.lib.mat(`#4a2a6a`,{tex:this.ctx.lib.T.get(`clothLight`),emissive:2756416,emissiveIntensity:.3,roughness:.9,side:2})),d=new F(new V(1.8,1,6,1),u);d.position.set(.92,l+2.1,0),d.userData.dynamic=!0,this.root.add(d),this.banner=d}update(e){if(!this.banner)return;let t=this.banner.geometry.attributes.position;for(let n=0;n<t.count;n++){let r=t.getX(n)+.8;t.setZ(n,Math.sin(e*3+r*2.4)*.12*r)}t.needsUpdate=!0}},vm=class extends Q{banner=null;build(){let e=this.ctx.lib,t=Cl(e,`castle`),n=Gl(e),{w:r,d:i}=this,a=this.h,o=e.cached(`castle-eco-glow`,()=>e.mat(`#3a1a4a`,{emissive:8010422,emissiveIntensity:1.1,roughness:.6})),s=e.cached(`castle-glass`,()=>e.mat(`#2a2238`,{emissive:4864634,emissiveIntensity:.5,roughness:.3,metalness:.2}));this.add(this.blk(r,a,i,{radius:.18,jitter:.03,tile:3}),t.stone,0,a/2,0),this.add(this.blk(r+1.6,3,i+1.6,{radius:.2,jitter:.02,tile:2.5}),t.dressed,0,1.5,0,!1);let c=Math.max(3,Math.floor(a/7));for(let e=1;e<=c;e++){let n=a/(c+1)*e;for(let[a,l,u,d]of[[0,i/2,r,0],[0,-i/2,r,Math.PI],[r/2,0,i,Math.PI/2],[-r/2,0,i,-Math.PI/2]]){let r=this.add(this.blk(u+.3,.3,.4,{radius:.06,bevel:1,tile:1.5}),t.dressed,a,n-1.4,l,!1);r.rotation.y=d;let i=Math.max(1,Math.floor(u/7));for(let r=0;r<i;r++){let f=-u/2+u/i*(r+.5),p=1+e*.25,m=1.1+e*.22,h=p*1.9,g=e>=c-1?o:e>=2?s:t.shadow,_=new j,v=d===0||d===Math.PI;_.position.set(v?f:a+Math.sign(a)*.03,n-.5,v?l+Math.sign(l)*.03:f),_.rotation.y=d,this.root.add(_);let y=(e,t)=>{let n=new z;return n.moveTo(-e/2,0),n.lineTo(e/2,0),n.lineTo(e/2,t-e*.7),n.quadraticCurveTo(e/2,t-e*.15,0,t),n.quadraticCurveTo(-e/2,t-e*.15,-e/2,t-e*.7),n.closePath(),n},b=y(m+.5,h+.3);b.holes.push(y(m,h));let x=new F(new fa(b,{depth:.3,bevelEnabled:!1,curveSegments:6}),t.dressed);x.position.z=-.05,x.castShadow=!0,_.add(x);let S=new F(new va(y(m,h),6),g);S.position.z=.03,_.add(S);let C=new F(new I(.12,h*.86,.16),t.dressed);C.position.set(0,h*.43,.1),_.add(C);let w=new F(new I(m+.8,.22,.5),t.dressed);w.position.set(0,-.1,.16),_.add(w)}}}for(let[e,n,o,s]of[[0,i/2,r,0],[0,-i/2,r,Math.PI],[r/2,0,i,Math.PI/2],[-r/2,0,i,-Math.PI/2]]){let r=new j;r.position.set(e,0,n),r.rotation.y=s,this.root.add(r);for(let e of[-.5,-.17,.17,.5]){let n=e*(o-2.2),i=a-3.5;this.add(this.blk(2,i,1.3,{radius:.12,jitter:.02,tile:2.5}),t.dressed,n,i/2,.5,!0,r);let s=this.add(this.blk(2,2.2,1.3,{radius:.12,tile:2}),t.dressed,n,i+.6,.2,!1,r);s.rotation.x=-.5}}let l=i/2;for(let t of[-1,1])Np(this.root,e,t*r*.335,a*.58,l+.75,3.6,a*.36);Pp(this.root,e,0,a*.4,l+.3,3.4);let u=a*.52;for(let e=0;e<5;e++){let n=this.add(new I(.5,1.2,1.4),t.dressed,-4+e*2,u-.7,l+.6,!1);n.rotation.x=.5}this.add(this.blk(10,.35,2.4,{radius:.08,tile:1.5}),t.dressed,0,u,l+1.1);for(let e=0;e<=12;e++)this.add(new L(.09,.13,.95,6),t.dressed,-4.8+e*.8,u+.65,l+2.15,!1);this.add(this.blk(10,.2,.36,{radius:.05,tile:1.5}),t.dressed,0,u+1.2,l+2.15,!1);for(let e of[-1,1])this.add(this.blk(.3,1.2,2.2,{radius:.05,tile:1.5}),t.dressed,e*4.85,u+.7,l+1.1,!1);let d=a*.8,f=Math.min(3.4,r*.085);this.add(new U(f,.32,8,32),t.dressed,0,d,l+.12);let p=new F(new Xr(f,32),o);p.position.set(0,d,l+.06),this.root.add(p);for(let e=0;e<8;e++){let n=this.add(new I(.14,f*2,.16),t.dressed,0,d,l+.14,!1);n.rotation.z=e/8*Math.PI}this.add(new U(f*.45,.12,6,24),t.dressed,0,d,l+.16,!1);for(let[e,n,o,s]of[[0,i/2,r,0],[0,-i/2,r,Math.PI],[r/2,0,i,Math.PI/2],[-r/2,0,i,-Math.PI/2]]){let r=new j;r.position.set(e,0,n),r.rotation.y=s,this.root.add(r);let i=Math.floor(o/1.4);for(let e=0;e<i;e++)this.add(this.blk(.35,.6,.6,{radius:.05,bevel:1,tile:1.2}),t.dressed,-o/2+o/i*(e+.5),a-.6,.3,!1,r);this.add(this.blk(o+1.2,1.4,.6,{radius:.08,tile:2}),t.stone,0,a+.45,.45,!0,r);let c=Math.floor(o/2);for(let e=0;e<c;e++)this.add(this.blk(1.05,1,.64,{radius:.07,bevel:1,tile:1.5}),t.stone,-o/2+o/c*(e+.5),a+1.65,.45,!0,r)}for(let e of[-1,1])for(let o of[-1,1]){let s=1.6,c=e*(r/2+.2),l=o*(i/2+.2);this.add(X(new L(s,s*.55,2.4,16),2),t.stone,c,a-2.2,l),this.add(X(new L(s,s,4.2,16),2.5),t.stone,c,a+1.1,l),this.add(X(new R(1.9500000000000002,5,16,3),2.5),n.slate,c,a+5.7,l)}let m=r*.5,h=i*.5;this.add(this.blk(m,4,h,{radius:.12,jitter:.02,tile:2.5}),t.stone,0,a+2,0);let g=new F(X(new R(Math.hypot(m,h)/2+.6,6,4,2).rotateY(Math.PI/4),2.5),n.slate);g.scale.set(m/Math.hypot(m,h)*1.42,1,h/Math.hypot(m,h)*1.42),g.position.set(0,a+7,0),g.castShadow=!0,this.root.add(g),this.add(new L(.07,.07,4,6),t.iron,0,a+12,0,!1);let _=e.cached(`castle-banner`,()=>e.mat(`#4a2a6a`,{tex:e.T.get(`clothLight`),emissive:2756416,emissiveIntensity:.3,roughness:.9,side:2})),v=new F(new V(3,1.7,8,1),_);v.position.set(1.55,a+13,0),v.userData.dynamic=!0,this.root.add(v),this.banner=v}update(e){if(!this.banner)return;let t=this.banner.geometry.attributes.position;for(let n=0;n<t.count;n++){let r=t.getX(n)+1.5;t.setZ(n,Math.sin(e*2.6+r*1.8)*.14*r)}t.needsUpdate=!0}},ym=class extends Q{flames=[];update(e){this.flames.forEach((t,n)=>t.scale.set(.9*(1+Math.sin(e*17+n*2)*.1),1.4*(1+Math.sin(e*13+n)*.16),1))}build(){let e=this.ctx.lib,t=Cl(e,`castle`),{w:n,d:r}=this,i=this.h,a=Math.min(i-2.4,6.2),o=n,s=new z;s.moveTo(-o/2,0),s.lineTo(o/2,0),s.lineTo(o/2,i),s.lineTo(-o/2,i),s.closePath();let c=new Oi,l=Math.min(o/2-.4,2.8);c.moveTo(-l,0),c.lineTo(l,0),c.lineTo(l,a-l),c.absarc(0,a-l,l,0,Math.PI,!1),c.closePath(),s.holes.push(c);let u=new fa(s,{depth:r,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:16});u.translate(0,0,-r/2);let d=u.attributes.uv;for(let e=0;e<d.count;e++)d.setXY(e,d.getX(e)/2.5,d.getY(e)/2.5);this.add(u,t.stone,0,0,0);let f=new z;f.moveTo(-(l+.7),0),f.lineTo(l+.7,0),f.lineTo(l+.7,a-l),f.absarc(0,a-l,l+.7,0,Math.PI,!1),f.closePath();let p=new Oi;p.moveTo(-l,0),p.lineTo(l,0),p.lineTo(l,a-l),p.absarc(0,a-l,l,0,Math.PI,!1),p.closePath(),f.holes.push(p);let m=new fa(f,{depth:.3,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:16}),h=m.attributes.uv;for(let e=0;e<h.count;e++)h.setXY(e,h.getX(e)/1.5,h.getY(e)/1.5);this.add(m,t.dressed,0,0,r/2+.02),this.add(this.blk(1,1.1,.5,{radius:.06,bevel:1,tile:1}),t.dressed,0,a+.25,r/2+.25);let g=(this.collider.variant??0)&1?0:7,_=e.cached(`castle-seal`,()=>e.mat(`#9a7540`,{kind:K.metal,gloss:.55})),v=e.cached(`castle-seal-field`,()=>e.mat(`#4a4238`,{kind:K.metal,gloss:.25})),y=Tu([[.24,0],[.27,.01],[.25,.05],[.18,.12],[.145,.24],[.13,.34],[.08,.4],[.03,.42],[.03,.47],[0,.47]],14).scale(1,1,.42);for(let e=0;e<g;e++){let t=(e-3)*Math.min(1.25,(o-1)/7);this.add(new L(.4,.42,.1,22).rotateX(Math.PI/2),v,t,a+1.6,r/2+.06,!1),this.add(new U(.42,.055,7,24),_,t,a+1.6,r/2+.11,!1),this.add(y.clone(),_,t,a+1.37,r/2+.11,!1)}let b=e.cached(`iron`,()=>e.mat(`#b8b8c0`,{tex:e.T.get(`metalDark`),roughness:.5,metalness:.7})),x=Math.max(5,Math.round(l*2/.55));for(let e=0;e<=x;e++){let t=-l+l*2/x*e,n=a-l+Math.sqrt(Math.max(0,l*l-t*t)),i=Math.min(1.5,n-(a-1.5));if(i<.2)continue;this.add(new I(.1,i+.3,.1),b,t,n-i/2,r/2-.5,!1);let o=this.add(new R(.09,.3,4),b,t,n-i-.27,r/2-.5,!1);o.rotation.x=Math.PI}this.add(new I(l*2,.12,.1),b,0,a-.75,r/2-.5,!1),g?Pp(this.root,e,0,a+3.86,r/2+.1,2.3):Pp(this.root,e,0,a+2.4,r/2+.1,2);let S=Math.min(o-.6,7.5),C=i-1.9,w=S/2-.4;for(let e of[-w,-(w+1.3)/2,-1.3,1.3,(w+1.3)/2,w]){let n=this.add(new I(.42,1,1),t.dressed,e,C-.35,r/2+.45,!1);n.rotation.x=.5}this.add(this.blk(S,.3,1.5,{radius:.06,tile:1.5}),t.dressed,0,C+.2,r/2+.72),this.add(this.blk(S,2,.5,{radius:.08,jitter:.02,tile:2}),t.stone,0,C+1.35,r/2+1.2);for(let e of[-1,1])this.add(this.blk(.5,2,1.2,{radius:.08,tile:2}),t.stone,e*(S/2-.25),C+1.35,r/2+.85);for(let e of[-.3,0,.3])this.add(new I(.2,1,.12),t.shadow,e*S,C+1.3,r/2+1.46,!1);let T=o/2-l-.7;if(T>1.5)for(let t of[-1,1])Np(this.root,e,t*(l+.7+T/2),a+.4,r/2+.36,Math.min(2.2,T-.3),a-1.2);for(let t of[-1,1]){let n=t*(l+1),i=r/2+1.5;this.add(new L(.1,.16,1.5,6),b,n,.75,i),this.add(new L(.42,.2,.4,8),b,n,1.7,i);let a=this.add(new H(.3,8,6),e.cached(`furn-ember`,()=>e.mat(3807754,{emissive:16738842,emissiveIntensity:2.2,roughness:.9})),n,1.86,i,!1);a.scale.y=.5;let o=new Er(e.cached(`gateFlame`,()=>ec(e.T.sprite(`flame`),16752704)));o.center.set(.5,.1),o.scale.set(.9,1.4,1),o.position.set(n,1.9,i),this.root.add(o),this.flames.push(o);let s=new ic(16751168,9,14);s.lamp=!0,s.position.set(n,2.6,i),this.root.add(s)}this.add(this.blk(o,.18,r-.2,{radius:.04,bevel:1,tile:1.5}),t.dressed,0,i+.06,0,!1),this.add(this.blk(o,1.25,.62,{radius:.08,jitter:.02,tile:2}),t.stone,0,i+.62,r/2-.31);let E=Math.max(1,Math.floor(o/1.9));for(let e=0;e<E;e++)this.add(this.blk(o/E*.52,.85,.66,{radius:.07,bevel:1,tile:1.5}),t.stone,-o/2+o/E*(e+.5),i+1.67,r/2-.31);this.add(this.blk(o,.75,.45,{radius:.07,tile:2}),t.stone,0,i+.42,-r/2+.22)}};function bm(e,t){let n=new z,r=e*.9,i=t-Math.sqrt(r*r-(r-e/2)**2);return n.moveTo(-e/2,0),n.lineTo(e/2,0),n.lineTo(e/2,i),n.absarc(e/2-r,i,r,0,Math.acos((r-e/2)/r),!1),n.absarc(-e/2+r,i,r,Math.PI-Math.acos((r-e/2)/r),Math.PI,!1),n.closePath(),n}var xm=class extends Q{lamps=[];build(){let e=this.ctx.lib,t=Cl(e,`castle`),n=Gl(e),{w:r,d:i,h:a}=this,o=a*.6,s=e.cached(`castle-hall-glass`,()=>e.mat(`#20142e`,{emissive:6961830,emissiveIntensity:.45,roughness:.25,metalness:.1}));this.add(this.blk(r+.9,1.2,i+.9,{radius:.14,jitter:.02,tile:2}),t.dressed,0,.6,0,!1),this.add(this.blk(r,o,i,{radius:.16,jitter:.025,tile:2.5}),t.stone,0,1.2+o/2,0),this.add(this.blk(r+.5,.45,i+.5,{radius:.08,bevel:1,tile:1.5}),t.dressed,0,1.2+o,0,!1);let c=new j;c.rotation.y=Math.PI/2,this.root.add(c),Kl(c,(e,t,n,r)=>this.blk(e,t,n,r),n.slate,i,r,1.2+o+.2,1.35,.6);let l=1.2+o+.2+i/2*1.35;for(let e of[-1,1]){let a=new z;a.moveTo(-i/2,0),a.lineTo(i/2,0),a.lineTo(0,i/2*1.35),a.closePath();let c=new fa(a,{depth:.8,bevelEnabled:!1}),l=c.attributes.uv;for(let e=0;e<l.count;e++)l.setXY(e,l.getX(e)/2.5,l.getY(e)/2.5);c.rotateY(Math.PI/2);let u=this.add(c,t.stone,r/2*e-(e>0?.8:0),1.2+o+.2,0);u.castShadow=!0;let d=new va(bm(Math.min(3.2,i*.22),o*.75+i*.25)),f=this.add(d,s,e*(r/2+.03),3.2,0,!1);f.rotation.y=Math.PI/2*e;for(let a of[-1,1])this.add(this.blk(1.3,o+2.6,1.3,{radius:.1,bevel:1,jitter:.02,tile:1.5}),t.dressed,e*(r/2+.2),(o+2.6)/2+.6,a*(i/2+.2)),this.add(X(new R(.9,3.2,8,2),1.5),n.slate,e*(r/2+.2),o+3.2+1.6+.6,a*(i/2+.2))}let u=Math.max(3,Math.round(r/6.5)),d=r/u;for(let e of[-1,1])for(let n=0;n<=u;n++){let a=-r/2+d*n;if(n>0&&n<u&&this.add(this.blk(1.1,o*.92,1.6,{radius:.1,bevel:1,jitter:.02,tile:1.5}),t.dressed,a,1.2+o*.92/2,e*(i/2+.7)),n===u)continue;let c=a+d/2;if(e>0&&Math.abs(c)<d*.6)continue;let l=Math.min(1.9,d*.34),f=o*.62,p=this.add(new va(bm(l,f)),s,c,1.2+o*.24,e*(i/2+.03),!1);p.rotation.y=e>0?0:Math.PI;let m=new z,h=bm(l+.5,f+.35);m.setFromPoints(h.getPoints(12)),m.holes.push(new Oi(bm(l,f).getPoints(12)));let g=new fa(m,{depth:.18,bevelEnabled:!1}),_=g.attributes.uv;for(let e=0;e<_.count;e++)_.setXY(e,_.getX(e)/1.5,_.getY(e)/1.5);let v=this.add(g,t.dressed,c,1.2+o*.24-.17,e*(i/2+.02),!1);v.rotation.y=e>0?0:Math.PI}let f=i/2;this.add(this.blk(7,8.2,1.4,{radius:.12,jitter:.02,tile:2}),t.dressed,0,.6+8.2/2,f+.5);for(let e=0;e<3;e++){let n=new z;n.setFromPoints(bm(4.8-e*.45,6.3-e*.22).getPoints(14)),n.holes.push(new Oi(bm(4.35-e*.45,6.08-e*.22).getPoints(14)));let r=new fa(n,{depth:.2,bevelEnabled:!1}),i=r.attributes.uv;for(let e=0;e<i.count;e++)i.setXY(e,i.getX(e)/1.5,i.getY(e)/1.5);this.add(r,t.stone,0,1.2,f+1.2-e*.22,!1)}this.add(new va(bm(3.4,5.6)),n.planks,0,1.2,f+.62,!1);for(let e=0;e<3;e++)this.add(this.blk(6-e*.5,.4,1.2-e*.3,{radius:.06,bevel:1,tile:1.5}),t.dressed,0,.2+e*.4,f+1.6-e*.35,!1);for(let e of[-1,1]){let n=new ic(16756832,4,9);n.lamp=!0,n.position.set(e*3.0999999999999996,4.2,f+1.6),this.root.add(n),this.lamps.push(n),this.add(this.blk(.35,.6,.35,{radius:.05,bevel:1,tile:1}),t.iron,e*3.0999999999999996,4.2,f+1.4,!1)}let p=l-.4;this.add(X(new L(1,1.1,3.2,8),2),t.dressed,0,p+1.6,0),this.add(X(new R(1.25,6.5,8,3),2),n.slate,0,p+3.2+3.25,0),this.add(new H(.22,10,8),n.bronze,0,p+3.2+6.6,0,!1)}};let Sm=.62;var Cm=class extends Q{build(){let e=this.ctx.lib,t=wu(e),{w:n,d:r}=this,i=this.rnd,a=n-.62,o=r*.58,s=-r/2+o/2+.05,c=r-o-.05,l=new j;l.position.set(0,.7,s),l.rotation.x=Math.asin(Math.min(.5,.64/(o/2+c))),this.root.add(l);for(let e=0;e<5;e++)this.add(this.timber(a/5-.012,.045,o),t.wood,-a/2+a/5*(e+.5),.12,0,!0,l);for(let e of[-1,1])this.add(this.timber(.08,.09,o+c),t.dark,e*(a/2-.05),.05,c/2,!0,l);for(let e of[-o*.38,0,o*.38])this.add(this.timber(a,.06,.09),t.dark,0,.06,e,!1,l);for(let e of[-1,1]){let n=new j;n.position.set(e*(a/2-.01),.14,0),n.rotation.z=-e*.2,l.add(n);for(let e=0;e<4;e++)this.add(this.timber(.045,.52,.05),t.dark,0,.26,-o/2+.12+e*(o-.24)/3,!0,n);for(let[r,i]of[[.09,.15],[.27,.13],[.45,.1]])this.add(this.timber(.026,i,o),t.wood,e*-.025,r,0,!0,n)}this.add(this.timber(a+.02,.34,.035),t.wood,0,.31,o/2,!0,l),this.collider.variant!==3&&this.add(this.timber(a+.02,.26,.035),t.wood,0,.27,-o/2,!0,l);let u=(e,t,n)=>new B([[e,-n],[t,-n],[t,n],[e,n],[e,-n]].map(([e,t])=>new k(e,t)),30).rotateZ(Math.PI/2),d=u(.52,.604,.04),f=u(.602,Sm,.045),p=new B([[0,-.17],[.07,-.17],[.1,-.09],[.11,0],[.1,.09],[.07,.17],[0,.17]].map(([e,t])=>new k(e,t)),14).rotateZ(Math.PI/2);for(let e of[-1,1]){let n=new j;n.position.set(e*(a/2+.17),Sm,s),n.rotation.x=i.next()*6.28,this.root.add(n),this.add(d,t.dark,0,0,0,!0,n),this.add(f,t.iron,0,0,0,!1,n),this.add(p,t.dark,0,0,0,!0,n);for(let e=0;e<10;e++){let r=e/10*Math.PI*2,i=this.add(this.timber(.036,.44999999999999996,.045),t.wood,0,Sm*.5*Math.cos(r),Sm*.5*Math.sin(r),!0,n);i.rotation.x=r}}let m=this.add(new L(.035,.035,a+.5,8),t.iron,0,Sm,s,!1);m.rotation.z=Math.PI/2,this.load(l,a,o)}load(e,t,n){let r=this.ctx.lib,i=this.rnd,a=this.collider.variant??0,o=new bf(i);if(a===1){let a=r.cached(`saco`,()=>r.mat(`#a8926a`,{tex:r.T.get(`clothLight`),roughness:.95}));for(let r=0;r<7;r++){let o=r>4;this.add(Sf(i),a,(r%2?1:-1)*t*.23+i.range(-.04,.04),o?.5:.14,o?(r-5.5)*.7:-n*.34+Math.floor(r/2)*n*.33,!0,e).rotation.set(o?1.45:i.range(-.12,.12),i.next()*6.28,i.range(-.12,.12))}}else if(a===2){let a=r.cached(`calabaza`,()=>r.mat(`#a8602a`,{roughness:.6}));for(let r=0;r<6;r++)this.add(xf(i.range(.15,.22)),a,i.range(-.3,.3)*t,.14,-n*.05+r/5*n*.42,!0,e).rotation.y=i.next()*6;for(let e=0;e<16;e++)o.plant(`col`,(e%4-1.5)/4*t*.95,.17+(e>11?.18:0),-n*.42+Math.floor(e%12/4)*.27+(e>11?.13:0),.62)}else if(a===3){let a=r.cached(`lena-corteza`,()=>r.mat(`#ffffff`,{tex:r.T.get(`bark`)})),o=r.cached(`lena-corte`,()=>r.mat(`#b48c5e`,{roughness:.9}));for(let r=0;r<17;r++){let s=r<7?0:r<13?1:2,c=[7,6,4][s],l=r-[0,7,13][s],u=i.range(.062,.085),d=n*i.range(.92,1.12),f=((l+.5)/c-.5)*t*(.98-s*.12),p=.22+s*.145;this.add(new L(u,u*.94,d,8,1,!0).rotateX(Math.PI/2),a,f,p,0,!0,e);for(let t of[-1,1])this.add(new Xr(u*.97,8).rotateY(t>0?0:Math.PI),o,f,p,t*d/2,!1,e)}}else{let a=new H(1,18,8,0,Math.PI*2,0,Math.PI/2),s=r.cached(`paja`,()=>r.mat(`#b1945a`,{kind:K.thatch,roughness:.95}));this.add(a,s,0,.13,-.05,!0,e).scale.set(t*.48,.42,n*.46);for(let e=0;e<90;e++){let e=i.next()*6.28,r=Math.sqrt(i.next());o.straw(Math.cos(e)*t*.47*r,.12+.42*Math.sqrt(1-r*r),-.05+Math.sin(e)*n*.45*r,i.range(.12,.3),i.range(.1,1.2),i.range(.8,1.15))}}o.empty||this.add(o.build(),bf.material(r),0,0,0,!0,e)}};let wm=[[`col`],[`puerro`,`col`],[`calabaza`],[`judia`,`puerro`,`judia`],[`col`,`puerro`,`judia`,`calabaza`]];var Tm=class extends Z{build(){let e=this.collider,t=this.ctx.lib,n=this.rnd,r=e.size.x>=e.size.z,i=r?e.size.x:e.size.z,a=r?e.size.z:e.size.x,o=new j;r||(o.rotation.y=Math.PI/2),this.root.add(o);let s=t.cached(`huerto-tierra`,()=>t.mat(`#5d4934`,{kind:K.soil,roughness:1})),c=wm[(e.variant??0)%wm.length],l=Math.max(2,Math.round(a/.92)),u=a/l,d=new bf(n),f=t.cached(`calabaza`,()=>t.mat(`#a8602a`,{roughness:.6})),p=t.cached(`huerto-cana`,()=>t.mat(`#8a7448`,{roughness:.9}));for(let e=0;e<l;e++){let t=-a/2+u*(e+.5);o.add(this.ridge(i,u,t,s));let r=c[e%c.length],l={col:.62,repollo:.62,puerro:.3,calabaza:1.15,judia:.95}[r],m=Math.floor((i-.5)/l);for(let e=0;e<m;e++){if(n.next()<.09)continue;let a=-i/2+.35+(e+.5)*((i-.7)/m)+n.range(-.05,.05),s=t+n.range(-.05,.05);if(d.plant(r,a,.17,s,r===`col`?n.range(.85,1.2):1),r===`calabaza`&&n.next()<.75){let e=J(xf(n.range(.14,.24)),f);e.position.set(a+n.range(-.35,.35),.06,s+u*.34),e.rotation.set(n.range(-.2,.2),n.next()*6.28,0),o.add(e)}if(r===`judia`)for(let e=0;e<3;e++){let t=e*2.094+n.next()*.3,r=new A(a+Math.sin(t)*.3,.1,s+Math.cos(t)*.3),i=new A(a-Math.sin(t)*.05,1.72,s-Math.cos(t)*.05),c=J(new L(.013,.018,r.distanceTo(i),5),p);c.position.copy(r).lerp(i,.5),c.quaternion.setFromUnitVectors(new A(0,1,0),i.clone().sub(r).normalize()),o.add(c)}}}let m=J(d.build(),bf.material(t));o.add(m),this.edge(o,i,a)}ridge(e,t,n,r){let i=this.rnd,a=Math.max(6,Math.round(e/.3)),o=new V(e,t*1.02,a,6).rotateX(-Math.PI/2),s=o.getAttribute(`position`);for(let n=0;n<s.count;n++){let r=s.getZ(n)/(t/2),a=Math.min(1,(e/2-Math.abs(s.getX(n)))/.25),o=Math.cos(Math.min(1,Math.abs(r))*Math.PI/2)**.8;s.setY(n,.015+(.17*o+(i.next()-.35)*.05)*Math.max(.05,a))}o.computeVertexNormals();let c=J(o,r,!1);return c.position.z=n,c}edge(e,t,n){let r=this.rnd,i=this.ctx.lib,a=i.cached(`huerto-canto`,()=>i.mat(`#8f897c`,{kind:K.rock,roughness:.95})),o=(t+n)*2,s=Math.round(o/.42);for(let i=0;i<s;i++){let c=(i+r.range(-.2,.2))/s*o,l,u;c<t?[l,u]=[-t/2+c,-n/2]:(c-=t)<n?[l,u]=[t/2,-n/2+c]:(c-=n)<t?[l,u]=[t/2-c,n/2]:[l,u]=[-t/2,n/2-(c-t)];let d=r.range(.11,.2),f=J(new ha(d,1).scale(1,.62,.82),a,!1);f.position.set(l,d*.2,u),f.rotation.set(r.range(-.3,.3),r.next()*6.28,r.range(-.3,.3)),e.add(f)}}};let Em=[[{what:`sabana`,color:`#d9d1bf`,scale:1},{what:`camisa`,color:`#a8b0a4`,scale:1},{what:`falda`,color:`#7c5a4a`,scale:1},{what:`pano`,color:`#b9ad94`,scale:1},{what:`camisa`,color:`#b98f6a`,scale:1.05},{what:`pano`,color:`#8d9aa0`,scale:.9}],[[`#8a9470`,.62],[`#a5786a`,.55],[`#6d7a92`,.6],[`#8a7795`,.58],[`#a0946c`,.64],[`#78917f`,.52],[`#8f6a5a`,.6],[`#b39c74`,.66],[`#6a8274`,.56],[`#a5808c`,.63],[`#849a72`,.5]].map(([e,t])=>({what:`camisa`,color:e,scale:t}))],Dm=2.05;var Om=class extends Z{sway=[];phase=0;build(){let e=this.collider,t=this.ctx.lib,n=this.rnd,r=e.size.x>=e.size.z,i=r?e.size.x:e.size.z,a=new j;r||(a.rotation.y=Math.PI/2),this.root.add(a),this.phase=n.next()*6;let o=t.cached(`tendedero-palo`,()=>t.mat(`#7b6245`,{roughness:.9})),s=t.cached(`buntingCord`,()=>t.mat(`#4a3a2a`,{roughness:.9}));for(let e of[-1,1]){let t=J(new L(.045,.06,2.17,7),o);t.position.set(e*i/2,Dm/2,0),t.rotation.z=-e*.05;let n=J(new L(.03,.035,.5,6).rotateX(Math.PI/2),o);n.position.set(e*i/2,1.9899999999999998,0),a.add(t,n)}let c=Math.min(.22,i*.03),l=e=>2.01-c*(1-(e/(i/2))**2),u=Array.from({length:13},(e,t)=>new A(-i/2+i*t/12,l(-i/2+i*t/12),0));a.add(J(new ba(new ci(u),24,.011,4,!1),s,!1,!1));let d=Em[(e.variant??0)%Em.length],f=t.cached(`colada`,()=>{let e=t.mat(`#ffffff`,{tex:t.T.get(`clothLight`),roughness:.95,side:2});return e.vertexColors=!0,e}),p=e=>({camisa:1.12,sabana:1.7,pano:.6,falda:.86})[e.what]*e.scale,m=d.reduce((e,t)=>e+p(t),0),h=Math.max(.03,(i-.5-m)/Math.max(1,d.length-1)),g=[0,1].map(()=>({pos:[],col:[],idx:[]})),_=-Math.min(i-.5,m+h*(d.length-1))/2;d.forEach((e,t)=>{let n=p(e);this.garment(g[t%2],e.what,e.color,e.scale,_+n/2,l(_+n/2)),_+=n+h});for(let e of g){if(!e.idx.length)continue;let t=new P;t.setAttribute(`position`,new N(e.pos,3)),t.setAttribute(`color`,new N(e.col,3)),t.setIndex(e.idx),t.computeVertexNormals(),t.translate(0,-2.05,0);let n=new j;n.position.y=Dm;let r=J(t,f);r.userData.dynamic=!0,n.userData.dynamic=!0,n.add(r),a.add(n),this.sway.push(n)}}garment(e,t,n,r,i,a){let o=this.rnd,s=new M(n),c=o.range(.03,.055),l=o.range(7,11)/r,u=o.next()*6,d=(t,n,o)=>{let d=e.pos.length/3;for(let d=0;d<=n;d++)for(let f=0;f<=t;f++){let[p,m]=o(f/t,d/n),h=Math.min(1,-m/(.75*r)),g=Math.sin(p*l+u)*c*h+Math.sin(p*l*2.3+u*2)*c*.35*h;e.pos.push(i+p,a+m,g);let _=.9+.14*Math.sin(p*l+u+.8)*h-.1*h;e.col.push(s.r*_,s.g*_,s.b*_)}for(let r=0;r<n;r++)for(let n=0;n<t;n++){let i=d+r*(t+1)+n;e.idx.push(i,i+t+1,i+1,i+1,i+t+1,i+t+2)}};if(t===`camisa`){d(8,7,(e,t)=>{let n=(e-.5)*(.56+.1*t)*r,i=t===0?Math.max(0,1-Math.abs(e-.5)/.2)*.07:0;return[n,-(t*.78+i)*r]});for(let e of[-1,1])d(3,5,(t,n)=>{let i=.26+n*.26;return[e*(i-.02+t*.03*n)*r,-(0+t*(.21-.05*n)+n*.34)*r]})}else if(t===`falda`)d(9,7,(e,t)=>[(e-.5)*(.42+.42*t)*r,-t*.88*r]);else{let[e,n]=t===`sabana`?[1.64,1.38]:[.52,.62];d(t===`sabana`?16:6,7,(t,i)=>[(t-.5)*e*r,-i*n*r])}}update(e){let t=.5+.5*Math.sin(e*.31+this.phase)*Math.sin(e*.13+1.7);this.sway.forEach((n,r)=>n.rotation.x=.05*t+Math.sin(e*(1.55+r*.2)+this.phase+r*1.3)*(.03+.09*t))}get footprint(){return .4}},km=class extends Q{build(){let e=this.ctx.lib,t=wu(e),{w:n,d:r,h:i}=this,a=this.rnd,o=this.collider.variant===1,s=o?n-.95:n,c=o?-n/2:-s/2,l=o?i:i-.42,u=e.cached(`lena-corteza`,()=>e.mat(`#ffffff`,{tex:e.T.get(`bark`)})),d=[`#c19a68`,`#ae8655`,`#cbaa7a`].map((t,n)=>e.cached(`lena-corte-${n}`,()=>e.mat(t,{roughness:.9}))),f=r*.86,p=.02;for(let e=0;p<l-.12;e++){let t=.15,n=Math.floor((s-.16)/t);for(let r=0;r<n;r++){let i=t*a.range(.4,.52),o=c+.1+(r+.5+e%2*.5)*((s-.2)/(n+.5)),l=a.next()<.45,m=l?Math.PI*a.range(.6,1):Math.PI*2,h=a.next()*6.28,g=f*a.range(.93,1.05),_=a.range(-.03,.03),v=p+i,y=this.add(new L(i,i,g,l?5:7,1,!0,0,m).rotateX(Math.PI/2),u,o,v,_);y.rotation.z=h;let b=a.pick(d);for(let e of[-1,1])this.add(new Xr(i*.985,l?6:8,0,m),b,o,v,_+e*g/2,!1).rotation.set(0,e>0?0:Math.PI,e>0?h+Math.PI/2-m:-h-Math.PI/2);if(l)for(let e of[0,m]){let t=this.add(new V(i,g).rotateX(-Math.PI/2),b,o,v,_,!1);t.rotation.z=h+Math.PI/2-e,t.translateX(i/2)}}p+=t*.88}for(let e of[0,1])for(let n of[-1,1])this.add(this.timber(.08,l+(o?.05:.2),.08),t.dark,c+.03+e*(s-.06),(l+(o?.05:.2))/2,n*r*.32);if(o){let r=n/2-.36,i=this.add(new L(.24,.28,.46,12,1,!0),u,r,.23,.05);i.rotation.y=a.next()*6,this.add(new Xr(.235,12).rotateX(-Math.PI/2),d[0],r,.46,.05,!1);let o=new j;o.position.set(r+.02,.5,.05),o.rotation.set(.1,.5,-.95),this.root.add(o);let s=e.cached(`hacha-acero`,()=>e.mat(`#8d939a`,{kind:K.metal,gloss:.6}));this.add(this.timber(.035,.78,.03),t.wood,0,.36,0,!0,o);let c=new z([new k(-.05,.05),new k(.04,.06),new k(.17,.11),new k(.19,0),new k(.17,-.11),new k(.04,-.05),new k(-.05,-.04)]),l=this.add(new fa(c,{depth:.022,bevelEnabled:!0,bevelThickness:.01,bevelSize:.008,bevelSegments:1}),s,0,0,-.011,!0,o);l.rotation.z=0;for(let e=0;e<14;e++){let e=a.next()*6.28,t=a.range(.3,.75);this.add(new I(a.range(.05,.13),.015,a.range(.02,.045)),a.pick(d),r+Math.cos(e)*t*.8,.012,.05+Math.sin(e)*t,!1).rotation.set(a.range(-.2,.2),a.next()*6.28,a.range(-.2,.2))}}else{let e=new j;e.position.set(0,i-.12,0),e.rotation.x=.24,this.root.add(e);let a=r+.42;for(let r=0;r<4;r++)this.add(this.timber(n+.3,.035,a/4+.05),t.wood,0,.012*r,-a/2+a/4*(r+.5),!0,e)}}},Am=class extends Z{build(){let e=this.ctx.lib,t=this.collider,n=this.rnd,r=t.radius??Math.min(t.size.x,t.size.z)/2,i=t.size.y,a=e.cached(`paja`,()=>e.mat(`#b1945a`,{kind:K.thatch,roughness:.95})),o=[[.8,0],[.92,.12],[1,.3],[1.04,.44],[.93,.5],[.72,.68],[.42,.86],[.12,.98],[0,1]],s=new B(o.map(([e,t])=>new k(e*r,t*i)),28),c=s.getAttribute(`position`),l=n.range(-.08,.08);for(let e=0;e<c.count;e++){let t=c.getY(e)/i,n=Math.atan2(c.getZ(e),c.getX(e)),r=1+.05*Math.sin(n*3+1)+.03*Math.sin(n*7+t*9)+.02*Math.sin(n*13);c.setXYZ(e,c.getX(e)*r+l*t*t*i,c.getY(e),c.getZ(e)*r)}s.computeVertexNormals(),this.root.add(J(s,a));let u=J(new L(.035,.05,.7,6),e.cached(`tendedero-palo`,()=>e.mat(`#7b6245`,{roughness:.9})));u.position.set(l*i,i+.18,0),this.root.add(u);let d=new bf(n),f=e=>{let t=e*(o.length-1),n=Math.min(o.length-2,Math.floor(t)),a=t-n;return[(o[n][0]*(1-a)+o[n+1][0]*a)*r,(o[n][1]*(1-a)+o[n+1][1]*a)*i]};for(let e=0;e<230;e++){let t=n.next()*6.28,r=e%3==0,[a,o]=f(r?n.range(.33,.42):n.next()*.92),s=n.range(.8,1.2),c=new M(`#c2a462`).multiplyScalar(s);d.leaf(Math.cos(t)*a*1+l*(o/i)**2*i,o,Math.sin(t)*a*1,Math.PI/2-t+n.range(-.6,.6),n.range(.14,.32),.016,r?-.5:.3,r?-1.3:-.9,c.clone().multiplyScalar(.72),c,.6)}for(let e=0;e<60;e++){let e=n.next()*6.28,t=r*n.range(.85,1.35);d.straw(Math.cos(e)*t,.02,Math.sin(e)*t,n.range(.14,.34),n.range(.02,.12),n.range(.75,1.05))}this.root.add(J(d.build(),bf.material(e)))}};let jm=[`#b9473a`,`#d9b24a`,`#d8d2c4`,`#7a6aa8`,`#c77a8a`];var Mm=class extends Z{build(){let e=this.ctx.lib,t=this.rnd,n=[`#a55f3e`,`#b77350`,`#8f5236`].map((t,n)=>e.cached(`tiesto-${n}`,()=>e.mat(t,{roughness:.85}))),r=e.cached(`huerto-tierra`,()=>e.mat(`#5d4934`,{roughness:1})),i=new bf(t),a=3+Math.floor(t.next()*2.99);for(let e=0;e<a;e++){let o=e/a*6.28+t.range(-.3,.3),s=e===0?0:t.range(.32,.42),c=e===0?t.range(1.15,1.4):t.range(.7,1),l=Math.cos(o)*s,u=Math.sin(o)*s,d=J(Tu([[0,0],[.1,0],[.115,.03],[.15,.2],[.155,.22],[.178,.225],[.178,.268],[.155,.27],[.145,.235],[0,.232]].map(([e,t])=>[e*c,t*c]),14),t.pick(n));d.position.set(l,0,u),d.rotation.y=t.next()*6,this.root.add(d);let f=J(new Xr(.146*c,12).rotateX(-Math.PI/2),r,!1);f.position.set(l,.238*c,u),this.root.add(f);let p=t.pick(jm),m=5+Math.floor(t.next()*4);for(let e=0;e<m;e++){let e=t.next()*6.28,n=Math.sqrt(t.next())*.11*c;i.flower(l+Math.cos(e)*n,.235*c,u+Math.sin(e)*n,t.range(.2,.36)*c,p)}for(let e=0;e<9;e++){let e=t.next()*6.28;i.leaf(l,.236*c,u,e,t.range(.16,.26)*c,.055,1,-.2,new M(`#3d5a2a`),new M(`#7c9a52`),.15)}}this.root.add(J(i.build(),bf.material(e)))}get footprint(){return .5}};let Nm={list:[]},Pm=[[`#7a4526`,`#a8683a`,`#2c1f1a`],[`#cfc6b4`,`#e2dbcb`,`#a59c8b`],[`#4a3a30`,`#6b5140`,`#1d1917`],[`#96653a`,`#c08a52`,`#3a2618`]];var Fm=class e extends Z{hens=[];reach=2;build(){let t=this.collider,n=this.rnd;this.reach=Math.max(1.2,Math.min(t.size.x,t.size.z)/2);let r=4+ +(n.next()<.5),i=kf.material(this.ctx.lib,.12),a=Pm.map(([e,t,n])=>[new M(e),new M(t),new M(n)]).map(t=>[e.body(t),e.neck(t)]);for(let e=0;e<r;e++){let[t,r]=a[(e+Math.floor(n.next()*2))%a.length],o=new j,s=J(r,i);s.position.set(0,.255,.11),o.add(J(t,i),s),o.traverse(e=>e.userData.dynamic=!0),o.scale.setScalar(n.range(.92,1.12));let c=n.next()*6.28,l=Math.sqrt(n.next())*this.reach,u={root:o,neck:s,x:Math.cos(c)*l,z:Math.sin(c)*l,yaw:n.next()*6.28,tx:0,tz:0,left:n.next()*3,mode:1,seed:Math.floor(n.next()*1e6)+1};o.position.set(u.x,0,u.z),o.rotation.y=u.yaw,this.root.add(o),this.hens.push(u)}}static body([e,t,n]){let r=[[-.2,.3,.012,.02],[-.155,.282,.055,.06],[-.09,.25,.088,.09],[0,.232,.104,.103],[.07,.238,.097,.1],[.12,.262,.066,.08],[.15,.29,.02,.03]],i=[],a=[];for(let[e,t,n,a]of r)for(let r=0;r<12;r++){let o=r/12*Math.PI*2;i.push(Math.cos(o)*n,t+Math.sin(o)*a,e)}for(let e=0;e<r.length-1;e++)for(let t=0;t<12;t++){let n=e*12+t,r=e*12+(t+1)%12;a.push(n,r,n+12,r,r+12,n+12)}let o=new P;o.setAttribute(`position`,new N(i,3)),o.setIndex(a),o.computeVertexNormals();let s=new kf,c=new M;s.add(o,n=>c.copy(t).lerp(e,Math.min(1,Math.max(0,(n.y-.2)/.1+Math.max(0,-n.z)*2))).multiplyScalar(.92+.12*Math.sin(n.z*90)*Math.sin(n.x*70)));for(let e=0;e<7;e++){let t=new V(.036,.17,1,3).translate(0,.085,0),r=t.getAttribute(`position`);for(let e=0;e<r.count;e++)r.setZ(e,-((r.getY(e)/.17)**2)*.05);t.computeVertexNormals();for(let r of[0,Math.PI])s.add(t,c.copy(n).clone().multiplyScalar(.85+e%2*.35),(e-3)*.008,.29,-.16,-.72,r,(e-3)*.13)}for(let t of[-1,1])s.add(new H(.09,8,5).scale(.26,.62,1.2),c.copy(e).clone().multiplyScalar(.86),t*.09,.245,-.03,.18,0,t*.12);let l=new M(`#b58a3c`);for(let e of[-1,1]){s.add(new L(.009,.008,.15,5),l,e*.045,.075,0);for(let t of[-.5,0,.5])s.add(new I(.009,.008,.055),l,e*.045+Math.sin(t)*.025,.006,Math.cos(t)*.025,0,t,0)}return s.build()}static neck([e,t]){let n=new kf,r=new M,i=new B([[.07,-.05],[.066,0],[.045,.06],[.031,.115],[.027,.15]].map(([e,t])=>new k(e,t)),10);n.add(i,n=>r.copy(t).lerp(e,.35+.4*Math.sin(n.y*60)**2).multiplyScalar(1.02),0,0,0,.28,0,0),n.add(new H(.036,10,7).scale(.86,.95,1.15),r.copy(e).lerp(t,.5).clone(),0,.165,.055),n.add(new R(.013,.045,6).rotateX(Math.PI/2),new M(`#c79a44`),0,.158,.112);let a=new M(`#a8271f`);for(let e=0;e<4;e++)n.add(new H(.0145,6,4).scale(.45,1.25,.9),a,0,.206-Math.abs(e-1.4)*.007,.082-e*.02);for(let e of[-1,1])n.add(new H(.013,6,4).scale(.5,1.4,.8),a,e*.01,.128,.088),n.add(new H(.0062,6,4),new M(`#14100c`),e*.0285,.171,.072);return n.build()}update(e,t){let n=Math.min(t,.1);for(let t of this.hens){let r=()=>(t.seed=t.seed*1664525+1013904223>>>0,t.seed/4294967296);for(let e of Nm.list){let n=t.x+this.root.position.x-e.x,i=t.z+this.root.position.z-e.z,a=Math.hypot(n,i);a<1.7&&Math.abs(e.y-this.root.position.y)<3&&(t.mode=3,t.left=.7+r()*.5,t.tx=t.x+n/(a||1)*3+(r()-.5)*2,t.tz=t.z+i/(a||1)*3+(r()-.5)*2)}if((t.left-=n)<=0){let e=Math.hypot(t.x,t.z)>this.reach,n=r();t.mode=e||n<.3?2:+(n<.78),t.left=t.mode===2?.8+r()*1.6:t.mode===1?1.4+r()*3:.8+r()*1.4;let i=r()*6.28,a=Math.sqrt(r())*this.reach;t.tx=Math.cos(i)*a,t.tz=Math.sin(i)*a}let i=0,a=.05;if(t.mode>=2){let r=Math.atan2(t.tx-t.x,t.tz-t.z)-t.yaw;r=Math.atan2(Math.sin(r),Math.cos(r)),t.yaw+=r*Math.min(1,n*(t.mode===3?12:5));let o=t.mode===3?2.6:.42;if(Math.hypot(t.tx-t.x,t.tz-t.z)>.12){t.x+=Math.sin(t.yaw)*o*n,t.z+=Math.cos(t.yaw)*o*n;let r=e*(t.mode===3?26:11);i=Math.abs(Math.sin(r))*(t.mode===3?.035:.012),a=(t.mode===3?.55:.12)+Math.sin(r)*.16}}else if(t.mode===1){let n=e*5.2+t.seed*.001;a=1.55+Math.max(0,Math.sin(n))**6*.55+Math.sin(e*.7+t.yaw)*.12}let o=Math.min(1,n*14);t.neck.rotation.x+=(a-t.neck.rotation.x)*o,t.neck.rotation.y+=((t.mode===0?Math.sign(Math.sin(e*1.9+t.yaw*3))*.85:0)-t.neck.rotation.y)*o,t.root.rotation.x+=((t.mode===1?.3:0)-t.root.rotation.x)*Math.min(1,n*6),t.root.rotation.y=t.yaw,t.root.position.set(t.x,i,t.z)}}get footprint(){return 0}},Im=class extends Q{build(){let e=this.ctx.lib,t=wu(e),{w:n,d:r,h:i}=this,a=this.collider.variant===1,o=a?e.cached(`pila-piedra`,()=>e.mat(`#a09a8c`,{kind:K.carved,roughness:.95})):t.dark,s=a?.12:.07,c=a?0:.14;this.add(this.blk(n,.1,r,{radius:.03,bevel:1,step:1}),o,0,c+.05,0);for(let e of[-1,1])if(this.add(this.blk(n,i-c,s,{radius:.03,bevel:2,step:.6,jitter:.012}),o,0,c+(i-c)/2,e*(r/2-s/2)),this.add(this.blk(s,i-c,r-s*2,{radius:.03,bevel:2,step:.6}),o,e*(n/2-s/2),c+(i-c)/2,0),!a){this.add(this.timber(.14,c,r+.1),t.wood,e*n*.32,c/2,0);for(let a of[-1,1])this.add(new I(.05,i-c+.02,.012),t.iron,e*n*.36,c+(i-c)/2,a*(r/2+.005),!1)}let l=e.cached(`abrevadero-agua`,()=>e.mat(`#3f5458`,{roughness:.08,gloss:.9}));this.add(new V(n-s*2,r-s*2).rotateX(-Math.PI/2),l,0,i-.07,0,!1)}},Lm=class extends Q{build(){let e=this.ctx.lib,t=$(e,`steel`,`#9aa0aa`,K.metal,.6),n=$(e,`woodDark`,`#4e3a2a`,K.planks),r=this.ctx.theme?.wall.band??`#5a2a7a`,i=e.cached(`dressCloth:${r}`,()=>e.mat(r,{kind:K.cloth,side:2}));this.add(new L(.22,.26,.06,10),n,0,.03,0),this.add(this.timber(.05,1.2,.05),n,0,.6,0),this.add(nd([[.16,0],[.22,.12],[.24,.38],[.2,.52],[.1,.56]],10),t,0,1,0),this.add(new V(.3,.55),i,0,.98,.2,!1);for(let e of[-1,1]){let n=this.add(new H(.13,8,6,0,Math.PI*2,0,Math.PI/2),t,e*.25,1.5,0);n.rotation.z=e*-.5}this.add(nd([[.13,0],[.14,.14],[.12,.26],[.05,.32],[0,.33]],10),t,0,1.6,0),this.add(this.blk(.02,.2,.22,{radius:.005,tile:1}),i,0,1.98,0,!1),this.add(new L(.3,.3,.04,14),t,.33,.6,.16,!1).rotation.set(Math.PI/2,0,.1);let a=this.add(this.timber(.035,2.1,.035),n,-.32,1.05,0);a.rotation.z=.05,this.add(new R(.05,.22,6),t,-.37,2.2,0,!1)}},Rm=class extends Q{build(){let e=this.ctx.lib,t=this.collider.variant??8006178,n=e.cached(`dressCloth:${t}`,()=>e.mat(t,{kind:K.cloth,side:2})),r=$(e,`brass`,`#c9a04a`,K.metal,.6),{w:i,h:a}=this,o=new z;o.moveTo(-i/2,0),o.lineTo(i/2,0),o.lineTo(i/2,-a+.5),o.lineTo(0,-a+.05),o.lineTo(-i/2,-a+.5),o.closePath();let s=new va(o,12),c=s.getAttribute(`position`);for(let e=0;e<c.count;e++)c.setZ(e,.04+Math.sin(c.getX(e)*7)*.03*Math.min(1,-c.getY(e)/.6));s.computeVertexNormals();let l=J(s,n,!0,!1);l.position.set(0,a,.02),this.root.add(l),this.add(new V(i,.14),r,0,a-.3,.09,!1),this.add(new V(i,.1),r,0,a-a*.78,.085,!1);let u=this.add(new Xr(.32,4),Qu(e,`emblem:${t}`,15257744,13146688,.4,K.metal),0,a*.5,.1,!1);u.rotation.z=Math.PI/4;let d=this.add(new L(.035,.035,i+.35,6),r,0,a,.06,!1);d.rotation.z=Math.PI/2;for(let e of[-1,1])this.add(new H(.06,8,6),r,e*(i/2+.18),a,.06,!1)}},zm=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`charred`,`#2c2420`,K.bark),r=Qu(e,`ember`,3806218,16734746,2.4),{w:i,d:a}=this,o=this.add(this.timber(i*.95,.28,.3),n,0,.14,a*.15);o.rotation.y=(t()-.5)*.3;let s=this.add(this.timber(i*.7,.26,.28),n,i*.08,.38,-a*.05);s.rotation.set(0,.5+t()*.4,.06),this.add(this.timber(.3,2.6,.28),n,-i*.32,1.2,-a/2+.25).rotation.set(-.38,0,.12);let c=(e,n,i,a)=>{for(let o=0;o<a;o++){let a=.05+t()*t()*.16,o=this.add(new H(1,7,4).scale(a,.012,.014+t()*.016),r,(t()-.5)*n*.86,i/2+.004,(t()-.5)*.17,!1,e);o.rotation.y=(t()-.5)*.35}};c(o,i*.95,.28,7),c(s,i*.7,.26,5)}},Bm=class extends Q{build(){let e=this.ctx.lib,t=$(e,`woodDark`,`#4e3a2a`,K.planks),n=$(e,`leather`,`#5a3a26`,K.cloth),r=$(e,`ironDark`,`#2e2c34`,K.metal,.35),{w:i,d:a}=this;for(let e of[-1,1])this.add(this.timber(.12,.8,.12),t,e*i*.4,.4,a*.2);this.add(this.timber(i*.9,.1,.12),t,0,.82,a*.2);let o=new z;o.moveTo(0,-.7),o.quadraticCurveTo(.55,-.45,.42,.2),o.quadraticCurveTo(.2,.55,0,.6),o.quadraticCurveTo(-.2,.55,-.42,.2),o.quadraticCurveTo(-.55,-.45,0,-.7);let s=new fa(o,{depth:.05,bevelEnabled:!1,curveSegments:8});s.rotateX(-Math.PI/2);for(let[e,n]of[[.92,.08],[1.18,-.12]]){let r=this.add(s.clone(),t,0,e,0);r.rotation.x=n}for(let e=0;e<3;e++)this.add(new L(.42-e*.04,.44-e*.04,.07,10),n,0,.98+e*.07,.05,!1);let c=this.add(new L(.04,.08,.6,8),r,0,1,-.75,!1);c.rotation.x=Math.PI/2}},Vm=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`bone`,`#e4dcc8`,K.flat),r=$(e,`nicheDark`,`#26222c`,K.flat),{w:i,d:a}=this;if((this.collider.variant??0)===1){for(let e=0;e<4;e++){let t=-i*.35+e*i*.22;this.add(rd([new A(t,0,a*.3),new A(t+.05,.55,0),new A(t,.3,-a*.35)],.06-e*.008),n,0,0,0)}this.add(new H(.32,10,8),n,i*.36,.22,a*.1).scale.set(1.5,.7,.9),this.add(new R(.06,.4,6),n,i*.5,.4,a*.2).rotation.z=-.9}else{for(let e=0;e<7;e++)this.add(new L(.03,.03,.45+t()*.3,5),n,(t()-.5)*i*.8,.04,(t()-.5)*a*.6,!1).rotation.set(Math.PI/2,0,t()*Math.PI);for(let e=0;e<3;e++){let e=(t()-.5)*i*.6,o=(t()-.5)*a*.4,s=this.add(new H(.12,9,7),n,e,.11,o);s.scale.set(1,.92,1.12),s.rotation.y=t()*6;for(let t of[-1,1])this.add(new Xr(.03,6),r,e+t*.04,.13,o+.13,!1)}}}},Hm=class extends Q{build(){let e=this.ctx.lib,t=$(e,`bronze`,`#b07a3e`,K.metal,.55),n=this.ctx.theme?.torch.color??16752704,r=this.h;for(let e=0;e<3;e++){let n=e/3*Math.PI*2;this.add(this.timber(.05,r*.8,.05),t,Math.cos(n)*.18,r*.4,Math.sin(n)*.18).rotation.set(Math.sin(n)*.18,0,-Math.cos(n)*.18)}this.add(nd([[.08,0],[.32,.12],[.38,.28],[.34,.3],[.28,.16],[0,.1]],12),t,0,r*.8,0);let i=au(this.ctx.seed,.56,.56,.1,.055);i.position.y=r*.8+.2,this.root.add(i),$u(this.root,e,0,r*.8+.26,0,.7,n),ed(this.root,e,0,r*.9,0,2.6,n,.3)}},Um=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=Qu(e,`brine`,8046776,4892824,.18,K.ice),r=$(e,`salt`,`#f3efe6`,K.salt),{w:i,d:a}=this,o=(e,n,r,i)=>{let a=new Xr(1,14),o=a.getAttribute(`position`);for(let e=1;e<o.count;e++){let n=.82+t()*.3;o.setXY(e,o.getX(e)*n,o.getY(e)*n)}a.rotateX(-Math.PI/2),this.add(a,i,0,r,0,!1).scale.set(e,1,n)};o(i*.5,a*.5,.015,r),o(i*.42,a*.4,.03,n)}},Wm=class extends Q{build(){let e=this.ctx.lib,t=$(e,`ironDark`,`#2e2c34`,K.metal,.35),n=$(e,`woodDark`,`#4e3a2a`,K.planks),{w:r,d:i,h:a}=this;this.add(this.timber(r,.16,i),n,0,.08,0),this.add(this.timber(r,.1,i),t,0,a-.05,0);let o=new L(.025,.025,a-.2,5),s=Math.round(r/.2);for(let e=0;e<=s;e++){let n=-.5+e/s;for(let e of[-1,1])this.add(o.clone(),t,n*r,a/2,e*i/2,!1)}let c=Math.round(i/.2);for(let e=1;e<c;e++){let n=-.5+e/c;this.add(o.clone(),t,-r/2,a/2,n*i,!1),n<0&&this.add(o.clone(),t,r/2,a/2,n*i,!1)}for(let e of[.4,a*.6]){let n=this.add(new I(r,.04,.04),t,0,e,i/2,!1);n.rotation.y=0}}},Gm=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`wax`,`#ece0c4`,K.flat),r=$(e,`iron`,`#3c3a42`,K.metal,.4);this.add(nd([[.22,0],[.18,.06],[.04,.12],[.03,.9],[.16,.94],[.18,.98]]),r,0,0,0),this.add(new L(.045,.05,.22,7),n,0,1.09,0,!1),$u(this.root,e,0,1.2,0,.26);let i=5+Math.floor(t()*4);for(let r=0;r<i;r++){let r=t()*Math.PI*2,i=.2+t()*.25,a=.12+t()*.45,o=Math.cos(r)*i,s=Math.sin(r)*i;this.add(new L(.04+t()*.02,.05,a,7),n,o,a/2,s,!1),this.add(new Xr(.08+t()*.05,8).rotateX(-Math.PI/2),n,o,.01,s,!1),$u(this.root,e,o,a+.02,s,.16+t()*.06)}}},Km=class extends Q{build(){let e=this.ctx.lib,t=$(e,`ironDark`,`#2e2c34`,K.metal,.35),n=$(e,`woodDark`,`#4e3a2a`,K.planks),{w:r,d:i}=this;for(let e of[-1,1]){this.add(this.blk(.12,.5,i*.85,{radius:.03,tile:1}),n,e*r*.22,.42,0);for(let t of[-i*.3,i*.3]){let i=this.add(new L(.24,.24,.1,12),n,e*r*.32,.24,t);i.rotation.z=Math.PI/2}}let a=this.add(nd([[.2,0],[.22,.1],[.2,.25],[.17,1],[.14,1.3],[.17,1.38],[.12,1.42]],14),t,0,.7,-i*.35);a.rotation.x=Math.PI/2-.08,this.add(new H(.2,10,8),t,0,.7,-i*.38,!1)}},qm=class extends Q{build(){let e=$(this.ctx.lib,`ironDark`,`#2e2c34`,K.metal,.35),t=.11,n=new H(t,9,7);for(let r=0;r<3;r++){let i=3-r;for(let a=0;a<i;a++)for(let o=0;o<i;o++)this.add(n.clone(),e,(a-(i-1)/2)*t*2,t+r*t*1.5,(o-(i-1)/2)*t*2,r===2)}}},Jm=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`ironDark`,`#2e2c34`,K.metal,.35),r=new U(.055,.016,5,8),{w:i,h:a}=this,o=2+Math.floor(t()*2);for(let e=0;e<o;e++){let s=-i/2+i/(o-1||1)*e*.9+.05,c=a*(.55+t()*.45),l=Math.floor(c/.095);this.add(new U(.08,.02,6,10),n,s,a,.04,!1);for(let e=0;e<l;e++){let t=this.add(r.clone(),n,s,a-.08-e*.095,.08,!1);t.rotation.y=e%2?Math.PI/2:0}if(t()<.5){let e=this.add(new U(.09,.022,5,10,Math.PI*1.4),n,s,a-.15-l*.095,.08,!1);e.rotation.z=Math.PI*.8}}}},Ym=class extends Q{build(){let e=this.ctx.lib,t=$(e,`ironDark`,`#2e2c34`,K.metal,.35),n=$(e,`wax`,`#ece0c4`,K.flat),r=Math.min(this.w,this.d)*.45,i=this.h,a=this.add(new U(r,.04,6,24),t,0,.1,0);a.rotation.x=Math.PI/2;for(let e=0;e<3;e++){let n=e/3*Math.PI*2;this.add(new L(.012,.012,i,4),t,Math.cos(n)*r*.5,i/2+.1,Math.sin(n)*r*.5,!1).rotation.set(Math.sin(n)*.12,0,-Math.cos(n)*.12)}let o=this.ctx.theme?.torch.color??16756816;for(let t=0;t<8;t++){let i=t/8*Math.PI*2,a=Math.cos(i)*r,s=Math.sin(i)*r;this.add(new L(.035,.04,.2,6),n,a,.22,s,!1),$u(this.root,e,a,.33,s,.18,o)}ed(this.root,e,0,.2,0,r*4,o,.25)}},Xm=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`coal`,`#24201f`,K.rock),r=Qu(e,`ember`,3806218,16734746,2.4),{w:i,d:a,h:o}=this,s=new H(1,10,6,0,Math.PI*2,0,Math.PI/2);this.add(s,n,0,0,0).scale.set(i*.45,o,a*.45);let c=new ha(.12,0);for(let e=0;e<14;e++){let e=t()*Math.PI*2,s=t()*.9,l=o*Math.sqrt(Math.max(0,1-s*s))*.95,u=t()<.2,d=this.add(c.clone(),u?r:n,Math.cos(e)*s*i*.45,l,Math.sin(e)*s*a*.45,!1);d.rotation.set(t()*3,t()*3,t()*3),d.scale.setScalar(.7+t()*.8)}ed(this.root,e,0,o*.6,0,i*1.1,16734746,.18)}},Zm=class extends Q{build(){let e=this.ctx.lib,t=$(e,`sootStone`,`#4a3e3a`,K.basalt),n=$(e,`crucibleClay`,`#7a4a32`,K.flat),r=Qu(e,`molten`,16752704,16742938,3);Qu(e,`ember`,3806218,16734746,2.4);let i=Math.min(this.w,this.d)*.42;this.add(this.blk(i*2.1,.55,i*2.1,{radius:.12,jitter:.03,tile:1.5}),t,0,.275,0);let a=au(this.ctx.seed,i*1.6,i*1.6,.07,.06);a.position.y=.55,this.root.add(a),this.add(nd([[i*.55,0],[i*.82,.25],[i*.9,.6],[i*.78,.86],[i*.7,.86],[i*.76,.6],[i*.7,.3],[0,.22]],14),n,0,.6,0),this.add(new Xr(i*.72,14).rotateX(-Math.PI/2),r,0,1.38,0,!1);let o=this.add(new R(.12,.3,6,1,!0),n,0,1.4,i*.82,!1);o.rotation.x=Math.PI/2.2,ed(this.root,e,0,1.6,0,i*4,16744496,.45)}},Qm=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=this.collider.variant??11065599,r=Qu(e,`crystal:${n}`,n,n,1.1,K.crystal),i=$(e,`caveRock`,`#4c5470`,K.rock),{w:a,d:o,h:s}=this,c=this.add(new Qr(Math.min(a,o)*.32,0),i,0,.1,0);c.scale.y=.45;let l=5+Math.floor(t()*4);for(let e=0;e<l;e++){let n=s*(e===0?1:.35+t()*.55),i=new F(pd(t,.07+t()*.1+n*.05,n*1.12),r),c=t()*Math.PI*2,l=e===0?.08:.25+t()*.5;i.position.set(Math.cos(c)*a*.12*t(),0,Math.sin(c)*o*.12*t()),i.rotation.set(Math.sin(c)*l,t()*3,-Math.cos(c)*l),this.root.add(i)}ed(this.root,e,0,s*.5,0,Math.max(a,s)*1.6,n,.32)}},$m=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=(this.collider.variant??0)===1?$(e,`sandDrift`,`#e2c896`,K.soil):$(e,`snowDrift`,`#f1f6fb`,K.soil),{w:r,d:i,h:a}=this;for(let e=0;e<3;e++)this.add(new H(1,12,6,0,Math.PI*2,0,Math.PI/2),n,(e-1)*r*.28+(t()-.5)*.3,0,-i*.18,e===1).scale.set(r*(.3+t()*.12),a*(.75+t()*.4),i*(.55+t()*.2))}},eh=class extends Q{build(){let e=td(this.ctx.seed),{w:t,h:n}=this;for(let r=0;r<2;r++){let i=new M(`#6f9a52`).multiplyScalar(.8+e()*.25),a=_d(e,{count:9+Math.floor(e()*4),origin:new A((r-.5)*t*.45,0,0),length:[n*.9,n*1.3],width:n*.32,lift:[.5,.95],droop:1.2,tint:i,segments:4});this.root.add(J(a,dl(this.ctx.lib,`frondCard`),!0))}}};let th=null;var nh=class extends Q{build(){let e=this.ctx.lib,t=$(e,`fireBrick`,`#6a4034`,K.brick),n=$(e,`sootStone`,`#4a3e3a`,K.basalt),r=$(e,`bronze`,`#b07a3e`,K.metal,.55),i=Qu(e,`furnaceFire`,16760928,16742944,3.4),{w:a,d:o,h:s}=this,c=a*.42,l=s*.42,u=(a-c)/2;for(let e of[-1,1])this.add(this.blk(u,s*.78,o,{radius:.1,tile:1.5}),t,e*(c/2+u/2),s*.39,0);this.add(this.blk(c,s*.78-l,o,{radius:.1,tile:1.5}),t,0,l+(s*.78-l)/2,0),this.add(this.blk(c+.1,.35,o+.2,{radius:.06,tile:1.5}),n,0,.175,.05);let d=this.add(new U(c/2,.14,6,16,Math.PI),r,0,l-c/2+.1,o/2+.05,!1);d.scale.y=1.2,this.add(new V(c*.95,l*.95),i,0,l*.5,-o*.2,!1);for(let t of[-c*.25,0,c*.25])$u(this.root,e,t,.4,-o*.05,.9,16747056);let f=new L(a*.32,a*.55,s*.24,4,1);f.rotateY(Math.PI/4);let p=this.add(f,t,0,s*.88,-o*.1);p.scale.z=o/a*1.4,this.add(this.blk(.9,.3,1.6,{radius:.05,tile:1.5}),n,c*.32,.15,o/2+.8,!1),th??=Qp(!0);let m=new F(new V(.6,1.5).rotateX(-Math.PI/2),th);m.position.set(c*.32,.31,o/2+.8),m.userData.dynamic=!0,this.root.add(m),ed(this.root,e,0,l*.5,o/2+.6,a*1.5,16742944,.55)}},rh=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`burntBark`,`#6a5240`,K.bark),r=Qu(e,`ember`,3806218,16734746,2.4),{w:i,d:a,h:o}=this,s=6+Math.floor(t()*3);for(let e=0;e<s;e++){let s=-i/2+t()*i,c=a*(.5+t()*.5),l=(t()-.5)*i*.4,u=.28-e*.022+t()*.08,d=[new A(s,o,-a/2),new A(s+l*.2,o*.55,-a/2+.2),new A(s+l*.5,.25,-a/2+c*.35),new A(s+l*.8,.12,-a/2+c*.7),new A(s+l,.05,-a/2+c)],f=new ci(d);if(this.add(rd(d,Math.max(.08,u),18,7),n,0,0,0),t()<.7){let e=f.getPoint(.3+t()*.5);this.add(new ha(Math.max(.1,u)*.9,0),r,e.x,e.y,e.z,!1).rotation.set(t()*3,t()*3,0)}}}},ih=class extends Q{build(){let e=this.ctx.lib,t=$(e,`woodDark`,`#4e3a2a`,K.planks),n=$(e,`ironDark`,`#2e2c34`,K.metal,.35),r=Math.min(this.w,this.h)*.45,i=new j;i.position.set(0,r+.05,0),i.rotation.x=-.12,this.root.add(i);let a=new F(new U(r*.82,r*.1,6,24),t);i.add(a);for(let e=0;e<18;e++){let n=e/18*Math.PI*2,a=new F(this.blk(r*.16,r*.2,r*.18,{radius:.02,bevel:1,step:1,tile:1}),t);a.position.set(Math.cos(n)*r*.97,Math.sin(n)*r*.97,0),a.rotation.z=n,i.add(a)}for(let e=0;e<3;e++){let n=new F(this.timber(r*1.6,r*.1,r*.1),t);n.rotation.z=e/3*Math.PI,i.add(n)}let o=new F(new L(r*.12,r*.12,r*.4,10),n);o.rotation.x=Math.PI/2,i.add(o)}},ah=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`caveRock`,`#4c5470`,K.rock),r=Qu(e,`geodeGlass`,13150463,11041023,1.3,K.crystal),i=Math.min(this.w,this.h)*.48,a=this.add(new H(i,12,8,0,Math.PI*2,0,Math.PI/2),n,0,0,0);a.rotation.x=-Math.PI/2+.35,a.position.y=i*.9;for(let e=0;e<12;e++){let e=t()*Math.PI*2,n=t()*i*.7,a=this.add(new R(.06,.25+t()*.2,5),r,Math.cos(e)*n,i*.9+Math.sin(e)*n*.9,i*.25,!1);a.rotation.x=Math.PI/2-.35}ed(this.root,e,0,i,i*.6,i*3.2,11041023,.35)}},oh=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=Qu(e,`iceBlue`,14216956,9226992,.3,K.ice),{w:r,d:i,h:a}=this;this.add(new H(1,10,6,0,Math.PI*2,0,Math.PI/2),n,0,0,0).scale.set(r*.5,.5,i*.6);let o=6+Math.floor(t()*4);for(let e=0;e<o;e++){let e=a*(.4+t()*.6),o=.08+t()*.12;this.add(md(t,o,e),n,-r/2+t()*r,a,-i/2+.1+t()*.25)}for(let e=0;e<2;e++)this.add(new L(.1,.22,a,7),n,(e-.5)*r*.5,a/2,-i/2+.2)}},sh=class extends Q{build(){let e=this.ctx.lib,t=$(e,`bronze`,`#b07a3e`,K.metal,.55),n=$(e,`woodDark`,`#4e3a2a`,K.planks),{w:r,d:i}=this;this.add(this.timber(r,.1,i),n,0,.05,0);for(let e=0;e<4;e++){let n=e%2==1,a=n?3:4;for(let o=0;o<a;o++){let s=-.5+(o+.5)/a,c=n?0:s*r*.85,l=n?s*i*.85:0,u=n?this.blk(r*.8,.1,.16,{radius:.02,bevel:1,step:1,tile:1}):this.blk(.16,.1,i*.8,{radius:.02,bevel:1,step:1,tile:1});this.add(u,t,c,.15+e*.1,l,e===3)}}}};let ch=null;var lh=class extends Q{build(){let e=this.ctx.lib,t=$(e,`sootStone`,`#4a3e3a`,K.basalt),{w:n,d:r}=this;this.add(this.blk(n,.42,r,{radius:.08,jitter:.03,tile:1.5}),t,0,.21,0),ch??=Qp(!0);let i=new F(new V(n-.3,r-.3).rotateX(-Math.PI/2),ch);i.position.set(0,.425,0),i.userData.dynamic=!0,this.root.add(i),ed(this.root,e,0,.9,-r*.2,n*1.1,16738848,.4)}},uh=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=Qu(e,`vein`,16756816,16738842,3.2),{w:r,h:i}=this;for(let e=0;e<3;e++){let e=(t()-.5)*r*.7,a=0;for(;a<i*(.55+t()*.45);){let r=.25+t()*.35,i=e+(t()-.5)*.45,o=Math.hypot(i-e,r),s=this.add(new I(.05+t()*.04,o,.03),n,(e+i)/2,a+r/2,.02,!1);s.rotation.z=-Math.atan2(i-e,r),e=i,a+=r}}ed(this.root,e,0,.5,.25,r*1.2,16738842,.28)}},dh=class extends Q{build(){let e=this.ctx.lib,t=$(e,`woodDark`,`#4e3a2a`,K.planks),n=$(e,`parchment`,`#e8dcb8`,K.flat);this.add(new L(.22,.26,.08,8),t,0,.04,0),this.add(this.timber(.1,1.05,.1),t,0,.55,0);let r=this.add(this.timber(.55,.05,.4),t,0,1.12,.02);r.rotation.x=.45;for(let e of[-1,1])this.add(new V(.24,.32),n,e*.125,1.16,.03,!1).rotation.set(-Math.PI/2+.45,e*-.08,0)}},fh=class extends Q{build(){let e=this.ctx.lib,t=$(e,`brass`,`#c9a04a`,K.metal,.6),n=this.h;if(this.add(nd([[.3,0],[.26,.08],[.08,.16],[.06,n*.55],[.14,n*.6]],12),t,0,0,0),(this.collider.variant??0)===1){for(let e=0;e<3;e++)this.add(new U(.38-e*.04,.018,6,28),t,0,n*.78,0,!1).rotation.set(e===0?Math.PI/2:.4*e,e*.9,0);this.add(new H(.08,10,8),Qu(e,`starCore`,14543103,11585791,1.6,K.crystal),0,n*.78,0,!1),ed(this.root,e,0,n*.78,0,1.1,11585791,.3);return}let r=Qu(e,`lensGlass`,15266047,13162751,.5,K.crystal);this.add(new L(.34,.34,.5,14,1,!0),r,0,n*.78,0,!1);for(let e=0;e<4;e++){let r=this.add(new U(.35,.02,5,20),t,0,n*.6+e*.13,0,!1);r.rotation.x=Math.PI/2}ed(this.root,e,0,n*.78,0,1.3,13162751,.28)}},ph=class extends Q{build(){let e=this.ctx.lib,t=$(e,`twine`,`#6a5a40`,K.cloth),n=$(e,`cork`,`#c89a5a`,K.flat),{w:r,h:i}=this,a=e=>.35*(1-2*e/r)*(1+2*e/r),o=Math.round(r/.3);for(let e=0;e<=o;e++){let n=-r/2+r*e/o,s=i-a(n);this.add(new I(.015,s,.015),t,n,i-s/2,.05,!1)}for(let e=0;e<Math.round(i/.3);e++){let n=i-e*.3,o=new I(r,.015,.015);this.add(o,t,0,n-a(0)*(e/(i/.3)),.05,!1)}for(let e=0;e<5;e++)this.add(new H(.06,7,5),n,-r/2+r*(e+.5)/5,i,.06,!1)}},mh=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=this.ctx.theme?.kit?.wall.trim??`#a39cad`,r=e.cached(`dress:niche:${n}`,()=>e.mat(n,{kind:K.masonry,roughness:.9})),i=$(e,`nicheDark`,`#26222c`,K.flat),a=$(e,`bone`,`#e4dcc8`,K.flat),{w:o,d:s,h:c}=this;this.add(this.blk(o,c,s*.6,{radius:.06,tile:1.5}),r,0,c/2,-s*.2);let l=Math.max(2,Math.round(o/.85));for(let e=0;e<2;e++)for(let n=0;n<l;n++){let r=-o/2+o*(n+.5)/l,u=.35+c*.45*e,d=o/l*.7,f=c*.32;if(this.add(new V(d,f),i,r,u+f/2,s*.105,!1),this.add(new Xr(d/2,10,0,Math.PI),i,r,u+f,s*.105,!1),t()<.8){this.add(new H(.11,9,7),a,r+(t()-.5)*.1,u+.12,s*.05,!1).scale.set(1,.95,1.1);for(let e of[-1,1])this.add(new Xr(.028,6),i,r+e*.038,u+.14,s*.05+.105,!1)}if(t()<.6){let e=this.add(new L(.02,.02,d*.8,5),a,r,u+.03,s*.03,!1);e.rotation.z=Math.PI/2}}}},hh=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`woodDark`,`#4e3a2a`,K.planks),r=$(e,`steel`,`#9aa0aa`,K.metal,.6),i=this.ctx.theme?.wall.band??`#8a2420`,a=e.cached(`dressShield:${i}`,()=>e.mat(i,{kind:K.planks})),{w:o,h:s}=this;for(let e of[-1,1])this.add(this.timber(.1,s,.1),n,e*o*.45,s/2,-.1);for(let e of[.35,s*.62])this.add(this.timber(o,.08,.12),n,0,e,-.1);let c=Math.round(o/.3);for(let e=0;e<c;e++){let i=-o*.4+o*.8*e/Math.max(1,c-1);t()<.5?(this.add(this.timber(.03,s*1.05,.03),n,i,s*.52,0),this.add(new R(.045,.2,6),r,i,s*1.08,0,!1)):(this.add(this.blk(.06,s*.55,.015,{radius:.005,bevel:1,step:1,tile:1}),r,i,s*.5,0,!1),this.add(this.timber(.18,.03,.04),r,i,s*.78,0,!1),this.add(this.timber(.03,.16,.03),n,i,s*.87,0,!1))}for(let e of[-.25,.25])this.add(new L(.28,.28,.05,14),a,e*o,.3,.12,!1).rotation.set(Math.PI/2-.25,0,0)}},gh=class extends Q{build(){let e=this.ctx.lib,t=$(e,`woodLight`,`#8a6c4c`,K.planks),{w:n,h:r}=this;for(let e=0;e<2;e++){let i=(e-.5)*n*.5,a=-.18-e*.06,o=this.add(this.timber(.05,r,.05),t,i,r/2,-.05);o.rotation.x=a;let s=this.add(e===0?this.timber(.55,.08,.06):this.timber(.32,.4,.03),t,i,.12,Math.sin(-a)*r*.5+.02);s.rotation.x=a}}},_h=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`root`,`#5a4630`,K.bark),{w:r,h:i}=this,a=4+Math.floor(t()*3);for(let e=0;e<a;e++){let a=-r/2+t()*r,o=i*(.5+t()*.5),s=[];for(let n=0;n<=4;n++){let r=n/4;s.push(new A(a+Math.sin(r*5+e)*.18,i-r*o,.04+r*(.12+t()*.2)))}this.add(rd(s,.07-e*.006,12,6),n,0,0,0,!1)}}},vh=class extends Q{build(){let e=this.ctx.lib,t=$(e,`rope`,`#8a7450`,K.cloth),n=Math.min(this.w,this.d)*.4;for(let e=0;e<4;e++){let r=this.add(new U(n*(1-e*.12),.05,6,18),t,0,.05+e*.09,0,e===3);r.rotation.x=Math.PI/2}}},yh=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`burlap`,`#b8a07a`,K.cloth),r=$(e,`rope`,`#8a7450`,K.cloth),{w:i,d:a}=this,o=new H(.32,10,8),s=[[-i*.25,.25,0],[i*.22,.25,-a*.1],[0,.25,a*.22],[-i*.02,.62,-a*.02]];for(let[e,i,a]of s){if(t()<.15)continue;let s=this.add(o.clone(),n,e,i,a);s.scale.set(1+t()*.15,.82,.9),s.rotation.y=t()*3,this.add(new L(.05,.1,.12,7),r,e,i+.28,a,!1)}}},bh=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`salt`,`#f3efe6`,K.salt),r=$(e,`woodLight`,`#8a6c4c`,K.planks),{w:i,h:a}=this,o=new R(i*.45,a,12,3),s=o.getAttribute(`position`);for(let e=0;e<s.count;e++){if(s.getY(e)>a/2-.01)continue;let n=1+(t()-.5)*.12;s.setX(e,s.getX(e)*n),s.setZ(e,s.getZ(e)*n)}o.computeVertexNormals(),this.add(o,n,0,a/2,0),t()<.7&&this.add(this.timber(.05,1.3,.05),r,i*.15,a*.7,i*.05).rotation.set(.2,0,-.5),this.add(new R(i*.2,a*.35,9),n,-i*.32,a*.17,i*.2,!1)}},xh=class extends Q{build(){let e=this.ctx.lib,t=this.ctx.theme?.kit?.wall.trim??`#a39cad`,n=e.cached(`dress:sarco:${t}`,()=>e.mat(t,{kind:K.masonry,roughness:.9})),r=$(e,`sarcoDark`,`#5a5462`,K.flat),{w:i,d:a}=this;this.add(this.blk(i+.1,.18,a+.1,{radius:.04,tile:1.5}),n,0,.09,0),this.add(this.blk(i,.62,a,{radius:.06,tile:1.5}),n,0,.49,0);let o=this.add(this.blk(i+.06,.16,a+.06,{radius:.05,tile:1.5}),n,.12,.88,.03);o.rotation.y=.06,this.add(this.blk(i*.62,.14,a*.42,{radius:.06,tile:1.5}),n,.15,1.01,.03),this.add(this.blk(.24,.16,.24,{radius:.08,tile:1.5}),n,.15+i*.36,1.02,.03),this.add(this.blk(.12,.02,a*.8,{radius:.005,tile:1}),r,-i/2+.12,.81,0,!1)}},Sh=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`parchment`,`#e8dcb8`,K.flat),r=[`#6a2a22`,`#2a4a6a`,`#3a5a2a`,`#5a4a2a`].map((t,n)=>$(e,`bookCover${n}`,t,K.cloth)),{w:i,d:a}=this;for(let e=0;e<6;e++)this.add(new L(.05,.05,.4+t()*.2,8),n,(t()-.5)*i*.7,.05+e%3*.09,(t()-.5)*a*.5,!1).rotation.set(Math.PI/2,0,t()*Math.PI);let o=0;for(let e=0;e<4;e++){let n=.32+t()*.1,a=.06+t()*.04,s=this.add(this.blk(n,a,.24,{radius:.01,bevel:1,step:1,tile:1}),r[e%r.length],i*.25,o+a/2,0,e===3);s.rotation.y=(t()-.5)*.6,o+=a}}},Ch=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=e.cached(`dress:stalag:${this.ctx.theme?.id??``}`,()=>e.mat(this.ctx.theme?.kit?.wall.color??`#7a7466`,{kind:K.rock,roughness:.95})),{w:r,h:i}=this,a=2+Math.floor(t()*3);for(let e=0;e<a;e++){let a=i*(e===0?1:.3+t()*.5),o=new R(.18+a*.13,a,7,3),s=o.getAttribute(`position`);for(let t=0;t<s.count;t++){let n=1+Math.sin(s.getY(t)*9+e)*.08;s.setX(t,s.getX(t)*n),s.setZ(t,s.getZ(t)*n)}o.computeVertexNormals();let c=t()*Math.PI*2,l=e===0?0:r*(.15+t()*.2);this.add(o,n,Math.cos(c)*l,a/2,Math.sin(c)*l).rotation.set((t()-.5)*.12,t()*3,(t()-.5)*.12)}}},wh=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`starIron`,`#2a2a3a`,K.metal,.5),r=Qu(e,`starSpark`,15266047,12112127,2.6,K.crystal),{w:i,h:a}=this;for(let e=0;e<2;e++){let e=(t()-.5)*i*.6,o=.2;for(;o<a*.9;){let i=.3+t()*.4,a=e+(t()-.5)*.6,s=Math.hypot(a-e,i),c=this.add(new I(.12+t()*.08,s,.06),n,(e+a)/2,o+i/2,.03,!1);c.rotation.z=-Math.atan2(a-e,i),t()<.6&&this.add(new ga(.035+t()*.03,0),r,(e+a)/2+(t()-.5)*.1,o+i/2,.08,!1),e=a,o+=i}}}},Th=class extends Q{build(){let e=this.ctx.lib,t=td(this.ctx.seed),n=$(e,`clay`,`#b8673f`,K.flat),r=$(e,`clayPaint`,`#3a2a24`,K.flat),{w:i,d:a}=this,o=nd([[0,0],[.06,0],[.16,.12],[.24,.42],[.2,.7],[.08,.82],[.07,.95],[.1,.98]],12),s=nd([[0,0],[.16,0],[.24,.18],[.24,.4],[.15,.55],[.17,.6]],12);for(let e=0;e<3;e++){if(e>0&&t()<.25)continue;let c=t()<.55,l=(e-1)*i*.3,u=(t()-.5)*a*.3,d=.8+t()*.4;this.add((c?o:s).clone(),n,l,0,u).scale.setScalar(d),this.add(nd([[.245,0],[.245,.06]],12),r,l,(c?.42:.25)*d,u,!1).scale.setScalar(d)}}},Eh=class{static registry=/* @__PURE__ */ new Map([[`tree`,_l],[`rock`,xl],[`pillar`,Ol],[`wall`,Ul],[`ruin`,Wl],[`crate`,Jl],[`none`,Yl],[`rail`,fm],[`bigtree`,Ql],[`mill`,$l],[`waterwheel`,eu],[`tent`,tu],[`campfire`,su],[`sign`,cu],[`menhir`,lu],[`wreck`,vu],[`boat`,bu],[`lighthouse`,Su],[`tower`,Cu],[`table`,Eu],[`chair`,Du],[`bench`,Ou],[`bed`,ku],[`canopybed`,Nd],[`nightwindow`,Ld],[`rockinghorse`,Bd],[`blanket`,Vd],[`throne`,Ud],[`shelf`,Mu],[`counter`,Nu],[`hearth`,Pu],[`oven`,Fu],[`anvil`,Iu],[`barrels`,Lu],[`crates`,Ru],[`pew`,zu],[`altar`,Bu],[`rug`,Vu],[`cauldron`,Hu],[`bakery`,Gu],[`shop`,Ku],[`smithy`,qu],[`stable`,Ju],[`cathedral`,Yu],[`colosseum`,dd],[`meteorite`,jd],[`moonportal`,Md],[`earth`,Qd],[`crystalspire`,$d],[`giantmushroom`,df],[`ribcage`,ff],[`treefern`,pf],[`volcano`,mf],[`fumarole`,fd],[`obsidian`,hd],[`cycad`,vd],[`araucaria`,yd],[`horsetail`,bd],[`nest`,Ad],[`tavern`,hf],[`chapel`,gf],[`well`,_f],[`stall`,Vf],[`gatehouse`,Hf],[`cabin`,Uf],[`villa`,qf],[`ruinhouse`,Jf],[`palisade`,Yf],[`walltower`,Xf],[`palm`,Kf],[`fountain`,Qf],[`palisadegate`,$f],[`archgate`,ep],[`whitewall`,tp],[`streetlamp`,dp],[`cart`,Cm],[`vegpatch`,Tm],[`laundry`,Om],[`woodpile`,km],[`haystack`,Am],[`flowerpots`,Mm],[`hens`,Fm],[`trough`,Im],[`clocktower`,np],[`statue`,rp],[`bunting`,up],[`lanterns`,ap],[`crackedbell`,mp],[`vines`,hp],[`column`,_p],[`fallencolumn`,vp],[`lintel`,yp],[`paving`,bp],[`archway`,xp],[`aqueduct`,Sp],[`brokentower`,wp],[`rubble`,Tp],[`statuehead`,Ep],[`obelisk`,Dp],[`mausoleum`,Op],[`dungeongate`,dm],[`ruinwall`,hm],[`castlewall`,gm],[`castletower`,_m],[`castlekeep`,vm],[`castlegate`,ym],[`castlehall`,xm],[`tombstones`,kp],[`dolmen`,Ap],[`stilthouse`,jp],[`icespire`,Mp],[`dr-armor`,Lm],[`dr-banner`,Rm],[`dr-beams`,zm],[`dr-bellows`,Bm],[`dr-bones`,Vm],[`dr-brazier`,Hm],[`dr-brine`,Um],[`dr-cage`,Wm],[`dr-candles`,Gm],[`dr-cannon`,Km],[`dr-cannonballs`,qm],[`dr-chains`,Jm],[`dr-chandelier`,Ym],[`dr-coal`,Xm],[`dr-crucible`,Zm],[`dr-crystals`,Qm],[`dr-drift`,$m],[`dr-ferns`,eh],[`dr-furnace`,nh],[`dr-rootmass`,rh],[`dr-gear`,ih],[`dr-geode`,ah],[`dr-icicles`,oh],[`dr-ingots`,sh],[`dr-lavaflow`,lh],[`dr-lavavein`,uh],[`dr-lectern`,dh],[`dr-lens`,fh],[`dr-net`,ph],[`dr-niches`,mh],[`dr-rack`,hh],[`dr-rake`,gh],[`dr-roots`,_h],[`dr-rope`,vh],[`dr-sacks`,yh],[`dr-saltcone`,bh],[`dr-sarcophagus`,xh],[`dr-scrolls`,Sh],[`dr-stalagmite`,Ch],[`dr-starvein`,wh],[`dr-urns`,Th]]);static register(e,t){this.registry.set(e,t)}static create(e,t){let n=this.make(e,t);return n.build(),n}static make(e,t){return new(this.classOf(e))(e,{...t,seed:this.seedOf(e)})}static classOf(e){return this.registry.get(e.look??`wall`)??Ul}static seedOf(e){return Math.round(e.center.x*131+e.center.z*17+7)}};let Dh=/* @__PURE__ */ new Set(/* @__PURE__ */ `wall.walltower.ruin.ruinwall.ruinhouse.pillar.crate.bakery.shop.smithy.stable.tavern.chapel.gatehouse.cabin.villa.whitewall.archgate.well.fountain.mill.lighthouse.tower.column.obelisk.mausoleum.archway.lintel.brokentower.dungeongate.altar.stall.aqueduct`.split(`.`)),Oh=/* @__PURE__ */ new Set([`rock`,`menhir`,`statuehead`,`icespire`,`crystalspire`,`giantmushroom`,`meteorite`,`ribcage`,`fallencolumn`,`rubble`,`tombstones`,`dolmen`,`palisade`,`palisadegate`,`tent`,`bigtree`,`treefern`,`palm`,`tree`,`campfire`,`sign`]),kh=/* @__PURE__ */ new Set([`wreck`]),Ah=.18;function jh(e){if(e.shape===`circle`){let t=e.radius??Math.min(e.size.x,e.size.z)/2;return{w:t*2,d:t*2,round:!0}}return{w:e.size.x,d:e.size.z,round:!1}}function Mh(e,t,n,r,i,a=3){let o=1/0;for(let s=0;s<a;s++)for(let c=0;c<a;c++){let l=a===1?0:s/(a-1)-.5,u=a===1?0:c/(a-1)-.5;o=Math.min(o,e(t+l*r,n+u*i))}return o}function Nh(e,t,n,r,i,a){if(t.floorY!==void 0||t.center.y<=-10)return;let o=t.look??`wall`;if(kh.has(o)){Ph(e,t,r);return}let s=Oh.has(o);if(!s&&!Dh.has(o))return;let{w:c,d:l,round:u}=jh(t);if(c*l<.5)return;let d=n-Mh(r,t.center.x,t.center.z,c*.9,l*.9);if(d<Ah)return;if(s){e.position.y-=Math.min(d,Math.max(.3,t.size.y*.33));return}let f=Fh(t,n,r,i,a,c,l,u);f.rotation.y=-e.rotation.y,e.add(f)}function Ph(e,t,n){let{x:r,z:i}=t.center,a=(e,a)=>n(r+e*t.size.x*.45,i+a*t.size.z*.45),[o,s,c,l]=[a(-1,0),a(1,0),a(0,-1),a(0,1)],u=(e,t)=>Math.max(-.24,Math.min(.24,Math.atan2(e,t*.9)));e.rotation.set(-u(l-c,t.size.z),e.rotation.y,u(s-o,t.size.x),`YXZ`),e.position.y=(o+s+c+l)/4}function Fh(e,t,n,r,i,a,o,s){let c=Cl(r,i).stone,l=new j,u=.12,d=.18;if(s){let r=a/2+d,i=t-Mh(n,e.center.x,e.center.z,a,o)+.5+u,s=new L(r,r*1.04,i,24,Math.max(1,Math.round(i/1.5)));return s.translate(0,u-i/2,0),l.add(J(X(s,2.2),c,!0)),l}let f=a>=o,p=f?a:o,m=f?o:a,h=Math.max(1,Math.round(p/3)),g=p/h;for(let r=0;r<h;r++){let i=-p/2+g*(r+.5),a=Mh(n,e.center.x+(f?i:0),e.center.z+(f?0:i),f?g:m,f?m:g);if(t-a<Ah*.5)continue;let o=t-a+.5+u,s=Y((f?g:m)+d*2+.02,o,(f?m:g)+d*2+.02,{radius:.08,step:1.6});s.translate(f?i:0,u-o/2,f?0:i),l.add(J(s,c,!0))}return l}let Ih={wall:.3,crate:.3,ruin:.3,palisade:.3,bakery:.2,shop:.2,smithy:.2,stable:.2,cathedral:.3,tavern:.2,chapel:.2,gatehouse:.15,cabin:.2,villa:.2,ruinhouse:.15,walltower:.3,palisadegate:.15,archgate:.15,fountain:.1,whitewall:.3,vines:.3,column:.15,fallencolumn:.25,archway:.3,aqueduct:.3,brokentower:.4,rubble:.2,statuehead:.6,obelisk:.2,mausoleum:.2,tombstones:.1,dolmen:.3,stilthouse:.3,icespire:.3};var Lh=class{made=/* @__PURE__ */ new Map;handles=/* @__PURE__ */ new Map;ghost(e,t){let n=`${e}:${t}`,r=this.made.get(n);return r||(r=new Ot,r.name=n,r.userData.ref=[e,t],this.made.set(n,r)),r}get(e){let t=this.handles.get(e);return t||this.handles.set(e,t={id:e,map:this.ghost(`map`,e),normal:this.ghost(`normal`,e)}),t}paintedOnly(e){return this.get(e)}sprite(e){return this.ghost(`sprite`,e)}asLibrary(){return this}};function Rh(e){let t=e;for(let e of[`isVector2`,`isVector3`,`isVector4`,`isQuaternion`,`isColor`,`isMatrix3`,`isMatrix4`])if(t[e])return e.slice(2);return null}let zh={time:Xs},Bh={GrandFountain:Zf},Vh=/* @__PURE__ */ `name.opacity.transparent.blending.blendSrc.blendDst.blendEquation.blendSrcAlpha.blendDstAlpha.depthWrite.depthTest.side.fog.alphaTest.toneMapped.vertexColors.premultipliedAlpha.polygonOffset.polygonOffsetFactor.polygonOffsetUnits.rotation.sizeAttenuation.flatShading.wireframe.visible.colorWrite.emissiveIntensity.kind.gloss.rimStrength.live.roughness.metalness`.split(`.`),Hh=[`color`,`emissive`,`rim`,`map`,`alphaMap`],Uh={surface:()=>new Is,SpriteMaterial:()=>new fr,MeshBasicMaterial:()=>new Nr,MeshLambertMaterial:()=>new Aa,ShaderMaterial:()=>new Oa},Wh=/* @__PURE__ */ new Map;function Gh(e){let t=Wh.get(e);return t||Wh.set(e,t=Uh[e]()),t}var Kh=class{lib;ghosts;nodes=[];transfer=/* @__PURE__ */ new Set;ids=/* @__PURE__ */ new Map;roots=/* @__PURE__ */ new Set;constructor(e,t){this.lib=e,this.ghosts=t}instance(e,t){let n=e;this.roots.add(n.root);let r={};for(let[e,i]of Object.entries(n))e!==`root`&&!t.has(e)&&typeof i!=`function`&&(r[e]=this.pack(i));return r.root=this.pack(n.root),r}pack(e){if(typeof e==`function`||typeof e==`symbol`)return;if(typeof e!=`object`||!e)return e;if(ArrayBuffer.isView(e))return this.transfer.add(e.buffer),e;let t=this.ids.get(e);if(t)return t;if(e.isObject3D&&!this.travels(e))return null;let n={$:this.nodes.length};this.ids.set(e,n);let r={t:``,v:null};return this.nodes.push(r),this.fill(r,e),n}travels(e){let t=e;for(;t.parent;)t=t.parent;return this.roots.has(t)}fill(e,t){let n=Rh(t);if(n){e.t=n,e.v=t.toArray();return}if(Array.isArray(t)){e.t=`[]`,e.v=t.map(e=>this.pack(e));return}if(t.isObject3D){e.t=`obj`,e.v=this.object(t);return}if(t.isBufferGeometry){e.t=`geo`,e.v=this.geometry(t);return}if(t.isMaterial){e.t=`mat`,e.v=this.material(t);return}if(t.isTexture){e.t=`tex`,e.v=this.texture(t);return}let r=Object.getPrototypeOf(t);if(r===Object.prototype||r===null)e.t=`{}`,e.v=Object.fromEntries(Object.entries(t).map(([e,t])=>[e,this.pack(t)]));else{for(let[n,i]of Object.entries(Bh))if(r===i.prototype){e.t=`help`,e.v={name:n,fields:Object.fromEntries(Object.entries(t).map(([e,t])=>[e,this.pack(t)]))};return}throw Error(`Wire: no se sabe cómo mandar un ${t.constructor?.name??`objeto`} a otro hilo`)}}object(e){let t={type:ac(e)?`VirtualLight`:e.type,p:e.position.toArray(),r:[e.rotation.x,e.rotation.y,e.rotation.z,e.rotation.order],s:e.scale.toArray(),f:+!!e.visible|(e.castShadow?2:0)|(e.receiveShadow?4:0)|(e.frustumCulled?8:0)|(e.matrixAutoUpdate?16:0),ro:e.renderOrder,n:e.name,u:Object.keys(e.userData).length?this.pack(e.userData):void 0,c:[]};e.matrixAutoUpdate||(t.mx=[...e.matrix.elements]),ac(e)&&(t.light=[e.color.getHex(),e.intensity,e.distance,e.decay,e.enabled,e.lamp]);let n=e;if(n.isMesh){if(e.isInstancedMesh||e.isSkinnedMesh)throw Error(`Wire: ni instancias ni esqueletos`);t.g=this.pack(n.geometry),t.m=this.pack(n.material)}else if(e.isSprite)t.m=this.pack(e.material),t.center=e.center.toArray();else if(e.isPoints||e.isLine)throw Error(`Wire: ni puntos ni líneas`);for(let n of e.children)(this.ids.has(n)||oc(n))&&t.c.push(this.pack(n));return t}geometry(e){let t={};for(let[n,r]of Object.entries(e.attributes)){let e=r.isInterleavedBufferAttribute?r.clone():r;t[n]=[e.array.slice(),e.itemSize,e.normalized],this.transfer.add(t[n][0].buffer)}let n=e.index?e.index.array.slice():null;return n&&this.transfer.add(n.buffer),{attrs:t,index:n,groups:e.groups.length?e.groups.map(e=>({...e})):void 0}}texture(e){let t=e.userData.ref;if(e.isDataTexture){let{data:t,width:n,height:r}=e.image,i={data:t,width:n,height:r,repeat:e.repeat.toArray(),offset:e.offset.toArray(),wrap:[e.wrapS,e.wrapT],filter:[e.magFilter,e.minFilter],mips:e.generateMipmaps,space:e.colorSpace};return this.transfer.add(t.buffer),i}if(!t)throw Error(`Wire: textura sin nombre (${e.name||e.uuid})`);let n=this.ghosts.ghost(t[0],t[1])!==e;return n?{ref:t,own:n,repeat:e.repeat.toArray(),offset:e.offset.toArray(),wrap:[e.wrapS,e.wrapT]}:{ref:t}}material(e){let t=this.lib.keyOf(e),n=e.userData.recipe;if(Ls(e)&&e.baked)return{make:`baked`,side:e.side,flat:e.flatShading};if(n?.[0]===`foliage`||n?.[0]===`embers`)return{make:n[0],tex:n[1]};let r=Ls(e)?`surface`:n?.[0]===`flame`?`SpriteMaterial`:e.type;if(!Uh[r])throw Error(`Wire: material ${e.type} sin receta`);if(!n&&r!==`surface`&&r!==`ShaderMaterial`&&Object.prototype.hasOwnProperty.call(e,`onBeforeCompile`))throw Error(`Wire: material ${e.type} «${e.name}» con sombreador propio y sin \`userData.recipe\``);let i={make:n?.[0]??r,values:{},objects:{}};t&&(i.key=t);let a=Gh(r),o=e;for(let e of Vh)o[e]!==void 0&&o[e]!==a[e]&&(i.values[e]=o[e]);for(let e of Hh)o[e]&&(i.objects[e]=this.pack(o[e]));if(r===`ShaderMaterial`){let t=e;i.shader={vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,defines:{...t.defines??{}}},i.uniforms={};for(let[e,n]of Object.entries(t.uniforms)){let t=Object.entries(zh).find(([,e])=>e===n)?.[0];i.uniforms[e]=t?{shared:t}:this.pack(n.value)}}return i}};let qh=/* @__PURE__ */ new Set([`collider`,`ctx`,`rnd`,`kit`,`part`]),Jh=/* @__PURE__ */ new Set([`def`]);var Yh=class e{init;ghosts=new Lh;lib=new Ys(this.ghosts.asLibrary());level;pieces;rises;terrain;ground;theme;constructor(e){this.init=e,this.level=e.level,this.pieces=e.extra.length?[...e.level.colliders,...e.extra]:e.level.colliders,this.rises=new Map(e.rises),this.terrain=Ec(e.level),this.ground=ae(e.level,this.terrain),this.theme=Mc(e.level)}static context(e,t,n,r,i){let{level:a}=e,o=i?e.biomes[i.biomeBlendAt(t.center.x,t.center.z)??e.biome.id]??e.biome:e.biome;return{lib:n,corruption:a.ambience.corruption,burntTrees:i?o.burntTrees??!1:e.burntTrees,biome:o.id,theme:r,roomAt:(e,n)=>a.rooms?.find(r=>Math.abs(r.center.y-(t.floorY??0))<1&&Math.abs(e-r.center.x)<r.size.x/2&&Math.abs(n-r.center.z)<r.size.z/2)?.id}}baseY(e,t,n){let r=()=>this.terrain?this.terrain.surface(t,n):this.ground.layered?this.ground.at(t,n):0;return e===void 0?r():this.terrain?Math.max(e,r()):e}heightAt=(e,t)=>this.terrain?this.terrain.floorAt(e,t)??this.terrain.height(e,t):this.ground.layered?this.ground.at(e,t):0;raise(t){let n=this.pieces[t],r=e.context(this.init,n,this.lib,this.theme,this.terrain);r.rise=this.rises.get(t)??0;let i=Eh.create(n,r),a=this.baseY(n.floorY,n.center.x,n.center.z);return i.root.position.y=n.look===`boat`&&this.terrain?Math.max(a,this.terrain.def.waterLevel-.25):a-(Ih[n.look??``]??.05),this.terrain&&n.look!==`boat`&&Nh(i.root,n,a,this.heightAt,this.lib,r.biome),i}build(e){let t=performance.now(),n=new Cc(1/0),r=new tc,i=new Kh(this.lib,this.ghosts),a={id:e.id,meshes:[],nodes:i.nodes,props:[],rooms:[],glows:[],ms:0,failed:[]};for(let t of e.pieces)try{let e=this.raise(t);r.absorb(e.root),n.absorb(e.root),(e.update!==Z.prototype.update||oc(e.root))&&a.props.push({piece:t,fields:i.instance(e,qh)})}catch(e){a.failed.push(`${this.pieces[t].look} (${t}): ${String(e)}`)}for(let t of e.rooms){let e=new $c(this.level.interiors[t],this.lib);r.absorb(e.root),n.absorb(e.root),a.rooms.push({room:t,fields:i.instance(e,Jh)})}qc(),a.glows=r.take();let o=i.transfer;for(let{material:e,...t}of n.seal()){a.meshes.push({...t,mat:i.pack(e)});for(let[,e]of t.attrs)o.add(e.buffer);o.add(t.index.buffer)}return a.ms=performance.now()-t,{parcel:a,transfer:[...o]}}};let Xh=/* @__PURE__ */ new Map,Zh=self;Zh.onmessage=({data:e})=>{if(e.op===`level`)Xh.size>1&&Xh.delete(Xh.keys().next().value),Xh.set(e.key,new Yh(e.init));else try{let{parcel:t,transfer:n}=Xh.get(e.key).build(e.order);Zh.postMessage({job:e.job,parcel:t},n)}catch(t){Zh.postMessage({job:e.job,error:String(t?.stack??t)},[])}}})();